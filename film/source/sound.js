// Soundtrack, all synthesised: paper + pencil foley and a light score, timed to the shot list.
// The score stays low and mid-free (no busy melody) to leave room for the voiceover.
window.renderAudio = async function () {
  const SR = 48000, DUR = 45;
  const ac = new OfflineAudioContext(2, SR * DUR, SR);
  const master = ac.createGain(); master.gain.value = 0.9; master.connect(ac.destination);
  const fxBus = ac.createGain(); fxBus.gain.value = 1; fxBus.connect(master);
  const musBus = ac.createGain(); musBus.gain.value = 1; musBus.connect(master);

  // seeded noise so every render is identical
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const noise = ac.createBuffer(1, SR * 3, SR);
  { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = rnd() * 2 - 1; }

  const env = (g, t, a, peak, d, end = 0.0001) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(end, t + a + d); };
  const pan = (node, p) => { const s = ac.createStereoPanner(); s.pan.value = p; node.connect(s); return s; };
  function noiseHit(t, dur, { type = 'bandpass', f = 3000, f2, q = 1, gain = 0.3, a = 0.005, p = 0 } = {}) {
    const src = ac.createBufferSource(); src.buffer = noise;
    const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur); fl.Q.value = q;
    const g = ac.createGain(); env(g, t, a, gain, dur);
    src.connect(fl); fl.connect(g); pan(g, p).connect(fxBus);
    src.start(t, rnd() * 2, dur + 0.1);
  }
  function tone(t, f, dur, { type = 'sine', gain = 0.2, f2, a = 0.004, p = 0, bus = fxBus, lp } = {}) {
    const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    const g = ac.createGain(); env(g, t, a, gain, dur);
    let n = o; if (lp) { const fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = lp; o.connect(fl); n = fl; }
    n.connect(g); pan(g, p).connect(bus);
    o.start(t); o.stop(t + a + dur + 0.05);
  }
  // foley
  const rustle = (t, d = 0.35, gain = 0.12, p = 0) => noiseHit(t, d, { f: 2600, q: 0.7, gain, a: 0.03, p });
  const paperSlap = (t, gain = 0.25, p = 0) => { noiseHit(t, 0.12, { type: 'lowpass', f: 1400, gain, p }); tone(t, 140, 0.12, { f2: 70, gain: gain * 0.6, p }); };
  const pop = (t, gain = 0.18, p = 0, f = 700) => { tone(t, f, 0.09, { f2: f * 0.45, gain, p }); noiseHit(t, 0.03, { f: 4000, gain: gain * 0.5, p }); };
  const tok = (t, gain = 0.25, p = 0) => { tone(t, 900, 0.06, { f2: 500, gain, type: 'triangle', p }); noiseHit(t, 0.02, { f: 5000, gain: gain * 0.4, p }); };
  const whoosh = (t, d, gain = 0.12, f = 500, f2 = 2400, p = 0) => noiseHit(t, d, { f, f2, q: 1.4, gain, a: d * 0.45, p });
  function scribble(t, d, gain = 0.07, p = 0) { // pencil on paper: grainy, stuttering strokes
    for (let x = t; x < t + d; x += 0.07 + rnd() * 0.05) noiseHit(x, 0.06 + rnd() * 0.05, { type: 'highpass', f: 3500 + rnd() * 2000, gain: gain * (0.6 + rnd() * 0.6), a: 0.01, p });
  }
  const step = (t, gain = 0.08, p = 0) => noiseHit(t, 0.05, { type: 'lowpass', f: 900, gain, p });
  const tick = (t, gain = 0.06, p = 0) => noiseHit(t, 0.015, { f: 6000, q: 4, gain, p });
  const boing = (t, gain = 0.1) => tone(t, 220, 0.25, { f2: 520, type: 'triangle', gain });

  // room tone: faint paper hiss under everything
  noiseHit(0, DUR, { type: 'bandpass', f: 1800, q: 0.4, gain: 0.006, a: 0.5 });

  // 1 · street
  rustle(0.05, 0.6, 0.1); tick(0.72, 0.04); rustle(2.75, 0.4, 0.06);
  // 2 · megaphone
  rustle(4.0, 0.3, 0.08, -0.4); whoosh(4.35, 0.45, 0.06, 300, 900, -0.4);
  tone(4.8, 180, 0.55, { type: 'square', gain: 0.05, lp: 900, p: -0.3 }); tone(4.8, 182, 0.55, { type: 'sawtooth', gain: 0.03, lp: 700, p: -0.3 });
  window.WORDS_LAND().forEach((t, i) => paperSlap(t, 0.22 + i * 0.05, 0.2 + i * 0.15));
  rustle(7.4, 0.5, 0.06, -0.4);
  // 3 · scrap website
  for (let i = 0; i < 6; i++) pop(8.5 + 0.1 + i * 0.2 + 0.16, 0.14, 0.3, 500 + i * 40);
  boing(10.3, 0.05); tok(10.95, 0.2, -0.1);
  tone(11.0, 90, 0.5, { type: 'triangle', gain: 0.05 }); // wobble creak
  for (let i = 0; i < 6; i++) { rustle(11.8 + i * 0.07, 0.25, 0.08, 0.3); paperSlap(11.95 + i * 0.08, 0.12, 0.3); }
  // 4 · coins + gust
  whoosh(13.45, 0.3, 0.08, 400, 1600, -0.4);
  for (let i = 0; i < 6; i++) tick(13.6 + i * 0.03, 0.08, -0.3);
  whoosh(14.35, 1.2, 0.2, 250, 1800, 0.4); noiseHit(14.35, 1.3, { type: 'lowpass', f: 400, gain: 0.08, a: 0.5 });
  for (let i = 0; i < 6; i++) tick(15.45 + i * 0.07, 0.1, 0.8);
  tone(16.2, 300, 0.15, { f2: 320, type: 'triangle', gain: 0.04, p: 0.8 }); // dog's happy little huff
  paperSlap(16.4, 0.12, -0.4);
  // 5 · the pencil arrives
  whoosh(17.0, 0.6, 0.07, 800, 2000, 0.5); whoosh(17.85, 0.2, 0.12, 600, 3000, 0);
  tok(18.05, 0.32); scribble(18.55, 1.05, 0.06); whoosh(19.55, 0.45, 0.06, 900, 3000, 0.5);
  // 6 · storefront
  scribble(20.05, 1.65, 0.075, 0.2); pop(21.8, 0.25, 0.2, 420); boing(21.95, 0.07); step(22.45, 0.12);
  // 7 · SEO road
  for (let t = 24.0; t < 25.25; t += 0.24) step(t, 0.05, -0.5);
  scribble(24.2, 0.95, 0.07, 0.1); pop(25.25, 0.2, 0.1, 520); tone(25.7, 1320, 0.6, { gain: 0.05, type: 'sine' });
  for (let t = 26.2; t < 27.5; t += 0.22) step(t, 0.05, 0.3);
  // 8 · AI answer
  pop(27.6, 0.15, -0.5, 600); pop(28.35, 0.18, 0.4, 480);
  for (let t = 28.4; t < 29.2; t += 0.12) tick(t, 0.05, 0.4);
  pop(29.25, 0.22, 0.4, 560); scribble(29.55, 0.65, 0.07, 0.5); tone(30.25, 990, 0.4, { gain: 0.04 });
  // 9 · paper planes
  for (let k = 0; k < 3; k++) { const t0 = 31 + 0.3 + k * 0.55; whoosh(t0, 0.9, 0.07, 600, 2600, -0.4 + k * 0.4); pop(t0 + 0.9, 0.14, 0.2 + k * 0.25, 800); tone(t0 + 0.92, 1046 + k * 130, 0.3, { gain: 0.04 }); }
  // 10 · gears
  for (let i = 0; i < 5; i++) rustle(34.55 + i * 0.12, 0.15, 0.08, -0.2);
  noiseHit(35.4, 0.6, { type: 'bandpass', f: 1200, q: 3, gain: 0.04, a: 0.1, p: 0.5 });
  for (let t = 36.0; t < 37.2; t += 0.09) tick(t, 0.05, 0.4);
  for (let i = 0; i < 5; i++) whoosh(36.15 + i * 0.2, 0.4, 0.05, 700, 2200, 0.6);
  step(36.3, 0.1); step(36.5, 0.1);
  // 11 · queue
  for (let i = 0; i < 5; i++) step(38.15 + i * 0.16, 0.08, -0.6 + i * 0.2);
  boing(40.2, 0.08); step(40.55, 0.12);
  // 12 · end card
  scribble(41.55, 1.0, 0.08); pop(42.7, 0.22, 0, 520);
  // 13 · gag
  tick(43.55, 0.06, -0.6); for (let t = 44.0; t < 45; t += 0.35) whoosh(t, 0.25, 0.05, 1500, 3500, -0.5);
  tick(44.2, 0.06); tick(44.5, 0.06); tone(44.25, 400, 0.2, { f2: 600, type: 'triangle', gain: 0.04, p: 0.6 }); tok(44.75, 0.3, 0.2);

  // ---- score ----
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const pluck = (t, m, gain = 0.035, d = 0.5, p = 0) => { tone(t, mtof(m), d, { type: 'triangle', gain, p, bus: musBus }); tone(t, mtof(m) * 2, d * 0.4, { type: 'sine', gain: gain * 0.25, p, bus: musBus }); };
  const pad = (t, ms, d, gain = 0.018) => ms.forEach((m, i) => tone(t, mtof(m), d, { type: 'sine', gain, a: 0.6, p: (i - 1) * 0.3, bus: musBus }));
  // cold: sparse low notes in A minor, a falling motif after each failure
  [[0.2, 45], [1.7, 52], [3.2, 48], [4.6, 45], [6.1, 52], [9.0, 45], [10.5, 50], [13.2, 45], [14.8, 47]].forEach(([t, m]) => pluck(t, m, 0.04, 1.3));
  for (const t0 of [7.0, 12.1, 16.3]) [69, 67, 64].forEach((m, i) => pluck(t0 + i * 0.22, m, 0.03, 0.6));
  // warm: a bright ukulele-ish arpeggio once the pencil arrives (C – Am – F – G), 100 bpm
  const chords = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]];
  const beat = 0.6;
  let k = 0;
  for (let t = 18.6; t < 41.4; t += beat * 4, k++) {
    const c = chords[k % 4];
    pluck(t, c[0] - 12, 0.05, 1.4);
    [0, 1, 2, 3, 2, 1, 2, 3].forEach((n, i) => pluck(t + i * beat / 2, c[n], 0.022, 0.35, i % 2 ? 0.25 : -0.25));
  }
  pad(41.5, [48, 60, 64, 67, 72], 3.4, 0.02); pluck(42.7, 84, 0.03, 0.8); pluck(44.75, 79, 0.025, 0.8);

  const buf = await ac.startRendering();
  // 16-bit stereo WAV → base64
  const L = buf.getChannelData(0), R = buf.getChannelData(1), n = L.length;
  const out = new DataView(new ArrayBuffer(44 + n * 4));
  const str = (o, s) => [...s].forEach((c, i) => out.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF'); out.setUint32(4, 36 + n * 4, true); str(8, 'WAVE'); str(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 2, true);
  out.setUint32(24, SR, true); out.setUint32(28, SR * 4, true); out.setUint16(32, 4, true); out.setUint16(34, 16, true); str(36, 'data'); out.setUint32(40, n * 4, true);
  for (let i = 0; i < n; i++) { out.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); out.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true); }
  const bytes = new Uint8Array(out.buffer);
  let bin = ''; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
};
