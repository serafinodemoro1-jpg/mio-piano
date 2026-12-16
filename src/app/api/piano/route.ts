import { neon } from '@neondatabase/serverless';
import { NextResponse } from 'next/server';

const sql = neon(process.env.DATABASE_URL!);

export async function GET(req: Request) {
  const w = new URL(req.url).searchParams.get('w') || 'corrente';
  const rows = await sql`SELECT pasti FROM piani_settimanali WHERE settimana_key = ${w}`;
  const storico = await sql`SELECT settimana_key FROM piani_settimanali ORDER BY settimana_key DESC`;
  return NextResponse.json({ pasti: rows[0]?.pasti || null, storico: storico.map(r => r.settimana_key) });
}

export async function POST(req: Request) {
  const { pasti, w = 'corrente' } = await req.json();
  await sql`
    INSERT INTO piani_settimanali (settimana_key, pasti, updated_at)
    VALUES (${w}, ${JSON.stringify(pasti)}::jsonb, NOW())
    ON CONFLICT (settimana_key) DO UPDATE SET pasti = EXCLUDED.pasti, updated_at = NOW()
  `;
  return NextResponse.json({ ok: true });
}
