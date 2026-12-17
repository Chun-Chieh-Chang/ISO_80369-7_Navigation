/**
 * UI content crawl — runs inside the app page (dev build, which exposes React props).
 *
 * Visits every primary hub and sub-tab (legacy layout) or the single workspace, in
 * Chinese then English, and inside each view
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
  // Export buttons all name Excel or CSV; "匯出" alone also labels the DVP view, which must be visited.
  const SKIP = /excel|csv|複製|\bcopy\b|列印|\bprint\b|下載|\bdownload\b|安裝|\binstall\b|^\s*(中文|EN)\s*$/i;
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
    // Five levels are enough to reach a row or card; going higher re-reads whole pages.
    let depth = 0;
    for (let a = el.parentElement; a && a !== document.body && depth < 5; a = a.parentElement, depth++) {
      const t = norm((a.textContent || '').slice(0, own + 400));
      if (t.length > own + 15) return t.slice(0, 60);
    }
    return '';
  };

  const keyOf = (el, view) => `${view}|${contextOf(el)}|${el.tagName}|${labelOf(el).slice(0, 80)}|${signatureOf(el)}`;

  const CLOSE = /close|關閉|^\s*[×✕✖]\s*$/i;
  const isClose = el => CLOSE.test(labelOf(el)) || CLOSE.test(el.getAttribute('aria-label') || '');

  /** Legacy layout: section tabs live in the header and are driven by crawlLanguage. */
  const isLegacy = () => document.querySelectorAll('header nav button').length > 0;

  const clickables = root =>
    [...root.querySelectorAll('*')].filter(el => {
      if (isLegacy() && el.closest('header')) return false;
      if (el.closest('a[href]')) return false;
      const p = reactProps(el);
      if (!p || typeof p.onClick !== 'function') return false;
      if (el.disabled) return false;
      const label = norm(el.textContent || el.getAttribute('aria-label') || el.getAttribute('title') || '');
      return !SKIP.test(label);
    });

  const selects = root => [...root.querySelectorAll('select')].filter(el => !(isLegacy() && el.closest('header')));

  const setSelect = (sel, value) => {
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(sel, value);
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  };

  /**
   * Every action available now: one per clickable element and one per select option.
   * Close controls come last, so a drawer is explored before it is shut.
   */
  const actions = (view, roots = () => [document.body]) => {
    const list = roots().flatMap(r => clickables(r)).map(el => ({ key: keyOf(el, view), close: isClose(el), run: () => el.click() }));
    roots().flatMap(r => selects(r)).forEach((sel, i) => {
      for (const opt of [...sel.options]) {
        list.push({ key: `${view}|select#${i}|${opt.value}`, close: false, run: () => setSelect(sel, opt.value) });
      }
    });
    return [...list.filter(a => !a.close), ...list.filter(a => a.close)];
  };

  const crawlView = async (view, texts, log, roots, afterAction) => {
    const done = new Set();
    const revisits = new Map();
    let clicks = 0;
    const act = async a => {
      try {
        a.run();
        clicks++;
        window.__uiCrawlProgress.actions++;
      } catch (e) {
        log.push(`action failed in ${view}: ${e.message}`);
      }
      await sleep(25);
      collect(texts);
      if (afterAction) await afterAction();
    };
    collect(texts);
    for (let guard = 0; guard < 20000; guard++) {
      if (guard === 19999) log.push(`action cap reached in ${view}`);
      const fresh = actions(view, roots).find(a => !done.has(a.key));
      if (fresh) {
        done.add(fresh.key);
        await act(fresh);
        continue;
      }
      // Nothing new in this state: replay a known action (a tab, a card, a drawer
      // opener) to reach states that earlier actions hid. Each key twice at most.
      const replay = actions(view, roots).find(a => !a.close && (revisits.get(a.key) || 0) < 2);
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

  const crawlLanguage = async (lang, log, onlyScreens) => {
    const texts = new Set();
    const views = [];
    if (!isLegacy()) {
      await crawlWorkspace(lang, texts, views, log, onlyScreens);
      return { texts: [...texts].sort(), views };
    }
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

  /** Single workspace: the address bar names each screen, so visit them one by one. */
  const go = async search => {
    history.pushState(null, '', `${location.pathname}${search}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
    await sleep(60);
  };
  const screenOf = () => {
    const q = new URLSearchParams(location.search);
    return `${q.get('view') || ''}|${q.get('entity') || ''}|${q.get('id') || ''}`;
  };
  /** The pane beside the list, plus overlays it opens (zoom views, dialogs). */
  const paneRoots = () => [
    document.querySelector('main'),
    ...[...document.querySelectorAll('[role="dialog"], .fixed')].filter(el => !el.closest('main') && !el.closest('header'))
  ].filter(Boolean);

  /** Items in the list: wait until the count stops changing, the list renders a moment after the address changes. */
  const settledItemCount = async () => {
    let last = -1;
    for (let i = 0; i < 25; i++) {
      const now = document.querySelectorAll('nav li button').length;
      if (now > 0 && now === last) return now;
      last = now;
      await sleep(60);
    }
    return last;
  };

  const crawlWorkspace = async (lang, texts, views, log, onlyScreens) => {
    if (onlyScreens) return crawlScreens(lang, onlyScreens, texts, views, log);
    // 1. The list itself: facets, categories, groups (item buttons open screens, crawled below).
    await go(`?lang=${lang}`);
    const listRoots = () => [document.querySelector('header'), document.querySelector('nav')].filter(Boolean);
    const listClicks = await crawlView(`${lang}:list`, texts, log, () => listRoots(), async () => {
      if (!/^\|\|$/.test(screenOf())) await go(`?lang=${lang}${location.search.match(/&(facet|cat|group)=[^&]*/g)?.join('') || ''}`);
    });
    views.push({ view: `${lang}:list`, clicks: listClicks });
    // A search that matches nothing shows the empty-list message.
    await go(`?lang=${lang}&q=zzqx-no-match`);
    collect(texts);

    // 2. Every screen: overview, DVP, then each item of each facet.
    // The DVP report changes with the connector chosen: visit all four.
    const screens = [`?lang=${lang}`];
    for (const gender of ['male', 'female']) {
      for (const type of ['lock', 'slip']) screens.push(`?lang=${lang}&view=dvp&gender=${gender}&type=${type}`);
    }
    for (const facet of ['clause', 'topic', 'fixture']) {
      await go(`?lang=${lang}&facet=${facet}`);
      const count = await settledItemCount();
      for (let i = 0; i < count; i++) {
        await go(`?lang=${lang}&facet=${facet}`);
        await settledItemCount();
        document.querySelectorAll('nav li button')[i].click();
        await sleep(40);
        screens.push(location.search.replace(/&section=[^&]*/, ''));
      }
    }
    await crawlScreens(lang, screens, texts, views, log);
  };

  const crawlScreens = async (lang, screens, texts, views, log) => {
    for (const search of screens) {
      await go(search);
      const home = screenOf();
      const view = `${lang}:${search}`;
      const clicks = await crawlView(view, texts, log, paneRoots, async () => {
        if (screenOf() !== home) await go(search);
      });
      views.push({ view, clicks });
    }
  };

  const languageButton = () =>
    [...document.querySelectorAll('header button')].find(b => /^\s*(中文|EN)\s*$/.test(norm(b.textContent)));

  window.__uiCrawl = async ({ postTo, lang: onlyLang, screens: onlyScreens } = {}) => {
    const log = [];
    window.__uiCrawlProgress = { actions: 0 };
    if (onlyScreens) {
      // Re-visit named screens (query strings, e.g. "?lang=zh&entity=fixture&id=ISO20-E.1") in one language.
      const only = { url: location.pathname, generatedAt: new Date().toISOString(), languages: {}, log };
      only.languages[onlyLang] = await crawlLanguage(onlyLang, log, onlyScreens);
      window.__uiCrawlResult = only;
      if (postTo) await fetch(postTo, { method: 'POST', body: JSON.stringify(only) });
      return { [onlyLang]: { segments: only.languages[onlyLang].texts.length, views: only.languages[onlyLang].views } };
    }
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
