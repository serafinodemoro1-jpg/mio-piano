import { GiornoPiano } from './datiPiano';
import { controllaExtra } from './controlloExtra';

export function controllaPasto(pasto: string, tipo: string, settimana: GiornoPiano[]): string | null {
  const t = pasto.toLowerCase().trim();
  if (!t) return '⚠️ Pasto vuoto: scrivi cosa mangi.';
  if (t === 'pasto libero') return null;
  if (/fritt[oai]|frittur|pizz|merendin|alcol|vino|birra|bibit/.test(t))
    return '⚠️ Alimento fuori piano: se è il tuo pasto libero scrivi "pasto libero".';
  const extra = controllaExtra(t, tipo);
  if (extra) return extra;

  if (tipo === 'pranzo' || tipo === 'cena') {
    const senzaFesa = t.replace(/fesa(\s+di)?\s+tacchino/g, '');
    const haCarbo = /past|ris|farr|orz|quino|patat|pan|cous|bulgur|aven|migli|polent|gallet|segale|saracen/.test(t);
    const haVerd = /verdur|insalat|ortagg|zucchin|carot|finocch|pomodor|peperon|spinac|broccol|passat|minestron|crud/.test(t);
    const p = [/pesc|orat|branzin|merluzz|sgombr|alic|sardin|salmon|tonn/.test(t), /ceci|lenticch|fagiol|pisell|fave|legum/.test(t), /uov|frittat|album/.test(t), /poll|tacchin|carn|manz|vitell|maial/.test(senzaFesa), /formagg|ricott|primo sale|feta|mozzarell|parmigian|pecorin/.test(t), /bresaol|fesa|prosciutt|affettat|salum/.test(t)].filter(Boolean).length;
    if (p > 1) return '⚠️ Troppe proteine insieme: togli una fonte proteica e lascia 1 sola proteina.';
    if (p === 0) return '⚠️ Manca la proteina: aggiungi pesce, legumi, uova, carne o formaggio.';
    if (!haCarbo) return '⚠️ Manca il carboidrato: aggiungi pasta, riso, cereali, patate o pane.';
    if (!haVerd) return '⚠️ Manca la verdura: aggiungi verdura cruda inizio pasto o cotta.';
    if (/ceci|lenticch|fagiol|pisell|fave|legum/.test(t) && !/limon|pomodor|peperon|aranc|vitamina c/.test(t)) return '⚠️ Aggiungi vitamina C ai legumi (limone, pomodoro o peperoni).';
  }
  const all = settimana.map(g => (g.colazione + ' ' + g.pranzo + ' ' + g.cena).toLowerCase()).join(' ');
  const nCarn = (all.replace(/fesa(\s+di)?\s+tacchino/g, '').match(/poll|tacchin|carn|manz|vitell|maial/g) || []).length;
  if (/manzo|vitell|maial|rossa/.test(t) && (all.match(/manzo|vitell|maial|rossa/g) || []).length > 1) return '⚠️ Troppa carne rossa (max 1/settimana).';
  if (/poll|tacchin|carn|manz|vitell|maial/.test(t.replace(/fesa(\s+di)?\s+tacchino/g, '')) && nCarn > 3) return '⚠️ Troppa carne nella settimana (max 3 volte).';
  if (/bresaol|fesa|prosciutt|affettat|salum/.test(t) && (all.match(/bresaol|fesa|prosciutt|affettat|salum/g) || []).length > 2) return '⚠️ Troppi affettati (max 2/settimana inclusa colazione).';
  if (/formagg|ricott|primo sale|feta|mozzarell|parmigian|pecorin/.test(t) && (all.match(/formagg|ricott|primo sale|feta|mozzarell|parmigian|pecorin/g) || []).length > 3) return '⚠️ Troppi formaggi (max 3/settimana).';
  return null;
}

export function bilancioSettimana(settimana: GiornoPiano[]): string[] {
  const all = settimana.map(g => (g.pranzo + ' ' + g.cena).toLowerCase()).join(' ');
  const avvisi: string[] = [];
  if ((all.match(/pesc|orat|branzin|merluzz|sgombr|alic|sardin|salmon|tonn/g) || []).length < 2) avvisi.push('🐟 Poco pesce: inseriscilo almeno 2 volte a settimana.');
  if ((all.match(/ceci|lenticch|fagiol|pisell|fave|legum|quino/g) || []).length < 2) avvisi.push('🫘 Pochi legumi/quinoa: inseriscili 2-3 volte a settimana.');
  return avvisi;
}
