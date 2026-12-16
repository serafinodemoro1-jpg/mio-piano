export type GiornoPiano = {
  giorno: string; colazione: string; spuntino: string;
  pranzo: string; merenda: string; cena: string;
};

export const GIORNI = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'];
const COL = ['Tè verde + Pane + ricotta + crema mandorle', 'Orzo + Yogurt greco + avena + 2 noci', 'Tisana + Fette biscottate + kefir + mandorle', 'Latte/veg + Pane integrale + ricotta + semi chia', 'Caffè + Kefir bianco + cereali + crema nocciole 100%', 'Acqua e limone + Pane segale + hummus + pomodorini', 'Tè + Albume strapazzato + pane + 1/4 avocado'];
const SPU = ['1 frutto fresco + 2 noci', 'Yogurt bianco/greco + 1 cucchiaino semi zucca', '1 frutto fresco + 5 mandorle', 'Kefir bianco + semi lino', 'Lupini (<130g) o olive'];
const CARBO = ['Pasta grani antichi', 'Riso integrale', 'Farro/orzo', 'Quinoa', 'Patate', 'Pane integrale'];
const VERD = ['verdura cruda inizio pasto', 'verdure vapore', 'verdure forno', 'passato verdure'];
const PROT = ['Pesce fresco forno', 'Pesce azzurro', 'Ceci + limone', 'Lenticchie + peperoni', '2 Uova sode', 'Frittata 2 uova', 'Pollo/tacchino piastra', 'Carne bianca erbe', 'Tagliata manzo (max 1)', 'Ricotta/primo sale', 'Formaggio stagionato', 'Tonno/sgombro sgocciolato', 'Bresaola/fesa tacchino', 'Salmone selvaggio'];

const pick = (a: string[]) => a[Math.floor(Math.random() * a.length)];

export function labelGiorno(lunediISO: string, i: number): string {
  const d = new Date(lunediISO + 'T12:00:00');
  d.setDate(d.getDate() + i);
  return `${GIORNI[i]} ${d.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' })}`;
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
  const valide = PROT.filter(p => !(/manzo/.test(p) && (altri.match(/manzo|vitell|maial/g)?.length || 0) >= 1) && !(/bresaola|fesa/.test(p) && (altri.match(/bresaola|fesa|prosciutt/g)?.length || 0) >= 2)).sort(() => Math.random() - 0.5);
  return attuale.map((g, i) => i !== idx ? g : { giorno: g.giorno, colazione: pick(COL), spuntino: pick(SPU), pranzo: `${pick(CARBO)} + ${valide[0]} + ${pick(VERD)}`, merenda: pick(SPU), cena: `${pick(CARBO)} + ${valide[1] || valide[0]} + ${pick(VERD)}` });
}
