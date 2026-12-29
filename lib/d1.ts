/**
 * Server-side Cloudflare D1 REST API adapter
 * Uses parameterized SQL queries and never exposes credentials to clients or logs.
 */

function getD1Config() {
  return {
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID || '',
    databaseId: process.env.CLOUDFLARE_D1_DATABASE_ID || '7186f644-3655-45bb-bdaf-dc79d00941c2',
    apiToken: process.env.CLOUDFLARE_API_TOKEN || '',
  };
}

export function isD1Configured(): boolean {
  const { accountId, databaseId, apiToken } = getD1Config();
  return Boolean(accountId && databaseId && apiToken);
}

export interface D1QueryResult<T = Record<string, unknown>> {
  success: boolean;
  results: T[];
  meta?: Record<string, unknown>;
}

export async function queryD1<T = Record<string, unknown>>(
  sql: string,
  params: (string | number | boolean | null)[] = []
): Promise<D1QueryResult<T>> {
  if (!isD1Configured()) {
    throw new Error(
      'Cloudflare D1 is not configured. Set CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_D1_DATABASE_ID, and CLOUDFLARE_API_TOKEN.'
    );
  }

  const { accountId, databaseId, apiToken } = getD1Config();
  const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ sql, params }),
  });

  if (!response.ok) {
    throw new Error(`D1 request failed with HTTP ${response.status}`);
  }

  const payload = (await response.json()) as {
    success?: boolean;
    result?: Array<{ success?: boolean; results?: T[]; meta?: Record<string, unknown> }>;
    errors?: Array<{ message?: string }>;
  };

  if (!payload.success || !payload.result?.[0]?.success) {
    const msg = payload.errors?.[0]?.message || 'Unknown D1 query error';
    throw new Error(`D1 query error: ${msg}`);
  }

  return {
    success: true,
    results: payload.result[0].results || [],
    meta: payload.result[0].meta,
  };
}
