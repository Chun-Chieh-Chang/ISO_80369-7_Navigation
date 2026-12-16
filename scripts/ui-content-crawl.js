/**
 * UI content crawl — runs inside the app page (dev build, which exposes React props).
 *
 * Visits every primary hub and sub-tab, in Chinese then English, and inside each view
 * activates every element that has a click handler (buttons, cards, SVG nodes,
 * drawer tabs) until nothing new appears. It records every text node and every
 * alt / title / aria-label / placeholder seen along the way: the text a user can reach.
 *
 * Exports, copy, install, language and external links are never clicked.
 *
 * Use: evaluate this file in the page, then `await window.__uiCrawl()`; the result is
 * POSTed to the receiver (scripts/ui-crawl-receiver.cjs) when `postTo` is given.
 */
(() => {
  const SKIP = /excel|csv|匯出|export|複製|copy|列印|print|下載|download|安裝|install|^\s*(中文|EN)\s*$/i;
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  const reactProps = el => {
    const key = Object.keys(el).find(k => k.startsWith('__reactProps$'));
    return key ? el[key] : null;
  };

  const norm = s => s.replace(/\s+/g, ' ').trim();

  const collect = into => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const parent = n.parentElement;
      if (!parent || parent.closest('script,style,noscript')) continue;
      const t = norm(n.textContent || '');
      if (t) into.add(t);
    }
    document.querySelectorAll('[alt],[title],[aria-label],[placeholder]').forEach(el => {
      for (const a of ['alt', 'title', 'aria-label', 'placeholder']) {
        const v = el.getAttribute(a);
        if (v && norm(v)) into.add(norm(v));
      }
    });
  };

  /** Context of an element: the open dialog it sits in, if any. */
  const contextOf = el => el.closest('[role="dialog"]')?.getAttribute('aria-label') || 'page';

  const labelOf = el => norm(el.textContent || el.getAttribute('aria-label') || el.getAttribute('title') || '');

  /** Start of the nearest ancestor text that says more than the element: tells same-label buttons apart (one per row). */
  const signatureOf = el => {
    const own = labelOf(el).length;
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const t = norm(a.textContent || '');
      if (t.length > own + 15) return t.slice(0, 60);
    }
    return '';
  };

  const keyOf = (el, view) => `${view}|${contextOf(el)}|${el.tagName}|${labelOf(el).slice(0, 80)}|${signatureOf(el)}`;

  const CLOSE = /close|關閉|^\s*[×✕✖]\s*$/i;
  const isClose = el => CLOSE.test(labelOf(el)) || CLOSE.test(el.getAttribute('aria-label') || '');

  const clickables = root =>
    [...root.querySelectorAll('*')].filter(el => {
      if (el.closest('header')) return false;
      if (el.closest('a[href]')) return false;
      const p = reactProps(el);
      if (!p || typeof p.onClick !== 'function') return false;
      if (el.disabled) return false;
      const label = norm(el.textContent || el.getAttribute('aria-label') || el.getAttribute('title') || '');
      return !SKIP.test(label);
    });

  const selects = root => [...root.querySelectorAll('select')].filter(el => !el.closest('header'));

  const setSelect = (sel, value) => {
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(sel, value);
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  };

  /**
   * Every action available now: one per clickable element and one per select option.
   * Close controls come last, so a drawer is explored before it is shut.
   */
  const actions = view => {
    const list = clickables(document.body).map(el => ({ key: keyOf(el, view), close: isClose(el), run: () => el.click() }));
    selects(document.body).forEach((sel, i) => {
      for (const opt of [...sel.options]) {
        list.push({ key: `${view}|select#${i}|${opt.value}`, close: false, run: () => setSelect(sel, opt.value) });
      }
    });
    return [...list.filter(a => !a.close), ...list.filter(a => a.close)];
  };

  const crawlView = async (view, texts, log) => {
    const done = new Set();
    const revisits = new Map();
    let clicks = 0;
    const act = async a => {
      try {
        a.run();
        clicks++;
      } catch (e) {
        log.push(`action failed in ${view}: ${e.message}`);
      }
      await sleep(25);
      collect(texts);
    };
    collect(texts);
    for (let guard = 0; guard < 5000; guard++) {
      const fresh = actions(view).find(a => !done.has(a.key));
      if (fresh) {
        done.add(fresh.key);
        await act(fresh);
        continue;
      }
      // Nothing new in this state: replay a known action (a tab, a card, a drawer
      // opener) to reach states that earlier actions hid. Each key twice at most.
      const replay = actions(view).find(a => !a.close && (revisits.get(a.key) || 0) < 2);
      if (!replay) break;
      revisits.set(replay.key, (revisits.get(replay.key) || 0) + 1);
      await act(replay);
    }
    // Close anything left open so the next view starts clean.
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await sleep(25);
    return clicks;
  };

  const headerButtons = () => [...document.querySelectorAll('header nav button')];
  const subTabButtons = () => [...document.querySelectorAll('header .neo-tray button')];

  const crawlLanguage = async (lang, log) => {
    const texts = new Set();
    const views = [];
    const hubs = headerButtons().length;
    for (let h = 0; h < hubs; h++) {
      headerButtons()[h].click();
      await sleep(80);
      const subs = Math.max(subTabButtons().length, 1);
      for (let s = 0; s < subs; s++) {
        if (subTabButtons()[s]) subTabButtons()[s].click();
        await sleep(80);
        const view = `${lang}:${norm(headerButtons()[h].textContent)}/${norm(subTabButtons()[s]?.textContent || '-')}`;
        const clicks = await crawlView(view, texts, log);
        views.push({ view, clicks });
      }
    }
    return { texts: [...texts].sort(), views };
  };

  const languageButton = () =>
    [...document.querySelectorAll('header button')].find(b => /^\s*(中文|EN)\s*$/.test(norm(b.textContent)));

  window.__uiCrawl = async ({ postTo } = {}) => {
    const log = [];
    const startedAs = norm(languageButton()?.textContent || '') === 'EN' ? 'zh' : 'en';
    const result = { url: location.pathname, generatedAt: new Date().toISOString(), languages: {}, log };
    result.languages[startedAs] = await crawlLanguage(startedAs, log);
    languageButton().click();
    await sleep(150);
    const other = startedAs === 'zh' ? 'en' : 'zh';
    result.languages[other] = await crawlLanguage(other, log);
    languageButton().click();
    await sleep(150);

    window.__uiCrawlResult = result;
    const summary = Object.fromEntries(
      Object.entries(result.languages).map(([k, v]) => [k, { segments: v.texts.length, views: v.views }])
    );
    if (postTo) {
      const res = await fetch(postTo, { method: 'POST', body: JSON.stringify(result) });
      summary.posted = res.status;
    }
    return summary;
  };
})();
