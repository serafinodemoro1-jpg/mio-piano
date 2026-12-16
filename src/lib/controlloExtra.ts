export function controllaExtra(t: string, tipo: string, tutto: string): string | null {
  if (tipo === 'colazione') {
    if (!/pan|fett|cereal|aven|gallet|biscott|tort|brioch/.test(t)) return '⚠️ Manca il carboidrato (pane, fette o cereali).';
    if (!/latt|yogurt|kefir|ricott|formagg|hummus|album|uov|bresaol|fesa|prosciutt|affettat/.test(t)) return '⚠️ Manca la proteina (yogurt, kefir, latte, ricotta, hummus o albumi).';
    if (!/noc|mandorl|noccio|pistacch|anacard|sem|chia|lin|zucc|girasol|avocad|crem/.test(t)) return '⚠️ Aggiungi grassi buoni (noci, mandorle, semi oleosi o crema 100%).';
  }
  if (tipo === 'spuntino' || tipo === 'merenda') {
    const okBase = /frutt|mel|per|banan|uv|aranc|kiw|fragol|pesc|albicocc|yogurt|kefir|centrifug|frullat|lupin|oliv/.test(t);
    const okGrass = /noc|mandorl|noccio|pistacch|sem|chia|lin|zucc|girasol|lupin|oliv/.test(t);
    if (!okBase) return '⚠️ Spuntino fuori piano: usa frutto fresco, yogurt/kefir o lupini/olive.';
    if (/frutt|mel|per|aranc|kiw|fragol|pesc|albicocc/.test(t) && !okGrass && !/yogurt|kefir/.test(t))
      return '⚠️ Abbina alla frutta 2 noci, mandorle o semi oleosi.';
    if (/biscott|cioccolat|patatin|gelat|crack|tarall|barrett/.test(t))
      return '⚠️ Snack non previsto: sostituisci con frutta + frutta secca o yogurt.';
  }
  const conta = (rx: RegExp) => (tutto.match(rx) || []).length;
  if (/manz|vitell|maial|rossa/.test(t) && conta(/manz|vitell|maial|rossa/g) > 1)
    return '⚠️ Limite carne rossa superato (max 1/settimana): sostituisci con pesce, legumi o uova.';
  if (/poll|tacchin|carn|manz|vitell|maial/.test(t) && conta(/poll|tacchin|carn|manz|vitell|maial/g) > 3)
    return '⚠️ Limite carne totale superato (max 2-3/settimana): preferisci pesce o legumi.';
  if (/bresaol|fesa|prosciutt|affettat|salum/.test(t) && conta(/bresaol|fesa|prosciutt|affettat|salum/g) > 2)
    return '⚠️ Limite affettati superato (max 2/settimana inclusa colazione).';
  if (/formagg|ricott|primo sale|feta|mozzarell|parmigian|pecorin/.test(t) && conta(/formagg|ricott|primo sale|feta|mozzarell|parmigian|pecorin/g) > 3)
    return '⚠️ Limite formaggi superato (max 2-3/settimana): sostituisci con pesce, uova o legumi.';
  if (/tonn|sgombr/.test(t) && conta(/tonn|sgombr/g) > 2)
    return '⚠️ Limite tonno/sgombro in scatola superato (max 2/settimana): scegli pesce fresco o legumi.';
  if (/salmon/.test(t) && conta(/salmon/g) > 1)
    return '⚠️ Salmone selvaggio previsto solo occasionalmente (max 1/settimana): varia fonte proteica.';
  return null;
}

