(() => {
  const $ = s => document.querySelector(s);
  const NB = ' ';
  // Česká typografie: pevná mezera za jednopísmennými předložkami/spojkami a mezi číslem a jednotkou.
  const typo = s => s
    .replace(/(?<=^|[\s(„])([ksvzouaiKSVZOUAI]) /g, '$1' + NB)
    .replace(/(\d) (?=[\p{L}%])/gu, '$1' + NB);

  // část dne: popisek a pozice na časové ose (0–4)
  const PHASE = {
    den: { t: 'Nový den', i: 0 },
    rano: { t: 'Ráno', i: 0 },
    svah: { t: 'Dopoledne na svahu', ts: 'Dopoledne pod svahem', i: 1 },
    bufet: { t: 'Poledne u bufetu', i: 2 },
    odpo: { t: 'Odpoledne na svahu', ts: 'Odpoledne pod svahem', i: 3 },
    hospoda: { t: 'Večer v hospodě', i: 4 },
    uraz: { t: 'Úraz' },
  };
  // nemocnice: jiné popisky částí dne, datum místo čísla dne, jiné ikony
  const PHASE_NEM = {
    den: { t: 'Nový den', i: 0 },
    rano: { t: 'Ranní vizita', i: 0 },
    svah: { t: 'Dopoledne na pokoji', i: 1 },
    bufet: { t: 'Oběd', i: 2 },
    odpo: { t: 'Odpoledne na pokoji', i: 3 },
    hospoda: { t: 'Noc na oddělení', i: 4 },
  };
  const CH = {
    hory: { tl: ['budik', 'lyze', 'polivka', 'lanovka', 'piva'], ic: { p: 'i_p', h: 'i_h' }, other: 'Zpátky do nemocnice' },
    nem: { tl: ['budik', 'postel', 'polivka', 'telefon', 'mesic'], ic: { p: 'i_nuda', h: 'i_pil' }, other: 'Vrátit se na hory' },
  };
  const nem = () => g.ch === 'nem';
  const dayName = d => (nem() ? `${21 + d}.${NB}12.` : `Den ${d}`);
  const statIcon = s => (CH[g.ch].ic[s] || 'i_' + s);
  const hiBad = s => s === 'h' || (s === 'p' && nem()); // ukazatele, kde víc znamená hůř
  let lastPhase = '';
  // emoji z karet → pixelový obrázek v img/
  const PIC = {
    '🎿': 'lyze', '🏂': 'snowboard', '⛷️': 'bezky', '⏰': 'budik', '🎫': 'permice', '🚿': 'sprcha', '👟': 'bota',
    '💊': 'prasky', '🥐': 'rohlik', '🚡': 'lanovka', '🌫️': 'mlha', '🐍': 'skolka', '🔥': 'ohen', '📸': 'fotak',
    '🖊️': 'fixa', '🛷': 'sane', '☀️': 'slunce', '🚶': 'rozcestnik', '🧤': 'rukavice', '⛄': 'snehulak', '🧣': 'sala',
    '🍺': 'pivo', '🥃': 'panak', '🍲': 'polivka', '🍹': 'koktejl', '🌭': 'parek', '☕': 'hrnek', '🍻': 'piva',
    '🤝': 'sazka', '🎸': 'kytara', '💸': 'penize', '🫐': 'knedliky', '🌙': 'mesic', '🤕': 'sadra', '🃏': 'karty',
    '🚑': 'zachranka', '🩻': 'rentgen', '💥': 'bum', '🌨️': 'snezi', '🏔️': 'hora', '🚗': 'auto', '🧽': 'houba',
    '😴': 'spanek', '👑': 'koruna', '🦴': 'kost',
    '📱': 'telefon', '💉': 'kapacka', '🛏️': 'postel', '🎄': 'stromek', '🎁': 'darek', '🔩': 'sroub', '🌡️': 'teplomer', '👘': 'kosile', '📺': 'televize',
  };
  const src = e => `img/${PIC[e] || 'hora'}.png`;
  const icon = name => `<img class="px" src="img/${name}.png" alt="">`;
  const preload = ['pad', 'fx_plus', 'fx_minus', 'zatka', 'mracek', 'motolice', 'bublina', 'stm_1', 'stm_2', 'stm_3', 'stm_4', 'stm_5', 'stm_6'];
  for (const n of [...Object.values(PIC), ...preload]) new Image().src = `img/${n}.png`; // přednačtení
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const card = $('#card');
  let g, cur, mode, busy = false;

  // ── sníh ──
  const snow = $('#snow');
  for (let i = 0; i < 60; i++) {
    const f = document.createElement('i');
    const size = 3 * (1 + Math.floor(Math.random() * 2));
    f.className = 's';
    f.style.cssText = `left:${Math.random() * 150 - 50}%;width:${size}px;height:${size}px;` +
      `opacity:${0.4 + Math.random() * 0.6};animation-duration:${4 + Math.random() * 6}s;` +
      `animation-delay:${-Math.random() * 10}s`;
    snow.appendChild(f);
  }
  // velké vločky na třetí den
  for (let i = 0; i < 12; i++) {
    const f = document.createElement('i');
    f.className = 'b';
    f.innerHTML = '<b class="spr"></b>';
    f.style.cssText = `left:${Math.random() * 96}%;animation-duration:${9 + Math.random() * 7}s;animation-delay:${-Math.random() * 16}s`;
    snow.appendChild(f);
  }
  // bubliny pro hladinku
  for (let i = 0; i < 10; i++) {
    const f = document.createElement('i');
    f.innerHTML = '<b class="spr"></b>';
    f.style.cssText = `left:${3 + Math.random() * 88}%;animation-duration:${5 + Math.random() * 5}s;animation-delay:${-Math.random() * 10}s`;
    $('#bubbles').appendChild(f);
  }

  function show(id) {
    for (const s of document.querySelectorAll('.screen')) s.classList.toggle('hidden', s.id !== id);
  }

  function setStat(el) {
    const s = el.dataset.s;
    el.querySelector('.bar i').style.width = g[s] + '%';
    el.classList.toggle('warn', hiBad(s) ? g[s] >= 80 : g[s] <= 20);
  }

  // Ukazatele, které se právě mění (hold), počkají, až do nich doletí číslo z karty.
  function renderStats(hold = {}) {
    for (const el of document.querySelectorAll('.stat')) if (!hold[el.dataset.s]) setStat(el);
    document.body.dataset.drunk = g.h >= 75 ? 2 : g.h >= 50 ? 1 : 0;
    const badge = $('#badge');
    badge.classList.toggle('hidden', !g.sadra);
    const ruka = g.flags.oper ? 'sešroubovaná' : g.diag ? 'roztříštěná' : 'nějaká divná';
    // zabliká pokaždé, když se stav ruky změní (diagnóza, operace)
    if (badge.dataset.r !== ruka) { badge.classList.remove('flash'); void badge.offsetWidth; badge.classList.toggle('flash', !!g.diag && !!badge.dataset.r); }
    badge.dataset.r = ruka;
    badge.innerHTML = icon('i_sadra') + ' Levá ruka: ' + ruka;
    document.body.dataset.day = Math.min(g.day, ENGINE.DAYS);
  }

  // Zvýrazní část dne: obloha, slunce/měsíc, časová osa a cinknutí při změně.
  function setPhase() {
    const key = !nem() && cur.ph === 'svah' && g.slot - 1 === 3 ? 'odpo' : cur.ph;
    const ph = (nem() ? PHASE_NEM : PHASE)[key];
    const label = (g.sadra && ph.ts) || ph.t;
    $('#where').textContent = typo(`${dayName(g.day)} · ${label.toLowerCase()}`);
    if (key !== 'uraz') {
      document.body.dataset.ph = key === 'den' ? 'rano' : key;
      document.querySelectorAll('#timeline img').forEach((el, i) => {
        el.classList.toggle('past', i < ph.i);
        el.classList.toggle('now', i === ph.i);
      });
    }
    const id = `${g.day}-${key}`;
    if (id === lastPhase) return;
    lastPhase = id;
    if (!cur.info && key !== 'uraz') SFX.play('phase');
  }

  function resetCard() {
    card.classList.remove('anim', 'in');
    card.style.transform = '';
    card.style.opacity = '';
    card.querySelector('.hint-l').style.opacity = 0;
    card.querySelector('.hint-r').style.opacity = 0;
    void card.offsetWidth;
    card.classList.add('in');
  }

  // Číslo vyletí z karty, po krocích doletí k ukazateli a tam to zajiskří.
  function flyDeltas() {
    [...card.querySelectorAll('.deltas span')].forEach((chip, i) => {
      const s = chip.dataset.s, stat = document.querySelector(`.stat[data-s="${s}"]`);
      const a = chip.getBoundingClientRect(), b = stat.getBoundingClientRect();
      const el = chip.cloneNode(true);
      el.classList.add('flychip');
      document.body.appendChild(el);
      const from = `translate(${a.left}px, ${a.top}px)`;
      const to = `translate(${b.left + b.width / 2 - a.width / 2}px, ${b.top + 2}px)`;
      el.animate([{ transform: from }, { transform: from, offset: 0.25 }, { transform: to }],
        { duration: 620, delay: i * 110, easing: 'steps(12, end)', fill: 'both' });
      // časovač místo onfinish: doletí, i když prohlížeč animaci zrovna nekreslí
      setTimeout(() => {
        el.remove();
        setStat(stat);
        const bad = chip.classList.contains('bad');
        stat.classList.remove('bump', 'up', 'down');
        stat.querySelectorAll('.fx').forEach(x => x.remove());
        void stat.offsetWidth;
        stat.classList.add('bump', bad ? 'down' : 'up');
        stat.insertAdjacentHTML('beforeend', `<i class="spr once fx ${bad ? 'minus' : 'plus'}"></i>`);
        SFX.play(bad ? 'tock' : 'tick');
        setTimeout(() => stat.classList.remove('up', 'down'), 420);
      }, 620 + i * 110);
    });
  }

  // Stmívačka mezi dny: rastr zhoustne, dosedne „Den N“, rastr se rozpustí a vyjde slunce.
  function dayWipe(day, mid) {
    if (calm) { mid(); return SFX.play('day'); }
    const w = $('#wipe'), t = $('#wipeTitle');
    const step = 45, hold = 650;
    busy = true;
    w.className = 'f0';
    for (let i = 1; i <= 7; i++) setTimeout(() => { w.className = 'f' + i; }, i * step);
    setTimeout(() => {
      document.body.classList.add('dawn');
      mid();
      busy = true;
      t.textContent = dayName(day);
      t.classList.remove('hidden');
      t.animate([{ transform: 'translateY(-60vh)' }, { transform: 'translateY(12px)', offset: 0.7 }, { transform: 'none' }],
        { duration: 380, easing: 'steps(8, end)' });
      SFX.play('day');
    }, 8 * step);
    const out = 8 * step + hold;
    setTimeout(() => {
      void $('#sun').offsetWidth;
      document.body.classList.add('rise');
      document.body.classList.remove('dawn');
      setTimeout(() => document.body.classList.remove('rise'), 2100);
    }, out);
    for (let i = 6; i >= 0; i--) setTimeout(() => { w.className = i ? 'f' + i : 'hidden'; }, out + (7 - i) * step);
    // nápis se smrskne do řádku s částí dne
    setTimeout(() => {
      const a = t.getBoundingClientRect(), b = $('#where').getBoundingClientRect();
      const dy = b.top + b.height / 2 - (a.top + a.height / 2);
      t.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${dy}px) scale(.25)`, opacity: 1, offset: 0.9 }, { transform: `translateY(${dy}px) scale(.25)`, opacity: 0 }],
        { duration: 360, easing: 'steps(6, end)', fill: 'forwards' });
      setTimeout(() => { t.classList.add('hidden'); t.getAnimations().forEach(a => a.cancel()); busy = false; }, 360);
    }, out + 7 * step + 120);
  }

  function showCard() {
    cur = ENGINE.nextCard(g);
    if (!cur) return showEnd();
    if (cur.info) return dayWipe(g.day, drawCard);
    drawCard();
  }

  function drawCard() {
    mode = 'card';
    renderStats();
    setPhase();
    card.classList.remove('result');
    $('#pic').src = src(cur.e);
    $('#pic').classList.remove('hidden');
    $('#picAnim').classList.add('hidden');
    card.querySelector('.text').textContent = typo(cur.t);
    card.querySelector('.deltas').innerHTML = '';
    card.querySelector('.hint-l').textContent = typo(cur.L.l);
    card.querySelector('.hint-r').textContent = typo(cur.R.l);
    $('#btnL span').textContent = typo(cur.L.l);
    $('#btnR span').textContent = typo(cur.R.l);
    $('#choices').classList.toggle('hidden', !!cur.info);
    $('#btnNext').classList.toggle('hidden', !cur.info);
    resetCard();
  }

  function act(side) {
    if (cur.info) return showCard();
    const r = ENGINE.choose(g, cur, side);
    mode = 'result';
    renderStats(r.deltas);
    card.classList.add('result');
    $('#pic').src = src(r.fracture ? '💥' : cur.e);
    card.querySelector('.text').textContent = typo(r.text);
    card.querySelector('.deltas').innerHTML = Object.entries(r.deltas).map(([s, d]) => {
      const bad = hiBad(s) ? d > 0 && g[s] >= 60 : d < 0;
      return `<span data-s="${s}" class="${bad ? 'bad' : ''}">${icon(statIcon(s))} ${d > 0 ? '+' : '−'}${Math.abs(d)}</span>`;
    }).join('');
    $('#choices').classList.add('hidden');
    $('#btnNext').classList.remove('hidden');
    resetCard();
    const o = cur[side];
    const sum = Object.entries(r.deltas).reduce((a, [s, d]) => a + (s === 'h' ? 0 : hiBad(s) ? -d : d), 0);
    if (r.fracture) return fall();
    flyDeltas();
    if (o.pivo || o.panak) SFX.play('drink');
    else SFX.play(sum < 0 ? 'bad' : 'good');
  }

  // Pád na prkně: snímky pádu místo obrázku, bílý záblesk a teprve pak KŘUP.
  function fall() {
    const pic = $('#pic'), anim = $('#picAnim');
    busy = true;
    pic.classList.add('hidden');
    anim.classList.remove('hidden', 'spr');
    void anim.offsetWidth;
    anim.classList.add('spr');
    SFX.play('fall');
    setTimeout(() => {
      anim.classList.add('hidden');
      pic.classList.remove('hidden');
      const f = $('#flash');
      f.classList.remove('hidden');
      setTimeout(() => { f.classList.add('hidden'); krup(); flyDeltas(); busy = false; }, 300);
    }, 1050);
  }

  function krup() {
    const k = $('#krup');
    SFX.play('krup');
    k.classList.remove('hidden');
    document.body.classList.add('shake');
    if (navigator.vibrate) navigator.vibrate([80, 40, 250]);
    setTimeout(() => { k.classList.add('hidden'); document.body.classList.remove('shake'); }, 950);
  }

  // Odlet karty do strany a pak akce.
  function fly(side, then) {
    if (busy) return;
    busy = true;
    SFX.play('swipe');
    card.classList.remove('in');
    card.classList.add('anim');
    const dir = side === 'L' ? -1 : 1;
    card.style.transform = `translateX(${dir * 130}%) rotate(${dir * 22}deg)`;
    card.style.opacity = 0;
    setTimeout(() => { busy = false; then(); }, 240);
  }

  const decide = side => fly(side, () => (mode === 'card' ? act(side) : showCard()));

  // ── tažení ──
  let drag = null;
  card.addEventListener('pointerdown', e => {
    if (busy) return;
    drag = { x: e.clientX, dx: 0 };
    card.setPointerCapture(e.pointerId);
    card.classList.remove('anim', 'in');
  });
  card.addEventListener('pointermove', e => {
    if (!drag) return;
    drag.dx = e.clientX - drag.x;
    card.style.transform = `translateX(${drag.dx}px) rotate(${drag.dx / 18}deg)`;
    if (mode === 'card' && !cur.info) {
      const o = Math.min(1, Math.abs(drag.dx) / 70);
      card.querySelector('.hint-l').style.opacity = drag.dx < 0 ? o : 0;
      card.querySelector('.hint-r').style.opacity = drag.dx > 0 ? o : 0;
    }
  });
  const release = () => {
    if (!drag) return;
    const dx = drag.dx;
    drag = null;
    if (Math.abs(dx) > 70) return decide(dx < 0 ? 'L' : 'R');
    card.classList.add('anim');
    card.style.transform = '';
    card.querySelector('.hint-l').style.opacity = 0;
    card.querySelector('.hint-r').style.opacity = 0;
    if (Math.abs(dx) < 6 && (mode === 'result' || cur.info)) decide('R'); // ťuknutí = dál
  };
  card.addEventListener('pointerup', release);
  card.addEventListener('pointercancel', release);

  $('#btnL').onclick = () => decide('L');
  $('#btnR').onclick = () => decide('R');
  $('#btnNext').onclick = () => decide('R');
  document.addEventListener('keydown', e => {
    if ($('#game').classList.contains('hidden')) return;
    if (e.key === 'ArrowLeft') decide('L');
    if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') decide('R');
  });

  // ── konec ──
  function showEnd() {
    const o = g.over;
    $('#endEmoji').src = src(o.e);
    $('#endTitle').textContent = typo(o.title);
    $('#endText').textContent = typo(o.text);
    const lines = nem() ? [
      ['stromek', 'Na Štědrý den doma'],
      ['hrnek', `Nemocničních čajů: ${g.pivo}`],
      ['prasky', `Prášků a vitamínů: ${g.panak}`],
      ['sroub', 'Šroubů v levé ruce: 7'],
    ] : [
      ['hora', o.win ? 'Vydržela jsi všechny 3 dny' : `Skončila jsi ${g.day}. den ze 3`],
      ['i_h', `Pivíček: ${g.pivo}`],
      ['panak', `Malých sladkých: ${g.panak}`],
      ['kost', g.sadra ? 'Zlomených rukou: 1 (levá, roztříštěná)' : 'Zlomených rukou: 0 (zatím)'],
    ];
    $('#endList').innerHTML = lines.map(([i, l], n) => `<li style="--i:${n}">${icon(i)} ${typo(l)}</li>`).join('');
    document.body.dataset.drunk = 0;
    if (nem()) document.body.dataset.ph = 'hospoda'; // propouští se odpoledne, u stromečku je už večer
    $('#end').classList.toggle('lose', !o.win);
    // výhra: prší pivní zátky a vločky
    $('#confetti').innerHTML = !o.win || calm ? '' : Array.from({ length: 28 }, (_, n) =>
      `<i class="${n % 3 ? '' : 'v'}" style="left:${Math.random() * 96}%;--dx:${Math.round(Math.random() * 120 - 60)}px;` +
      `animation-duration:${2.2 + Math.random() * 2}s;animation-delay:${Math.random() * 1.6}s"><b class="spr"></b></i>`).join('');
    show('end');
    SFX.play(o.win ? 'win' : 'lose');
    const run = g;
    lines.forEach((_, n) => setTimeout(() => { if (g === run && !$('#end').classList.contains('hidden')) SFX.play('tick'); }, 500 + n * 400));
    $('#endWho').classList.toggle('hidden', !g.shared);
    $('#btnShare').classList.toggle('hidden', !!g.shared);
    $('#btnAgain').textContent = g.shared ? 'Zkusit to taky' : 'Ještě jednou';
    $('#btnOther').textContent = CH[g.ch].other;
  }

  // Výsledek se dá poslat v odkazu: ?v=důvod.sádra.hladinka.piva.malé.den
  const shareUrl = () => {
    const o = g.over, why = o.win ? 'w' : 'knph'.split('').find(s => (s === 'h' ? g.h >= 100 : g[s] <= 0)) || 'n';
    return `${location.origin}${location.pathname}?v=${[why, g.sadra ? 1 : 0, g.h, g.pivo, g.panak, g.day, g.ch, g.k, g.n, g.p].join('.')}`;
  };
  function showShared(v) {
    const [why, sadra, h, pivo, panak, day, ch, k, n, p] = v.split('.');
    if (!/^[wknph]$/.test(why)) return false;
    const num = (x, max) => Math.max(0, Math.min(max, parseInt(x, 10) || 0));
    // starší odkazy kapitolu nemají → hory
    g = { shared: true, ch: ch === 'nem' ? 'nem' : 'hory', flags: {}, sadra: sadra === '1', h: num(h, 100), k: num(k, 100), n: num(n, 100), p: num(p, 100),
      pivo: num(pivo, 99), panak: num(panak, 99), day: Math.max(1, num(day, ENGINE.DAYS)) };
    setChapter();
    g.over = ENGINE.ending(g, why === 'w' ? 'win' : why);
    if (g.over.win) { document.body.dataset.day = 3; document.body.dataset.ph = 'hospoda'; }
    showEnd();
    return true;
  }

  // Kulisy a ikony podle kapitoly.
  function setChapter() {
    document.body.dataset.ch = g.ch;
    document.querySelectorAll('#timeline img').forEach((el, i) => { el.src = `img/${CH[g.ch].tl[i]}.png`; });
    for (const s of ['p', 'h']) document.querySelector(`.stat[data-s="${s}"] img`).src = `img/${statIcon(s)}.png`;
  }

  function start(ch = 'nem') {
    if (location.search) history.replaceState(null, '', location.pathname);
    g = ENGINE.newGame(Math.random, ch);
    setChapter();
    lastPhase = '';
    document.body.dataset.day = 1;
    document.body.dataset.ph = 'rano';
    dayWipe(1, () => { show('game'); showCard(); });
  }

  const mute = $('#btnMute');
  mute.classList.toggle('off', SFX.muted);
  mute.onclick = () => { mute.classList.toggle('off', SFX.toggle()); SFX.play('good'); };
  $('#btnStart').onclick = () => start();
  $('#btnAgain').onclick = () => start(g.ch);
  $('#btnOther').onclick = () => start(nem() ? 'hory' : 'nem');
  $('#btnShare').onclick = async () => {
    const text = typo(nem() ? `V nemocnici: ${g.over.title}. Čajů ${g.pivo}, prášků ${g.panak}, šroubů 7.`
      : `Na horách: ${g.over.title}. Pivíček ${g.pivo}, malých sladkých ${g.panak}, zlomených rukou ${g.sadra ? 1 : 0}.`);
    const data = { text, url: shareUrl() };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(`${text} ${data.url}`);
        $('#btnShare').textContent = 'Zkopírováno ✓';
      }
    } catch (_) { /* sdílení zrušeno */ }
  };

  const shared = new URLSearchParams(location.search).get('v');
  if (shared && showShared(shared)) { /* výsledek z odkazu */ } else if (location.hash === '#hra') start();
})();
