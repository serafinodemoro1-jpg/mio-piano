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
  const valide = PROT.filter(p => {
    if (/manzo/.test(p) && (altri.match(/manzo|vitell|maial|rossa/g)?.length || 0) >= 1) return false;
    if (/bresaola|fesa/.test(p) && (altri.match(/bresaola|fesa|prosciutt|affettat/g)?.length || 0) >= 2) return false;
    if (/ricotta|formaggio/.test(p) && (altri.match(/ricotta|formagg|primo sale|feta|mozzarell/g)?.length || 0) >= 3) return false;
    if (/tonno|sgombro/.test(p) && (altri.match(/tonno|sgombro/g)?.length || 0) >= 2) return false;
    return true;
  }).sort(() => Math.random() - 0.5);

  return attuale.map((g, i) => i !== idx ? g : {
    giorno: g.giorno, colazione: pick(COL), spuntino: pick(SPU),
    pranzo: `${pick(CARBO)} + ${valide[0]} + ${pick(VERD)}`,
    merenda: pick(SPU), cena: `${pick(CARBO)} + ${valide[1] || valide[0]} + ${pick(VERD)}`,
  });
}
