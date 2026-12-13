// Herní logika bez DOM – dá se pustit i v Node (viz sim.js).
const DATA = typeof module !== 'undefined' ? require('./cards.js') : { CARDS, SPECIAL, SNB_TEXT, DAY_INTRO };

const DAYS = 3;
const SLOTS = ['rano', 'svah', 'bufet', 'svah', 'hospoda'];
const STATS = ['k', 'n', 'p', 'h'];
const clamp = v => Math.max(0, Math.min(100, v));
const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];
const hasSnb = c => !!(c.L.snb || c.R.snb);

function newGame(rng = Math.random) {
  return {
    rng, k: 60, n: 60, p: 85, h: 20,
    day: 1, slot: 0, sadra: false, snbToday: false,
    used: new Set(), queue: [], flags: {},
    pivo: 0, panak: 0, over: null,
  };
}

function fits(c, g) {
  if (c.w === 'ok' && g.sadra) return false;
  if (c.w === 'sadra' && !g.sadra) return false;
  if (c.maxDay && g.day > c.maxDay) return false;
  return true;
}

// Vrátí další kartu, nebo null (pak je v g.over konec hry).
function nextCard(g) {
  if (g.over) return null;
  if (g.queue.length) return g.queue.shift();

  if (g.slot >= SLOTS.length) {
    g.day++;
    g.slot = 0;
    g.snbToday = false;
    if (g.day > DAYS) { g.over = ending(g, 'win'); return null; }
    g.h = clamp(g.h - 10);   // vyspal ses
    g.k = clamp(g.k + 10);
    const text = DATA.DAY_INTRO[g.day][g.sadra ? 'sadra' : 'ok'];
    return { id: 'den' + g.day, ph: 'den', e: g.day === 2 ? '☀️' : '🌨️', t: text, info: true,
             L: { l: 'Jdeme na to' }, R: { l: 'Jdeme na to' } };
  }

  const slotIdx = g.slot++;
  const ph = SLOTS[slotIdx];

  if (ph === 'rano' && g.flags.sazka && !g.sadra) {
    g.flags.sazka = false;
    g.snbToday = true;
    return DATA.SPECIAL.sazka;
  }

  let pool = DATA.CARDS.filter(c => c.ph === ph && !g.used.has(c.id) && fits(c, g));
  if (!g.sadra && slotIdx === 3 && !g.snbToday) {
    // každý den aspoň jedno pokušení
    const s = pool.filter(hasSnb);
    if (s.length) pool = s;
  } else if (g.sadra) {
    const s = pool.filter(c => c.w === 'sadra');
    if (s.length && g.rng() < 0.6) pool = s;
  }
  const c = pick(pool, g.rng);
  g.used.add(c.id);
  if (hasSnb(c)) g.snbToday = true;
  return c;
}

// Provede volbu ('L' | 'R'). Vrátí { text, deltas, fracture }.
function choose(g, card, side) {
  const o = card[side];
  const before = { k: g.k, n: g.n, p: g.p, h: g.h };
  // tH = varianta textu, když už má hrdinka upito (hladinka 50+)
  let text = (g.h >= 50 && o.tH) || o.t || '';
  let fracture = false;

  if (o.snb) {
    fracture = true;
    g.sadra = true;
    g.flags.sazka = false;
    g.k = Math.max(10, g.k - 25);
    g.n = Math.max(10, g.n - 15);
    text = pick(DATA.SNB_TEXT, g.rng);
    g.queue.push(DATA.SPECIAL.f1, DATA.SPECIAL.f2);
  } else {
    for (const s of STATS) if (o[s]) g[s] = clamp(g[s] + o[s]);
  }
  if (card.id === 'f2') g.diag = true; // diagnóza padne až po rentgenu
  g.pivo += o.pivo || 0;
  g.panak += o.panak || 0;
  if (o.flag) g.flags[o.flag] = true;

  const deltas = {};
  for (const s of STATS) if (g[s] !== before[s]) deltas[s] = g[s] - before[s];

  if (g.k <= 0) g.over = ending(g, 'k');
  else if (g.n <= 0) g.over = ending(g, 'n');
  else if (g.p <= 0) g.over = ending(g, 'p');
  else if (g.h >= 100) g.over = ending(g, 'h');
  // poslední karta musí dát najevo, proč hra končí
  if (g.over) text += ' ' + LAST[g.k <= 0 ? 'k' : g.n <= 0 ? 'n' : g.p <= 0 ? 'p' : 'h'];

  return { text, deltas, fracture };
}

const LAST = {
  k: 'A v tu chvíli ti došly síly úplně.',
  n: 'Tohle byla poslední kapka. Nálada je pryč.',
  p: 'V peněžence zbyl jen účet z bufetu.',
  h: 'A tohle už bylo o jedno víc, než bylo zdrávo.',
};

function ending(g, why) {
  const E = {
    k: { e: '🛷', title: 'Svezli tě v saních',
         text: 'Tělo řeklo dost. Horská služba tě odvezla dolů v saních a upřímně – byla to nejlepší jízda celé dovolené.' },
    n: { e: '🚗', title: 'Odjezd domů',
         text: 'Nálada na nule. Balíš kufr a odjíždíš. V Praze je břečka, plus čtyři a v práci se ptají, jaké byly hory.' },
    p: { e: '🧽', title: 'Došly prachy',
         text: 'Peněženka je prázdná. Do konce pobytu myješ na chatě půllitry. Aspoň je vidíš zblízka.' },
    h: { e: '😴', title: 'Usnula jsi v lyžárně',
         text: 'Hladinka přetekla. Našli tě ráno v lyžárně, jak objímáš cizí lyžáky a říkáš jim Maty.' },
  };
  if (why !== 'win') return { ...E[why], win: false };
  if (g.sadra && g.h >= 50) return { win: true, e: '👑', title: 'Královna après-ski se sádrou',
    text: 'Levá ruka v sádře, pravá na půllitru. Sněžilo, svítilo, teklo. Takhle vypadá dokonalá dovolená s jednou končetinou mimo provoz.' };
  if (g.sadra) return { win: true, e: '🦴', title: 'Jednoruká horalka',
    text: 'Roztříštěná zlomenina levé ruky, ale jinak se vracíš celá. Na snowboard už nikdy. Tedy do příští zimy.' };
  if (g.pivo + g.panak >= 6) return { win: true, e: '🍻', title: 'Obě ruce na půllitru',
    text: 'Snowboardu ses vyhnula a obě ruce využila naplno. Lyže viděly sníh, játra viděla všechno.' };
  return { win: true, e: '🏔️', title: 'Obě ruce celé',
    text: 'Snowboardu ses vyhnula. Rozumné. Trochu nudné, ale rozumné. Ortoped ti posílá pohled.' };
}

const ENGINE = { newGame, nextCard, choose, ending, DAYS, SLOTS };
if (typeof module !== 'undefined') module.exports = ENGINE;
