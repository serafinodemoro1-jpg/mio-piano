export type GiornoPiano = {
  giorno: string; colazione: string; spuntino: string;
  pranzo: string; merenda: string; cena: string;
};

export const GIORNI = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'];
const COL = ['Tè verde + Pane con crema mandorle + 1 frutto', 'Orzo + Yogurt greco + avena + 2 noci', 'Tisana + Fette biscottate integrali + marmellata 0% + mandorle', 'Latte/veg + Pane integrale + ricotta + semi chia', 'Caffè + Kefir bianco + cereali naturali + crema nocciole 100%', 'Acqua e limone + Pane segale + hummus + pomodorini', 'Tè + Albume strapazzato + pane fresco + 1/4 avocado'];
const SPU = ['1 frutto fresco + 2 noci', 'Yogurt bianco/greco + 1 cucchiaino semi zucca', '1 frutto fresco + 5 mandorle', 'Kefir bianco + semi lino', 'Lupini (<130g) o olive'];
const CARBO = ['Pasta grani antichi', 'Riso integrale', 'Farro/orzo', 'Quinoa', 'Patate', 'Pane integrale'];
const VERD = ['verdura cruda inizio pasto', 'verdure vapore', 'verdure forno', 'passato verdure'];
const PROT = ['Pesce fresco forno', 'Pesce azzurro', 'Ceci + limone', 'Lenticchie + peperoni', '2 Uova sode', 'Frittata 2 uova', 'Pollo/tacchino piastra', 'Carne bianca erbe', 'Tagliata manzo (max 1)', 'Ricotta/primo sale', 'Formaggio stagionato', 'Tonno/sgombro sgocciolato', 'Bresaola/fesa tacchino', 'Salmone selvaggio'];

const pick = (a: string[]) => a[Math.floor(Math.random() * a.length)];

export function labelGiorno(i: number): string {
  const d = new Date();
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + i);
  return `${GIORNI[i]} ${d.toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit' })}`;
}

export function creaSettimana(): GiornoPiano[] {
  const p = [...PROT].sort(() => Math.random() - 0.5);
  return GIORNI.map((giorno, i) => ({
    giorno, colazione: COL[i], spuntino: pick(SPU),
    pranzo: `${pick(CARBO)} + ${p[i * 2]} + ${pick(VERD)}`,
    merenda: pick(SPU), cena: `${pick(CARBO)} + ${p[i * 2 + 1]} + ${pick(VERD)}`,
  }));
}

export function rigeneraGiorno(attuale: GiornoPiano[], idx: number): GiornoPiano[] {
  const altri = attuale.filter((_, i) => i !== idx).map(g => (g.colazione + ' ' + g.pranzo + ' ' + g.cena).toLowerCase()).join(' ');
  const valide = PROT.filter(p => !(/manzo/.test(p) && (altri.match(/manzo|vitell|maial|rossa/g)?.length || 0) >= 1) && !(/bresaola|fesa/.test(p) && (altri.match(/bresaola|fesa|prosciutt|affettat/g)?.length || 0) >= 2)).sort(() => Math.random() - 0.5);
  return attuale.map((g, i) => i !== idx ? g : {
    giorno: g.giorno, colazione: pick(COL), spuntino: pick(SPU),
    pranzo: `${pick(CARBO)} + ${valide[0]} + ${pick(VERD)}`,
    merenda: pick(SPU), cena: `${pick(CARBO)} + ${valide[1] || valide[0]} + ${pick(VERD)}`,
  });
}
'use client';
import { useState, useEffect } from 'react';
import { creaSettimana, rigeneraGiorno, labelGiorno, GiornoPiano } from '../lib/datiPiano';
import { controllaPasto } from '../lib/controlloPiano';

export default function Home() {
  const [piano, setPiano] = useState<GiornoPiano[]>([]);
  const [msg, setMsg] = useState('Caricamento...');

  const salva = async (dati: GiornoPiano[]) => {
    setMsg('Salvataggio...');
    await fetch('/api/piano', { method: 'POST', body: JSON.stringify({ pasti: dati }) });
    setMsg('✅ Salvato');
  };

  useEffect(() => {
    fetch('/api/piano').then(r => r.json()).then(d => {
      const iniz = d?.length === 7 ? d : creaSettimana();
      setPiano(iniz); if (!d) salva(iniz); setMsg('Pronto');
    });
  }, []);

  const edit = (i: number, k: keyof GiornoPiano, v: string) =>
    setPiano(piano.map((g, idx) => (idx === i ? { ...g, [k]: v } : g)));

  const wa = () => {
    const t = piano.map((g, i) => '*' + labelGiorno(i).toUpperCase() + '*\n• Col: ' + g.colazione + '\n• Spunt: ' + g.spuntino + '\n• Pranzo: ' + g.pranzo + '\n• Merenda: ' + g.merenda + '\n• Cena: ' + g.cena).join('\n\n');
    window.location.href = 'whatsapp://send?text=' + encodeURIComponent('📅 *PIANO SETTIMANALE*\n\n' + t);
  };

  return (
    <div style={{ maxWidth: 900, margin: 'auto', padding: 16 }}>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16, alignItems: 'center' }}>
        <button onClick={() => { const n = creaSettimana(); setPiano(n); salva(n); }} style={{ padding: '10px 14px', background: '#4f46e5', color: '#fff', border: 0, borderRadius: 8 }}>📅 Nuova settimana</button>
        <button onClick={wa} style={{ padding: '10px 14px', background: '#16a34a', color: '#fff', border: 0, borderRadius: 8 }}>📲 WhatsApp</button>
        <span>{msg}</span>
      </div>
      {piano.map((g, i) => (
        <div key={g.giorno} style={{ background: '#fff', padding: 14, borderRadius: 10, marginBottom: 12, boxShadow: '0 1px 3px #0001' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <h3 style={{ margin: 0, color: '#4f46e5' }}>{labelGiorno(i)}</h3>
            <button onClick={() => { const n = rigeneraGiorno(piano, i); setPiano(n); salva(n); }} style={{ padding: '4px 10px', background: '#eef2ff', color: '#4f46e5', border: '1px solid #c7d2fe', borderRadius: 6, cursor: 'pointer' }}>🔄 Rigenera giorno</button>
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
