import { neon } from '@neondatabase/serverless';
import { NextResponse } from 'next/server';

const sql = neon(process.env.DATABASE_URL!);

export async function GET() {
  const rows = await sql`SELECT pasti FROM piani_settimanali WHERE settimana_key = 'corrente'`;
  return NextResponse.json(rows[0]?.pasti || null);
}

export async function POST(req: Request) {
  const { pasti } = await req.json();
  await sql`
    INSERT INTO piani_settimanali (settimana_key, pasti)
    VALUES ('corrente', ${JSON.stringify(pasti)}::jsonb)
    ON CONFLICT (settimana_key) DO UPDATE SET pasti = EXCLUDED.pasti
  `;
  return NextResponse.json({ ok: true });
}
