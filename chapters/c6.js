/* C6 Part 1 互動元件 */
(function () {
  'use strict';
  const { $, $$, el, fmt, int, cssVar, setupCanvas, onRedraw, bindRange, matrix } = CV;

  const NS = 'http://www.w3.org/2000/svg';
  function svgEl(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }
  function svgRoot(W, H, label, maxW = 640) {
    return svgEl('svg', { viewBox: `0 0 ${W} ${H}`, class: 'plot', role: 'img', 'aria-label': label, style: `max-width:${maxW}px;width:100%;margin:0 auto;display:block` });
  }
  const svgText = (x, y, s, style = '', anchor = 'middle') => svgEl('text', { x, y, 'text-anchor': anchor, style: 'fill:var(--text);font-size:12px;' + style }, s);
  const ok = (s) => `<div class="good" style="margin-top:6px">✓ ${s}</div>`;

  // 框 [x1, y1, x2, y2]
  function iou(a, b) {
    const iw = Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0]));
    const ih = Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
    const I = iw * ih;
    const A = (a[2] - a[0]) * (a[3] - a[1]), B = (b[2] - b[0]) * (b[3] - b[1]);
    return { iw, ih, I, A, B, U: A + B - I, v: I / (A + B - I) };
  }
  const rect = (b, style, extra = {}) => svgEl('rect', Object.assign({ x: b[0], y: b[1], width: b[2] - b[0], height: b[3] - b[1], style }, extra));

  /* ===== IoU ===== */
  (function iouWidget() {
    const G = [50, 50, 150, 150];
    const xs = $('#iou-x'), ys = $('#iou-y'), ws = $('#iou-w'), hs = $('#iou-h');
    function upd() {
      const P = [+xs.value, +ys.value, +xs.value + +ws.value, +ys.value + +hs.value];
      const r = iou(G, P);
      const W = 420, H = 380;
      const svg = svgRoot(W, H, 'IoU 示意', 460);
      svg.append(rect([0, 0, W, H], 'fill:var(--surface-2)'));
      if (r.I > 0) {
        const ib = [Math.max(G[0], P[0]), Math.max(G[1], P[1]), Math.min(G[2], P[2]), Math.min(G[3], P[3])];
        svg.append(rect(ib, 'fill:color-mix(in srgb, var(--c-c) 55%, transparent)'));
      }
      svg.append(rect(G, 'fill:none;stroke:var(--pos);stroke-width:3'));
      svg.append(rect(P, 'fill:none;stroke:var(--c-a);stroke-width:3;stroke-dasharray:7 4'));
      svg.append(svgText(G[0] + 4, G[1] - 6, '真實 G', 'fill:var(--pos);font-weight:700', 'start'));
      svg.append(svgText(Math.min(P[0] + 4, W - 60), Math.min(P[3] + 16, H - 4), '預測 P', 'fill:var(--c-a);font-weight:700', 'start'));
      const box = $('#iou-svg'); box.innerHTML = ''; box.append(svg);
      const cover = r.I / r.A;
      let html = `P = (${P.join(', ')})<br>`;
      html += `交集 = ${r.iw} × ${r.ih} = <strong>${int(r.I)}</strong>；聯集 = ${int(r.A)} + ${int(r.B)} − ${int(r.I)} = <strong>${int(r.U)}</strong><br>`;
      html += `IoU = ${int(r.I)} ÷ ${int(r.U)} = <strong>${fmt(r.v, 4)}</strong>　（覆蓋了真實框的 ${fmt(cover * 100, 1)}%）`;
      html += r.v >= 0.5 ? '<br><span class="good">IoU ≥ 0.5：評估時可算 TP</span>' : '<br><span class="bad">IoU &lt; 0.5：評估時算 FP</span>';
      if (P.join() === '70,60,170,160') html += ok('預設例子：7,200 ÷ 12,800 = 0.5625');
      if (P.join() === '60,50,360,350') html += ok('講義的大框：一樣覆蓋 90%，IoU 只有約 0.099');
      if (P.join() === '50,50,140,150') html += ok('講義的框內 90%：IoU = 0.9');
      $('#iou-out').innerHTML = html;
    }
    [xs, ys, ws, hs].forEach((i) => bindRange(i, upd));
    $$('[data-iou]').forEach((b) => b.addEventListener('click', () => {
      const [x, y, w, h] = b.dataset.iou.split(',').map(Number);
      xs.value = x; ys.value = y; ws.value = w; hs.value = h;
      [xs, ys, ws, hs].forEach((i) => i.dispatchEvent(new Event('input')));
    }));
  })();

  /* ===== NMS ===== */
  (function nmsWidget() {
    const BOX = [
      { id: 'A', b: [40, 40, 140, 140], s: 0.95 },
      { id: 'B', b: [50, 45, 150, 145], s: 0.85 },
      { id: 'C', b: [200, 60, 290, 150], s: 0.80 },
      { id: 'D', b: [210, 70, 300, 160], s: 0.70 },
      { id: 'E', b: [90, 90, 190, 190], s: 0.60 },
    ];
    const tIn = $('#nms-t');
    let cand, keep, removed, log;
    function reset() {
      cand = BOX.map((x) => x.id); keep = []; removed = {}; log = [];
      draw();
    }
    const byId = (id) => BOX.find((x) => x.id === id);
    function step() {
      if (!cand.length) return false;
      const t = Number(tIn.value);
      cand.sort((a, b) => byId(b).s - byId(a).s);
      const top = cand.shift();
      keep.push(top);
      const parts = [];
      const rest = [];
      for (const id of cand) {
        const v = iou(byId(top).b, byId(id).b).v;
        if (v > t) { removed[id] = top; parts.push(`${id} ${fmt(v, 3)} &gt; ${t} → <span class="bad">刪除</span>`); }
        else { rest.push(id); parts.push(`${id} ${fmt(v, 3)} → 留著`); }
      }
      cand = rest;
      log.push(`第 ${keep.length} 輪：保留 <strong>${top}</strong>（${byId(top).s}）。${parts.length ? '和它的 IoU：' + parts.join('；') : '候選清單已空'}`);
      return true;
    }
    function draw() {
      const W = 340, H = 220;
      const svg = svgRoot(W, H, 'NMS 示意', 520);
      svg.append(rect([0, 0, W, H], 'fill:var(--surface-2)'));
      const col = { A: 'var(--c-b)', B: 'var(--c-a)', C: 'var(--pos)', D: 'var(--c-c)', E: 'color-mix(in srgb, var(--c-b) 50%, var(--c-a))' };
      for (const x of BOX) {
        const isKeep = keep.includes(x.id), isRm = x.id in removed;
        const style = `fill:none;stroke:${col[x.id]};stroke-width:${isKeep ? 3.5 : 2};${isRm ? 'opacity:.18;' : ''}${!isKeep && !isRm ? 'stroke-dasharray:5 3;' : ''}`;
        svg.append(rect(x.b, style));
        svg.append(svgText(x.b[0] + 3, x.b[1] + 13, `${x.id} ${x.s}`, `fill:${col[x.id]};font-weight:700;font-size:11px;${isRm ? 'opacity:.3' : ''}`, 'start'));
      }
      const box = $('#nms-svg'); box.innerHTML = ''; box.append(svg);
      let html = `候選：${cand.length ? cand.join('、') : '（空）'}　保留：<strong>${keep.length ? keep.join('、') : '—'}</strong>　刪除：${Object.keys(removed).length ? Object.keys(removed).join('、') : '—'}<br>`;
      html += log.length ? log.join('<br>') : '實線粗框 = 保留；虛線 = 還在候選清單；淡掉 = 被刪除。按「下一步」開始。';
      if (!cand.length) {
        html += '<br>完成：每個物體只剩一個框。';
        if (Number(tIn.value) === 0.5 && keep.join() === 'A,C,E') html += ok('門檻 0.5 → 保留 A、C、E（和 2.4 的逐步展開相同）');
      }
      $('#nms-out').innerHTML = html;
    }
    $('#nms-step').addEventListener('click', () => { step(); draw(); });
    $('#nms-all').addEventListener('click', () => { while (step()); draw(); });
    $('#nms-reset').addEventListener('click', reset);
    bindRange(tIn, reset, (v) => fmt(v, 2));
  })();

  /* ===== TP／FP／FN 配對 ===== */
  (function matchWidget() {
    const PRED = [['P1', 0.95, [0.80, 0.05]], ['P2', 0.85, [0.70, 0.10]], ['P3', 0.60, [0.00, 0.40]]];
    const GT = ['A', 'B'];
    const tIn = $('#mt-t');
    function upd() {
      const t = Number(tIn.value);
      const used = [false, false];
      let tp = 0, fp = 0;
      let rows = '<table><tr><th>預測</th><th>Confidence</th><th>與 A 的 IoU</th><th>與 B 的 IoU</th><th>判定</th></tr>';
      for (const [id, c, ious] of PRED) {
        // 找 IoU 最大的真實框
        let best = ious[0] >= ious[1] ? 0 : 1;
        let res;
        if (ious[best] < t) { res = '<span class="bad">FP（未達門檻）</span>'; fp++; }
        else if (used[best]) { res = `<span class="bad">FP（${GT[best]} 已被配對）</span>`; fp++; }
        else { used[best] = true; tp++; res = `<span class="good">TP（配到 ${GT[best]}）</span>`; }
        rows += `<tr><td>${id}</td><td>${c}</td><td>${ious[0].toFixed(2)}</td><td>${ious[1].toFixed(2)}</td><td>${res}</td></tr>`;
      }
      rows += '</table>';
      $('#mt-table').innerHTML = rows;
      const fn = used.filter((u) => !u).length;
      const missed = GT.filter((_, i) => !used[i]);
      let html = `${missed.length ? '未被配對的真實框：' + missed.join('、') + ' → FN' : '兩個真實框都被配到'}<br>`;
      html += `TP = <strong>${tp}</strong>、FP = <strong>${fp}</strong>、FN = <strong>${fn}</strong><br>`;
      html += `Precision = ${tp} ÷ ${tp + fp} = <strong>${fmt(tp / (tp + fp), 3)}</strong>；Recall = ${tp} ÷ ${tp + fn} = <strong>${fmt(tp / (tp + fn), 3)}</strong>`;
      if (t === 0.5 && tp === 1 && fp === 2 && fn === 1) html += ok('講義結果：TP = 1、FP = 2、FN = 1');
      $('#mt-out').innerHTML = html;
    }
    bindRange(tIn, upd, (v) => fmt(v, 2));
  })();

  /* ===== PR 曲線與 AP ===== */
  (function prWidget() {
    const SCORES = [0.95, 0.9, 0.85, 0.8, 0.7, 0.6, 0.5, 0.4];
    const DEFAULT = [1, 1, 0, 1, 0, 1, 0, 0];
    const NGT = 5;
    let flags = DEFAULT.slice();
    const cIn = $('#pr-c'), canvas = $('#pr-canvas');
    function curve() {
      let tp = 0, fp = 0;
      return flags.map((f, i) => { f ? tp++ : fp++; return { i, tp, fp, p: tp / (tp + fp), r: tp / NGT }; });
    }
    function ap(pts) {
      let s = 0, prev = 0; const parts = [];
      for (let i = 0; i < pts.length; i++) {
        if (pts[i].r > prev + 1e-9) {
          const pm = Math.max(...pts.slice(i).map((q) => q.p));
          s += (pts[i].r - prev) * pm;
          parts.push(`${fmt(pts[i].r - prev, 2)}×${fmt(pm, 3)}`);
          prev = pts[i].r;
        }
      }
      return { s, parts };
    }
    function draw() {
      const pts = curve(), c = Number(cIn.value);
      const n = SCORES.filter((s) => s >= c - 1e-9).length;
      const { ctx, w, h } = setupCanvas(canvas, 0.55);
      const pad = { l: 46, r: 16, t: 14, b: 36 };
      const X = (r) => pad.l + r * (w - pad.l - pad.r), Y = (p) => h - pad.b - p * (h - pad.t - pad.b);
      const text2 = cssVar('--text-2'), border = cssVar('--border'), acc = cssVar('--accent'), ca = cssVar('--c-a');
      ctx.strokeStyle = border; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, h - pad.b); ctx.lineTo(w - pad.r, h - pad.b); ctx.stroke();
      ctx.fillStyle = text2; ctx.font = '11px system-ui, sans-serif'; ctx.textAlign = 'center';
      for (let i = 0; i <= 5; i++) { ctx.fillText(fmt(i / 5, 1), X(i / 5), h - pad.b + 14); }
      ctx.textAlign = 'right';
      for (let i = 0; i <= 5; i++) ctx.fillText(fmt(i / 5, 1), pad.l - 6, Y(i / 5) + 4);
      ctx.textAlign = 'center'; ctx.fillText('Recall', (pad.l + w - pad.r) / 2, h - 4);
      ctx.save(); ctx.translate(12, (pad.t + h - pad.b) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('Precision', 0, 0); ctx.restore();
      // 補平後的階梯（面積 = AP）
      ctx.fillStyle = cssVar('--accent-soft');
      ctx.beginPath(); ctx.moveTo(X(0), Y(0));
      let prev = 0;
      for (let i = 0; i < pts.length; i++) {
        if (pts[i].r > prev + 1e-9) {
          const pm = Math.max(...pts.slice(i).map((q) => q.p));
          ctx.lineTo(X(prev), Y(pm)); ctx.lineTo(X(pts[i].r), Y(pm));
          prev = pts[i].r;
        }
      }
      ctx.lineTo(X(prev), Y(0)); ctx.closePath(); ctx.fill();
      // 原始 PR 折線
      ctx.strokeStyle = acc; ctx.lineWidth = 2; ctx.beginPath();
      pts.forEach((q, i) => (i ? ctx.lineTo(X(q.r), Y(q.p)) : ctx.moveTo(X(q.r), Y(q.p))));
      ctx.stroke();
      pts.forEach((q) => { ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(X(q.r), Y(q.p), 3, 0, 7); ctx.fill(); });
      if (n > 0) {
        const q = pts[n - 1];
        ctx.fillStyle = ca; ctx.beginPath(); ctx.arc(X(q.r), Y(q.p), 7, 0, 7); ctx.fill();
      }
      // 表格
      let t = '<table><tr><th>排名</th><th>信心</th><th>判定（點選切換）</th><th>累計 TP／FP</th><th>Precision</th><th>Recall</th></tr>';
      pts.forEach((q, i) => {
        const on = i < n;
        t += `<tr style="${on ? '' : 'opacity:.45'}"><td>${i + 1}</td><td>${SCORES[i]}</td><td><button class="btn" type="button" data-pf="${i}">${flags[i] ? '✓ 對（TP）' : '✗ 錯（FP）'}</button></td><td>${q.tp}／${q.fp}</td><td>${fmt(q.p, 3)}</td><td>${fmt(q.r, 2)}</td></tr>`;
      });
      t += '</table>';
      $('#pr-table').innerHTML = t;
      $$('[data-pf]').forEach((b) => b.addEventListener('click', () => { const i = +b.dataset.pf; flags[i] = flags[i] ? 0 : 1; draw(); }));
      const A = ap(pts);
      let html = n ? `門檻 ${fmt(c, 2)} → 輸出前 ${n} 個框：TP ${pts[n - 1].tp}、FP ${pts[n - 1].fp}、FN ${NGT - pts[n - 1].tp}；Precision <strong>${fmt(pts[n - 1].p, 3)}</strong>、Recall <strong>${fmt(pts[n - 1].r, 2)}</strong>（紅點）<br>` : '門檻太高，沒有任何框被輸出。<br>';
      html += `AP（藍色面積，補平後）= ${A.parts.join(' + ') || '0'} = <strong>${fmt(A.s, 3)}</strong>`;
      if (flags.join() === DEFAULT.join()) html += ok('預設例子 AP ≈ 0.683（和 2.7 的逐步展開相同）');
      $('#pr-out').innerHTML = html;
    }
    $('#pr-reset').addEventListener('click', () => { flags = DEFAULT.slice(); cIn.value = 0.65; cIn.dispatchEvent(new Event('input')); });
    bindRange(cIn, () => draw(), (v) => fmt(v, 2));
    onRedraw(draw);
  })();

  /* ===== 邊界框回歸 ===== */
  (function regWidget() {
    const P = { x: 100, y: 100, w: 50, h: 80 };
    const ins = ['x', 'y', 'w', 'h'].map((k) => $('#rg-' + k));
    function upd() {
      const [gx, gy, gw, gh] = ins.map((i) => Number(i.value));
      const tx = (gx - P.x) / P.w, ty = (gy - P.y) / P.h, tw = Math.log(gw / P.w), th = Math.log(gh / P.h);
      const W = 200, H = 200;
      const svg = svgRoot(W, H, '邊界框回歸', 320);
      svg.append(rect([0, 0, W, H], 'fill:var(--surface-2)'));
      const box = (c, s) => rect([c.x - c.w / 2, c.y - c.h / 2, c.x + c.w / 2, c.y + c.h / 2], s);
      svg.append(box(P, 'fill:none;stroke:var(--c-b);stroke-width:2;stroke-dasharray:5 3'));
      svg.append(box({ x: gx, y: gy, w: gw, h: gh }, 'fill:none;stroke:var(--pos);stroke-width:2.5'));
      svg.append(svgEl('circle', { cx: P.x, cy: P.y, r: 3, style: 'fill:var(--c-b)' }));
      svg.append(svgEl('circle', { cx: gx, cy: gy, r: 3, style: 'fill:var(--pos)' }));
      svg.append(svgEl('line', { x1: P.x, y1: P.y, x2: gx, y2: gy, style: 'stroke:var(--text-2);stroke-width:1.5' }));
      const b = $('#rg-svg'); b.innerHTML = ''; b.append(svg);
      let html = `候選框 P：中心 (${P.x}, ${P.y})、寬 ${P.w}、高 ${P.h}；真實框 G：中心 (${gx}, ${gy})、寬 ${gw}、高 ${gh}<br>`;
      html += `\\(t_x=(${gx}-${P.x})/${P.w}=\\) <strong>${fmt(tx, 3)}</strong>；\\(t_y=(${gy}-${P.y})/${P.h}=\\) <strong>${fmt(ty, 3)}</strong><br>`;
      html += `\\(t_w=\\ln(${gw}/${P.w})=\\) <strong>${fmt(tw, 3)}</strong>；\\(t_h=\\ln(${gh}/${P.h})=\\) <strong>${fmt(th, 3)}</strong><br>`;
      html += `還原：\\(${P.w}\\times${fmt(tx, 3)}+${P.x}=${fmt(P.w * tx + P.x, 2)}\\)、\\(${P.w}e^{${fmt(tw, 3)}}=${fmt(P.w * Math.exp(tw), 2)}\\)`;
      if (gx === 110 && gy === 90 && gw === 60 && gh === 100) html += ok('預設例子：0.2、−0.125、0.182、0.223');
      const o = $('#rg-out'); o.innerHTML = html; CV.renderMath(o);
    }
    ins.forEach((i) => bindRange(i, upd));
  })();

  /* ===== ROI Pooling ===== */
  (function roiWidget() {
    // 固定的 8×8 特徵圖
    const r = CV.rng(7);
    const F = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => Math.round(r() * 9 * 10) / 10));
    const xIn = $('#roi-x'), yIn = $('#roi-y'), wIn = $('#roi-w'), hIn = $('#roi-h'), oIn = $('#roi-o');
    function upd() {
      let x = +xIn.value, y = +yIn.value, w = +wIn.value, h = +hIn.value;
      const O = +oIn.value;
      // ROI 至少和輸出一樣大，超出特徵圖時往左上挪
      w = Math.max(O, w); h = Math.max(O, h);
      x = Math.min(x, 8 - w); y = Math.min(y, 8 - h);
      const notes = [];
      if (x !== +xIn.value || y !== +yIn.value) notes.push('ROI 超出特徵圖，已往左上移到邊界內。');
      const rb = (i, n) => Math.floor((i * n) / O); // 起點（相對）
      const binOf = (rr, cc) => {
        let bi = -1, bj = -1;
        for (let i = 0; i < O; i++) if (rr - y >= rb(i, h) && rr - y < (i === O - 1 ? h : rb(i + 1, h))) bi = i;
        for (let j = 0; j < O; j++) if (cc - x >= rb(j, w) && cc - x < (j === O - 1 ? w : rb(j + 1, w))) bj = j;
        return [bi, bj];
      };
      const out = Array.from({ length: O }, () => Array(O).fill(-Infinity));
      const arg = Array.from({ length: O }, () => Array(O).fill(null));
      for (let rr = y; rr < y + h; rr++) for (let cc = x; cc < x + w; cc++) {
        const [i, j] = binOf(rr, cc);
        if (F[rr][cc] > out[i][j]) { out[i][j] = F[rr][cc]; arg[i][j] = [rr, cc]; }
      }
      const shades = ['color-mix(in srgb, var(--c-b) 22%, transparent)', 'color-mix(in srgb, var(--c-a) 22%, transparent)', 'color-mix(in srgb, var(--c-c) 28%, transparent)', 'color-mix(in srgb, var(--pos) 22%, transparent)'];
      const m = matrix(F, {
        small: true,
        text: (i, j, v) => fmt(v, 1),
        caption: `8×8 特徵圖（ROI ${h}×${w}）`,
        cls: () => '',
      });
      const cells = m.querySelectorAll('.cell');
      cells.forEach((c, k) => {
        const rr = Math.floor(k / 8), cc = k % 8;
        if (rr >= y && rr < y + h && cc >= x && cc < x + w) {
          const [i, j] = binOf(rr, cc);
          c.style.background = shades[(i * O + j) % 4];
          if (arg[i][j] && arg[i][j][0] === rr && arg[i][j][1] === cc) { c.style.fontWeight = '700'; c.style.outline = '2px solid var(--accent)'; }
        } else c.style.opacity = '.35';
      });
      const res = matrix(out, { text: (i, j, v) => fmt(v, 1), caption: `輸出 ${O}×${O}` });
      const box = $('#roi-mats'); box.innerHTML = '';
      box.append(m, el('span', { class: 'op', text: '→' }), res);
      const hs = Array.from({ length: O }, (_, i) => (i === O - 1 ? h : rb(i + 1, h)) - rb(i, h));
      const ws = Array.from({ length: O }, (_, j) => (j === O - 1 ? w : rb(j + 1, w)) - rb(j, w));
      let html = `ROI 高 ${h} 切成 ${hs.join(' ＋ ')} 列；寬 ${w} 切成 ${ws.join(' ＋ ')} 欄；每個顏色區塊取最大值（藍框）。<br>`;
      html += `不管 ROI 多大，輸出都是 <strong>${O}×${O}</strong>，後面的全連接層才接得上（實際的 Fast R-CNN 用 7×7）。`;
      if (notes.length) html += `<br><span class="muted">${notes.join('')}</span>`;
      if (h === 5 && w === 7 && O === 2) html += ok('預設：高 2＋3、寬 3＋4');
      $('#roi-out').innerHTML = html;
    }
    [xIn, yIn, wIn, hIn].forEach((i) => bindRange(i, upd));
    oIn.addEventListener('change', upd);
  })();

  /* ===== Anchor ===== */
  (function anchorWidget() {
    const fw = $('#an-fw'), fh = $('#an-fh');
    function upd() {
      const S = $$('.an-s').filter((c) => c.checked).map((c) => +c.value);
      const R = $$('.an-r').filter((c) => c.checked).map((c) => +c.value);
      const k = S.length * R.length;
      const W = 720, H = 720, cx = W / 2, cy = H / 2, sc = 0.95;
      const svg = svgRoot(W, H, 'Anchor 示意', 420);
      svg.append(rect([0, 0, W, H], 'fill:var(--surface-2)'));
      const col = { 128: 'var(--c-a)', 256: 'var(--pos)', 512: 'var(--c-b)' };
      const dash = { 1: '', 2: 'stroke-dasharray:10 5;', 0.5: 'stroke-dasharray:3 4;' };
      for (const s of S) for (const r of R) {
        const w = (s / Math.sqrt(r)) * sc, h = s * Math.sqrt(r) * sc;
        svg.append(rect([cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2], `fill:none;stroke:${col[s]};stroke-width:3;${dash[r]}`));
      }
      svg.append(svgEl('circle', { cx, cy, r: 6, style: 'fill:var(--text)' }));
      svg.append(svgText(12, 28, '紅 128²　綠 256²　藍 512²', 'font-size:22px', 'start'));
      svg.append(svgText(12, 56, '實線 1:1　長虛線 1:2（瘦高）　點線 2:1（寬扁）', 'font-size:20px;fill:var(--text-2)', 'start'));
      const box = $('#an-svg'); box.innerHTML = ''; box.append(svg);
      const a = Math.max(1, Math.round(+fw.value || 1)), b = Math.max(1, Math.round(+fh.value || 1));
      const total = a * b * k;
      const dims = [];
      for (const s of S) for (const r of R) dims.push(`${s}²·${r === 1 ? '1:1' : r === 2 ? '1:2' : '2:1'} → ${fmt(s / Math.sqrt(r), 1)}×${fmt(s * Math.sqrt(r), 1)}`);
      let html = `每個位置 k = ${S.length} 種尺寸 × ${R.length} 種長寬比 = <strong>${k}</strong> 個 anchor<br>`;
      html += `總數：${a} × ${b} × ${k} = <strong>${int(total)}</strong><br>`;
      html += `RPN 物件分支 2k = <strong>${2 * k}</strong> 個通道、位移分支 4k = <strong>${4 * k}</strong> 個通道；整張圖輸出 ${a}×${b}×${2 * k} 與 ${a}×${b}×${4 * k}`;
      if (dims.length) html += `<br><span class="muted" style="font-size:.88rem">寬×高：${dims.join('；')}</span>`;
      if (total === 21600 && k === 9) html += ok('講義：60 × 40 × 9 = 21,600 ≈ 20,000；18 與 36');
      $('#an-out').innerHTML = html;
    }
    $$('.an-s, .an-r').forEach((c) => c.addEventListener('change', upd));
    fw.addEventListener('input', upd); fh.addEventListener('input', upd);
    upd();
  })();
})();
