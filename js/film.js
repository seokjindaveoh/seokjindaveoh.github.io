/* About opens with one film in five scenes. One scroll (wheel, swipe, key, arrow button) plays it to the next scene and stops there (12/16 user decision).
   weaver -> network -> weaver at the loom -> crossbar, a gold thread weaving through it -> one bead turns out to be atoms and opens into a memristor -> the page scrolls on as usual.
   While a scene rests, signals keep running: drawn here over the resting frame, or (crossbar, memristor) as rendered loops. */
(() => {
  /* 12/17 user (Samsung Internet, dark mode): that browser recolours words by itself and leaves pictures alone, so words over a picture are drawn into the picture.
   The page lays the words out as before (they stay in the page for readers and search); inkOf reads where each word sits, paint draws it there */
const inkOf = (() => { const memo = new WeakMap; let fv = 0; try { document.fonts.addEventListener('loadingdone', () => fv++); } catch {}
  return el => { const key = el.textContent + '|' + innerWidth + '|' + el.offsetWidth + '|' + fv; let m = memo.get(el); if (m && m.key === key) return m.w; const R = document.createRange(), b = el.getBoundingClientRect(), w = [], tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = tw.nextNode())) { const cs = getComputedStyle(n.parentElement); if (cs.display === 'none') continue; const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, re = /\S+/g; let k;
      while ((k = re.exec(n.data))) { R.setStart(n, k.index); R.setEnd(n, k.index + k[0].length); const r = R.getClientRects()[0]; if (r && r.width) w.push({ t: cs.textTransform === 'uppercase' ? k[0].toUpperCase() : k[0], x: r.left - b.left, y: r.top - b.top, h: r.height, font, color: cs.color, ls: cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing }); } }
    memo.set(el, { key, w }); return w; }; })();
const paint = (c, el, x, y, a) => { c.textBaseline = 'alphabetic'; c.textAlign = 'left'; for (const q of inkOf(el)) { c.font = q.font; if ('letterSpacing' in c) c.letterSpacing = q.ls; const m = c.measureText(q.t), fa = m.fontBoundingBoxAscent ?? m.actualBoundingBoxAscent, fd = m.fontBoundingBoxDescent ?? m.actualBoundingBoxDescent; c.globalAlpha = a; c.fillStyle = q.color; c.fillText(q.t, x + q.x, y + q.y + (q.h - fa - fd) / 2 + fa); } if ('letterSpacing' in c) c.letterSpacing = '0px'; c.globalAlpha = 1; };

  const CUT = {"wide": {"a": [["rise", 34], ["net", 72], ["arrive", 42], ["dive", 44], ["weave", 64], ["morph", 84], ["loop", 72], ["fil", 8]], "stage": {"size": [1280, 720], "nodes": [[530.0, 173.3, 0], [530.0, 266.7, 0], [530.0, 360.0, 0], [530.0, 453.3, 0], [530.0, 546.7, 0], [697.5, 80.0, 1], [697.5, 173.3, 1], [697.5, 266.7, 1], [697.5, 360.0, 1], [697.5, 453.3, 1], [697.5, 546.7, 1], [697.5, 640.0, 1], [865.0, 80.0, 2], [865.0, 173.3, 2], [865.0, 266.7, 2], [865.0, 360.0, 2], [865.0, 453.3, 2], [865.0, 546.7, 2], [865.0, 640.0, 2], [1032.5, 80.0, 3], [1032.5, 173.3, 3], [1032.5, 266.7, 3], [1032.5, 360.0, 3], [1032.5, 453.3, 3], [1032.5, 546.7, 3], [1032.5, 640.0, 3], [1200.0, 173.3, 4], [1200.0, 266.7, 4], [1200.0, 360.0, 4], [1200.0, 453.3, 4], [1200.0, 546.7, 4]], "edges": [[0, 11, 0.67], [0, 8, 0.53], [0, 6, 0.81], [1, 11, 0.78], [1, 10, 0.53], [1, 6, 0.51], [2, 5, 0.75], [2, 10, 0.61], [2, 7, 0.7], [2, 9, 1.0], [3, 11, 0.65], [3, 8, 0.84], [3, 7, 0.82], [4, 9, 0.79], [4, 10, 0.6], [4, 8, 0.69], [5, 16, 0.82], [5, 15, 0.85], [5, 17, 0.51], [6, 14, 0.72], [6, 15, 0.8], [6, 18, 0.52], [7, 18, 0.6], [7, 17, 0.68], [7, 14, 0.7], [8, 13, 0.57], [8, 14, 0.8], [8, 15, 0.68], [9, 18, 0.65], [9, 13, 0.69], [9, 14, 1.0], [10, 17, 0.83], [10, 12, 0.51], [10, 18, 0.5], [11, 17, 0.55], [11, 16, 0.59], [11, 18, 0.51], [12, 23, 0.89], [12, 19, 0.55], [12, 22, 0.88], [13, 21, 0.9], [13, 24, 0.63], [13, 19, 0.64], [14, 22, 0.7], [14, 20, 0.65], [14, 23, 0.46], [14, 24, 1.0], [15, 20, 0.5], [15, 19, 0.86], [15, 22, 0.55], [16, 20, 0.57], [16, 22, 0.51], [16, 24, 0.64], [17, 19, 0.77], [17, 23, 0.49], [17, 25, 0.48], [18, 21, 0.74], [18, 23, 0.81], [18, 25, 0.49], [19, 28, 0.65], [19, 29, 0.6], [19, 30, 0.7], [20, 29, 0.87], [20, 30, 0.89], [20, 26, 0.57], [21, 26, 0.69], [21, 28, 0.54], [21, 29, 0.65], [22, 29, 0.9], [22, 26, 0.47], [22, 30, 0.46], [23, 26, 0.56], [23, 29, 0.65], [23, 28, 0.75], [24, 26, 0.89], [24, 27, 0.59], [24, 28, 1.0], [25, 30, 0.63], [25, 29, 0.61], [25, 26, 0.47]], "thread0": [[-30.0, 190.0], [-20.2, 186.7], [-10.5, 182.9], [-0.8, 178.7], [9.0, 173.9], [18.8, 168.7], [28.5, 162.9], [38.2, 156.7], [48.0, 150.0], [64.0, 156.1], [80.0, 161.3], [96.0, 165.8], [112.0, 169.4], [128.0, 172.2], [144.0, 174.3], [160.0, 175.6], [176.0, 176.0], [194.2, 169.2], [212.5, 161.5], [230.8, 152.8], [249.0, 143.3], [267.2, 132.8], [285.5, 121.5], [303.8, 109.2], [322.0, 96.0], [340.5, 103.2], [359.0, 109.5], [377.5, 114.9], [396.0, 119.4], [414.5, 122.9], [433.0, 125.5], [451.5, 127.2], [470.0, 128.0], [486.8, 122.4], [503.5, 116.0], [520.2, 108.8], [537.0, 100.7], [553.8, 91.8], [570.5, 82.0], [587.2, 71.4], [604.0, 60.0], [621.2, 67.0], [638.5, 73.2], [655.8, 78.5], [673.0, 82.9], [690.2, 86.5], [707.5, 89.2], [724.8, 91.0], [742.0, 92.0], [761.2, 91.2], [780.4, 89.5], [799.6, 86.7], [818.8, 83.1], [838.0, 78.4], [857.2, 72.8], [876.4, 66.3], [895.5, 58.8]], "thread2": [[-30, 79], [762, 296], [776, 320], [810, 348]]}}, "tall": {"a": [["rise", 34], ["net", 72], ["arrive", 42], ["dive", 42], ["weave", 64], ["morph", 84], ["loop", 72], ["fil", 8]], "stage": {"size": [480, 832], "nodes": [[70.0, 484.0, 0], [70.0, 558.0, 0], [70.0, 632.0, 0], [70.0, 706.0, 0], [155.0, 447.0, 1], [155.0, 521.0, 1], [155.0, 595.0, 1], [155.0, 669.0, 1], [155.0, 743.0, 1], [240.0, 410.0, 2], [240.0, 484.0, 2], [240.0, 558.0, 2], [240.0, 632.0, 2], [240.0, 706.0, 2], [240.0, 780.0, 2], [325.0, 447.0, 3], [325.0, 521.0, 3], [325.0, 595.0, 3], [325.0, 669.0, 3], [325.0, 743.0, 3], [410.0, 484.0, 4], [410.0, 558.0, 4], [410.0, 632.0, 4], [410.0, 706.0, 4]], "edges": [[0, 7, 0.88], [0, 8, 0.73], [0, 6, 0.48], [1, 6, 0.88], [1, 8, 0.72], [1, 4, 0.66], [1, 7, 1.0], [2, 8, 0.67], [2, 6, 0.49], [2, 5, 0.5], [3, 7, 0.68], [3, 4, 0.54], [3, 5, 0.88], [4, 12, 0.89], [4, 13, 0.84], [4, 14, 0.76], [5, 12, 0.8], [5, 10, 0.69], [5, 9, 0.8], [6, 14, 0.78], [6, 12, 0.55], [6, 9, 0.68], [7, 12, 0.57], [7, 14, 0.76], [7, 10, 1.0], [8, 10, 0.5], [8, 14, 0.66], [8, 9, 0.6], [9, 19, 0.81], [9, 17, 0.49], [9, 16, 0.75], [10, 17, 0.65], [10, 15, 0.74], [10, 19, 0.49], [10, 18, 1.0], [11, 17, 0.78], [11, 15, 0.53], [11, 16, 0.51], [12, 19, 0.73], [12, 15, 0.72], [12, 17, 0.66], [13, 18, 0.46], [13, 15, 0.81], [13, 19, 0.78], [14, 17, 0.82], [14, 19, 0.54], [14, 18, 0.56], [15, 21, 0.79], [15, 20, 0.6], [15, 23, 0.69], [16, 22, 0.85], [16, 23, 0.75], [16, 20, 0.82], [17, 21, 0.69], [17, 20, 0.69], [17, 22, 0.46], [18, 22, 0.52], [18, 20, 0.51], [18, 21, 1.0], [19, 21, 0.6], [19, 23, 0.68], [19, 22, 0.7]], "thread0": [[-20.0, 350.0], [-11.0, 349.1], [-2.0, 347.7], [7.0, 345.9], [16.0, 343.6], [25.0, 340.9], [34.0, 337.7], [43.0, 334.1], [52.0, 330.0], [57.8, 335.5], [63.5, 340.7], [69.2, 345.7], [75.0, 350.3], [80.8, 354.7], [86.5, 358.7], [92.2, 362.5], [98.0, 366.0], [104.0, 363.6], [110.0, 360.8], [116.0, 357.8], [122.0, 354.4], [128.0, 350.8], [134.0, 346.8], [140.0, 342.6], [146.0, 338.0], [151.5, 343.2], [157.0, 348.1], [162.5, 352.8], [168.0, 357.2], [173.5, 361.3], [179.0, 365.1], [184.5, 368.7], [190.0, 372.0], [195.9, 368.7], [201.9, 365.0], [207.8, 361.1], [213.8, 356.9], [219.8, 352.4], [225.7, 347.5], [231.7, 342.4], [237.6, 337.0]], "thread2": [[-30, 484.9], [79.1, 514.2], [96, 537], [125, 552]]}}};                                           // { wide: { a: [[name, frames], ...], stage: {...} }, tall: {...} }
  // legs between scenes: [part, from, to, seconds]
  const LEGS = [
    [['rise', 0, 1, 1.35], ['net', 0, .718, 1.9]],
    [['net', .718, 1, .75], ['arrive', 0, 1, 1.75]],
    [['dive', 0, 1, 1.6], ['weave', 0, 1, 2.5]],
    [['morph', 0, 1, 3.7]]
  ];
  const LAST = LEGS.length, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
  const ease = u => { const r = .16, v = 1 / (1 - r); return u < r ? v * u * u / (2 * r) : u > 1 - r ? 1 - v * (1 - u) ** 2 / (2 * r) : v * (u - r / 2); };   // soft start and stop, even speed between
  const pick = () => innerWidth / innerHeight < .8 ? 'tall' : 'wide', src = (k, i) => `film/${k}/a/${String(i).padStart(3, '0')}.avif`, fine = (k, s) => `film/${k}/rest/${s}.webp`;
  const $ = s => document.querySelector(s), story = $('.story'), top = document.documentElement, cv = story.querySelector('canvas'), g = cv.getContext('2d');
  let kind = pick();
  let start, n, im, todo, cap, busy, legs, rest, hi = [], bm, jobs = 0;                   // rest[i] = the frame scene i stops on
  const at = (k, f) => { const [s, c] = start[k]; return s + f * (c - 1); };
  function cut() {
    start = {}; n = 0; for (const [k, c] of CUT[kind].a) { start[k] = [n, c]; n += c; }
    im = new Array(n); bm?.forEach(b => b.close?.()); bm = new Map; busy = 0; cap = 0; legs = LEGS.map(l => { let d = 0; const m = l.map(([k, a, b, s]) => { const r = [d, d + s, at(k, a), at(k, b)]; d += s; return r; }); return { m, sec: d }; });
    rest = [0, ...legs.map(l => Math.round(l.m[l.m.length - 1][3]))];
    const even = [], odd = []; for (let i = 0; i <= rest[1]; i++) (i % 2 ? odd : even).push(i);
    todo = [0, rest[1], ...even, ...odd]; for (let i = rest[1] + 1; i < n; i++) todo.push(i); todo = [...new Set(todo)]; return even.length + 1;
  }
  let few = cut();

  let old = false; try { old = sessionStorage.still === '1'; } catch {}                    // a browser that cannot open the frames (AVIF) gets the still scenes
  if (old) {    // still scenes, one under the other. The film itself always plays (12/17 user decision: no button to start it, whatever the system's animation setting)
    document.documentElement.classList.add('still'); const stage = story.querySelector('.sky-stage');
    stage.querySelectorAll('canvas,.poster,.steps,.next').forEach(e => e.remove());
    rest.forEach((i, k) => { const sc = document.createElement('div'), m = new Image, t = $('.s' + (k + 1)); sc.className = 'scene'; m.loading = 'lazy'; m.src = fine(kind, k); m.alt = ''; sc.append(m); t && sc.append(t); stage.append(sc); }); return;
  }

  /* ---------- frames ---------- */
  function load(all) { cap = all ? Infinity : few; pump(); }
  function pump() {
    while (busy < 8 && todo.length && cap > 0) {
      cap--; const i = todo.shift(), k = kind; busy++;
      fetch(src(k, i)).then(r => r.ok ? r.blob() : null, () => null).then(b => { if (k !== kind) return; busy--; if (b) im[i] = b; if (Math.abs(i - cur) < 17) kick(); pump(); });
    }
  }
  function sharpen() {                                             // the resting scene gets a larger, cleaner picture: that is when the eye has time to look
    const s = stop, k = kind; if (playing() || s === 3 || hi[s]) return; const m = new Image; hi[s] = m; m.src = fine(k, s); m.decode().then(() => { m.ok = k === kind; kick(); }, () => { hi[s] = null; });
  }
  /* im[] holds the files; only the frames about to be shown are unpacked, off the main thread, and let go again afterwards */
  function ahead() {
    const L = [], add = i => { if (i >= 0 && i < n && !L.includes(i)) L.push(i); }, c = Math.round(cur);
    if (playing()) for (let d = 0; d < 14; d++) add(c + dir * d);
    else {
      add(rest[stop]); const spin = (k, sec, m) => { const [s, q] = start[k], f = Math.floor((hum / sec % 1) * q); for (let d = -1; d < m; d++) add(s + (f + d + q) % q); };
      if (stop === 3) spin('loop', 3.2, 9); if (stop === 4) spin('fil', 2.2, 7); for (let d = 1; d < 9; d++) add(c + d); for (let d = 1; d < 5; d++) add(c - d);
    }
    for (const [i, b] of bm) if (b && !L.includes(i) && Math.abs(i - c) > 3) { b.close(); bm.delete(i); }
    for (const i of L) { if (jobs >= 4) break; if (bm.has(i) || !im[i]) continue; const k = kind, M = bm; M.set(i, null); jobs++; createImageBitmap(im[i]).then(b => { jobs--; if (k === kind && M === bm) { M.set(i, b); kick(); } else b.close(); }, () => { jobs--; if (!old && ![...bm.values()].some(Boolean)) { try { sessionStorage.still = '1'; location.reload(); } catch {} } }); }
  }
  const near = f => { f = Math.round(f); let b = -1; for (const [i, p] of bm) if (p && (b < 0 || Math.abs(i - f) < Math.abs(b - f))) b = i; return b; };

  /* ---------- signals at rest ---------- */
  const spark = document.createElement('canvas'); spark.width = spark.height = 64;
  { const c = spark.getContext('2d'), r = c.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,214,110,1)'); r.addColorStop(.18, 'rgba(240,160,38,.95)'); r.addColorStop(.42, 'rgba(232,146,30,.42)'); r.addColorStop(1, 'rgba(232,146,30,0)'); c.fillStyle = r; c.fillRect(0, 0, 64, 64); }
  let A = 1;                                                       // how visible the signals are
  const glow = (x, y, r, a) => { if (a > .01) { g.globalAlpha = clamp(a) * A; g.drawImage(spark, x - r, y - r, 2 * r, 2 * r); } };
  function along(p, u) { let L = 0; const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), T = d.reduce((a, b) => a + b) * clamp(u); for (let i = 0; i < d.length; i++) { if (L + d[i] >= T) { const k = (T - L) / d[i]; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; } L += d[i]; } return p[p.length - 1]; }
  function thread(p, t) {                                          // a pulse comes down the thread into her hand
    const u = (t % 2.8) / 1.9; for (let i = 0; i < 9; i++) { const v = u - i * .012; if (v > 0 && v < 1) glow(...along(p, v), 20 - i * 1.5, .95 * (1 - i / 9)); }
    if (u > 1) glow(...p[p.length - 1], 34, .8 * Math.exp(-(u - 1) * 7));
  }
  function net(S, t) {                                             // layer by layer, then again
    const T = 3.1, q = t % T, hot = {};
    for (const [i, j, w] of S.edges) { const a = S.nodes[i], b = S.nodes[j], s = a[2] * .56 + w * .12, k = (q - s) / .44;
      if (k > 0 && k < 1) { const e = k * k * (3 - 2 * k); for (let m = 0; m < 4; m++) { const f = e - m * .035; if (f > 0) glow(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 9 - m * 1.4, .9 - m * .22); } }
      if (k >= 1) hot[j] = Math.max(hot[j] || 0, Math.exp(-(k - 1) * 2.2)); if (a[2] === 0 && q < .5) hot[i] = Math.exp(-q * 6); }
    for (const i in hot) glow(S.nodes[i][0], S.nodes[i][1], 34, hot[i] * .85);
  }
  const put = (S, i, a) => { if (i >= 0 && a > .003) { g.globalAlpha = a; g.drawImage(bm.get(i), 0, 0, ...S.size); } };
  function loop(S, k, t, sec, mix) {                               // a rendered round: first and last frame meet
    const [s, c] = start[k], f = (t / sec % 1) * c, i = Math.floor(f), ok = i => { for (let d = 0; d < 4; d++) { const j = s + (i - d + c) % c; if (bm.get(j)) return j; } return -1; };
    put(S, ok(i), A); if (mix) put(S, ok((i + 1) % c), A * (f - i));
  }

  /* ---------- the player ---------- */
  let stop = 0, cur = 0, leg = -1, dir = 1, u = 0, rate = 1, wait = 0, hum = 0, t0 = 0, on = false, seen = true, K = 1, ended = 0;
  let down = -1;
  const playing = () => leg >= 0, posOf = (l, e) => { const s = e * l.sec; for (const [a, b, f, h] of l.m) if (s <= b) return f + (h - f) * clamp((s - a) / (b - a)); return l.m[l.m.length - 1][3]; };
  function draw() {
    const i = near(cur); if (i < 0) return; const S = CUT[kind].stage, [w, h] = S.size, m = !playing() && hi[stop]?.ok ? hi[stop] : bm.get(i), W = cv.width, H = cv.height; K = Math.max(W / w, H / h);
    let oy = (H - h * K) * (kind === 'tall' ? .8 : .5);
    if (kind === 'tall') {                                          // 12/17: on a short phone screen the picture moves down, out from under the words
      const k = playing() ? (dir > 0 ? leg + 1 : leg) : stop, el = $('.s' + (k + 1)), top = [318, 385, 385, 0, 352][k], need = top ? Math.max(0, (el.offsetTop + el.offsetHeight + 12) * W / cv.clientWidth - (oy + top * K)) : 0;
      down = down < 0 ? need : down + (need - down) * .14; if (Math.abs(need - down) < .5) down = need; oy += down;
      if (down > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#f3e7e1'; g.fillRect(0, 0, W, Math.ceil(oy) + 2); }
    }
    g.setTransform(K, 0, 0, K, (W - w * K) / 2, oy); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.drawImage(m, 0, 0, w, h);
    if (A > 0 && bm.get(rest[stop]) && Math.abs(cur - rest[stop]) < (playing() ? 6 : .5)) { [() => thread(S.thread0, hum), () => net(S, hum), () => thread(S.thread2, hum), () => loop(S, 'loop', hum, 3.2), () => loop(S, 'fil', hum, 2.2, true)][stop](); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    // the words, the cloth's fade behind them (crossbar) and the fade into the page (memristor) are part of the picture
    const d = W / cv.clientWidth, PAP = a => `rgba(243,231,225,${a})`; g.setTransform(d, 0, 0, d, 0, 0); tail += ((stop === 4 && !playing() ? 1 : 0) - tail) * .06;
    if (tail > .01) { const hh = cv.clientHeight, y0 = hh * .84, gr = g.createLinearGradient(0, y0, 0, hh); gr.addColorStop(0, PAP(0)); gr.addColorStop(.92, PAP(tail)); gr.addColorStop(1, PAP(tail)); g.fillStyle = gr; g.fillRect(0, y0, cv.clientWidth, hh - y0); }
    for (const [el, o, y] of ink) { if (o < .004) continue;
      if (el.classList.contains('s4')) { const cs = getComputedStyle(el, '::before'), gy = el.offsetTop + parseFloat(cs.top), gh = parseFloat(cs.height), gr = g.createLinearGradient(0, gy, 0, gy + gh), st = innerWidth <= 900 ? .66 : .52; gr.addColorStop(0, PAP(o)); gr.addColorStop(st, PAP(o)); gr.addColorStop(1, PAP(0)); g.fillStyle = gr; g.fillRect(0, gy, cv.clientWidth, gh); }
      for (const t of el.querySelectorAll('h1,h2,p')) paint(g, t, el.offsetLeft + t.offsetLeft, el.offsetTop + t.offsetTop + y, o); }
    if (!inked) { inked = true; document.documentElement.classList.add('ct'); }
  }
  let ink = [], tail = 0, inked = false;
  const show = (el, o, y) => { ink.push([el, o, y]); el.style.opacity = o; el.style.transform = `translateY(${y}px)`; el.style.visibility = o ? 'visible' : 'hidden'; };
  function say() {
    ink = [];
    const o = clamp(cur / at('rise', .34)), s1 = $('.s1'); show(s1, 1 - o, -o * 90); s1.style.filter = o > 0 && o < 1 ? `blur(${o * 7}px)` : '';
    for (const [s, a, b, c, d] of [['.s2', ['net', .44], ['net', .66], ['net', .73], ['net', .84]], ['.s3', ['arrive', .62], ['arrive', .98], ['dive', .02], ['dive', .2]], ['.s4', ['weave', .78], ['weave', .99], ['morph', .01], ['morph', .1]], ['.s5', ['morph', .84], ['morph', .99], null]]) {
      const i = ss(cur, at(...a), at(...b)), v = c ? ss(cur, at(...c), at(...d)) : 0; show($(s), i * (1 - v), (1 - i) * 36 - v * 60); }
    top.style.setProperty('--cover', Math.max(ss(cur, at('weave', .1), at('weave', .25)) * (1 - ss(cur, at('weave', .8), at('weave', 1))), ss(cur, at('morph', .04), at('morph', .14)) * (1 - ss(cur, at('morph', .46), at('morph', .56)))) * (cur <= at('morph', 1)));
  }
  const dots = [...story.querySelectorAll('.steps button')], next = $('.next');
  const mark = () => { dots.forEach((b, i) => i === stop ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); story.dataset.at = playing() ? 'play' : stop; };
  function step(now) {
    on = false; const dt = Math.min(50, now - (t0 || now - 16)) / 1000; t0 = now;
    if (playing()) {
      const l = legs[leg], to = posOf(l, ease(clamp(dir > 0 ? u + .03 : u - .03))), i = near(to);
      if ((i < 0 || Math.abs(i - to) > 3) && wait < 5) wait += dt;                                                  // frames still on their way: hold instead of jumping
      else u = clamp(u + dir * dt * rate * (dir > 0 ? 1 : 1.5) / l.sec);
      cur = posOf(l, ease(u)); A = Math.max(0, A - dt / .22); hum += dt;
      if (dir > 0 ? u >= 1 : u <= 0) { stop = dir > 0 ? leg + 1 : leg; leg = -1; cur = rest[stop]; A = 0; hum = 0; ended = performance.now(); mark(); sharpen(); }
    } else { hum += dt; A = Math.min(1, A + dt / .5); }
    ahead(); say(); draw(); kick();
  }
  function kick() { if (!on && seen && !document.hidden && story.offsetHeight) { on = true; requestAnimationFrame(step); } else if (!on) t0 = 0; }
  function go(d) {
    load(true);
    if (playing()) { if (d === dir) rate = 2; else { dir = d; rate = 1; } return; }
    const l = d > 0 ? stop : stop - 1; if (l < 0 || l >= LAST) return; leg = l; dir = d; u = d > 0 ? 0 : 1; rate = 1; wait = 0; mark(); kick();
  }
  function jump(i) { if (i === stop && !playing()) return; load(true); if (!playing() && Math.abs(i - stop) === 1) return go(i - stop); leg = -1; stop = i; cur = rest[i]; todo = [rest[i], ...todo.filter(x => x !== rest[i])]; A = 0; hum = 0; mark(); sharpen(); kick(); }
  const here = () => story.offsetHeight && scrollY <= 2, can = d => playing() || (d > 0 ? stop < LAST : stop > 0);

  /* one gesture = one scene. The tail of a trackpad swipe belongs to the gesture that started it. */
  let lastT = 0, lastD = 0, held = false;
  addEventListener('wheel', e => {
    if (e.ctrlKey || !e.deltaY) return; const d = Math.sign(e.deltaY), size = Math.abs(e.deltaY), fresh = e.timeStamp - lastT > 160 || size > lastD * 1.6 + 12 || (d !== Math.sign(held || d)); lastT = e.timeStamp; lastD = size;
    if (!here()) { held = false; return; }
    const late = !playing() && performance.now() - ended > 350;
    if (!fresh && held && !late) { e.preventDefault(); return; }
    if (!can(d)) { if (!fresh && held) e.preventDefault(); return; }
    e.preventDefault(); if (fresh || !held || late) { held = d; go(d); }
  }, { passive: false });
  let y0 = 0, used = false, mine = false;
  story.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; used = false; mine = here(); }, { passive: true });
  story.addEventListener('touchmove', e => { if (e.touches.length > 1 || !mine) return; const d = y0 - e.touches[0].clientY; if (used || can(Math.sign(d))) { if (e.cancelable) e.preventDefault(); if (!used && Math.abs(d) > 24) { used = true; go(Math.sign(d)); } } }, { passive: false });
  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || !here() || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || (e.key === ' ' && e.target.closest('a,button'))) return;
    const d = e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey) ? 1 : e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === ' ' ? -1 : 0;
    if (d && can(d)) { e.preventDefault(); if (!e.repeat) go(d); }
  });
  dots.forEach((b, i) => b.addEventListener('click', () => { scrollTo(0, 0); jump(i); }));
  next.addEventListener('click', () => !playing() && stop === LAST ? scrollTo({ top: story.offsetHeight, behavior: 'smooth' }) : go(1));
  addEventListener('scroll', () => { if (story.offsetHeight && scrollY >= story.offsetHeight && (playing() || stop !== LAST)) { leg = -1; stop = LAST; cur = rest[LAST]; load(true); mark(); } over(); }, { passive: true });   // passed by: coming back up starts from the last scene

  const size = () => {
    const k = pick(); if (k !== kind) { const all = cap === Infinity; kind = k; hi = []; few = cut(); leg = -1; cur = rest[stop]; todo = [rest[stop], ...todo.filter(x => x !== rest[stop])]; if (story.offsetHeight) load(all); }
    const d = Math.min(2, devicePixelRatio || 1, 2560 / cv.clientWidth || 1), W = Math.round(cv.clientWidth * d), H = Math.round(cv.clientHeight * d); if (W && (W !== cv.width || H !== cv.height)) { cv.width = W; cv.height = H; } kick();
  };
  const over = () => document.body.classList.toggle('onfilm', !!story.offsetHeight && scrollY < 8);      // over the film the menu has no ground of its own
  const open = () => { over(); if (story.offsetHeight && !cap && !im[0]) { load(false); sharpen(); } size(); };        // nothing is fetched while another page is open
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; kick(); }).observe(story);
  document.addEventListener('visibilitychange', kick); addEventListener('resize', size); addEventListener('hashchange', () => setTimeout(open)); mark(); open();
  const home = () => { if (/^#?(home)?$/.test(location.hash)) jump(0); };                                // the name in the menu: the film from its first scene
  addEventListener('hashchange', home); document.querySelector('.bar a').addEventListener('click', home);
})();
