/* C9 互動元件 */
(function () {
  'use strict';
  const { $, $$, el, fmt, bindRange, matrix } = CV;
  const ok = (s) => `<div class="good" style="margin-top:6px">✓ ${s}</div>`;
  const near = (a, b) => Math.abs(a - b) < 1e-9;
  function segGroup(attr, onPick) {
    $$(`[${attr}]`).forEach((b) => b.addEventListener('click', () => {
      $$(`[${attr}]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      onPick(b.getAttribute(attr));
    }));
  }
  function table(head, rows) {
    const t = el('table');
    t.append(el('tr', {}, head.map((h) => el('th', { html: h }))));
    for (const r of rows) t.append(el('tr', {}, r.map((c) => el('td', { html: String(c) }))));
    return t;
  }

  /* ===== Weight vs Neuron pruning ===== */
  (function prune() {
    const W = [
      [0.82, -0.05, 0.41, -0.12],
      [0.03, 0.09, -0.07, 0.15],
      [-0.66, 0.28, 0.01, 0.94],
      [0.19, -0.33, 0.57, -0.02],
    ];
    let mode = 'w';
    const rIn = $('#pr-r');
    function upd() {
      const ratio = +rIn.value / 100;
      const kept = W.map((r) => r.map(() => true));
      let html = '';
      if (mode === 'w') {
        const k = Math.round(16 * ratio);
        const flat = W.flat().map((v, i) => [Math.abs(v), i]).sort((a, b) => a[0] - b[0]);
        flat.slice(0, k).forEach(([, i]) => { kept[Math.floor(i / 4)][i % 4] = false; });
        const nnz = 16 - k;
        const vals = [], cols = [], ptr = [0];
        for (let i = 0; i < 4; i++) { for (let j = 0; j < 4; j++) if (kept[i][j]) { vals.push(W[i][j]); cols.push(j); } ptr.push(vals.length); }
        const csr = nnz * 2 + 5;
        html += `剪掉 |w| 最小的 ${k} 個（設成 0），nnz = ${nnz}<br>`;
        html += `Dense：<strong>16</strong> 個數；CSR：values ${nnz} ＋ col ${nnz} ＋ row_ptr 5 = <strong>${csr}</strong> 個數 `;
        html += csr < 16 ? '<span class="good">（比 dense 省）</span>' : '<span class="bad">（沒有比 dense 省）</span>';
        html += `<br><span class="muted">values = [${vals.join(', ')}]<br>col = [${cols.join(', ')}]；row_ptr = [${ptr.join(', ')}]</span>`;
        html += '<br><span class="muted">形狀仍是 4×4、零散分布 → GPU 難加速。</span>';
        if (k === 8) html += ok('預設剪 50%：CSR 21 個數 > dense 16');
      } else {
        const k = Math.round(4 * ratio);
        const norms = W.map((r, i) => [r.reduce((s, v) => s + Math.abs(v), 0), i]).sort((a, b) => a[0] - b[0]);
        const cut = norms.slice(0, k).map(([, i]) => i);
        cut.forEach((i) => { kept[i] = kept[i].map(() => false); });
        html += `各列 L1 norm：${W.map((r, i) => `第 ${i} 列 ${fmt(r.reduce((s, v) => s + Math.abs(v), 0), 2)}`).join('、')}<br>`;
        html += `剪掉最小的 ${k} 列（神經元）${cut.length ? '：第 ' + cut.sort().join('、') + ' 列' : ''} → 矩陣直接變成 <strong>${4 - k}×4 = ${(4 - k) * 4}</strong> 個數，不需要索引，一般硬體就能加速。`;
      }
      const m = matrix(W, { small: true, text: (i, j, v) => (kept[i][j] ? fmt(v, 2) : '0') });
      m.querySelectorAll('.cell').forEach((c, k) => {
        const i = Math.floor(k / 4), j = k % 4;
        if (!kept[i][j]) { c.style.opacity = '.35'; c.style.textDecoration = 'line-through'; }
      });
      const box = $('#pr-mats'); box.innerHTML = ''; box.append(m);
      $('#pr-out').innerHTML = html;
    }
    segGroup('data-pm', (v) => { mode = v; upd(); });
    bindRange(rIn, upd, (v) => v + '%');
  })();

  /* ===== APoZ ===== */
  (function apoz() {
    const NAMES = ['A', 'B', 'C', 'D'];
    // 1 = 非 0 輸出，0 = 輸出 0
    const O = [
      [1, 1, 1, 0, 1, 1, 1, 1],
      [0, 0, 0, 1, 0, 0, 0, 0],
      [1, 0, 1, 1, 0, 1, 0, 1],
      [0, 0, 0, 0, 0, 0, 0, 0],
    ];
    const tIn = $('#ap-t');
    function upd() {
      const th = +tIn.value / 100;
      const ap = O.map((r) => r.filter((v) => v === 0).length / r.length);
      const m = matrix(O, { small: true, text: (i, j, v) => (v ? '+' : '0'), onClick: (i, j) => { O[i][j] = 1 - O[i][j]; upd(); } });
      m.querySelectorAll('.cell').forEach((c, k) => {
        const i = Math.floor(k / 8), j = k % 8;
        c.style.background = O[i][j] ? 'color-mix(in srgb, var(--pos) 30%, var(--surface))' : 'var(--surface-2)';
        if (ap[i] >= th) c.style.opacity = '.4';
      });
      const labels = el('div', { class: 'matrix small', style: 'grid-template-columns:auto' }, NAMES.map((n, i) => el('div', { class: 'cell', text: `${n} ${Math.round(ap[i] * 1000) / 10}%` })));
      const box = $('#ap-mats'); box.innerHTML = ''; box.append(m, el('span', { class: 'op', text: '→ APoZ' }), labels);
      const cut = NAMES.filter((_, i) => ap[i] >= th);
      let html = NAMES.map((n, i) => `${n}：${O[i].filter((v) => v === 0).length}/8 = ${Math.round(ap[i] * 1000) / 10}%`).join('；') + '<br>';
      html += `門檻 ${Math.round(th * 100)}% → 剪掉 <strong>${cut.length ? cut.join('、') : '（沒有）'}</strong>，保留 ${NAMES.filter((_, i) => ap[i] < th).join('、') || '（沒有）'}`;
      html += '<br><span class="muted">講義：1000 筆中 950 次輸出 0 → APoZ = 95%。</span>';
      if (th === 0.8 && cut.join() === 'B,D') html += ok('預設：剪掉 B、D');
      $('#ap-out').innerHTML = html;
    }
    bindRange(tIn, upd, (v) => v + '%');
  })();

  /* ===== 溫度 softmax ===== */
  (function kd() {
    const Z = [5, 2, 0], NAMES = ['蘋果', '番茄', '球'];
    const tIn = $('#kd-t');
    const sm = (T) => { const e = Z.map((z) => Math.exp(z / T)); const s = e.reduce((a, b) => a + b, 0); return e.map((v) => v / s); };
    function upd() {
      const T = +tIn.value, p = sm(T), p1 = sm(1);
      const box = $('#kd-bars'); box.innerHTML = '';
      p.forEach((v, i) => {
        const fill = el('div', { class: 'bar-fill' + (i === 0 ? ' true' : '') }); fill.style.width = v * 100 + '%';
        box.append(el('div', { class: 'bar-row' }, [el('span', { text: `${NAMES[i]}（${Z[i]}）` }), el('div', { class: 'bar-track' }, [fill]), el('span', { text: fmt(v, 3) })]));
      });
      const H = -p.reduce((s, v) => s + (v > 0 ? v * Math.log(v) : 0), 0);
      let html = `logits ÷ T = [${Z.map((z) => fmt(z / T, 2)).join(', ')}] → softmax = <strong>[${p.map((v) => fmt(v, 3)).join(', ')}]</strong><br>`;
      html += `T = 1 時是 [${p1.map((v) => fmt(v, 3)).join(', ')}]；目前的熵 ${fmt(H, 3)}（最大 ln 3 ≈ 1.099）<br>`;
      html += `KD loss 的 KL 項要乘 \\(T^2=${fmt(T * T, 2)}\\)`;
      if (near(T, 5)) html += ok('講義：T = 5 → [0.52, 0.29, 0.19]');
      if (near(T, 1)) html += ok('講義：T = 1 → [0.946, 0.047, 0.006]');
      const o = $('#kd-out'); o.innerHTML = html; CV.renderMath(o);
    }
    bindRange(tIn, upd, (v) => fmt(v, 1));
    $$('[data-kd]').forEach((b) => b.addEventListener('click', () => { tIn.value = b.dataset.kd; tIn.dispatchEvent(new Event('input')); }));
  })();

  /* ===== 量化計算器 ===== */
  (function quant() {
    const X = [-1.2, 0.3, 2.54, -0.8, 1.7];
    let mode = 'sym';
    const bIn = $('#qt-b');
    function upd() {
      const b = +bIn.value;
      const xmin = Math.min(...X), xmax = Math.max(...X);
      let S, Z = 0, qmin, qmax;
      if (mode === 'sym') { qmax = 2 ** (b - 1) - 1; qmin = -qmax; S = Math.max(Math.abs(xmin), Math.abs(xmax)) / qmax; }
      else { qmin = 0; qmax = 2 ** b - 1; S = (xmax - xmin) / qmax; Z = Math.round(qmin - xmin / S); }
      const rows = X.map((x) => {
        const q = Math.max(qmin, Math.min(qmax, Math.round(x / S) + Z));
        const xh = S * (q - Z);
        return [x, fmt(x / S, 2) + (Z ? ` + ${Z}` : ''), `<strong>${q}</strong>`, fmt(xh, 4), fmt(Math.abs(x - xh), 4)];
      });
      const box = $('#qt-table'); box.innerHTML = '';
      box.append(table(['x', mode === 'sym' ? 'x / S' : 'x / S + Z', 'q', 'S(q − Z)', '誤差'], rows));
      const errMax = Math.max(...X.map((x) => { const q = Math.max(qmin, Math.min(qmax, Math.round(x / S) + Z)); return Math.abs(x - S * (q - Z)); }));
      let html = mode === 'sym'
        ? `對稱：整數範圍 ${qmin}～${qmax}；\\(S=\\max(${Math.abs(xmin)},\\ ${xmax})/(2^{${b - 1}}-1)=${xmax}/${qmax}=\\) <strong>${fmt(S, 5)}</strong><br>`
        : `非對稱：整數範圍 0～${qmax}；\\(S=(${xmax}-(${xmin}))/(2^{${b}}-1)=${fmt(xmax - xmin, 2)}/${qmax}=\\) <strong>${fmt(S, 5)}</strong>；\\(Z=\\text{round}(0-(${xmin})/S)=\\text{round}(${fmt(-xmin / S, 2)})=\\) <strong>${Z}</strong><br>`;
      html += `最大誤差 ${fmt(errMax, 4)}（理論上 ≤ S/2 = ${fmt(S / 2, 4)}）<br>`;
      html += `1 億個參數：32-bit 381.47 MB → ${b}-bit <strong>${fmt((1e8 * b) / 8 / 2 ** 20, 2)} MB</strong>`;
      if (b === 8 && mode === 'sym') html += ok('對稱 8-bit：S = 2.54 / 127 = 0.02');
      if (b === 8 && mode === 'asym' && Z === 82) html += ok('非對稱 8-bit：S ≈ 0.0147、Z = 82');
      const o = $('#qt-out'); o.innerHTML = html; CV.renderMath(o);
    }
    segGroup('data-qm', (v) => { mode = v; upd(); });
    bindRange(bIn, upd);
  })();

  /* ===== Early exit ===== */
  (function exit() {
    const D = [
      ['圖 1', [0.95, 0.97, 0.99]],
      ['圖 2', [0.6, 0.92, 0.96]],
      ['圖 3', [0.5, 0.7, 0.88]],
      ['圖 4', [0.97, 0.98, 0.99]],
      ['圖 5', [0.4, 0.91, 0.93]],
    ];
    const tIn = $('#ex-t');
    function upd() {
      const t = +tIn.value;
      let cost = 0;
      const rows = D.map(([n, c]) => {
        let e = c.findIndex((v) => v >= t); if (e < 0) e = 2;
        cost += (e + 1) / 3;
        return [n, ...c.map((v, i) => (i === e ? `<strong>${v}</strong> ⟵ 離開` : i < e ? v : '<span class="muted">（沒算）</span>')), `${e + 1}/3`];
      });
      const box = $('#ex-table'); box.innerHTML = '';
      box.append(table(['', 'exit 1', 'exit 2', 'exit 3（最後）', '計算量'], rows));
      const avg = cost / D.length;
      let html = `平均計算量 = <strong>${fmt(avg, 3)}</strong>（完整網路 = 1），省下 ${fmt((1 - avg) * 100, 1)}%<br>`;
      html += '<span class="muted">最後一個 exit 不管信心多少都要輸出。門檻越高越保守、省得越少。</span>';
      if (near(t, 0.9)) html += ok('預設 τ = 0.9：平均 0.6');
      $('#ex-out').innerHTML = html;
    }
    bindRange(tIn, upd, (v) => fmt(v, 2));
  })();
})();
