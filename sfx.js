// Zvuky syntetizované přes Web Audio – žádné soubory, 8bitový styl.
const SFX = (() => {
  let ctx, muted = false;
  try { muted = localStorage.getItem('nahorach-ticho') === '1'; } catch (_) {}
  const ac = () => ctx || (ctx = new (window.AudioContext || window.webkitAudioContext)());

  function tone(f, at, dur, { type = 'square', vol = 0.07, to } = {}) {
    const c = ac(), t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  function noise(at, dur, vol = 0.25, cutoff = 1800) {
    const c = ac(), t = c.currentTime + at, n = Math.floor(c.sampleRate * dur);
    const buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
    s.buffer = buf; f.type = 'lowpass'; f.frequency.value = cutoff; g.gain.value = vol;
    s.connect(f).connect(g).connect(c.destination);
    s.start(t);
  }

  const seq = (notes, step, opts) => notes.forEach((f, i) => f && tone(f, i * step, step * 1.6, opts));

  const sounds = {
    swipe: () => tone(420, 0, 0.09, { to: 760, vol: 0.04 }),
    good: () => seq([523, 784], 0.08),
    bad: () => seq([330, 220], 0.1, { type: 'sawtooth', vol: 0.05 }),
    // cinknutí skla a dvě polknutí
    drink: () => {
      tone(2093, 0, 0.25, { type: 'triangle', vol: 0.09 });
      tone(2637, 0.03, 0.3, { type: 'triangle', vol: 0.07 });
      tone(300, 0.28, 0.09, { type: 'sine', vol: 0.12, to: 180 });
      tone(320, 0.42, 0.09, { type: 'sine', vol: 0.12, to: 190 });
    },
    // křup: suché prasknutí, dozvuk a smutný sešup
    krup: () => {
      noise(0, 0.07, 0.5, 5000);
      noise(0.09, 0.3, 0.35, 900);
      tone(160, 0, 0.3, { vol: 0.12, to: 45 });
      seq([392, 370, 349, 330], 0.16, { type: 'triangle', vol: 0.07 });
    },
    // pád: hvízdnutí dolů a žuchnutí do sněhu
    fall: () => {
      tone(1200, 0, 0.75, { type: 'sine', vol: 0.1, to: 180 });
      noise(0.62, 0.25, 0.3, 700);
    },
    tick: () => tone(1320, 0, 0.06, { type: 'triangle', vol: 0.06 }),
    tock: () => tone(196, 0, 0.09, { vol: 0.05, to: 130 }),
    phase: () => seq([659, 880], 0.07, { type: 'triangle', vol: 0.07 }),
    day: () => seq([392, 523, 659, 784], 0.09, { type: 'triangle', vol: 0.08 }),
    win: () => seq([523, 659, 784, 0, 784, 1047], 0.11),
    lose: () => seq([392, 330, 262, 196], 0.2, { type: 'sawtooth', vol: 0.05 }),
  };

  return {
    get muted() { return muted; },
    play(name) {
      if (muted) return;
      try { ac().resume(); sounds[name](); } catch (_) { /* bez zvuku se hraje dál */ }
    },
    toggle() {
      muted = !muted;
      try { localStorage.setItem('nahorach-ticho', muted ? '1' : '0'); } catch (_) {}
      return muted;
    },
  };
})();
