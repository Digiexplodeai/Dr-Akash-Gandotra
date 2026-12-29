import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import { isD1Configured, queryD1 } from '../lib/d1';

async function main() {
  for (const k of ['CLOUDFLARE_ACCOUNT_ID', 'CLOUDFLARE_D1_DATABASE_ID', 'CLOUDFLARE_API_TOKEN']) {
    console.log(`${k}:`, process.env[k] ? 'SET' : 'MISSING');
  }
  console.log('isD1Configured:', isD1Configured());
  const res = await queryD1('SELECT name FROM sqlite_master WHERE type=? ORDER BY name;', ['table']);
  console.log('D1_READ_ONLY_OK:', res.success);
  console.log('EXISTING_TABLES:', JSON.stringify(res.results));
}

main().catch((err) => {
  console.error('D1_TEST_ERROR:', err?.message || err);
  process.exit(1);
});
