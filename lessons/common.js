/* Ortak yardımcılar — tüm tema dosyalarından önce yüklenir (Node'da da çalışır). */
(function (root) {
  const H = {};
  H.K = String.raw;
  H.rad = d => d * Math.PI / 180;
  H.deg = r => r * 180 / Math.PI;
  H.n2 = v => (+(+v).toFixed(2)).toString().replace('-', '−').replace('.', ',');      // canvas için
  H.nk = v => (+(+v).toFixed(2)).toString().replace('.', '{,}');                       // KaTeX için
  H.n3 = v => (+(+v).toFixed(3)).toString().replace('.', '{,}');
  H.gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  H.fk = n => { // KaTeX: tam sayı / kesir / ondalık
    if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n));
    for (const d of [2, 3, 4, 5, 6, 8, 10, 12]) { const k = n * d; if (Math.abs(k - Math.round(k)) < 1e-9) { const m = Math.round(k), g = H.gcd(m, d); return (m < 0 ? '-' : '') + `\\frac{${Math.abs(m) / g}}{${d / g}}`; } }
    return H.nk(n);
  };
  // π cinsinden yazım (KaTeX)
  H.piK = x => {
    const k = x / Math.PI;
    for (const d of [1, 2, 3, 4, 6]) { const m = k * d; if (Math.abs(m - Math.round(m)) < 1e-9) { const n = Math.round(m); if (n === 0) return '0'; const g = H.gcd(n, d), a = n / g, b = d / g, s = a < 0 ? '-' : '', A = Math.abs(a); return s + (b === 1 ? (A === 1 ? '\\pi' : A + '\\pi') : `\\frac{${A === 1 ? '' : A}\\pi}{${b}}`); } }
    return H.nk(x);
  };
  H.piT = x => H.piK(x).replace(/\\frac\{(\d*)\\pi\}\{(\d+)\}/, (_, a, b) => `${a}π/${b}`).replace('\\pi', 'π').replace('-', '−'); // canvas
  // anahtar karelerle değer: keys = [[p, değer], ...]
  H.keyed = (S, p, keys) => {
    if (p <= keys[0][0]) return keys[0][1];
    for (let i = 0; i < keys.length - 1; i++) if (p <= keys[i + 1][0]) { const t = (p - keys[i][0]) / (keys[i + 1][0] - keys[i][0]); return keys[i][1] + (keys[i + 1][1] - keys[i][1]) * S.ease(t); }
    return keys[keys.length - 1][1];
  };
  // geometri
  const G = H.G = {
    d: (P, Q) => Math.hypot(Q[0] - P[0], Q[1] - P[1]),
    mid: (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2],
    lerp: (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t],
    cen: pts => [pts.reduce((s, q) => s + q[0], 0) / pts.length, pts.reduce((s, q) => s + q[1], 0) / pts.length],
    area: pts => Math.abs(pts.reduce((s, q, i) => { const r = pts[(i + 1) % pts.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0)) / 2,
    angle(V, P, Q) { const a = Math.atan2(P[1] - V[1], P[0] - V[0]), b = Math.atan2(Q[1] - V[1], Q[0] - V[0]); let d = Math.abs(a - b); if (d > Math.PI) d = 2 * Math.PI - d; return d * 180 / Math.PI; },
    cross: (O, A, B) => (A[0] - O[0]) * (B[1] - O[1]) - (A[1] - O[1]) * (B[0] - O[0]),
    // çokgenin iç açıları (köşeler sıralı) — içbükey köşede >180
    inner(pts) {
      const n = pts.length, area2 = pts.reduce((s, q, i) => { const r = pts[(i + 1) % n]; return s + q[0] * r[1] - r[0] * q[1]; }, 0), sg = Math.sign(area2) || 1;
      return pts.map((V, i) => { const P = pts[(i + n - 1) % n], Q = pts[(i + 1) % n], a = G.angle(V, P, Q); return G.cross(P, V, Q) * sg >= 0 ? a : 360 - a; });
    },
    regular: (n, R, cx = 0, cy = 0, a0 = 90) => Array.from({ length: n }, (_, i) => { const t = (a0 + 360 * i / n) * Math.PI / 180; return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; }),
    par: (P, Q, R, S) => Math.abs((Q[0] - P[0]) * (S[1] - R[1]) - (Q[1] - P[1]) * (S[0] - R[0])) < 1e-9 // PQ ∥ RS
  };
  // istatistik
  H.stat = pts => {
    const n = pts.length, mx = pts.reduce((s, q) => s + q[0], 0) / n, my = pts.reduce((s, q) => s + q[1], 0) / n;
    let sxy = 0, sxx = 0, syy = 0; pts.forEach(([x, y]) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; });
    const r = sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0, m = sxx ? sxy / sxx : 0;
    return { n, mx, my, sxy, sxx, syy, r, m, b: my - m * mx };
  };
  H.rDesc = r => { const a = Math.abs(r), g = a >= .8 ? 'güçlü' : a >= .5 ? 'orta' : a >= .2 ? 'zayıf' : 'yok denecek kadar zayıf'; return a < .2 ? 'doğrusal ilişki yok / çok zayıf' : `${g} ${r > 0 ? 'pozitif' : 'negatif'} ilişki`; };
  // tekrarlanabilir rastgele sayı (Box–Muller ile normal)
  H.rng = seed => { let s = seed >>> 0; const u = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); return { u, n: () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u()) }; };

  root.LH = H;
  root.LESSON = root.LESSON || [];
})(typeof window !== 'undefined' ? window : globalThis);

/* ---- Edebiyat yardımcıları ---- */
(function (root) {
  const H = root.LH, V = 'aeıioöuüâîûAEIİOÖUÜÂÎÛ';
  const isV = ch => V.includes(ch);
  // Türkçe heceleme: her hecede bir ünlü; iki ünlü arasındaki son ünsüz yeni heceyi başlatır
  H.heceleKelime = w => {
    const m = w.match(/^([^A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]*)(.*?)([^A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]*)$/), core = m ? m[2] : w;
    const vi = []; for (let i = 0; i < core.length; i++) if (isV(core[i])) vi.push(i);
    if (vi.length <= 1) return core ? [core] : [];
    const cuts = []; for (let k = 1; k < vi.length; k++) cuts.push(vi[k] - vi[k - 1] - 1 === 0 ? vi[k] : vi[k] - 1);
    const out = []; let s = 0; cuts.forEach(c => { out.push(core.slice(s, c)); s = c; }); out.push(core.slice(s)); return out;
  };
  H.heceleDize = line => line.split(/\s+/).filter(Boolean).map(w => H.heceleKelime(w)).filter(a => a.length);
  H.heceSay = line => H.heceleDize(line).reduce((s, w) => s + w.length, 0);
  // iki dizenin ortak son sesleri (kafiye + redif)
  H.ortakSon = (a, b) => {
    const t = s => s.toLocaleLowerCase('tr').replace(/[^a-zçğıöşüâîû ]/g, '').replace(/\s+/g, ' ').trim();
    const x = t(a), y = t(b); let i = 0; while (i < x.length && i < y.length && x[x.length - 1 - i] === y[y.length - 1 - i]) i++;
    return x.slice(x.length - i).trim();
  };
  // kavram kartları laboratuvarı
  H.cards = (cards, hint) => ({
    hint: hint || 'Kaydırıcıyla kartları gez, “Açıklamayı göster” ile cevabı kontrol et.', pts: {},
    sliders: [{ k: 'i', label: 'Kart', min: 1, max: cards.length, step: 1, val: 1 }],
    toggles: [{ k: 'g', label: 'Açıklamayı göster', val: false }],
    view: { x0: 0, x1: 12, y0: 0, y1: 8 },
    draw(S, P, Vv) {
      const { c } = S, [t, d] = cards[Vv.i - 1];
      S.box(1, 1, 10, 6, Vv.g ? c.c : c.a, '', { fill: .08, w: 2.5 });
      S.text(6, Vv.g ? 5.6 : 4, t, c.y, { size: Vv.g ? 30 : 38, bold: true });
      if (Vv.g) H.wrap(S, d, 6, 4.3, 46, c.ink, { size: 19, align: 'center', gap: .55 });
      S.text(6, 1.4, `${Vv.i} / ${cards.length}`, c.muted, { size: 14 });
    },
    info(P, Vv) { const [t, d] = cards[Vv.i - 1]; return `<div class="big">${t}</div>${Vv.g ? `<p>${d}</p>` : '<p class="muted">Önce kendin hatırlamaya çalış!</p>'}`; }
  });
  // satır kaydırmalı metin
  H.wrap = (S, txt, x, y, max, col, o = {}) => {
    const words = txt.split(' '), lines = []; let cur = '';
    words.forEach(w => { if ((cur + ' ' + w).trim().length > max) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }); if (cur.trim()) lines.push(cur.trim());
    lines.forEach((l, i) => S.text(x, y - i * (o.gap || .5), l, col, { size: o.size || 18, align: o.align || 'left', alpha: o.alpha ?? 1, bold: o.bold }));
    return lines.length;
  };
  // başlık + madde listesi
  H.bullets = (S, p, x, y, items, o = {}) => items.forEach((it, i) => { const a = S.e(p, (o.t0 ?? .1) + i * (o.dt ?? .12), (o.t0 ?? .1) + i * (o.dt ?? .12) + .08); if (a > 0) { S.text(x, y - i * (o.gap || .85), '•', it[1] || S.c.y, { size: o.size || 21, bold: true, alpha: a }); S.text(x + .4, y - i * (o.gap || .85), it[0], S.c.ink, { size: o.size || 21, align: 'left', bold: true, alpha: a }); } });
})(typeof window !== 'undefined' ? window : globalThis);
