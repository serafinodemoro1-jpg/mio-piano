export function controllaExtra(t: string, tipo: string): string | null {
  if (tipo === 'colazione') {
    const haCarbo = /pan|fett|cereal|aven|gallet|biscott|tort|brioch/.test(t);
    const haProt = /latt|yogurt|kefir|ricott|formagg|hummus|album|uov|bresaol|fesa|prosciutt|affettat/.test(t);
    const haGrass = /noc|mandorl|noccio|pistacch|anacard|sem|chia|lin|zucc|girasol|avocad|crem|hummus|olio/.test(t);
    if (!haCarbo) return '⚠️ Colazione incompleta: manca il carboidrato (pane, fette biscottate o cereali).';
    if (!haProt) return '⚠️ Colazione incompleta: manca la fonte proteica (yogurt, kefir, latte, ricotta, hummus o albumi).';
    if (!haGrass) return '⚠️ Colazione incompleta: aggiungi grassi buoni (noci, mandorle, semi oleosi o crema 100%).';
  }
  if (tipo === 'spuntino' || tipo === 'merenda') {
    const okBase = /frutt|mel|per|banan|uv|aranc|kiw|fragol|pesc|albicocc|yogurt|kefir|centrifug|frullat|lupin|oliv/.test(t);
    const okGrass = /noc|mandorl|noccio|pistacch|sem|chia|lin|zucc|girasol|lupin|oliv/.test(t);
    if (!okBase) return '⚠️ Spuntino fuori piano: usa 1 frutto fresco, yogurt/kefir al naturale oppure lupini/olive.';
    if (/frutt|mel|per|aranc|kiw|fragol|pesc|albicocc/.test(t) && !okGrass && !/yogurt|kefir/.test(t))
      return '⚠️ Abbina alla frutta 2 noci, mandorle o 1 cucchiaino di semi oleosi.';
    if (/biscott|cioccolat|patatin|gelat|crack|tarall|barrett/.test(t))
      return '⚠️ Snack non previsto: sostituisci con frutta + frutta secca oppure yogurt bianco.';
  }
  return null;
}
