'use client';
import { useState, useEffect } from 'react';
import { creaSettimana, rigeneraGiorno, labelGiorno, GiornoPiano } from '../lib/datiPiano';
import { controllaPasto, bilancioSettimana } from '../lib/controlloPiano';

export default function Home() {
  const [piano, setPiano] = useState<GiornoPiano[]>([]);
  const [sett, setSett] = useState(() => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.toISOString().slice(0, 10); });
  const [storico, setStorico] = useState<string[]>([]);
  const [msg, setMsg] = useState('Caricamento...');

  const salva = async (dati: GiornoPiano[], k = sett) => { setMsg('Salvataggio...'); await fetch('/api/piano', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: k, pasti: dati }) }); setMsg('✅ Salvato'); setStorico(s => Array.from(new Set([k, ...s]))); };

  useEffect(() => { setMsg('Caricamento...'); fetch('/api/piano?sett=' + sett + '&t=' + Date.now(), { cache: 'no-store' }).then(r => r.json()).then(d => { setStorico(d.storico || []); if (d.pasti?.length === 7) { setPiano(d.pasti); setMsg('✅ Salvato'); } else { const iniz = creaSettimana(); setPiano(iniz); salva(iniz, sett); } }); }, [sett]);

  const edit = (i: number, k: keyof GiornoPiano, v: string, saveNow = false) => { const up = piano.map((g, idx) => (idx === i ? { ...g, [k]: v } : g)); setPiano(up); if (saveNow) salva(up); };
  const wa = () => { const t = piano.map((g, i) => '*' + labelGiorno(sett, i).toUpperCase() + '*\n• Col: ' + g.colazione + '\n• Spunt: ' + g.spuntino + '\n• Pranzo: ' + g.pranzo + '\n• Merenda: ' + g.merenda + '\n• Cena: ' + g.cena).join('\n\n'); window.location.href = 'whatsapp://send?text=' + encodeURIComponent('📅 *PIANO SETTIMANALE*\n\n' + t); };

  return (
    <div style={{ maxWidth: 900, margin: 'auto', padding: 16 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12, alignItems: 'center' }}>
        <input type="date" value={sett} onChange={e => setSett(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid #cbd5e1' }} />
        <select value={sett} onChange={e => setSett(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid #cbd5e1' }}>{Array.from(new Set([sett, ...storico])).map(s => <option key={s} value={s}>Settimana {s}</option>)}</select>
        <button onClick={() => { const n = creaSettimana(); setPiano(n); salva(n); }} style={{ padding: '9px 12px', background: '#4f46e5', color: '#fff', border: 0, borderRadius: 8 }}>📅 Nuova</button>
        <button onClick={wa} style={{ padding: '9px 12px', background: '#16a34a', color: '#fff', border: 0, borderRadius: 8 }}>📲 WhatsApp</button>
        <span>{msg}</span>
      </div>
      {bilancioSettimana(piano).map(a => <div key={a} style={{ background: '#fef3c7', color: '#92400e', padding: 8, borderRadius: 8, marginBottom: 8, fontSize: 13 }}>{a}</div>)}
      {piano.map((g, i) => (
        <div key={g.giorno} style={{ background: '#fff', padding: 14, borderRadius: 10, marginBottom: 12, boxShadow: '0 1px 3px #0001' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}><h3 style={{ margin: 0, color: '#4f46e5' }}>{labelGiorno(sett, i)}</h3><button onClick={() => { const n = rigeneraGiorno(piano, i); setPiano(n); salva(n); }} style={{ padding: '4px 10px', background: '#eef2ff', color: '#4f46e5', border: '1px solid #c7d2fe', borderRadius: 6 }}>🔄 Rigenera giorno</button></div>
          {(['colazione', 'spuntino', 'pranzo', 'merenda', 'cena'] as const).map(k => { const alert = controllaPasto(g[k], k, piano); return (
            <div key={k} style={{ marginBottom: 6 }}><small style={{ textTransform: 'uppercase', color: '#64748b' }}>{k}</small>
              <div style={{ display: 'flex', gap: 4 }}><input value={g[k]} onChange={e => edit(i, k, e.target.value)} onBlur={() => salva(piano)} style={{ flex: 1, padding: 6, border: alert ? '2px solid #ef4444' : '1px solid #cbd5e1', borderRadius: 6 }} /><button onClick={() => edit(i, k, '', true)} title="Cancella" style={{ padding: '0 10px', background: '#fee2e2', color: '#dc2626', border: 0, borderRadius: 6, cursor: 'pointer' }}>✕</button></div>
              {alert && <div style={{ color: '#dc2626', fontSize: 12, marginTop: 2 }}>{alert}</div>}
            </div>); })}
        </div>
      ))}
    </div>
  );
}
