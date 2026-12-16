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
    merenda: pick(SPU),
    cena: `${pick(CARBO)} + ${p[i * 2 + 1]} + ${pick(VERD)}`,
  }));
}

export function rigeneraDaDomani(attuale: GiornoPiano[]): GiornoPiano[] {
  const oggiIdx = (new Date().getDay() + 6) % 7; // 0 = Lunedì ... 6 = Domenica
  const nuovi = creaSettimana();
  return attuale.map((g, i) => (i > oggiIdx ? nuovi[i] : g));
}
