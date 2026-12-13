(() => {
  const $ = s => document.querySelector(s);
  const NB = ' ';
  // Česká typografie: pevná mezera za jednopísmennými předložkami/spojkami a mezi číslem a jednotkou.
  const typo = s => s
    .replace(/(?<=^|[\s(„])([ksvzouaiKSVZOUAI]) /g, '$1' + NB)
    .replace(/(\d) (?=[\p{L}%])/gu, '$1' + NB);

  const PHASE = { rano: 'ráno', svah: 'na svahu', bufet: 'u bufetu', hospoda: 'večer v hospodě', uraz: 'úraz', den: 'nový den' };
  // emoji z karet → pixelový obrázek v img/
  const PIC = {
    '🎿': 'lyze', '🏂': 'snowboard', '⛷️': 'bezky', '⏰': 'budik', '🎫': 'permice', '🚿': 'sprcha', '👟': 'bota',
    '💊': 'prasky', '🥐': 'rohlik', '🚡': 'lanovka', '🌫️': 'mlha', '🐍': 'skolka', '🔥': 'ohen', '📸': 'fotak',
    '🖊️': 'fixa', '🛷': 'sane', '☀️': 'slunce', '🚶': 'rozcestnik', '🧤': 'rukavice', '⛄': 'snehulak', '🧣': 'sala',
    '🍺': 'pivo', '🥃': 'panak', '🍲': 'polivka', '🍹': 'koktejl', '🌭': 'parek', '☕': 'hrnek', '🍻': 'piva',
    '🤝': 'sazka', '🎸': 'kytara', '💸': 'penize', '🫐': 'knedliky', '🌙': 'mesic', '🤕': 'sadra', '🃏': 'karty',
    '🚑': 'zachranka', '🩻': 'rentgen', '💥': 'bum', '🌨️': 'snezi', '🏔️': 'hora', '🚗': 'auto', '🧽': 'houba',
    '😴': 'spanek', '👑': 'koruna', '🦴': 'kost',
  };
  const src = e => `img/${PIC[e] || 'hora'}.png`;
  const icon = name => `<img class="px" src="img/${name}.png" alt="">`;
  for (const n of Object.values(PIC)) new Image().src = `img/${n}.png`; // přednačtení

  const card = $('#card');
  let g, cur, mode, busy = false;

  // ── sníh ──
  const snow = $('#snow');
  for (let i = 0; i < 45; i++) {
    const f = document.createElement('i');
    const size = 3 * (1 + Math.floor(Math.random() * 2));
    f.style.cssText = `left:${Math.random() * 100 - 5}vw;width:${size}px;height:${size}px;` +
      `opacity:${0.4 + Math.random() * 0.6};animation-duration:${6 + Math.random() * 8}s;` +
      `animation-delay:${-Math.random() * 14}s`;
    snow.appendChild(f);
  }

  function show(id) {
    for (const s of document.querySelectorAll('.screen')) s.classList.toggle('hidden', s.id !== id);
  }

  function renderStats(deltas = {}) {
    for (const el of document.querySelectorAll('.stat')) {
      const s = el.dataset.s;
      el.querySelector('i').style.width = g[s] + '%';
      el.classList.toggle('warn', s === 'h' ? g.h >= 80 : g[s] <= 20);
      if (deltas[s]) {
        el.classList.remove('bump');
        void el.offsetWidth;
        el.classList.add('bump');
      }
    }
    const badge = $('#badge');
    badge.classList.toggle('hidden', !g.sadra);
    badge.innerHTML = icon('i_sadra') + (g.diag ? ' Levá ruka: roztříštěná' : ' Levá ruka: nějaká divná');
    if (!g.diag) badge.classList.remove('flash');
    else if (!badge.classList.contains('flash')) badge.classList.add('flash');
    document.body.className = 'day' + Math.min(g.day, ENGINE.DAYS);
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

  function showCard() {
    cur = ENGINE.nextCard(g);
    if (!cur) return showEnd();
    if (cur.info) SFX.play('day');
    mode = 'card';
    renderStats();
    const ph = cur.ph === 'svah' && g.sadra ? 'pod svahem' : PHASE[cur.ph];
    $('#where').textContent = `Den ${g.day}${NB}·${NB}${ph}`;
    card.classList.remove('result');
    $('#pic').src = src(cur.e);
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
      const bad = s === 'h' ? d > 0 && g.h >= 60 : d < 0;
      return `<span class="${bad ? 'bad' : ''}">${icon('i_' + s)} ${d > 0 ? '+' : '−'}${Math.abs(d)}</span>`;
    }).join('');
    $('#choices').classList.add('hidden');
    $('#btnNext').classList.remove('hidden');
    resetCard();
    const o = cur[side];
    const sum = Object.entries(r.deltas).reduce((a, [s, d]) => a + (s === 'h' ? 0 : d), 0);
    if (r.fracture) krup();
    else if (o.pivo || o.panak) SFX.play('drink');
    else SFX.play(sum < 0 ? 'bad' : 'good');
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
    const lines = [
      ['hora', o.win ? 'Vydržela jsi všechny 3 dny' : `Skončila jsi ${g.day}. den ze 3`],
      ['i_h', `Pivíček: ${g.pivo}`],
      ['panak', `Malých sladkých: ${g.panak}`],
      ['kost', g.sadra ? 'Zlomených rukou: 1 (levá, roztříštěná)' : 'Zlomených rukou: 0 (zatím)'],
    ];
    $('#endList').innerHTML = lines.map(([i, l]) => `<li>${icon(i)} ${typo(l)}</li>`).join('');
    show('end');
    SFX.play(o.win ? 'win' : 'lose');
  }

  function start() {
    g = ENGINE.newGame();
    show('game');
    showCard();
  }

  const mute = $('#btnMute');
  mute.classList.toggle('off', SFX.muted);
  mute.onclick = () => { mute.classList.toggle('off', SFX.toggle()); SFX.play('good'); };
  $('#btnStart').onclick = start;
  $('#btnAgain').onclick = start;
  $('#btnShare').onclick = async () => {
    const text = typo(`Na horách: ${g.over.title}. Pivíček ${g.pivo}, malých sladkých ${g.panak}, zlomených rukou ${g.sadra ? 1 : 0}.`);
    const data = { text, url: location.href.split('#')[0] };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(`${text} ${data.url}`);
        $('#btnShare').textContent = 'Zkopírováno ✓';
      }
    } catch (_) { /* sdílení zrušeno */ }
  };

  if (location.hash === '#hra') start();
})();
