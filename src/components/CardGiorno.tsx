import { GiornoPiano, labelGiorno } from '../lib/datiPiano';
import { controllaPasto } from '../lib/controlloPiano';

const PASTI: [keyof GiornoPiano, string, string][] = [
  ['colazione', '☕ Colazione', '#fef3c7'],
  ['spuntino', '🍎 Spuntino', '#dcfce7'],
  ['pranzo', '🍝 Pranzo', '#dbeafe'],
  ['merenda', '🥜 Merenda', '#fef9c3'],
  ['cena', '🥗 Cena', '#f3e8ff'],
];

export default function CardGiorno({ g, i, sett, piano, edit, salva, rigenera }: any) {
  return (
    <div style={{ background: '#fff', padding: 16, borderRadius: 16, marginBottom: 14, boxShadow: '0 2px 8px rgba(5,150,105,0.08)', border: '1px solid #d1fae5' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h3 style={{ margin: 0, color: '#065f46', fontSize: 18 }}>📅 {labelGiorno(sett, i)}</h3>
        <button onClick={rigenera} style={{ padding: '6px 12px', background: '#ecfdf5', color: '#059669', border: '1px solid #a7f3d0', borderRadius: 8, fontWeight: 600 }}>🔄 Rigenera</button>
      </div>
      {PASTI.map(([k, label, bg]) => {
        const alert = controllaPasto(g[k], k, piano);
        return (
          <div key={k} style={{ marginBottom: 10 }}>
            <span style={{ display: 'inline-block', background: bg, padding: '2px 8px', borderRadius: 6, fontSize: 12, fontWeight: 600, marginBottom: 4 }}>{label}</span>
            <div style={{ display: 'flex', gap: 6 }}>
              <input value={g[k]} onChange={e => edit(i, k, e.target.value)} onBlur={() => salva(piano)} style={{ flex: 1, padding: 8, border: alert ? '2px solid #ef4444' : '1px solid #cbd5e1', borderRadius: 8, fontSize: 14 }} />
              <button onClick={() => edit(i, k, '', true)} style={{ padding: '0 12px', background: '#fee2e2', color: '#dc2626', border: 0, borderRadius: 8, fontWeight: 700 }}>✕</button>
            </div>
            {alert && <div style={{ color: '#dc2626', fontSize: 12, marginTop: 3 }}>{alert}</div>}
          </div>
        );
      })}
    </div>
  );
}
