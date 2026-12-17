/**
 * Resources crawl — runs inside the app page (dev server origin).
 *
 * The Resources menu links to static pages (slide deck, material evaluation matrix) that the
 * workspace crawl never opens. This fetches each one, reads the text a reader sees (script and
 * style dropped, alt/title/aria-label included) and returns it as extra crawl texts:
 * every text node, plus the whole page as one string (units are matched against it).
 *
 * Use: evaluate this file, then `await window.__uiResourcesCrawl(basePath)`; merge the result
 * into ui-content-current.json under `languages.resources` (scripts/merge-resources-crawl.cjs).
 */
(() => {
  const PAGES = ['slides/index.html', 'iso_80369_7_material_evaluation_matrix.html'];
  const norm = s => s.replace(/\s+/g, ' ').trim();

  window.__uiResourcesCrawl = async base => {
    const texts = new Set();
    const pages = [];
    for (const page of PAGES) {
      const res = await fetch(`${base}${page}`);
      if (!res.ok) throw new Error(`${page}: HTTP ${res.status}`);
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      doc.querySelectorAll('script,style,noscript').forEach(el => el.remove());
      const before = texts.size;
      const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const t = norm(n.textContent || '');
        if (t) texts.add(t);
      }
      doc.querySelectorAll('[alt],[title],[aria-label]').forEach(el => {
        for (const a of ['alt', 'title', 'aria-label']) {
          const v = el.getAttribute(a);
          if (v && norm(v)) texts.add(norm(v));
        }
      });
      // Slides are one section each: keep each whole slide as one string too.
      const slides = [...doc.querySelectorAll('section[data-slide]')];
      for (const s of slides) texts.add(norm(s.textContent || ''));
      if (!slides.length) texts.add(norm(doc.body.textContent || ''));
      pages.push({ page, slides: slides.length, segments: texts.size - before });
    }
    return { texts: [...texts].sort(), views: pages };
  };
})();
