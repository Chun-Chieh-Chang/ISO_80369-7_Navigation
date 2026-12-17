/*
 * contrast-audit.js — measures the real rendered text contrast on the current page.
 *
 * Why: Tailwind v4 colors are oklch and many surfaces are semi-transparent, so a palette
 * table does not tell you the contrast users actually see. This walks every visible text
 * node, resolves its color and the layered background behind it, and compares with WCAG
 * (4.5:1 for normal text, 3:1 for large or bold large text).
 *
 * Use (no dependencies, not part of the build):
 *   1. npm run dev, open http://localhost:3000/ISO_80369-7_Navigation/ at about 1440x900.
 *   2. Paste this whole file into the browser console, then run:  __audit()
 *      It returns { checked, fails: [{ t, r, cls }] }.
 *   3. To walk several screens, paste this file once and run:
 *        const urls = ['', '?entity=clause&id=6.1', '?view=dvp'];
 *        for (const q of urls) { await __go(q); console.log(q || 'overview', __audit()); }
 *
 * Known limits:
 *   - Text over a gradient background is skipped (the background is not a single color).
 *   - Run it after the page has settled. Right after a click the buttons are still
 *     transitioning and show false failures (ratios near 1.5 to 2).
 *   - Text with class sr-only is skipped.
 *   - It checks text only, not icons, borders or focus rings.
 */
window.__audit = () => {
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const parse = c => {
    cv.clearRect(0, 0, 1, 1);
    cv.fillStyle = '#000';
    cv.fillStyle = c;
    cv.fillRect(0, 0, 1, 1);
    const d = cv.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  };
  const lum = ([r, g, b]) => {
    const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const blend = (top, bot) => { const a = top[3]; return [0, 1, 2].map(i => top[i] * a + bot[i] * (1 - a)); };
  const bgOf = el => {
    const layers = [];
    let e = el;
    let grad = false;
    while (e && e !== document.documentElement) {
      const s = getComputedStyle(e);
      if (s.backgroundImage && s.backgroundImage !== 'none') { grad = true; break; }
      const c = parse(s.backgroundColor);
      if (c[3] > 0) { layers.push(c); if (c[3] >= 1) break; }
      e = e.parentElement;
    }
    let base = [255, 255, 255];
    for (let i = layers.length - 1; i >= 0; i--) base = blend(layers[i], base);
    return { base, grad };
  };
  const out = [];
  const seen = new Set();
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  let count = 0;
  while ((n = w.nextNode())) {
    const txt = n.textContent.trim();
    if (!txt) continue;
    const el = n.parentElement;
    if (!el || el.closest('.sr-only')) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || s.opacity === '0') continue;
    const { base, grad } = bgOf(el);
    if (grad) continue;
    count++;
    const fgc = blend(parse(s.color), base);
    const L1 = lum(fgc);
    const L2 = lum(base);
    const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const size = parseFloat(s.fontSize);
    const bold = parseInt(s.fontWeight, 10) >= 700;
    const need = size >= 24 || (size >= 18.66 && bold) ? 3 : 4.5;
    if (ratio < need) {
      const k = txt.slice(0, 30) + '|' + ratio.toFixed(2);
      if (!seen.has(k)) { seen.add(k); out.push({ t: txt.slice(0, 40), r: +ratio.toFixed(2), cls: String(el.className).slice(0, 60) }); }
    }
  }
  return { checked: count, fails: out };
};

/* Client-side navigation helper for this app: await __go('?entity=clause&id=6.1') */
window.__go = async q => {
  history.pushState({}, '', '/ISO_80369-7_Navigation/' + q);
  window.dispatchEvent(new PopStateEvent('popstate'));
  await new Promise(r => setTimeout(r, 1300));
};
