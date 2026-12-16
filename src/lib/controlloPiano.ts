import { GiornoPiano } from './datiPiano';
import { controllaExtra } from './controlloExtra';

export function controllaPasto(pasto: string, tipo: string, settimana: GiornoPiano[]): string | null {
  const t = pasto.toLowerCase();
  if (!t.trim()) return '⚠️ Pasto vuoto: inserisci gli alimenti previsti dal piano.';
  if (/fritt|pizz|merendin|alcol|vino|birra|bibit/.test(t))
    return '⚠️ Alimento fuori piano: sostituisci con opzioni semplici previste.';

  const tutto = settimana.map(g => (g.colazione + ' ' + g.pranzo + ' ' + g.cena).toLowerCase()).join(' | ');
  const extra = controllaExtra(t, tipo, tutto);
  if (extra) return extra;

  if (tipo === 'pranzo' || tipo === 'cena') {
    const haCarbo = /past|ris|farr|orz|quino|patat|pan|cous|bulgur|aven|migli|polent|gallet|segale|saracen/.test(t);
    const haVerd = /verdur|insalat|ortagg|zucchin|carot|finocch|pomodor|peperon|spinac|broccol|passat|minestron|crud/.test(t);
    const protTrovate = [
      /pesc|orat|branzin|merluzz|sgombr|alic|sardin|salmon|tonn/.test(t),
      /ceci|lenticch|fagiol|pisell|fave|legum/.test(t),
      /uov|frittat|album/.test(t),
      /poll|tacchin|carn|manz|vitell|maial/.test(t),
      /formagg|ricott|primo sale|feta|mozzarell|parmigian|pecorin/.test(t),
      /bresaol|fesa|prosciutt|affettat|salum/.test(t),
    ].filter(Boolean).length;

    if (protTrovate > 1) return '⚠️ Troppe proteine insieme: togli una fonte proteica e lascia 1 sola proteina.';
    if (protTrovate === 0) return '⚠️ Manca la proteina: aggiungi pesce, legumi, uova, carne o formaggio.';
    if (!haCarbo) return '⚠️ Manca il carboidrato: aggiungi pasta, riso, cereali, patate o pane.';
    if (!haVerd) return '⚠️ Manca la verdura: aggiungi verdura cruda ad inizio pasto o cotta.';
    if (/ceci|lenticch|fagiol|pisell|fave|legum/.test(t) && !/limon|pomodor|peperon|aranc|vitamina c/.test(t))
      return '⚠️ Con i legumi aggiungi una fonte di vitamina C (limone, pomodoro o peperoni).';
  }
  return null;
}

