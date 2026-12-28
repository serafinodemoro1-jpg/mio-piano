import { neon } from '@neondatabase/serverless';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
const sql = neon(process.env.DATABASE_URL!);

export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get('sett') || 'corrente';
  const rows = await sql`SELECT pasti FROM piani_settimanali WHERE settimana_key = ${key}`;
  const list = await sql`SELECT settimana_key FROM piani_settimanali WHERE settimana_key != 'corrente' ORDER BY settimana_key DESC`;
  return NextResponse.json(
    { pasti: rows[0]?.pasti || null, storico: list.map(r => r.settimana_key) },
    { headers: { 'Cache-Control': 'no-store, max-age=0' } }
  );
}

export async function POST(req: Request) {
  const { key, pasti } = await req.json();
  await sql`
    INSERT INTO piani_settimanali (settimana_key, pasti, updated_at)
    VALUES (${key}, ${JSON.stringify(pasti)}::jsonb, NOW())
    ON CONFLICT (settimana_key) DO UPDATE SET pasti = EXCLUDED.pasti, updated_at = NOW()
  `;
  return NextResponse.json({ ok: true });
}
