'use client';
import { useState, useEffect } from 'react';
import { creaSettimana, rigeneraGiorno, GiornoPiano } from '../lib/datiPiano';
import { controllaPasto } from '../lib/controlloPiano';

const lunediCorrente = () => {
  const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
};

export default function Home() {
  const [sett, setSett] = useState(lunediCorrente);
  const [storico, setStorico] = useState<string[]>([]);
  const [piano, setPiano] = useState<GiornoPiano[]>([]);
  const [msg, setMsg] = useState('Caricamento...');

  const salva = async (dati: GiornoPiano[], w = sett) => {
    setMsg('Salvataggio...');
    await fetch('/api/piano', { method: 'POST', body: JSON.stringify({ pasti: dati, w }) });
    if (!storico.includes(w)) setStorico([w, ...storico].sort().reverse());
    setMsg('✅ Salvato');
  };

  useEffect(() => {
    setMsg('Caricamento...');
    fetch('/api/piano?w=' + sett).then(r => r.json()).then(d => {
      setStorico(d.storico || []);
      const iniz = d.pasti?.length === 7 ? d.pasti : creaSettimana();
      setPiano(iniz); if (!d.pasti) salva(iniz, sett); else setMsg('Pronto');
    });
  }, [sett]);

  const edit = (i: number, k: keyof GiornoPiano, v: string) =>
    setPiano(piano.map((g, idx) => (idx === i ? { ...g, [k]: v } : g)));

  const wa = () => {
    const t = piano.map(g => '*' + g.giorno.toUpperCase() + '*\n• Col: ' + g.colazione + '\n• Spunt: ' + g.spuntino + '\n• Pranzo: ' + g.pranzo + '\n• Merenda: ' + g.merenda + '\n• Cena: ' + g.cena).join('\n\n');
    window.location.href = 'whatsapp://send?text=' + encodeURIComponent(`📅 *PIANO SETTIMANA (${sett})*\n\n` + t);
  };

  return (
    <div style={{ maxWidth: 900, margin: 'auto', padding: 16 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16, alignItems: 'center' }}>
        <input type="date" value={sett} onChange={e => setSett(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid #cbd5e1' }} />
        <select value={sett} onChange={e => setSett(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid #cbd5e1' }}>
          {[...new Set([sett, ...storico])].map(s => <option key={s} value={s}>Settimana {s}</option>)}
        </select>
        <button onClick={() => { const n = creaSettimana(); setPiano(n); salva(n); }} style={{ padding: '10px 14px', background: '#4f46e5', color: '#fff', border: 0, borderRadius: 8 }}>📅 Genera</button>
        <button onClick={wa} style={{ padding: '10px 14px', background: '#16a34a', color: '#fff', border: 0, borderRadius: 8 }}>📲 WhatsApp</button>
        <span>{msg}</span>
      </div>
      {piano.map((g, i) => (
        <div key={g.giorno} style={{ background: '#fff', padding: 14, borderRadius: 10, marginBottom: 12, boxShadow: '0 1px 3px #0001' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <h3 style={{ margin: 0, color: '#4f46e5' }}>{g.giorno}</h3>
            <button onClick={() => { const n = rigeneraGiorno(piano, i); setPiano(n); salva(n); }} style={{ padding: '4px 10px', background: '#eef2ff', color: '#4f46e5', border: '1px solid #c7d2fe', borderRadius: 6 }}>🔄 Rigenera giorno</button>
          </div>
          {(['colazione', 'spuntino', 'pranzo', 'merenda', 'cena'] as const).map(k => {
            const alert = controllaPasto(g[k], k, piano);
            return (
              <div key={k} style={{ marginBottom: 6 }}>
                <small style={{ textTransform: 'uppercase', color: '#64748b' }}>{k}</small>
                <input value={g[k]} onChange={e => edit(i, k, e.target.value)} onBlur={() => salva(piano)} style={{ width: '100%', padding: 6, border: alert ? '2px solid #ef4444' : '1px solid #cbd5e1', borderRadius: 6 }} />
                {alert && <div style={{ color: '#dc2626', fontSize: 12, marginTop: 2 }}>{alert}</div>}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
