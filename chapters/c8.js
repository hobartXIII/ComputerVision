/* C8 互動元件 */
(function () {
  'use strict';
  const { $, $$, el, fmt, bindRange, setupCanvas, onRedraw, cssVar, rng, gauss } = CV;
  const ok = (s) => `<div class="good" style="margin-top:6px">✓ ${s}</div>`;
  const near = (a, b) => Math.abs(a - b) < 1e-9;

  /* ---------- 16×16 小圖共用 ---------- */
  const N = 16;
  // 蘋果：圓 ＋ 果梗 ＋ 右上一個蟲咬缺口
  const APPLE = (() => {
    const a = new Float64Array(N * N);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      let v = 0;
      if ((i - 9) ** 2 + (j - 7.5) ** 2 <= 36) v = 1;
      if ((i - 6) ** 2 + (j - 12.5) ** 2 <= 5) v = 0;
      if ((i === 2 || i === 3) && (j === 7 || j === 8)) v = 0.6;
      a[i * N + j] = v;
    }
    return a;
  })();
  // map：數值 → 0～1 灰階
  function pic(values, caption, map = (v) => v) {
    const c = el('canvas', { width: N, height: N, style: 'width:96px;height:96px;image-rendering:pixelated;border-radius:6px;display:block' });
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(N, N);
    for (let k = 0; k < N * N; k++) {
      const g = Math.round(Math.max(0, Math.min(1, map(values[k]))) * 255);
      img.data[k * 4] = g; img.data[k * 4 + 1] = Math.round(g * 0.35); img.data[k * 4 + 2] = Math.round(g * 0.3); img.data[k * 4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return el('div', { style: 'text-align:center;font-size:.85rem' }, [c, el('div', { class: 'muted', text: caption })]);
  }
  const mse = (a, b) => { let s = 0; for (let k = 0; k < a.length; k++) s += (a[k] - b[k]) ** 2; return s / a.length; };

  /* ===== AE 瓶頸大小（DCT 低頻成分示意） ===== */
  (function ae() {
    const C = (k, n) => (k === 0 ? Math.sqrt(1 / N) : Math.sqrt(2 / N)) * Math.cos(((2 * n + 1) * k * Math.PI) / (2 * N));
    const B = []; for (let k = 0; k < N; k++) { B[k] = []; for (let n = 0; n < N; n++) B[k][n] = C(k, n); }
    const dct = (x) => { const X = new Float64Array(N * N); for (let u = 0; u < N; u++) for (let v = 0; v < N; v++) { let s = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) s += B[u][i] * B[v][j] * x[i * N + j]; X[u * N + v] = s; } return X; };
    const idct = (X) => { const x = new Float64Array(N * N); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { let s = 0; for (let u = 0; u < N; u++) for (let v = 0; v < N; v++) s += B[u][i] * B[v][j] * X[u * N + v]; x[i * N + j] = s; } return x; };
    const order = []; for (let u = 0; u < N; u++) for (let v = 0; v < N; v++) order.push([u, v]);
    order.sort((a, b) => a[0] + a[1] - (b[0] + b[1]) || a[0] - b[0]);
    const r = rng(7); const NOISY = APPLE.map((v) => v + 0.35 * gauss(r));
    const dIn = $('#ae-d'), nIn = $('#ae-noise');
    function upd() {
      const d = +dIn.value, noisy = nIn.checked;
      const inp = noisy ? NOISY : APPLE;
      const X = dct(inp), Z = new Float64Array(N * N);
      for (let k = 0; k < d; k++) { const [u, v] = order[k]; Z[u * N + v] = X[u * N + v]; }
      const rec = idct(Z);
      const box = $('#ae-imgs'); box.innerHTML = '';
      box.append(pic(APPLE, '原圖'));
      if (noisy) box.append(pic(NOISY, '輸入（有雜訊）'));
      box.append(pic(rec, `重建（瓶頸 ${d}）`));
      let html = `輸入 256 維 → 瓶頸 <strong>${d}</strong> 維 → 輸出 256 維；壓縮比 256 ÷ ${d} = <strong>${fmt(256 / d, 2)}</strong> 倍<br>`;
      html += `重建 vs 原圖 MSE = <strong>${fmt(mse(rec, APPLE), 4)}</strong>`;
      if (noisy) html += `（有雜訊的輸入本身 vs 原圖 MSE = ${fmt(mse(NOISY, APPLE), 4)}）<br><span class="muted">瓶頸小時雜訊（高頻）過不去，重建反而比輸入更接近乾淨的原圖 → 去雜訊。</span>`;
      else html += '<br><span class="muted">瓶頸越小，細節（邊緣、蟲咬缺口）越先消失：有損壓縮。</span>';
      if (d === 32 && !noisy) html += ok('預設：壓縮比 8 倍');
      $('#ae-out').innerHTML = html;
    }
    bindRange(dIn, upd); nIn.addEventListener('change', upd);
  })();

  /* ===== AE vs VAE 潛在空間 ===== */
  (function latent() {
    const r = rng(3);
    const P1 = Array.from({ length: 12 }, () => [-1.3 + 0.3 * gauss(r), 0.35 * gauss(r)]);
    const P7 = Array.from({ length: 12 }, () => [1.3 + 0.3 * gauss(r), 0.35 * gauss(r)]);
    const ALL = P1.concat(P7);
    const SIG = 0.8;
    let mode = 'vae';
    const tIn = $('#lt-t'), cv = $('#lt-canvas');
    const dens = (x, y) => ALL.reduce((s, [a, b]) => s + Math.exp(-((x - a) ** 2 + (y - b) ** 2) / (2 * SIG * SIG)), 0);
    const dmax = Math.max(...ALL.map(([a, b]) => dens(a, b)));
    function draw() {
      const { ctx, w, h } = setupCanvas(cv, 0.5);
      const t = +tIn.value;
      const sx = (x) => w / 2 + x * w / 7, sy = (y) => h / 2 - y * h / 3.5;
      ctx.clearRect(0, 0, w, h);
      const ca = cssVar('--c-a'), cb = cssVar('--c-b'), neg = cssVar('--neg'), txt = cssVar('--text');
      if (mode === 'vae') {
        ctx.globalAlpha = 0.12;
        for (const [pts, col] of [[P1, cb], [P7, ca]]) for (const [a, b] of pts) {
          ctx.fillStyle = col; ctx.beginPath(); ctx.arc(sx(a), sy(b), SIG * 2 * w / 7, 0, 2 * Math.PI); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      for (const [pts, col] of [[P1, cb], [P7, ca]]) for (const [a, b] of pts) {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(sx(a), sy(b), 4, 0, 2 * Math.PI); ctx.fill();
      }
      ctx.fillStyle = txt; ctx.textAlign = 'center';
      ctx.fillText('「1」', sx(-1.3), sy(1.2)); ctx.fillText('「7」', sx(1.3), sy(1.2));
      const x = -1.3 + 2.6 * t, y = 0;
      ctx.fillStyle = neg; ctx.beginPath(); ctx.arc(sx(x), sy(y), 7, 0, 2 * Math.PI); ctx.fill();
      let cover;
      if (mode === 'ae') { const d = Math.min(...ALL.map(([a, b]) => Math.hypot(x - a, y - b))); cover = d < 0.12 ? 1 : 0; }
      else cover = Math.min(1, dens(x, y) / (dmax * 0.5));
      let html = `紅點位置 (${fmt(x, 2)}, 0)：被訓練資料覆蓋的程度 <strong>${Math.round(cover * 100)}%</strong><br>`;
      if (mode === 'ae') html += cover ? '剛好落在某張訓練圖的點上 → 能還原那張圖。' : '<span class="bad">AE：這裡沒有任何訓練點，解碼器沒學過 → 輸出無意義的雜訊。</span>';
      else html += cover > 0.3 ? '<span class="good">VAE：每張圖都佔一團區域，彼此連起來，這裡也學過 → 解碼成合理的圖（介於 1 和 7 之間）。</span>' : '<span class="bad">覆蓋很少，解碼結果可能不好。</span>';
      $('#lt-out').innerHTML = html;
    }
    $$('[data-lt]').forEach((b) => b.addEventListener('click', () => {
      mode = b.dataset.lt;
      $$('[data-lt]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      draw();
    }));
    bindRange(tIn, draw, (v) => fmt(v, 2));
    onRedraw(draw);
  })();

  /* ===== 重參數化 ===== */
  (function reparam() {
    const mIn = $('#rp-m'), sIn = $('#rp-s'), eIn = $('#rp-e'), cv = $('#rp-canvas');
    const pdf = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
    function draw() {
      const m = +mIn.value, s = +sIn.value, e = +eIn.value, z = m + s * e;
      const { ctx, w, h } = setupCanvas(cv, 0.45);
      const X0 = -5, X1 = 5, pad = 22;
      const sx = (x) => ((x - X0) / (X1 - X0)) * w;
      const ymax = Math.max(pdf(m, m, s), 0.4) * 1.1;
      const sy = (y) => h - pad - (y / ymax) * (h - pad - 8);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = cssVar('--border'); ctx.beginPath(); ctx.moveTo(0, sy(0)); ctx.lineTo(w, sy(0)); ctx.stroke();
      ctx.fillStyle = cssVar('--text-2'); ctx.textAlign = 'center';
      for (let k = -4; k <= 4; k += 2) ctx.fillText(String(k), sx(k), h - 6);
      const curve = (mm, ss, col, dash) => {
        ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.setLineDash(dash); ctx.beginPath();
        for (let i = 0; i <= 300; i++) { const x = X0 + ((X1 - X0) * i) / 300; const p = [sx(x), sy(pdf(x, mm, ss))]; i ? ctx.lineTo(...p) : ctx.moveTo(...p); }
        ctx.stroke(); ctx.setLineDash([]);
      };
      curve(0, 1, cssVar('--text-2'), [5, 4]);
      curve(m, s, cssVar('--c-b'), []);
      ctx.strokeStyle = cssVar('--pos'); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx(z), sy(0)); ctx.lineTo(sx(z), 8); ctx.stroke();
      ctx.fillStyle = cssVar('--pos'); ctx.fillText(`z = ${fmt(z, 2)}`, Math.min(w - 30, Math.max(30, sx(z))), 18);
      const kl = 0.5 * (m * m + s * s - 1 - Math.log(s * s));
      let html = `\\(z=\\mu+\\sigma\\varepsilon=${fmt(m, 2)}+${fmt(s, 2)}\\times${fmt(e, 2)}=\\) <strong>${fmt(z, 3)}</strong><br>`;
      html += `\\(\\partial z/\\partial\\mu=1\\)、\\(\\partial z/\\partial\\sigma=\\varepsilon=${fmt(e, 2)}\\)：梯度可以傳回編碼器<br>`;
      html += `KL \\(=\\tfrac12(\\mu^2+\\sigma^2-1-\\ln\\sigma^2)=\\) <strong>${fmt(kl, 3)}</strong>${kl < 1e-9 ? '（剛好等於 N(0, 1)）' : ''}`;
      if (near(m, 2) && near(s, 0.5) && near(e, 1.2)) html += ok('講義：z = 2 + 0.5 × 1.2 = 2.6；μ 改成 2.1 → 2.7');
      const o = $('#rp-out'); o.innerHTML = html; CV.renderMath(o);
    }
    [mIn, sIn, eIn].forEach((i) => bindRange(i, draw, (v) => fmt(v, 2)));
    onRedraw(draw);
  })();

  /* ===== GAN loss ===== */
  (function gan() {
    const rIn = $('#gn-r'), fIn = $('#gn-f');
    function upd() {
      const dr = +rIn.value, df = +fIn.value;
      const lr = -Math.log(dr), lf = -Math.log(1 - df), lg = -Math.log(df);
      const rows = [['D 看真圖', lr], ['D 看假圖', lf], ['L_D 合計', lr + lf], ['L_G', lg]];
      const box = $('#gn-bars'); box.innerHTML = '';
      for (const [name, v] of rows) {
        const fill = el('div', { class: 'bar-fill' + (name === 'L_G' ? '' : ' true') });
        fill.style.width = Math.min(100, (v / 5) * 100) + '%';
        box.append(el('div', { class: 'bar-row' }, [el('span', { text: name }), el('div', { class: 'bar-track' }, [fill]), el('span', { text: fmt(v, 3) })]));
      }
      let html = `\\(\\mathcal L_D=-\\ln${fmt(dr, 2)}-\\ln(1-${fmt(df, 2)})=${fmt(lr, 3)}+${fmt(lf, 3)}=\\) <strong>${fmt(lr + lf, 3)}</strong>；`;
      html += `\\(\\mathcal L_G=-\\ln${fmt(df, 2)}=\\) <strong>${fmt(lg, 3)}</strong><br>`;
      if (df < 0.3) html += 'D 很容易抓到假圖，G 的 loss 大，梯度大，G 會努力改進。';
      else if (df > 0.7) html += 'G 騙過了 D，換 D 的 loss 變大，D 要加強。';
      else html += '雙方旗鼓相當。';
      if (near(dr, 0.5) && near(df, 0.5)) html += '<br><span class="good">平衡點：D 分不出真假，L_D = 2 ln 2 ≈ 1.386、L_G = ln 2 ≈ 0.693，並不是 0。</span>';
      if (near(dr, 0.9) && near(df, 0.2)) html += ok('預設：L_D ≈ 0.329、L_G ≈ 1.609');
      const o = $('#gn-out'); o.innerHTML = html; CV.renderMath(o);
    }
    bindRange(rIn, upd, (v) => fmt(v, 2)); bindRange(fIn, upd, (v) => fmt(v, 2));
    $('#gn-eq').addEventListener('click', () => { rIn.value = 0.5; fIn.value = 0.5; [rIn, fIn].forEach((i) => i.dispatchEvent(new Event('input'))); });
  })();

  /* ===== Diffusion forward ===== */
  (function diff() {
    const T = 1000, AB = [1];
    let a = 1;
    for (let t = 1; t <= T; t++) { const b = 1e-4 + ((0.02 - 1e-4) * (t - 1)) / (T - 1); a *= 1 - b; AB[t] = a; }
    const r = rng(11);
    const EPS = Float64Array.from({ length: N * N }, () => gauss(r));
    const EPS2 = Float64Array.from({ length: N * N }, () => gauss(r));
    const tIn = $('#df-t'), eIn = $('#df-err');
    function upd() {
      const t = +tIn.value, err = +eIn.value;
      const ab = AB[t], sa = Math.sqrt(ab), sn = Math.sqrt(1 - ab);
      const xt = APPLE.map((v, k) => sa * v + sn * EPS[k]);
      const epsHat = EPS.map((v, k) => v + err * EPS2[k]);
      const x0 = xt.map((v, k) => (v - sn * epsHat[k]) / sa);
      const box = $('#df-imgs'); box.innerHTML = '';
      const show = (v) => (v + 1.5) / 3.5; // 讓雜訊也看得到
      box.append(pic(APPLE, 'x₀ 原圖', show), pic(EPS, 'ε 雜訊', show), pic(xt, `x_t（t = ${t}）`, show), pic(x0, '用預測雜訊還原', show));
      let html = `\\(\\bar\\alpha_{${t}}=${fmt(ab, 5)}\\)：原圖權重 \\(\\sqrt{\\bar\\alpha}=\\) <strong>${fmt(sa, 3)}</strong>、雜訊權重 \\(\\sqrt{1-\\bar\\alpha}=\\) <strong>${fmt(sn, 3)}</strong><br>`;
      html += `還原 \\(\\hat x_0=(x_t-\\sqrt{1-\\bar\\alpha}\\,\\hat\\varepsilon)/\\sqrt{\\bar\\alpha}\\)，和原圖的 MSE = <strong>${fmt(mse(x0, APPLE), 4)}</strong>`;
      if (err > 0 && t > 0) html += `<br><span class="muted">預測雜訊有誤差時，t 越大（\\(\\sqrt{\\bar\\alpha}\\) 越小）誤差被放大越多；所以實際上是一小步一小步去噪，不是一次跳回去。</span>`;
      if (t === 250 && err === 0) html += ok('預設：原圖 0.724、雜訊 0.690；雜訊猜對就能完全還原');
      const o = $('#df-out'); o.innerHTML = html; CV.renderMath(o);
    }
    bindRange(tIn, upd); bindRange(eIn, upd, (v) => fmt(v, 1));
  })();
})();
