// ==UserScript==
// @name         X Ads Cleaner
// @name:zh-CN   X 广告净化
// @name:en      X Ads Cleaner
// @namespace    https://github.com/Hawk-Song/scripts
// @version      1.0.3
// @description        Remove promoted posts, promoted accounts and promoted trends on X (x.com / twitter.com) at the data layer. Ads are stripped from the GraphQL response before React ever sees them, so nothing flickers, nothing leaves a gap, and the timeline never jumps.
// @description:en     Remove promoted posts, promoted accounts and promoted trends on X (x.com / twitter.com) at the data layer. Ads are stripped from the GraphQL response before React ever sees them, so nothing flickers, nothing leaves a gap, and the timeline never jumps.
// @description:zh-CN  在 X（x.com / twitter.com）上去掉推广推文、推广账号与推广趋势。广告在 GraphQL 响应交给 React 之前就被摘掉，从不进入 DOM，因此不闪屏、不留空白、不干扰滚动。
// @homepageURL  https://github.com/Hawk-Song/scripts
// @supportURL   https://github.com/Hawk-Song/scripts/issues
// @author       YimoLab
// @icon         data:image/png;base64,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
// @license      MIT
// @match        https://x.com/*
// @match        https://twitter.com/*
// @match        https://mobile.twitter.com/*
// @match        https://pro.x.com/*
// @run-at       document-start
// @grant        none
// @noframes
// @downloadURL  https://raw.githubusercontent.com/Hawk-Song/scripts/main/x-ads-cleaner.user.js
// @updateURL    https://raw.githubusercontent.com/Hawk-Song/scripts/main/x-ads-cleaner.user.js
// ==/UserScript==
// Based on https://greasyfork.org/scripts/603911 (v1.0.2, MIT)


(function () {
  'use strict';

  /* ═══════════════════════════ 配置区 ═══════════════════════════ */

  const CFG = {
    network: true,
    domSafe: true,
    domTimeline: false,      // 时间线折叠：会破坏 SPA 返回时的滚动恢复，默认关
    persist: true,
    storageKey: 'xad:enabled',
    debug: false,
    sampleLimit: 3,
    sampleBytes: 6000,
  };

  const SEL = {
    ad: '[data-testid="placementTracking"]',
    safe: 'div[data-testid="UserCell"], div[data-testid="trend"]',
    timeline: 'div[data-testid="cellInnerDiv"]',
    subscribe: ':is(a[href="/i/premium_sign_up"], a[href^="/i/premium_sign_up?"]):not(nav a):not(aside a):not([role="dialog"] a)',
  };

  const STYLE_ID = 'xad-style';
  const ATTR_OFF = 'data-xad-off';
  const ATTR_HIDDEN = 'data-xad-hidden';
  const ATTR_TL = 'data-xad-timeline-dom';

  /* ═══════════════════════════ 统计 / 探针 ═══════════════════════════ */

  const stat = {
    worlds: [],
    xhrCalls: 0,      // responseText 被读取次数（readyState 4）
    xhrHits: 0,       // XHR 通道命中数
    textCalls: 0,
    textHits: 0,
    jsonCalls: 0,
    jsonHits: 0,
    bodyGets: 0,      // response.body 被访问次数 → 判断是否流式读取
    netRemoved: 0,
    domHidden: 0,
    orphan: 0,
    samples: 0,
  };

  const probe = {
    lastUrls: [],
    samples: [],
  };

  const log = (...args) => {
    if (CFG.debug) console.log('%c[XAD]', 'color:#1d9bf0;font-weight:700', ...args);
  };

  function pushCapped(arr, value, cap) {
    arr.push(value);
    if (arr.length > cap) arr.splice(0, arr.length - cap);
  }

  function collectWorlds() {
    const list = [{ name: 'window', win: window }];
    try {
      if (typeof unsafeWindow !== 'undefined' && unsafeWindow) {
        if (unsafeWindow !== window) list.push({ name: 'unsafeWindow', win: unsafeWindow });
        else list[0].name = 'window';
      }
    } catch (e) {
      /* ignore */
    }
    return list;
  }

  /* ═══════════════════════════ 推广条目识别 ═══════════════════════════ */

  /**
   * 「已推广 / Promoted」这类标签在 socialContext.text 里的各种写法。
   * 新版广告的左上角小火箭就是这一层渲染出来的，某些情况下它比
   * promoted_metadata 出现得更早、也更稳定。
   */
  const PROMOTED_LABELS = [
    'promoted',
    'sponsored',
    '已推广',
    '推广',
    '广告',
    '贊助',
    '赞助',
    'anzeige',
    'gesponsert',
    'プロモーション',
    'スポンサー',
    '홍보',
    'promocionado',
    'patrocinado',
    'sponsorisé',
  ];

  function contextIsPromoted(ctx) {
    if (!ctx || typeof ctx !== 'object') return false;
    const text = ctx.text;
    if (typeof text !== 'string') return false;
    const t = text.trim().toLowerCase();
    if (!t) return false;
    for (let i = 0; i < PROMOTED_LABELS.length; i += 1) {
      const label = PROMOTED_LABELS[i];
      if (t === label || t.indexOf(label) === 0) return true;
    }
    return false;
  }

  function contentIsPromoted(itemContent) {
    if (!itemContent || typeof itemContent !== 'object') return false;

    if (itemContent.promotedMetadata) return true;
    if (itemContent.promoted_metadata) return true;
    if (itemContent.adMetadata) return true;
    if (itemContent.ad_metadata) return true;
    if (itemContent.advertisingMetadata) return true;
    if (itemContent.advertising_metadata) return true;

    if (contextIsPromoted(itemContent.socialContext)) return true;

    const results = itemContent.tweet_results;
    const result = results && results.result;
    if (result) {
      if (result.promoted_metadata) return true;
      if (result.promotedMetadata) return true;
      if (result.ad_metadata) return true;
      if (result.adMetadata) return true;
      if (contextIsPromoted(result.socialContext)) return true;
      const inner = result.tweet;
      if (inner) {
        if (inner.promoted_metadata) return true;
        if (inner.promotedMetadata) return true;
        if (inner.ad_metadata) return true;
        if (inner.adMetadata) return true;
        if (contextIsPromoted(inner.socialContext)) return true;
      }
    }
    return false;
  }

  const PROMOTED_ID_RE = /^(promoted|ad-|advert|sponsored)/i;
  const PROMOTED_COMPONENT_RE = /^(promoted|advert|sponsored|ad[-_]|promo[-_])/i;

  /** clientEventInfo.component 在推广位上会是 promoted-tweet / promoted-trend 之类 */
  function componentIsPromoted(info) {
    if (!info || typeof info !== 'object') return false;
    const c = info.component;
    return typeof c === 'string' && PROMOTED_COMPONENT_RE.test(c);
  }

  function nodeIsPromoted(node) {
    if (!node || typeof node !== 'object' || Array.isArray(node)) return false;

    if (typeof node.entryId === 'string' && PROMOTED_ID_RE.test(node.entryId)) return true;
    if (typeof node.moduleEntryId === 'string' && PROMOTED_ID_RE.test(node.moduleEntryId)) return true;

    if (contextIsPromoted(node.socialContext)) return true;
    if (componentIsPromoted(node.clientEventInfo)) return true;

    const content = node.content;
    if (content) {
      if (contentIsPromoted(content.itemContent)) return true;
      if (componentIsPromoted(content.clientEventInfo)) return true;
    }

    const item = node.item;
    if (item) {
      if (contentIsPromoted(item.itemContent)) return true;
      if (componentIsPromoted(item.clientEventInfo)) return true;
    }

    return false;
  }

  function walk(node, counters) {
    if (Array.isArray(node)) {
      for (let i = node.length - 1; i >= 0; i -= 1) {
        const value = node[i];
        if (nodeIsPromoted(value)) {
          node.splice(i, 1);
          counters.removed += 1;
          continue;
        }
        if (value && typeof value === 'object') walk(value, counters);
      }
      return;
    }
    if (node && typeof node === 'object') {
      const keys = Object.keys(node);
      for (let i = 0; i < keys.length; i += 1) {
        const v = node[keys[i]];
        if (v && typeof v === 'object') walk(v, counters);
      }
    }
  }

  function scrubData(data) {
    if (!data || typeof data !== 'object') return 0;
    const counters = { removed: 0 };
    try {
      walk(data, counters);
    } catch (e) {
      log('walk 失败', e);
      return 0;
    }
    if (counters.removed) stat.netRemoved += counters.removed;
    return counters.removed;
  }

  /** JSON 文本 → 过滤后的 JSON 文本（无变化时原样返回同一个字符串引用） */
  function processJsonText(raw, url) {
    if (typeof raw !== 'string' || raw.length < 16) return raw;

    let i = 0;
    while (i < raw.length) {
      const c = raw.charCodeAt(i);
      if (c === 32 || c === 10 || c === 13 || c === 9 || c === 0xfeff) i += 1;
      else break;
    }
    const first = raw.charCodeAt(i);
    if (first !== 123 && first !== 91) return raw;

    // 关键的性能闸门：绝大多数响应不含推广内容，一次子串扫描就放行，
    // 不做 JSON.parse。缺了这一步，X 每读一次 responseText 就要把整个响应完整解析一遍
    // —— 实测 X 一次会话会读 70+ 次，滚动时直接掉帧。
    if (
      raw.indexOf('promoted') === -1 &&
      raw.indexOf('ad_') === -1 &&
      raw.indexOf('adMetadata') === -1 &&
      raw.indexOf('sponsor') === -1
    ) {
      return raw;
    }

    let data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      return raw;
    }

    const counters = { removed: 0 };
    try {
      walk(data, counters);
    } catch (e) {
      return raw;
    }

    if (!counters.removed) {
      sniffSample(raw, url);
      return raw;
    }

    stat.netRemoved += counters.removed;
    if (url) pushCapped(probe.lastUrls, String(url).split('?')[0], 8);
    log('摘除', counters.removed, url || '');
    return JSON.stringify(data);
  }

  function sniffSample(raw, url) {
    if (probe.samples.length >= CFG.sampleLimit) return;
    // 抓「看起来像推广但没删掉」的样本：英文/中文标签、推广元数据、socialContext
    const looksPromoted =
      /promoted|adMetadata|ad_metadata|sponsor|"ad[A-Z_]/i.test(raw) ||
      raw.indexOf('已推广') !== -1 ||
      raw.indexOf('"socialContext"') !== -1;
    if (!looksPromoted) return;
    probe.samples.push({
      url: String(url || '(unknown)').split('?')[0],
      head: raw.slice(0, CFG.sampleBytes),
    });
    stat.samples = probe.samples.length;
    log('已抓样', url);
  }

  /* ═══════════════════════════ 层 1：XHR ═══════════════════════════ */

  const xhrMemo = new WeakMap();
  const scrubbedObjects = new WeakSet();

  function installXhrHook(win, worldName) {
    const XHR = win && win.XMLHttpRequest;
    if (!XHR || !XHR.prototype) return false;
    const proto = XHR.prototype;
    if (proto.__xadXhrWrapped) return true;

    let ok = false;
    const canAccess = (v) => {
      try {
        return v instanceof win.ArrayBuffer || v instanceof win.Blob;
      } catch (e) {
        return false;
      }
    };

    // responseText：X 的 GraphQL 客户端最常见的读法
    try {
      const desc = Object.getOwnPropertyDescriptor(proto, 'responseText');
      if (desc && typeof desc.get === 'function' && desc.configurable !== false) {
        const nativeGet = desc.get;
        Object.defineProperty(proto, 'responseText', {
          configurable: true,
          enumerable: desc.enumerable,
          get: function () {
            const raw = nativeGet.call(this);
            if (!CFG.network || !isOn() || this.readyState !== 4) return raw;
            stat.xhrCalls += 1;
            try {
              const memo = xhrMemo.get(this);
              if (memo && memo.raw === raw) return memo.out;

              const url = this.responseURL || '';
              const out = processJsonText(raw, url);
              xhrMemo.set(this, { raw, out });
              if (out !== raw) {
                stat.xhrHits += 1;
                log(`[${worldName}] xhr 摘除`, url.split('?')[0]);
              }
              return out;
            } catch (e) {
              return raw;
            }
          },
        });
        ok = true;
      }
    } catch (e) {
      log('responseText 不可 patch', e);
    }

    // response：responseType 为 json 时返回对象，就地过滤
    try {
      const desc = Object.getOwnPropertyDescriptor(proto, 'response');
      if (desc && typeof desc.get === 'function' && desc.configurable !== false) {
        const nativeGet = desc.get;
        Object.defineProperty(proto, 'response', {
          configurable: true,
          enumerable: desc.enumerable,
          get: function () {
            const value = nativeGet.call(this);
            if (!CFG.network || !isOn() || this.readyState !== 4) return value;
            try {
              if (value && typeof value === 'object' && !canAccess(value) && !scrubbedObjects.has(value)) {
                scrubbedObjects.add(value);
                const removed = scrubData(value);
                if (removed) {
                  stat.xhrHits += 1;
                  const url = this.responseURL || '';
                  if (url) pushCapped(probe.lastUrls, String(url).split('?')[0], 8);
                }
              }
            } catch (e) {
              /* ignore */
            }
            return value;
          },
        });
        ok = true;
      }
    } catch (e) {
      log('response 不可 patch', e);
    }

    if (ok) proto.__xadXhrWrapped = true;
    return ok;
  }

  /* ═══════════════════════════ 层 2：Response ═══════════════════════════ */

  function installResponseHooks(win, worldName) {
    const proto = win && win.Response && win.Response.prototype;
    if (!proto) return { text: false, json: false, body: false };

    let textOk = false;
    let jsonOk = false;
    let bodyOk = false;

    // 用 body 的次数，用来判断 X 是不是走流式读取
    try {
      const desc = Object.getOwnPropertyDescriptor(proto, 'body');
      if (desc && typeof desc.get === 'function' && !desc.get.__xadWrapped) {
        const nativeGet = desc.get;
        const g = function () {
          stat.bodyGets += 1;
          return nativeGet.call(this);
        };
        g.__xadWrapped = true;
        Object.defineProperty(proto, 'body', {
          configurable: true,
          enumerable: desc.enumerable,
          get: g,
        });
        bodyOk = true;
      }
    } catch (e) {
      /* ignore */
    }

    try {
      if (typeof proto.text === 'function' && !proto.text.__xadWrapped) {
        const nativeText = proto.text;
        const wrapped = function () {
          const promise = nativeText.apply(this, arguments);
          if (!CFG.network || !isOn() || this.__xadDone === true) return promise;
          stat.textCalls += 1;
          const self = this;
          return promise.then((raw) => {
            try {
              let url = '';
              try {
                url = self.url || '';
              } catch (e) {
                /* ignore */
              }
              const out = processJsonText(raw, url);
              if (out !== raw) {
                stat.textHits += 1;
                try {
                  self.__xadDone = true;
                } catch (e) {
                  /* ignore */
                }
              }
              return out;
            } catch (e) {
              return raw;
            }
          });
        };
        wrapped.__xadWrapped = true;
        proto.text = wrapped;
        textOk = true;
      } else if (proto.text && proto.text.__xadWrapped) {
        textOk = true;
      }
    } catch (e) {
      log('text 不可 patch', e);
    }

    try {
      if (typeof proto.json === 'function' && !proto.json.__xadWrapped) {
        const nativeJson = proto.json;
        const wrapped = function () {
          const promise = nativeJson.apply(this, arguments);
          if (!CFG.network || !isOn() || this.__xadDone === true) return promise;
          stat.jsonCalls += 1;
          return promise.then((data) => {
            if (!data || typeof data !== 'object') return data;
            const removed = scrubData(data);
            if (removed) {
              stat.jsonHits += 1;
              try {
                pushCapped(probe.lastUrls, String(this.url || '').split('?')[0], 8);
              } catch (e) {
                /* ignore */
              }
            }
            return data;
          });
        };
        wrapped.__xadWrapped = true;
        proto.json = wrapped;
        jsonOk = true;
      } else if (proto.json && proto.json.__xadWrapped) {
        jsonOk = true;
      }
    } catch (e) {
      log('json 不可 patch', e);
    }

    return { text: textOk, json: jsonOk, body: bodyOk };
  }

  function installAllHooks() {
    const worlds = collectWorlds();
    stat.worlds = [];

    for (let i = 0; i < worlds.length; i += 1) {
      const { win, name } = worlds[i];
      let xhr = false;
      let resp = { text: false, json: false, body: false };

      try {
        xhr = installXhrHook(win, name);
      } catch (e) {
        log('xhr hook 异常', e);
      }
      try {
        resp = installResponseHooks(win, name);
      } catch (e) {
        log('response hook 异常', e);
      }

      const parts = [];
      if (xhr) parts.push('xhr');
      if (resp.text) parts.push('text');
      if (resp.json) parts.push('json');
      if (resp.body) parts.push('body');
      if (parts.length) stat.worlds.push(`${name}:${parts.join('+')}`);
    }

    log('已装钩子', stat.worlds);
    return stat.worlds.length > 0;
  }

  /* ═══════════════════════════ 层 3：DOM 兜底（只碰安全区） ═══════════════════════════ */

  const CSS = [
    `html:not([${ATTR_OFF}="1"]) :is(div[data-testid="UserCell"], div[data-testid="trend"]):has(${SEL.ad}){display:none!important}`,
    `html:not([${ATTR_OFF}="1"]) [${ATTR_HIDDEN}="1"]{display:none!important;border:0!important;padding:0!important;margin:0!important;min-height:0!important}`,
    `html:not([${ATTR_OFF}="1"])[${ATTR_TL}="1"] div[data-testid="cellInnerDiv"]:has(${SEL.ad}){display:none!important}`,
    `html:not([${ATTR_OFF}="1"]) ${SEL.subscribe}{display:none!important}`,
  ].join('\n');

  function $id(id) {
    return document.getElementById(id);
  }

  function injectCSS() {
    const root = document.documentElement;
    if (!root || $id(STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CSS;
    const head = document.head;
    if (head) head.insertBefore(style, head.firstChild);
    else root.insertBefore(style, root.firstChild);
  }

  function markBox(box) {
    if (!box || box.nodeType !== 1) return;
    if (box.getAttribute(ATTR_HIDDEN) === '1') return;
    box.setAttribute(ATTR_HIDDEN, '1');
    stat.domHidden += 1;
  }

  function climb(mark, allowTimeline) {
    const selector = allowTimeline ? SEL.safe + ',' + SEL.timeline : SEL.safe;
    let el = mark;
    let best = null;
    let hops = 0;
    while (el && el.nodeType === 1) {
      try {
        if (el.matches(selector)) best = el;
      } catch (e) {
        /* ignore */
      }
      el = el.parentElement;
      if (++hops > 16) break;
    }
    return best;
  }

  function sweep() {
    if (!isOn() || (!CFG.domSafe && !CFG.domTimeline)) return;

    let nodes;
    try {
      nodes = document.querySelectorAll(SEL.ad);
    } catch (e) {
      return;
    }
    if (!nodes.length) {
      stat.orphan = 0;
      return;
    }

    let orphan = 0;
    for (let i = 0; i < nodes.length; i += 1) {
      const box = climb(nodes[i], CFG.domTimeline);
      if (box) markBox(box);
      else orphan += 1;
    }
    stat.orphan = orphan;
  }

  let sweepTimer = 0;

  function scheduleSweep(delay) {
    clearTimeout(sweepTimer);
    sweepTimer = setTimeout(() => {
      if (typeof requestIdleCallback === 'function') {
        requestIdleCallback(() => sweep(), { timeout: 1200 });
      } else {
        sweep();
      }
    }, delay || 0);
  }

  /* ═══════════════════════════ 开关 ═══════════════════════════ */

  function isOn() {
    const root = document.documentElement;
    return !root || root.getAttribute(ATTR_OFF) !== '1';
  }

  function setOn(on) {
    const root = document.documentElement;
    if (!root) return;
    if (on) root.removeAttribute(ATTR_OFF);
    else root.setAttribute(ATTR_OFF, '1');

    if (CFG.persist) {
      try {
        localStorage.setItem(CFG.storageKey, on ? '1' : '0');
      } catch (e) {
        /* ignore */
      }
    }

    if (on) scheduleSweep(0);
    toast(on ? '广告净化 · 已开启' : '广告净化 · 已暂停');
    log('开关', on);
  }

  function restoreState() {
    if (!CFG.persist) return;
    try {
      if (localStorage.getItem(CFG.storageKey) === '0' && document.documentElement) {
        document.documentElement.setAttribute(ATTR_OFF, '1');
      }
    } catch (e) {
      /* ignore */
    }
  }

  /* ═══════════════════════════ 轻提示 ═══════════════════════════ */

  let toastEl = null;
  let toastTimer = 0;

  function toast(message) {
    if (!message) return;
    const host = document.body || document.documentElement;
    if (!host) return;

    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.setAttribute('id', 'xad-toast');
      toastEl.style.cssText = [
        'position:fixed',
        'left:50%',
        'bottom:88px',
        'transform:translate(-50%,10px)',
        'max-width:min(80vw,420px)',
        'padding:9px 18px',
        'border-radius:999px',
        'background:rgba(12,12,14,.86)',
        'color:#fff',
        'font:500 13.5px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif',
        'letter-spacing:.2px',
        'text-align:center',
        'white-space:nowrap',
        'border:1px solid rgba(255,255,255,.12)',
        'box-shadow:0 6px 22px rgba(0,0,0,.32)',
        '-webkit-backdrop-filter:blur(10px)',
        'backdrop-filter:blur(10px)',
        'pointer-events:none',
        'opacity:0',
        'z-index:2147483646',
        'will-change:opacity,transform',
      ].join(';');
      host.appendChild(toastEl);
    }

    toastEl.textContent = message;

    if (typeof toastEl.animate === 'function') {
      toastEl.getAnimations().forEach((a) => a.cancel());
      toastEl.animate(
        [
          { opacity: 0, transform: 'translate(-50%,10px)' },
          { opacity: 1, transform: 'translate(-50%,0)' },
        ],
        { duration: 180, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' },
      );
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastEl.getAnimations().forEach((a) => a.cancel());
        toastEl.animate(
          [
            { opacity: 1, transform: 'translate(-50%,0)' },
            { opacity: 0, transform: 'translate(-50%,-6px)' },
          ],
          { duration: 200, easing: 'ease-in', fill: 'forwards' },
        );
      }, 1500);
    } else {
      toastEl.style.opacity = '1';
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastEl.style.opacity = '0';
      }, 1500);
    }
  }

  /* ═══════════════════════════ 快捷键 ═══════════════════════════ */

  function installHotkey() {
    window.addEventListener(
      'keydown',
      (e) => {
        if (!e.ctrlKey || !e.altKey || e.shiftKey || e.metaKey) return;
        if (e.code !== 'KeyA') return;
        e.preventDefault();
        e.stopPropagation();
        setOn(!isOn());
      },
      true,
    );
  }

  /* ═══════════════════════════ 对外 API ═══════════════════════════ */

  function exposeAPI() {
    const api = {
      version: '2.4.0',
      get enabled() {
        return isOn();
      },
      get stats() {
        return Object.assign({}, stat);
      },
      enable() {
        setOn(true);
      },
      disable() {
        setOn(false);
      },
      toggle() {
        setOn(!isOn());
      },
      debug(on) {
        CFG.debug = on !== false;
        log('debug', CFG.debug);
        return CFG.debug;
      },
      network(on) {
        CFG.network = on !== false;
        toast(CFG.network ? '数据层过滤 · 开' : '数据层过滤 · 关');
        return CFG.network;
      },
      dom(on) {
        CFG.domSafe = on !== false;
        toast(CFG.domSafe ? '安全区折叠 · 开' : '安全区折叠 · 关');
        if (CFG.domSafe) scheduleSweep(0);
        return CFG.domSafe;
      },
      timelineDom(on) {
        const root = document.documentElement;
        if (!root) return false;
        CFG.domTimeline = !!on;
        if (on) root.setAttribute(ATTR_TL, '1');
        else root.removeAttribute(ATTR_TL);
        if (on) scheduleSweep(0);
        toast(on ? '时间线折叠 · 开（返回会跳顶）' : '时间线折叠 · 关');
        return CFG.domTimeline;
      },
      rescan() {
        sweep();
        return Object.assign({}, stat);
      },
      sample(index) {
        const s = probe.samples[index || 0];
        return s ? `URL: ${s.url}\n\n${s.head}` : '(还没有抓到样本，先去首页 / 搜索页滚几下再试)';
      },
      samples() {
        return probe.samples.map((s, i) => `${i}: ${s.url}`);
      },
      rehook() {
        installAllHooks();
        return stat.worlds.slice();
      },
      /** 判断 X 到底用哪条通道读数据 */
      channel() {
        const s = stat;
        const parsed = s.xhrHits + s.textHits + s.jsonHits;
        return {
          xhr: { calls: s.xhrCalls, hits: s.xhrHits },
          responseText: { calls: s.textCalls, hits: s.textHits },
          responseJson: { calls: s.jsonCalls, hits: s.jsonHits },
          bodyStream: s.bodyGets,
          hits: parsed,
          removed: s.netRemoved,
          verdict:
            s.xhrCalls > 0
              ? 'XHR（已接管）'
              : s.textCalls > 0
                ? 'Response.text（已接管）'
                : s.jsonCalls > 0
                  ? 'Response.json（已接管）'
                  : s.bodyGets > 0
                    ? 'response.body 流式读取（需要另一套方案）'
                    : '还没有观测到数据请求，先滚动页面',
        };
      },
      diag() {
        return {
          enabled: isOn(),
          network: CFG.network,
          domSafe: CFG.domSafe,
          domTimeline: CFG.domTimeline,
          worlds: stat.worlds.slice(),
          channel: api.channel(),
          stats: Object.assign({}, stat),
          recentUrls: probe.lastUrls.slice(-8),
          sampleCount: probe.samples.length,
          adNodesInDom: document.querySelectorAll(SEL.ad).length,
        };
      },
    };

    const worlds = collectWorlds();
    for (let i = 0; i < worlds.length; i += 1) {
      try {
        worlds[i].win.xad = api;
      } catch (e) {
        /* ignore */
      }
    }
  }

  /* ═══════════════════════════ 启动 ═══════════════════════════ */

  installAllHooks();
  setTimeout(installAllHooks, 0);
  setTimeout(installAllHooks, 300);

  function boot() {
    injectCSS();
    restoreState();
    installHotkey();
    exposeAPI();
    scheduleSweep(300);

    window.addEventListener('scroll', () => scheduleSweep(400), { passive: true });
    setInterval(() => {
      if (!document.hidden) scheduleSweep(0);
    }, 4000);
    setInterval(() => {
      if (!$id(STYLE_ID)) injectCSS();
    }, 5000);
  }

  function whenRoot(fn) {
    if (document.documentElement) {
      fn();
      return;
    }
    const ob = new MutationObserver(() => {
      if (document.documentElement) {
        ob.disconnect();
        fn();
      }
    });
    ob.observe(document, { childList: true, subtree: true });
  }

  whenRoot(boot);
})();