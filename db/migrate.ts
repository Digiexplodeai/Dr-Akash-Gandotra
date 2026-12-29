import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import { queryD1 } from '../lib/d1';

async function main() {
  const backupDir =
    'C:\\Users\\pc\\.gemini\\antigravity\\brain\\a14d72ad-c863-47c3-a33c-3f1b49f2e055\\scratch\\d1-backup';
  fs.mkdirSync(backupDir, { recursive: true });

  const cmsPath = path.join(process.cwd(), 'data', 'cms-data.json');
  const aptsPath = path.join(process.cwd(), 'data', 'appointments.json');

  if (fs.existsSync(cmsPath)) {
    fs.copyFileSync(cmsPath, path.join(backupDir, 'cms-data.backup.json'));
    console.log('BACKUP_OK: cms-data.json');
  }
  if (fs.existsSync(aptsPath)) {
    fs.copyFileSync(aptsPath, path.join(backupDir, 'appointments.backup.json'));
    console.log('BACKUP_OK: appointments.json');
  }

  // 1. Execute idempotent schema.sql statements one by one
  const schemaSql = fs.readFileSync(path.join(process.cwd(), 'db', 'schema.sql'), 'utf-8');
  const statements = schemaSql
    .split(/;\s*\r?\n/)
    .map((s) =>
      s
        .split(/\r?\n/)
        .filter((line) => !line.trim().startsWith('--'))
        .join('\n')
        .trim()
    )
    .filter(Boolean);

  for (const stmt of statements) {
    await queryD1(stmt + ';');
  }
  console.log('SCHEMA_APPLIED_STATEMENTS:', statements.length);

  const now = new Date().toISOString();

  // 2. Migrate cms-data.json -> cms_documents & website_image_slots
  let slotCount = 0;
  if (fs.existsSync(cmsPath)) {
    const cmsRaw = fs.readFileSync(cmsPath, 'utf-8');
    const cms = JSON.parse(cmsRaw);
    await queryD1(
      'INSERT OR REPLACE INTO cms_documents (key, data_json, updated_at) VALUES (?, ?, ?);',
      ['main', JSON.stringify(cms), now]
    );
    console.log('CMS_DOC_MIGRATED: main');

    const slots = (cms?.siteSettings?.imageSlots || {}) as Record<string, string>;
    for (const [slotKey, publicUrl] of Object.entries(slots)) {
      const parts = slotKey.split('.');
      const pageId = parts[0] || 'site';
      const sectionId = parts.slice(1).join('.') || 'default';
      await queryD1(
        'INSERT OR REPLACE INTO website_image_slots (slot_key, page_identifier, section_identifier, media_asset_id, public_url, updated_at) VALUES (?, ?, ?, NULL, ?, ?);',
        [slotKey, pageId, sectionId, String(publicUrl), now]
      );
      slotCount++;
    }
    console.log('SLOTS_MIGRATED:', slotCount);
  }

  // 3. Migrate appointments.json -> appointments
  let aptSourceCount = 0;
  if (fs.existsSync(aptsPath)) {
    const apts = JSON.parse(fs.readFileSync(aptsPath, 'utf-8'));
    if (Array.isArray(apts)) {
      aptSourceCount = apts.length;
      for (const a of apts) {
        const id = String(a.id || `apt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
        await queryD1(
          'INSERT OR IGNORE INTO appointments (id, name, phone, email, condition, preferred_date, message, status, internal_notes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);',
          [
            id,
            String(a.name || ''),
            String(a.phone || ''),
            String(a.email || ''),
            String(a.condition || ''),
            String(a.preferredDate || a.preferred_date || ''),
            String(a.message || ''),
            String(a.status || 'NEW'),
            String(a.internalNotes || a.internal_notes || ''),
            String(a.createdAt || a.created_at || now),
          ]
        );
      }
    }
  }

  // 4. Verify counts & tables in D1
  const tables = await queryD1(
    'SELECT name FROM sqlite_master WHERE type=? ORDER BY name;',
    ['table']
  );
  const cmsCountRes = await queryD1<{ c: number }>('SELECT COUNT(*) as c FROM cms_documents;');
  const slotCountRes = await queryD1<{ c: number }>('SELECT COUNT(*) as c FROM website_image_slots;');
  const aptCountRes = await queryD1<{ c: number }>('SELECT COUNT(*) as c FROM appointments;');

  console.log('VERIFIED_TABLES:', JSON.stringify(tables.results.map((r: any) => r.name)));
  console.log('COUNT_CMS_DOCS:', cmsCountRes.results[0]?.c ?? 0);
  console.log('COUNT_IMAGE_SLOTS:', slotCountRes.results[0]?.c ?? 0, '(expected:', slotCount + ')');
  console.log('COUNT_APPOINTMENTS:', aptCountRes.results[0]?.c ?? 0, '(expected:', aptSourceCount + ')');
}

main().catch((err) => {
  console.error('MIGRATION_ERROR:', err?.message || err);
  process.exit(1);
});
