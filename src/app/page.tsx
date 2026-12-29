'use client';
import { useState, useEffect } from 'react';
import { creaSettimana, rigeneraGiorno, GiornoPiano } from '../lib/datiPiano';
import { bilancioSettimana } from '../lib/controlloPiano';
import CardGiorno from '../components/CardGiorno';
import FoglioPDF from '../components/FoglioPDF';

export default function Home() {
  const [piano, setPiano] = useState<GiornoPiano[]>([]);
  const [vista, setVista] = useState<'oggi' | 'settimana' | 'pdf'>('oggi');
  const [sett, setSett] = useState(() => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.toISOString().slice(0, 10); });
  const [storico, setStorico] = useState<string[]>([]);
  const [msg, setMsg] = useState('Caricamento...');
  const oggiIdx = (new Date().getDay() + 6) % 7;

  const salva = async (dati: GiornoPiano[], k = sett) => { setMsg('Salvataggio...'); await fetch('/api/piano', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: k, pasti: dati }) }); setMsg('✅ Salvato'); setStorico(s => Array.from(new Set([k, ...s]))); };
  useEffect(() => { setMsg('Caricamento...'); fetch('/api/piano?sett=' + sett + '&t=' + Date.now(), { cache: 'no-store' }).then(r => r.json()).then(d => { setStorico(d.storico || []); if (d.pasti?.length === 7) { setPiano(d.pasti); setMsg('✅ Salvato'); } else { const iniz = creaSettimana(); setPiano(iniz); salva(iniz, sett); } }); }, [sett]);

  const edit = (i: number, k: keyof GiornoPiano, v: string, saveNow = false) => { const up = piano.map((g, idx) => (idx === i ? { ...g, [k]: v } : g)); setPiano(up); if (saveNow) salva(up); };
  if (vista === 'pdf') return <FoglioPDF piano={piano} sett={sett} onClose={() => setVista('settimana')} />;

  return (
    <div style={{ maxWidth: 820, margin: 'auto', padding: 14 }}>
      <div style={{ background: 'linear-gradient(135deg, #059669, #10b981)', color: '#fff', padding: 16, borderRadius: 16, marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><h2 style={{ margin: 0 }}>🥗 Il Mio Diario Alimentare</h2><span style={{ fontSize: 13 }}>{msg}</span></div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
          <button onClick={() => setVista('oggi')} style={{ padding: '8px 14px', background: vista === 'oggi' ? '#fff' : 'rgba(255,255,255,0.2)', color: vista === 'oggi' ? '#065f46' : '#fff', border: 0, borderRadius: 8, fontWeight: 700 }}>🏠 Oggi</button>
          <button onClick={() => setVista('settimana')} style={{ padding: '8px 14px', background: vista === 'settimana' ? '#fff' : 'rgba(255,255,255,0.2)', color: vista === 'settimana' ? '#065f46' : '#fff', border: 0, borderRadius: 8, fontWeight: 700 }}>📅 Settimana</button>
          <button onClick={() => setVista('pdf')} style={{ padding: '8px 14px', background: '#fef3c7', color: '#92400e', border: 0, borderRadius: 8, fontWeight: 700 }}>📄 Foglio PDF</button>
        </div>
      </div>
      {vista === 'settimana' && <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}><select value={sett} onChange={e => setSett(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid #a7f3d0' }}>{Array.from(new Set([sett, ...storico])).map(s => <option key={s} value={s}>Settimana {s}</option>)}</select><button onClick={() => { const n = creaSettimana(); setPiano(n); salva(n); }} style={{ padding: '8px 12px', background: '#059669', color: '#fff', border: 0, borderRadius: 8 }}>✨ Nuova settimana</button></div>}
      {vista === 'settimana' && bilancioSettimana(piano).map(a => <div key={a} style={{ background: '#fef3c7', color: '#92400e', padding: 8, borderRadius: 8, marginBottom: 8, fontSize: 13 }}>{a}</div>)}
      {piano.map((g, i) => (vista === 'settimana' || i === oggiIdx) && <CardGiorno key={g.giorno} g={g} i={i} sett={sett} piano={piano} edit={edit} salva={salva} rigenera={() => { const n = rigeneraGiorno(piano, i); setPiano(n); salva(n); }} />)}
    </div>
  );
}
