import { GiornoPiano, labelGiorno } from '../lib/datiPiano';

export default function FoglioPDF({ piano, sett, onClose }: { piano: GiornoPiano[]; sett: string; onClose: () => void }) {
  const cella = (v: string) => (v.trim().toLowerCase() === 'pasto libero' ? 'X' : v);
  const promemoria = () => {
    const ics = 'BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:Invia Foglio Alimentare alla Nutrizionista\nDTSTART:20261227T233000\nRRULE:FREQ=WEEKLY;BYDAY=SU\nEND:VEVENT\nEND:VCALENDAR';
    window.open('data:text/calendar;charset=utf8,' + encodeURIComponent(ics));
  };

  return (
    <div style={{ background: '#fff', padding: 16, borderRadius: 12 }}>
      <style>{`@media print { .no-print { display: none !important; } body { background: #fff !important; } }`}</style>
      <div className="no-print" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        <button onClick={() => window.print()} style={{ padding: '10px 14px', background: '#059669', color: '#fff', border: 0, borderRadius: 8, fontWeight: 600 }}>📄 Salva / Condividi PDF</button>
        <button onClick={promemoria} style={{ padding: '10px 14px', background: '#0284c7', color: '#fff', border: 0, borderRadius: 8 }}>⏰ Promemoria Dom 23:30</button>
        <button onClick={onClose} style={{ padding: '10px 14px', background: '#e2e8f0', border: 0, borderRadius: 8 }}>← Torna indietro</button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, color: '#000' }}>
        <thead><tr>{['', 'COLAZIONE', 'SPUNTINO', 'PRANZO', 'MERENDA', 'CENA'].map(h => <th key={h} style={{ border: '1.5px solid #000', padding: 8, textAlign: 'left', fontWeight: 700 }}>{h}</th>)}</tr></thead>
        <tbody>
          {piano.map((g, i) => (
            <tr key={g.giorno}>
              <td style={{ border: '1.5px solid #000', padding: 8, fontWeight: 700, width: 110 }}>GIORNO<br />{labelGiorno(sett, i)}</td>
              {(['colazione', 'spuntino', 'pranzo', 'merenda', 'cena'] as const).map(k => (
                <td key={k} style={{ border: '1.5px solid #000', padding: 8, textAlign: cella(g[k]) === 'X' ? 'center' : 'left', fontWeight: cella(g[k]) === 'X' ? 700 : 400, fontSize: cella(g[k]) === 'X' ? 16 : 12 }}>{cella(g[k])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
