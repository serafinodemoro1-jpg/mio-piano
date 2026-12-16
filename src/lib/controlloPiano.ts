import { GiornoPiano } from './datiPiano';

export function controllaPasto(pasto: string, tipo: string, settimana: GiornoPiano[]): string | null {
  const t = pasto.toLowerCase();
  if (!t.trim()) return '⚠️ Pasto vuoto: inserisci gli alimenti del piano.';
  if (/fritt|dolc|torta|pizz|brioche|merendin|alcol|vino|birra|bibit/.test(t))
    return '⚠️ Alimento fuori piano: sostituisci con opzioni semplici/integrali previste.';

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

    const tutto = settimana.map(g => (g.colazione + ' ' + g.pranzo + ' ' + g.cena).toLowerCase()).join(' ');
    if (/manzo|vitell|maial|rossa/.test(t) && (tutto.match(/manzo|vitell|maial|rossa/g)?.length || 0) > 1)
      return '⚠️ Limite carne rossa superato (max 1/settimana): sostituisci con pesce, legumi o uova.';
    if (/bresaola|fesa|prosciutt|affettat|salum/.test(t) && (tutto.match(/bresaola|fesa|prosciutt|affettat|salum/g)?.length || 0) > 2)
      return '⚠️ Limite affettati superato (max 2/settimana inclusa colazione).';
  }
  if ((tipo === 'spuntino' || tipo === 'merenda') && /biscott|cioccolat|patatin|gelat/.test(t))
    return '⚠️ Spuntino non idoneo: scegli 1 frutto fresco + frutta secca/semi oppure yogurt/kefir.';
  return null;
}
