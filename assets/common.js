/* 共用：章節清單、頁首、目錄、主題切換、KaTeX、測驗、矩陣與畫布工具 */
(function () {
  'use strict';

  // 新增一章時，在這裡加一行（done: 網頁是否完成）
  const CHAPTERS = [
    { id: 'c0', no: 'C0', title: '課程導論：什麼是電腦視覺', desc: '四大任務、傳統 vs 現代電腦視覺、課程規則', done: true },
    { id: 'c1', no: 'C1', title: '視覺機器學習模型', desc: 'SVM、KNN、PCA、神經網路、損失函數、梯度下降、優化器', done: true },
    { id: 'c2', no: 'C2', title: '卷積神經網路（CNN）', desc: '卷積、padding、stride、ReLU、pooling、參數量計算', done: true },
    { id: 'c3', no: 'C3', title: '模型品質與改進', desc: '混淆矩陣、Precision／Recall／F1、Overfitting、L1／L2、Dropout、Early Stopping、BN、資料擴增', done: true },
    { id: 'c4', no: 'C4', title: '進階影像視覺模型（Part 1）', desc: 'VGG、Inception、ResNet、GAP、SqueezeNet、MobileNet、EfficientNet', done: true },
    { id: 'c4-2', no: 'C4-2', title: '進階影像視覺模型（Part 2）', desc: 'DenseNet、Dense Block、增長率、Bottleneck、過渡層、DenseNet-BC', done: true },
    { id: 'c5', no: 'C5', title: '遷移學習與微調', desc: '特徵提取、微調、Full／Partial（Last-k）、PEFT（LoRA）、Regularized（L2-SP）', done: true },
    { id: 'c6', no: 'C6', title: '物件偵測（Part 1）', desc: 'IoU、NMS、TP／FP／FN、Precision／Recall、mAP、COCO、R-CNN、Fast R-CNN、Faster R-CNN', done: true },
    { id: 'c6-2', no: 'C6-2', title: '物件偵測（Part 2）', desc: 'YOLO、SSD、YOLOv3、FPN、EfficientDet（BiFPN）、ViT、DETR、匈牙利演算法', done: true },
    { id: 'c7', no: 'C7', title: '影像分割', desc: '語意／實例分割、FCN、Transposed Conv、U-Net、SegNet、Mask R-CNN、RoIAlign、mIoU、Dice', done: true },
    { id: 'c8', no: 'C8', title: '生成模型：AE、VAE、GAN 與 Diffusion', desc: 'Autoencoder、VAE（重參數化、KL）、GAN（生成器／判別器、mode collapse）、Diffusion、LDM', done: true },
    { id: 'c9', no: 'C9', title: '網路壓縮', desc: 'Pruning（APoZ、彩券假說）、Knowledge Distillation（溫度）、Quantization（PTQ／QAT、STE）、聚類、Dynamic Computation', done: true },
  ];
  // 課程識別：螢光筆（highlighter.js）的 localStorage 前綴與匯出檔名。其他課程的筆記若部署在
  // 同一個 github.io 網域，localStorage 是共用的，靠這個前綴分開
  const COURSE = { id: 'cv', name: 'ComputerVision' };
  const EXAMS = [
    { name: '期中考', date: '2026-10-29' },
    { name: '期末考', date: '2026-12-17' },
  ];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function el(tag, attrs = {}, children = []) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    for (const c of [].concat(children)) if (c != null) e.append(c);
    return e;
  }

  // 數字格式：去掉多餘的 0
  function fmt(n, d = 3) {
    if (!isFinite(n)) return String(n);
    const r = Number(n.toFixed(d));
    return Object.is(r, -0) ? '0' : String(r);
  }
  const int = (n) => Math.round(n).toLocaleString('en-US');

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, val);
    } catch (e) { return null; }
  }

  /* ---------- 主題 ---------- */
  function applyTheme(t) {
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
    document.dispatchEvent(new Event('themechange'));
  }
  applyTheme(store('cv-theme'));
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      document.dispatchEvent(new Event('themechange'));
    });
  }
  function isDark() {
    const t = document.documentElement.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  /* ---------- 頁首 ---------- */
  function buildTopbar() {
    const current = document.body.dataset.chapter || 'home';
    const inChapter = current !== 'home';
    const prefix = inChapter ? '../' : '';
    const nav = el('nav', { class: 'chapnav', 'aria-label': '章節' });
    nav.append(el('a', { href: prefix + 'index.html', text: '首頁', class: current === 'home' ? 'active' : '' }));
    for (const c of CHAPTERS) {
      if (!c.done) continue;
      nav.append(el('a', {
        href: prefix + 'chapters/' + c.id + '.html',
        text: c.no, title: c.title, class: current === c.id ? 'active' : '',
      }));
    }
    nav.append(el('a', {
      href: prefix + 'chapters/final-review.html', text: '總整理', title: '期末總整理', class: current === 'review' ? 'active' : '',
    }));
    nav.append(el('a', {
      href: prefix + 'chapters/quiz.html', text: '題庫', title: '模擬題庫', class: current === 'quiz' ? 'active' : '',
    }));
    nav.append(el('a', {
      href: prefix + 'chapters/exam.html', text: '考題', title: '考題問答', class: current === 'exam' ? 'active' : '',
    }));
    const themeBtn = el('button', { class: 'icon-btn', type: 'button', title: '切換深色／淺色' });
    const label = () => { themeBtn.textContent = isDark() ? '☀ 淺色' : '☾ 深色'; };
    label();
    themeBtn.addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      store('cv-theme', next);
      applyTheme(next);
      label();
    });
    const hlMenu = window.Highlighter ? window.Highlighter.menu() : null;
    const bar = el('header', { class: 'topbar' }, [
      el('div', { class: 'topbar-inner' }, [
        el('a', { class: 'brand', href: prefix + 'index.html', text: '👁️ 電腦視覺筆記' }),
        nav, hlMenu, themeBtn,
      ]),
    ]);
    document.body.prepend(bar);
  }

  /* ---------- 目錄 ---------- */
  function buildToc() {
    const toc = $('.toc');
    const main = $('main');
    if (!toc || !main) return;
    const heads = $$('h2, h3', main).filter((h) => !h.closest('.widget, .quiz, .callout'));
    let n = 0;
    const links = [];
    for (const h of heads) {
      if (!h.id) h.id = 'sec-' + (++n);
      const a = el('a', { href: '#' + h.id, text: h.textContent, class: h.tagName === 'H3' ? 'sub' : '' });
      toc.append(a);
      links.push([h, a]);
    }
    // 目前位置 = 最後一個已捲過頁首的標題
    let ticking = false;
    const sync = () => {
      ticking = false;
      let cur = links[0];
      for (const l of links) { if (l[0].getBoundingClientRect().top < 110) cur = l; else break; }
      links.forEach(([, a]) => a.classList.toggle('active', cur && a === cur[1]));
      if (cur) {
        const a = cur[1], t = toc.getBoundingClientRect(), r = a.getBoundingClientRect();
        if (r.top < t.top || r.bottom > t.bottom) toc.scrollTop += r.top - t.top - t.height / 3;
      }
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(sync); } }, { passive: true });
    sync();
  }

  /* ---------- KaTeX ---------- */
  function renderMath(root = document.body) {
    if (!window.renderMathInElement) return;
    window.renderMathInElement(root, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '\\(', right: '\\)', display: false },
      ],
      throwOnError: false,
    });
  }
  // 把 TeX 字串渲染進元素（互動元件用）
  function tex(elm, s, display = false) {
    if (window.katex) window.katex.render(s, elm, { displayMode: display, throwOnError: false });
    else elm.textContent = s;
  }

  /* ---------- 測驗 ---------- */
  function initQuizzes() {
    for (const q of $$('.quiz[data-answer]')) {
      const ans = q.dataset.answer;
      const explain = $('.explain', q);
      const btns = $$('.opts button', q);
      for (const b of btns) {
        b.type = 'button';
        b.addEventListener('click', () => {
          const ok = b.dataset.opt === ans;
          b.classList.add(ok ? 'right' : 'wrong');
          if (ok) {
            btns.forEach((x) => { x.disabled = true; });
            if (explain) explain.hidden = false;
          } else {
            b.disabled = true;
          }
        });
      }
      if (explain) {
        const reveal = el('button', { class: 'btn', type: 'button', text: '直接看解答', style: 'margin-top:8px' });
        reveal.addEventListener('click', () => {
          btns.forEach((x) => {
            x.disabled = true;
            if (x.dataset.opt === ans) x.classList.add('right');
          });
          explain.hidden = false;
          reveal.remove();
        });
        explain.before(reveal);
      }
    }
  }

  /* ---------- 逐步展開 ---------- */
  // <div class="steps"><p class="steps-title">…</p><ol><li>…</li></ol></div>
  // 一開始只顯示題目，按「下一步」一次多顯示一步
  function initSteps() {
    for (const box of $$('.steps')) {
      const items = $$('ol > li', box);
      if (!items.length) continue;
      let shown = 0;
      const next = el('button', { class: 'btn primary', type: 'button' });
      const all = el('button', { class: 'btn', type: 'button', text: '全部展開' });
      const reset = el('button', { class: 'btn', type: 'button', text: '收起' });
      const count = el('span', { class: 'muted', style: 'font-size:.88rem' });
      const sync = () => {
        items.forEach((li, i) => { li.hidden = i >= shown; });
        next.textContent = shown === 0 ? '開始第 1 步 ▶' : '下一步 ▶';
        next.disabled = all.disabled = shown >= items.length;
        reset.hidden = shown === 0;
        count.textContent = shown >= items.length ? `共 ${items.length} 步，全部展開` : `${shown}／${items.length} 步`;
      };
      next.addEventListener('click', () => { shown = Math.min(items.length, shown + 1); sync(); });
      all.addEventListener('click', () => { shown = items.length; sync(); });
      reset.addEventListener('click', () => { shown = 0; sync(); });
      box.append(el('div', { class: 'steps-ctrl' }, [next, all, reset, count]));
      sync();
    }
  }

  /* ---------- 問答閱讀筆記 ---------- */
  // <div class="qa"><details class="qa-item"><summary>問題</summary><div>答案</div></details>…</div>
  // 在開頭加「全部展開／全部收起」
  function initQa() {
    for (const box of $$('.qa')) {
      const items = $$('details.qa-item', box);
      if (!items.length) continue;
      const open = el('button', { class: 'btn', type: 'button', text: '全部展開' });
      const close = el('button', { class: 'btn', type: 'button', text: '全部收起' });
      open.addEventListener('click', () => items.forEach((d) => { d.open = true; }));
      close.addEventListener('click', () => items.forEach((d) => { d.open = false; }));
      const lead = $('.qa-lead', box);
      const ctrl = el('div', { class: 'qa-ctrl' }, [open, close]);
      if (lead) lead.after(ctrl); else box.prepend(ctrl);
    }
  }

  /* ---------- 矩陣 ---------- */
  // M: 2D 陣列；opts.cls(i,j,v) 回傳 class 字串；opts.onClick(i,j)；opts.text(i,j,v)
  function matrix(M, opts = {}) {
    const rows = M.length;
    const cols = rows ? M[0].length : 0;
    const g = el('div', { class: 'matrix' + (opts.small ? ' small' : '') });
    g.style.gridTemplateColumns = `repeat(${cols}, auto)`;
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const v = M[i][j];
        const txt = opts.text ? opts.text(i, j, v) : (v === null || v === undefined ? '' : fmt(v, 2));
        let cls = 'cell';
        if (v === null || v === undefined) cls += ' empty';
        else if (typeof v === 'number' && v < 0) cls += ' neg';
        if (opts.cls) cls += ' ' + (opts.cls(i, j, v) || '');
        if (opts.onClick) cls += ' click';
        const c = el('div', { class: cls, text: txt || (v == null ? '·' : '') });
        if (opts.onClick) c.addEventListener('click', () => opts.onClick(i, j));
        g.append(c);
      }
    }
    if (!opts.caption) return g;
    return el('div', { class: 'matrix-block' }, [g, el('div', { class: 'cap', text: opts.caption })]);
  }

  /* ---------- 畫布 ---------- */
  // 建立高解析度畫布，回傳 { ctx, w, h }（w,h 為 CSS 像素，依 aspect 比例）
  function setupCanvas(canvas, aspect) {
    const w = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
    const h = Math.round(w * aspect);
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.height = h + 'px';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = '13px system-ui, sans-serif';
    return { ctx, w, h };
  }
  // 元件重畫：主題切換、視窗縮放時自動呼叫
  const redrawers = [];
  function onRedraw(fn) { redrawers.push(fn); fn(); }
  let rt = null;
  const redrawAll = () => redrawers.forEach((f) => f());
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(redrawAll, 120); });
  document.addEventListener('themechange', () => requestAnimationFrame(redrawAll));

  // 指標座標（CSS 像素）
  function pointer(canvas, ev) {
    const r = canvas.getBoundingClientRect();
    return { x: ev.clientX - r.left, y: ev.clientY - r.top };
  }

  // 可重現的亂數
  function rng(seed) {
    let s = seed >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function gauss(r) {
    let u = 0, v = 0;
    while (u === 0) u = r();
    while (v === 0) v = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  // 綁定滑桿與數值顯示：<input id=x> 旁邊的 <span data-for=x>
  function bindRange(input, onChange, format = (v) => v) {
    const out = document.querySelector(`[data-for="${input.id}"]`);
    const upd = () => { if (out) out.textContent = format(Number(input.value)); onChange(Number(input.value)); };
    input.addEventListener('input', upd);
    upd();
  }

  /* ---------- 首頁 ---------- */
  function buildHome() {
    const cards = $('#chapter-cards');
    if (cards) {
      for (const c of CHAPTERS) {
        cards.append(el('a', { class: 'card' + (c.done ? '' : ' todo'), href: 'chapters/' + c.id + '.html' }, [
          el('span', { class: 'num', text: c.no }),
          el('h3', { text: c.title }),
          el('p', { text: c.done ? c.desc : '尚未完成' }),
        ]));
      }
    }
    const cd = $('#countdown');
    if (cd) {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      for (const e of EXAMS) {
        const d = new Date(e.date + 'T00:00:00');
        const days = Math.round((d - today) / 86400000);
        cd.append(el('div', { class: 'count-card' }, [
          el('div', { class: 'n', text: days > 0 ? days + ' 天' : days === 0 ? '今天！' : '已結束' }),
          el('div', { class: 'l', text: `${e.name}　${e.date}` }),
        ]));
      }
    }
  }

  window.CV = {
    CHAPTERS, $, $$, el, fmt, int, cssVar, tex, matrix, setupCanvas, onRedraw, pointer, rng, gauss,
    bindRange, renderMath, isDark,
  };

  document.addEventListener('DOMContentLoaded', () => {
    if (window.Highlighter) {
      const ch = document.body.dataset.chapter;
      window.Highlighter.setup({
        course: COURSE,
        chapter: ch && ch !== 'home' ? ch : null,   // 首頁不是筆記，不能標記
        content: 'main',
        skip: '.widget, .katex, .steps-ctrl, .qa-ctrl',
        buttonClass: 'icon-btn',
      });
    }
    buildTopbar();
    buildHome();
    initQuizzes();
    initSteps();
    initQa();
    buildToc();
  });
  // KaTeX 以 defer 載入，等全部載完再渲染
  window.addEventListener('load', () => {
    renderMath();
    if (window.Highlighter) window.Highlighter.start();   // 公式渲染後才畫標記，位置才對得上
  });
})();
