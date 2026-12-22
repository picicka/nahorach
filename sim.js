// Rychlá kontrola vyváženosti: node sim.js
const { newGame, nextCard, choose } = require('./engine.js');

function play(strategy) {
  const g = newGame();
  let c, cards = 0;
  while ((c = nextCard(g))) { choose(g, c, strategy(c, g)); cards++; }
  return { g, cards };
}

const strategies = {
  'náhodně': () => (Math.random() < 0.5 ? 'L' : 'R'),
  'vždy doleva': () => 'L',
  'vždy doprava': () => 'R',
  'snowboard nikdy': c => (c.R.snb ? 'L' : c.L.snb ? 'R' : Math.random() < 0.5 ? 'L' : 'R'),
};

// nemocnice: každá hra musí skončit doma (win) a každý slot musí mít kartu
{
  const N = 20000, out = {};
  let maxH = 0, full = 0;
  for (let i = 0; i < N; i++) {
    const g = newGame(Math.random, 'nem');
    let c, cards = 0;
    while ((c = nextCard(g))) { choose(g, c, Math.random() < 0.5 ? 'L' : 'R'); cards++; }
    maxH = Math.max(maxH, g.h); full += g.h >= 100;
    console.assert(g.over.win && cards === 22, 'nemocnice: špatný konec nebo počet karet', cards);
    out[g.over.title] = (out[g.over.title] || 0) + 1;
  }
  console.log(`\nnemocnice, náhodně (oblbováky nejvýš ${maxH}, na 100 skončilo ${(100 * full / N).toFixed(1)} %):`);
  for (const [t, n] of Object.entries(out).sort((a, b) => b[1] - a[1]))
    console.log(`  ${(100 * n / N).toFixed(1).padStart(5)} %  ${t}`);
}

for (const [name, s] of Object.entries(strategies)) {
  const N = 20000, out = {};
  let sadra = 0, cards = 0;
  for (let i = 0; i < N; i++) {
    const r = play(s);
    out[r.g.over.title] = (out[r.g.over.title] || 0) + 1;
    sadra += r.g.sadra; cards += r.cards;
  }
  console.log(`\n${name}: sádra ${(100 * sadra / N).toFixed(0)} %, karet ${(cards / N).toFixed(1)}`);
  for (const [t, n] of Object.entries(out).sort((a, b) => b[1] - a[1]))
    console.log(`  ${(100 * n / N).toFixed(1).padStart(5)} %  ${t}`);
}
