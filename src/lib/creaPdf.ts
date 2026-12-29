import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { GiornoPiano, labelGiorno } from './datiPiano';

export async function condividiPdf(piano: GiornoPiano[], sett: string) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const c = (v: string) => (v.trim().toLowerCase() === 'pasto libero' ? 'X' : v);
  const body = piano.map((g, i) => [
    `GIORNO\n${labelGiorno(sett, i)}`, c(g.colazione), c(g.spuntino), c(g.pranzo), c(g.merenda), c(g.cena),
  ]);

  autoTable(doc, {
    head: [['', 'COLAZIONE', 'SPUNTINO', 'PRANZO', 'MERENDA', 'CENA']],
    body,
    theme: 'grid',
    styles: { lineColor: 0, lineWidth: 0.4, textColor: 0, fontSize: 9, valign: 'middle' },
    headStyles: { fillColor: 255, textColor: 0, fontStyle: 'bold' },
    didParseCell: (d) => { if (d.cell.text[0] === 'X') { d.cell.styles.halign = 'center'; d.cell.styles.fontStyle = 'bold'; d.cell.styles.fontSize = 13; } },
  });

  const file = new File([doc.output('blob')], `Piano_Alimentare_${sett}.pdf`, { type: 'application/pdf' });
  if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: 'Piano Alimentare' });
  else doc.save(`Piano_Alimentare_${sett}.pdf`);
}
