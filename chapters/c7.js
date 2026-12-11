/* C7 互動元件 */
(function () {
  'use strict';
  const { $, $$, el, fmt, int, bindRange, matrix } = CV;

  const NS = 'http://www.w3.org/2000/svg';
  function svgEl(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }
  const svgText = (x, y, s, style = '', anchor = 'middle') => svgEl('text', { x, y, 'text-anchor': anchor, style: 'fill:var(--text);font-size:12px;' + style }, s);
  const ok = (s) => `<div class="good" style="margin-top:6px">✓ ${s}</div>`;

  /* ===== Transposed convolution 覆蓋次數 ===== */
  (function tconv() {
    const nIn = $('#tc-n'), kIn = $('#tc-k'), sIn = $('#tc-s');
    function upd() {
      const n = +nIn.value, k = +kIn.value, s = +sIn.value;
      const L = (n - 1) * s + k;
      const C = Array.from({ length: L }, () => Array(L).fill(0));
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++)
        for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) C[i * s + a][j * s + b]++;
      const max = Math.max(...C.flat());
      const inp = matrix(Array.from({ length: n }, () => Array(n).fill(1)), { small: true, text: () => '1', caption: `輸入 ${n}×${n}` });
      const out = matrix(C, { small: true, text: (i, j, v) => String(v), caption: `輸出 ${L}×${L}（被蓋到的次數）` });
      out.querySelectorAll('.cell').forEach((c) => {
        const v = Number(c.textContent);
        c.style.background = `color-mix(in srgb, var(--accent) ${Math.round((v / max) * 70)}%, var(--surface))`;
      });
      const box = $('#tc-mats'); box.innerHTML = '';
      box.append(inp, el('span', { class: 'op', text: `⟶ k=${k}, s=${s}` }), out);
      // 中間區域是否均勻（扣掉邊緣 k 格）
      const mid = [];
      for (let i = k; i < L - k; i++) for (let j = k; j < L - k; j++) mid.push(C[i][j]);
      const uniform = mid.length === 0 || mid.every((v) => v === mid[0]);
      let html = `輸出邊長 \\((n-1)\\times s+k=(${n}-1)\\times${s}+${k}=\\) <strong>${L}</strong><br>`;
      html += `${k} ${k % s === 0 ? '能' : '不能'}被 ${s} 整除 → `;
      if (s > k) html += '<span class="bad">stride 比 kernel 大，輸出有些位置完全沒被蓋到（0），出現空洞</span>';
      else if (k % s === 0) html += `<span class="good">中間每個位置都被蓋 ${(k / s) ** 2} 次，均勻</span>（只剩邊緣較少）`;
      else html += '<span class="bad">覆蓋次數交錯不均，出現棋盤紋（checkerboard artifacts）</span>';
      if (!uniform && k % s === 0 && s <= k) html += '（輸入太小，看不到均勻的中間區域）';
      if (n === 4 && k === 3 && s === 2) html += ok('預設：9×9，次數 1、2、4 交錯 → 棋盤紋');
      const o = $('#tc-out'); o.innerHTML = html; CV.renderMath(o);
    }
    [nIn, kIn, sIn].forEach((i) => bindRange(i, upd));
    $$('[data-tc]').forEach((b) => b.addEventListener('click', () => {
      const [n, k, s] = b.dataset.tc.split(',');
      nIn.value = n; kIn.value = k; sIn.value = s;
      [nIn, kIn, sIn].forEach((i) => i.dispatchEvent(new Event('input')));
    }));
  })();

  /* ===== SegNet：max pooling index 與 unpooling ===== */
  (function unpool() {
    const X = [[1, 3, 6, 2], [4, 9, 5, 1], [2, 7, 3, 8], [5, 1, 4, 2]];
    function upd() {
      const pooled = [[0, 0], [0, 0]], idx = [[null, null], [null, null]];
      for (let bi = 0; bi < 2; bi++) for (let bj = 0; bj < 2; bj++) {
        let best = -1;
        for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) {
          const v = X[bi * 2 + a][bj * 2 + b];
          if (v > best) { best = v; idx[bi][bj] = [bi * 2 + a, bj * 2 + b]; }
        }
        pooled[bi][bj] = best;
      }
      const isMax = (i, j) => idx[Math.floor(i / 2)][Math.floor(j / 2)].join() === [i, j].join();
      const shade = (i, j) => ['var(--c-b)', 'var(--c-a)', 'var(--pos)', 'var(--c-c)'][Math.floor(i / 2) * 2 + Math.floor(j / 2)];
      const inp = matrix(X, { text: (i, j, v) => String(v), caption: '輸入 4×4（點格子 +1）', onClick: (i, j) => { X[i][j] = (X[i][j] + 1) % 10; upd(); } });
      inp.querySelectorAll('.cell').forEach((c, k) => {
        const i = Math.floor(k / 4), j = k % 4;
        c.style.background = `color-mix(in srgb, ${shade(i, j)} 18%, var(--surface))`;
        if (isMax(i, j)) { c.style.outline = `2px solid ${shade(i, j)}`; c.style.fontWeight = '700'; }
      });
      const pool = matrix(pooled, { text: (i, j, v) => String(v), caption: 'Max Pooling 2×2' });
      const ind = matrix(idx, { small: true, text: (i, j, v) => `(${v[0]},${v[1]})`, caption: '記下的位置' });
      const un = Array.from({ length: 4 }, (_, i) => Array.from({ length: 4 }, (_, j) => (isMax(i, j) ? X[i][j] : 0)));
      const unm = matrix(un, { text: (i, j, v) => String(v), caption: 'Unpooling（其他補 0）' });
      unm.querySelectorAll('.cell').forEach((c, k) => {
        const i = Math.floor(k / 4), j = k % 4;
        if (isMax(i, j)) { c.style.background = `color-mix(in srgb, ${shade(i, j)} 30%, var(--surface))`; c.style.fontWeight = '700'; } else c.style.opacity = '.45';
      });
      const box = $('#up-mats'); box.innerHTML = '';
      box.append(inp, el('span', { class: 'op', text: '→' }), pool, ind, el('span', { class: 'op', text: '→' }), unm);
      let html = `各區塊最大值：${pooled.flat().join('、')}；位置 ${idx.flat().map((p) => `(${p})`).join('、')}<br>`;
      html += 'Unpooling 後 16 格中只有 4 格非 0（很稀疏），接著用卷積把空格填滿；這一步沒有可學參數。<br>';
      html += '<span class="muted">SegNet 只需存「4 格中的第幾格」（2 bit），U-Net 要存整張 4×4 特徵圖。</span>';
      if (X[1][1] === 9 && idx[0][0].join() === '1,1' && idx[0][1].join() === '0,2' && pooled[0][1] === 6) html += ok('講義：9 來自 (1,1)，6 來自 (0,2)');
      $('#up-out').innerHTML = html;
    }
    upd();
  })();

  /* ===== Bilinear interpolation ===== */
  (function bilin() {
    const Q = { q11: 0.1, q21: 0.2, q12: 1, q22: 0.7 }; // (9.5,6.5)、(10.5,6.5)、(9.5,7.5)、(10.5,7.5)
    const xIn = $('#bl-x'), yIn = $('#bl-y');
    function upd() {
      const x = +xIn.value, y = +yIn.value;
      const dx = x - 9.5, dy = y - 6.5;
      const A = (1 - dx) * Q.q11 + dx * Q.q21, B = (1 - dx) * Q.q12 + dx * Q.q22, P = (1 - dy) * A + dy * B;
      const W = 360, H = 300, X0 = 70, Y0 = 50, S = 220;
      const sx = (v) => X0 + (v - 9.5) * S, sy = (v) => Y0 + (v - 6.5) * S;
      const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, class: 'plot', role: 'img', 'aria-label': '雙線性內插', style: 'max-width:380px;width:100%;margin:0 auto;display:block' });
      svg.append(svgEl('rect', { x: sx(9.5), y: sy(6.5), width: S, height: S, style: 'fill:var(--surface-2);stroke:var(--border)' }));
      const pts = [[9.5, 6.5, Q.q11], [10.5, 6.5, Q.q21], [9.5, 7.5, Q.q12], [10.5, 7.5, Q.q22]];
      for (const [px, py, v] of pts) {
        svg.append(svgEl('rect', { x: sx(px) - 6, y: sy(py) - 6, width: 12, height: 12, style: 'fill:var(--text)' }));
        svg.append(svgText(sx(px) + (px < 10 ? -12 : 12), sy(py) + (py < 7 ? -10 : 20), `${v}（${px}, ${py}）`, 'font-size:12px;font-weight:600', px < 10 ? 'end' : 'start'));
      }
      svg.append(svgEl('line', { x1: sx(9.5), y1: sy(6.5), x2: sx(10.5), y2: sy(6.5), style: 'stroke:var(--c-b);stroke-width:2' }));
      svg.append(svgEl('line', { x1: sx(9.5), y1: sy(7.5), x2: sx(10.5), y2: sy(7.5), style: 'stroke:var(--c-a);stroke-width:2' }));
      svg.append(svgEl('line', { x1: sx(x), y1: sy(6.5), x2: sx(x), y2: sy(7.5), style: 'stroke:var(--text-2);stroke-dasharray:4 3' }));
      svg.append(svgEl('circle', { cx: sx(x), cy: sy(6.5), r: 5, style: 'fill:var(--c-b)' }));
      svg.append(svgEl('circle', { cx: sx(x), cy: sy(7.5), r: 5, style: 'fill:var(--c-a)' }));
      svg.append(svgEl('circle', { cx: sx(x), cy: sy(y), r: 7, style: 'fill:var(--pos)' }));
      svg.append(svgText(sx(x) + 10, sy(y) + 4, `P ${fmt(P, 3)}`, 'font-weight:700;fill:var(--pos)', 'start'));
      svg.append(svgText(sx(x), sy(6.5) - 26, `A ${fmt(A, 3)}`, 'fill:var(--c-b);font-size:11px'));
      svg.append(svgText(sx(x), sy(7.5) + 36, `B ${fmt(B, 3)}`, 'fill:var(--c-a);font-size:11px'));
      const box = $('#bl-svg'); box.innerHTML = ''; box.append(svg);
      let html = `\\(d_x=${fmt(x, 2)}-9.5=${fmt(dx, 2)}\\)，\\(d_y=${fmt(y, 2)}-6.5=${fmt(dy, 2)}\\)<br>`;
      html += `上排 \\(A=${fmt(1 - dx, 2)}\\times0.1+${fmt(dx, 2)}\\times0.2=\\) <strong>${fmt(A, 3)}</strong><br>`;
      html += `下排 \\(B=${fmt(1 - dx, 2)}\\times1+${fmt(dx, 2)}\\times0.7=\\) <strong>${fmt(B, 3)}</strong><br>`;
      html += `上下 \\(P=${fmt(1 - dy, 2)}\\times${fmt(A, 3)}+${fmt(dy, 2)}\\times${fmt(B, 3)}=\\) <strong>${fmt(P, 3)}</strong>`;
      if (Math.abs(x - 9.94) < 1e-9 && Math.abs(y - 7.01) < 1e-9) html += ok('講義：A = 0.144、B = 0.868、P ≈ 0.51');
      const o = $('#bl-out'); o.innerHTML = html; CV.renderMath(o);
    }
    bindRange(xIn, upd, (v) => fmt(v, 2)); bindRange(yIn, upd, (v) => fmt(v, 2));
  })();

  /* ===== 分割指標 ===== */
  (function seg() {
    // 實際物體 13 格、預測 8 格（都在實際物體內）
    const GT = [
      [0, 1, 1, 0, 0],
      [1, 1, 1, 1, 0],
      [1, 1, 1, 1, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 0, 0, 0],
    ];
    const DEF = [
      [0, 0, 0, 0, 0],
      [0, 1, 1, 0, 0],
      [1, 1, 1, 1, 0],
      [0, 1, 1, 0, 0],
      [0, 0, 0, 0, 0],
    ];
    let PR = DEF.map((r) => r.slice());
    function upd() {
      let tp = 0, fp = 0, fn = 0, tn = 0;
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
        const g = GT[i][j], p = PR[i][j];
        if (g && p) tp++; else if (!g && p) fp++; else if (g && !p) fn++; else tn++;
      }
      const gt = matrix(GT, { small: true, text: (i, j, v) => (v ? '物' : ''), caption: '實際（13 格物體）' });
      gt.querySelectorAll('.cell').forEach((c, k) => { const i = Math.floor(k / 5), j = k % 5; c.style.background = GT[i][j] ? 'color-mix(in srgb, var(--pos) 35%, var(--surface))' : 'var(--surface-2)'; });
      const pr = matrix(PR, { small: true, text: (i, j, v) => (v ? '物' : ''), caption: '預測（點格子切換）', onClick: (i, j) => { PR[i][j] = PR[i][j] ? 0 : 1; upd(); } });
      pr.querySelectorAll('.cell').forEach((c, k) => {
        const i = Math.floor(k / 5), j = k % 5;
        c.style.background = PR[i][j] ? 'color-mix(in srgb, var(--c-b) 45%, var(--surface))' : 'var(--surface-2)';
        if (GT[i][j]) c.style.outline = '2px solid var(--pos)';
        if (GT[i][j] !== PR[i][j]) c.style.color = 'var(--neg)';
      });
      const box = $('#sg-mats'); box.innerHTML = ''; box.append(gt, pr);
      const N = 25, inter = tp, union = tp + fp + fn, P = tp + fp, G = tp + fn;
      const pa = (tp + tn) / N, iou = union ? inter / union : 0, dice = P + G ? (2 * inter) / (P + G) : 0;
      const bgU = tn + fp + fn, bgIoU = bgU ? tn / bgU : 0;
      let html = `實際 ${G} 格、預測 ${P} 格、交集 ${inter}、聯集 ${union}、預測錯誤 ${fp + fn} 格（TN ${tn}）<br>`;
      html += `Pixel Accuracy = ${tp + tn} / 25 = <strong>${fmt(pa, 3)}</strong>；IoU = ${inter} / ${union} = <strong>${fmt(iou, 3)}</strong>；Dice = 2×${inter} / (${P}+${G}) = <strong>${fmt(dice, 3)}</strong><br>`;
      html += `換算：\\(2\\times${fmt(iou, 3)}/(1+${fmt(iou, 3)})=${fmt((2 * iou) / (1 + iou), 3)}\\)；背景 IoU = ${tn} / ${bgU} = ${fmt(bgIoU, 3)} → mIoU = <strong>${fmt((iou + bgIoU) / 2, 3)}</strong>`;
      if (P === 0) html += '<br><span class="bad">全部猜背景：PA 仍有 ' + fmt(pa, 2) + '，但物體 IoU 與 Dice 都是 0</span>';
      if (JSON.stringify(PR) === JSON.stringify(DEF)) html += ok('講義：PA 0.8、IoU 0.615、Dice 0.762');
      const o = $('#sg-out'); o.innerHTML = html; CV.renderMath(o);
    }
    $('#sg-reset').addEventListener('click', () => { PR = DEF.map((r) => r.slice()); upd(); });
    $('#sg-bg').addEventListener('click', () => { PR = PR.map((r) => r.map(() => 0)); upd(); });
    $('#sg-all').addEventListener('click', () => { PR = PR.map((r) => r.map(() => 1)); upd(); });
    upd();
  })();
})();
