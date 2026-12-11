/* C6 Part 2 互動元件 */
(function () {
  'use strict';
  const { $, $$, el, fmt, int, bindRange } = CV;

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
  function bindSeg(attr, onPick) {
    const btns = $$(`[data-${attr}]`);
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      onPick(b.dataset[attr]);
    }));
  }

  /* ===== YOLO 網格 ===== */
  (function yolo() {
    const IMG = 448;
    let cx = (3 + 0.65) * 64, cy = (4 + 0.6) * 64; // 狗的中心（像素）
    const bw = 0.41 * IMG, bh = 0.56 * IMG;
    const sIn = $('#yo-s'), bIn = $('#yo-b'), cIn = $('#yo-c');
    function upd() {
      const S = +sIn.value, B = +bIn.value, C = +cIn.value;
      const cell = IMG / S;
      const col = Math.min(S - 1, Math.floor(cx / cell)), row = Math.min(S - 1, Math.floor(cy / cell));
      const rx = cx / cell - col, ry = cy / cell - row;
      const svg = svgRoot(IMG, IMG, 'YOLO 網格', 420);
      svg.style.cursor = 'crosshair';
      svg.append(svgEl('rect', { x: 0, y: 0, width: IMG, height: IMG, style: 'fill:var(--surface-2)' }));
      svg.append(svgEl('rect', { x: col * cell, y: row * cell, width: cell, height: cell, style: 'fill:color-mix(in srgb, var(--c-c) 45%, transparent)' }));
      for (let i = 1; i < S; i++) {
        svg.append(svgEl('line', { x1: i * cell, y1: 0, x2: i * cell, y2: IMG, style: 'stroke:var(--border);stroke-width:1.5' }));
        svg.append(svgEl('line', { x1: 0, y1: i * cell, x2: IMG, y2: i * cell, style: 'stroke:var(--border);stroke-width:1.5' }));
      }
      const x1 = Math.max(0, cx - bw / 2), y1 = Math.max(0, cy - bh / 2);
      svg.append(svgEl('rect', { x: x1, y: y1, width: Math.min(IMG, cx + bw / 2) - x1, height: Math.min(IMG, cy + bh / 2) - y1, style: 'fill:none;stroke:var(--c-a);stroke-width:3' }));
      svg.append(svgEl('circle', { cx, cy, r: 6, style: 'fill:var(--c-a)' }));
      svg.append(svgText(x1 + 4, y1 + 16, '🐕 Dog', 'font-size:15px;font-weight:700;fill:var(--c-a)', 'start'));
      svg.addEventListener('click', (ev) => {
        const r = svg.getBoundingClientRect();
        cx = Math.max(1, Math.min(IMG - 1, ((ev.clientX - r.left) / r.width) * IMG));
        cy = Math.max(1, Math.min(IMG - 1, ((ev.clientY - r.top) / r.height) * IMG));
        upd();
      });
      const box = $('#yo-svg'); box.innerHTML = ''; box.append(svg);
      const per = B * 5 + C;
      let html = `狗的中心 (${fmt(cx, 1)}, ${fmt(cy, 1)}) 落在第 <strong>${row}</strong> 列、第 <strong>${col}</strong> 欄（從 0 起算）的 cell（黃色），由它負責；cell 大小 ${fmt(cell, 2)} 像素。<br>`;
      html += `cell 內相對座標 \\((x,y)=\\) (<strong>${fmt(rx, 2)}</strong>, <strong>${fmt(ry, 2)}</strong>)；\\((w,h)=\\) (${fmt(bw / IMG, 2)}, ${fmt(bh / IMG, 2)})（相對整張圖）<br>`;
      html += `輸出 \\(S\\times S\\times(B\\times5+C)=${S}\\times${S}\\times(${B}\\times5+${C})=\\) <strong>${S}×${S}×${per}</strong>（共 ${int(S * S * per)} 個數）；候選框 ${S}×${S}×${B} = <strong>${S * S * B}</strong> 個；class score ${S * S * B}×${C} = <strong>${int(S * S * B * C)}</strong> 個。<br>`;
      html += `正樣本 cell 1 個、負樣本 cell ${S * S - 1} 個。`;
      if (S === 7 && B === 2 && C === 20) html += ok('7×7×30 = 1,470（= 最後 FC 的輸出）；98 個框；1,960 個分數');
      const o = $('#yo-out'); o.innerHTML = html; CV.renderMath(o);
    }
    bindRange(sIn, upd); bindRange(bIn, upd); cIn.addEventListener('change', upd);
  })();

  /* ===== Class score ===== */
  (function score() {
    const PROB = { Dog: 0.8, Cat: 0.145, Bike: 0.045 };
    const c1 = $('#sc-c1'), c2 = $('#sc-c2'), t = $('#sc-t');
    function upd() {
      const conf = [+c1.value, +c2.value], th = +t.value;
      let rows = '<table><tr><th></th>' + Object.keys(PROB).map((k) => `<th>${k}（${PROB[k]}）</th>`).join('') + '</tr>';
      const kept = [];
      conf.forEach((c, i) => {
        rows += `<tr><th>Box ${i + 1}（${fmt(c, 2)}）</th>`;
        for (const [k, p] of Object.entries(PROB)) {
          const s = c * p, on = s >= th - 1e-9 && s > 0;
          if (on) kept.push(`Box ${i + 1} 的 ${k}（${fmt(s, 3)}）`);
          rows += `<td style="${on ? 'font-weight:700;color:var(--pos)' : 'opacity:.55'}">${fmt(c, 2)} × ${p} = ${fmt(s, 3)}</td>`;
        }
        rows += '</tr>';
      });
      $('#sc-table').innerHTML = rows + '</table>';
      let html = `門檻 ${fmt(th, 2)}：留下 ${kept.length ? kept.join('、') : '（沒有）'}。<br>類別機率是整個 cell 共用的，兩個框的差別只來自 confidence。留下的框接著做 NMS。`;
      if (kept.length === 1 && kept[0].startsWith('Box 1 的 Dog') && +c1.value === 0.9 && +c2.value === 0.1) html += ok('講義：門檻 0.2 → 只留下 Box 1 的 Dog（0.72）');
      $('#sc-out').innerHTML = html;
    }
    [c1, c2, t].forEach((i) => bindRange(i, upd, (v) => fmt(v, 2)));
  })();

  /* ===== SSD 偵測頭 ===== */
  (function ssd() {
    const nIn = $('#ssd-n'), kIn = $('#ssd-k'), cIn = $('#ssd-c');
    const LAYERS = [['conv4_3', 38, 4], ['fc7', 19, 6], ['conv8_2', 10, 6], ['conv9_2', 5, 6], ['conv10_2', 3, 4], ['conv11_2', 1, 4]];
    function upd() {
      const n = +nIn.value, k = +kIn.value, C = +cIn.value;
      // 畫 n×n 網格與中心格的 k 個框
      const W = 300, cell = W / n;
      const svg = svgRoot(W, W, 'SSD default box', 300);
      svg.append(svgEl('rect', { x: 0, y: 0, width: W, height: W, style: 'fill:var(--surface-2)' }));
      for (let i = 1; i < n; i++) {
        svg.append(svgEl('line', { x1: i * cell, y1: 0, x2: i * cell, y2: W, style: 'stroke:var(--border)' }));
        svg.append(svgEl('line', { x1: 0, y1: i * cell, x2: W, y2: i * cell, style: 'stroke:var(--border)' }));
      }
      const c = Math.floor(n / 2), ccx = (c + 0.5) * cell, ccy = (c + 0.5) * cell;
      const ratios = [1, 2, 0.5, 3, 1 / 3, 1.0001].slice(0, k);
      const cols = ['var(--c-a)', 'var(--pos)', 'var(--c-b)', 'var(--c-c)', 'var(--text-2)', 'var(--accent)'];
      const s = Math.min(W * 0.56, cell * 1.6);
      ratios.forEach((r, i) => {
        const sc = i === 5 ? s * 1.3 : s;
        const w = sc * Math.sqrt(r), h = sc / Math.sqrt(r);
        svg.append(svgEl('rect', { x: ccx - w / 2, y: ccy - h / 2, width: w, height: h, style: `fill:none;stroke:${cols[i]};stroke-width:2.5` }));
      });
      svg.append(svgEl('circle', { cx: ccx, cy: ccy, r: 3.5, style: 'fill:var(--text)' }));
      const box = $('#ssd-svg'); box.innerHTML = ''; box.append(svg);
      let html = `default box：${n} × ${n} × ${k} = <strong>${int(n * n * k)}</strong> 個（圖中只畫正中間那一格的 ${k} 個）<br>`;
      html += `localization：${k} × 4 = <strong>${4 * k}</strong> 個通道 → 輸出 ${n}×${n}×${4 * k}<br>`;
      html += `confidence：${k} × (${C} + 1) = <strong>${k * (C + 1)}</strong> 個通道 → 輸出 ${n}×${n}×${k * (C + 1)}`;
      if (n === 5 && k === 3 && C === 20) html += ok('講義第 4 個偵測器：75 個框、12、63');
      $('#ssd-out').innerHTML = html;
      let t = '<table><tr><th>SSD300 的層</th><th>特徵圖</th><th>每位置框數</th><th>框數</th></tr>';
      let tot = 0;
      for (const [nm, m, kk] of LAYERS) { tot += m * m * kk; t += `<tr><td>${nm}</td><td>${m}×${m}</td><td>${kk}</td><td>${int(m * m * kk)}</td></tr>`; }
      t += `<tr><th colspan="3">合計</th><th>${int(tot)}</th></tr></table>`;
      $('#ssd-table').innerHTML = t;
    }
    bindRange(nIn, upd); bindRange(kIn, upd); cIn.addEventListener('change', upd);
  })();

  /* ===== YOLOv3 anchor 分配 ===== */
  (function v3() {
    const A = [[10, 13, 52], [16, 30, 52], [33, 23, 52], [30, 61, 26], [62, 45, 26], [59, 119, 26], [116, 90, 13], [156, 198, 13], [373, 326, 13]];
    const wIn = $('#v3-w'), hIn = $('#v3-h');
    function upd() {
      const w = +wIn.value, h = +hIn.value;
      const ious = A.map(([aw, ah]) => { const I = Math.min(w, aw) * Math.min(h, ah); return I / (w * h + aw * ah - I); });
      const best = ious.indexOf(Math.max(...ious));
      const bars = $('#v3-bars'); bars.innerHTML = '';
      A.forEach(([aw, ah, s], i) => {
        bars.append(el('div', { class: 'bar-row', style: 'grid-template-columns:8.5em 1fr 4.5em' }, [
          el('span', { text: `(${aw}, ${ah}) ${s}×${s}`, style: i === best ? 'font-weight:700' : '' }),
          el('div', { class: 'bar-track' }, el('div', { class: 'bar-fill', style: `width:${ious[i] * 100}%;${i === best ? 'background:var(--pos)' : ''}` })),
          el('span', { class: 'mono', text: fmt(ious[i], 3) }),
        ]));
      });
      const [bw, bh, bs] = A[best];
      const size = bs === 52 ? '小物體' : bs === 26 ? '中物體' : '大物體';
      let html = `物體 ${w} × ${h}：形狀最接近 <strong>(${bw}, ${bh})</strong>（IoU ${fmt(ious[best], 3)}）→ 由 <strong>${bs} × ${bs}</strong> 尺度（${size}）負責，再看物體中心落在哪一格。<br>`;
      html += `和 (${bw}, ${bh}) 的計算：交集 ${Math.min(w, bw)}×${Math.min(h, bh)} = ${int(Math.min(w, bw) * Math.min(h, bh))}；聯集 ${int(w * h)} + ${int(bw * bh)} − ${int(Math.min(w, bw) * Math.min(h, bh))} = ${int(w * h + bw * bh - Math.min(w, bw) * Math.min(h, bh))}<br>`;
      html += `輸出：每個尺度 \\(S\\times S\\times3\\times(5+80)\\)，13×13×255、26×26×255、52×52×255；總框數 \\((169+676+2704)\\times3=\\) <strong>10,647</strong>`;
      if (w === 100 && h === 80) html += ok('預設 100×80 → (116, 90)、IoU 0.766、13×13');
      const o = $('#v3-out'); o.innerHTML = html; CV.renderMath(o);
    }
    bindRange(wIn, upd); bindRange(hIn, upd);
    $$('[data-v3]').forEach((b) => b.addEventListener('click', () => {
      const [w, h] = b.dataset.v3.split(',');
      wIn.value = w; hIn.value = h;
      wIn.dispatchEvent(new Event('input')); hIn.dispatchEvent(new Event('input'));
    }));
  })();

  /* ===== EfficientDet ===== */
  (function eff() {
    const w1 = $('#ef-w1'), w2 = $('#ef-w2'), p = $('#ef-p');
    // 論文 Table 1：輸入解析度、BiFPN 寬度／層數、預測網路層數、骨幹
    const RES = [512, 640, 768, 896, 1024, 1280, 1280, 1536];
    const WIDTH = [64, 88, 112, 160, 224, 288, 384, 384];
    const DB = [3, 4, 5, 6, 7, 7, 8, 8];
    const HEAD = [3, 3, 3, 4, 4, 4, 5, 5];
    const BB = [0, 1, 2, 3, 4, 5, 6, 6];
    function upd() {
      const a = +w1.value, b = +w2.value, phi = +p.value;
      const I1 = 0.6, I2 = 0.9, eps = 1e-4;
      const o = (a * I1 + b * I2) / (eps + a + b);
      let html = `<strong>加權融合</strong>：\\((${a}\\times${I1}+${b}\\times${I2})/(${a}+${b})=\\) <strong>${fmt(o, 3)}</strong>；FPN 直接相加 = ${I1 + I2}<br>`;
      if (a + b === 0) html = '兩個權重都是 0：分母只剩 \\(\\epsilon\\)，輸出趨近 0（論文用 ReLU 讓權重 ≥ 0，並加 \\(\\epsilon\\) 避免除以 0）<br>';
      html += `<strong>EfficientDet-D${phi}</strong>（論文表格）：輸入 ${RES[phi]}×${RES[phi]}、骨幹 EfficientNet-B${BB[phi]}、BiFPN 寬 ${WIDTH[phi]}、BiFPN ${DB[phi]} 層、預測網路 ${HEAD[phi]} 層<br>`;
      html += `<span class="muted">公式值：輸入 \\(512+128\\times${phi}=${512 + 128 * phi}\\)、寬 \\(64\\times1.35^{${phi}}\\approx${fmt(64 * 1.35 ** phi, 1)}\\)、層數 \\(3+${phi}=${3 + phi}\\)、預測網路 \\(3+\\lfloor${phi}/3\\rfloor=${3 + Math.floor(phi / 3)}\\)；論文表格把寬度取到 8 的倍數附近，D5～D7 另有調整。</span>`;
      if (phi === 7) html += '<br><span class="muted">D7 的設定和 D6 相同，只把輸入從 1,280 提高到 1,536（講義：「D7 與 D6 設定相同，只是輸入解析度更大」）</span>';
      if (a === 2 && b === 1) html += ok('權重 (2, 1) → 0.7');
      const out = $('#ef-out'); out.innerHTML = html; CV.renderMath(out);
    }
    [w1, w2, p].forEach((i) => bindRange(i, upd));
  })();

  /* ===== ViT ===== */
  (function vit() {
    const iIn = $('#vit-i'), pIn = $('#vit-p');
    function upd() {
      const I = +iIn.value, P = +pIn.value, n = I / P, N = n * n;
      const W = 280;
      const svg = svgRoot(W, W, 'ViT patch', 280);
      svg.append(svgEl('rect', { x: 0, y: 0, width: W, height: W, style: 'fill:color-mix(in srgb, var(--accent) 18%, var(--surface-2))' }));
      const c = W / n;
      for (let i = 1; i < n; i++) {
        svg.append(svgEl('line', { x1: i * c, y1: 0, x2: i * c, y2: W, style: 'stroke:var(--surface);stroke-width:1' }));
        svg.append(svgEl('line', { x1: 0, y1: i * c, x2: W, y2: i * c, style: 'stroke:var(--surface);stroke-width:1' }));
      }
      svg.append(svgEl('rect', { x: 0, y: 0, width: c, height: c, style: 'fill:var(--c-a);opacity:.7' }));
      const box = $('#vit-svg'); box.innerHTML = ''; box.append(svg);
      const flat = P * P * 3, T = N + 1;
      const L = Math.ceil((I - 1) / 2);
      let html = `每邊 ${I} ÷ ${P} = ${n} 塊 → patch 數 ${n} × ${n} = <strong>${int(N)}</strong>（紅色是第 1 塊）<br>`;
      html += `每個 patch 攤平：${P} × ${P} × 3 = <strong>${int(flat)}</strong> 個數 → 線性投影成 patch embedding<br>`;
      html += `token 數：${int(N)} ＋ 1（[class]）= <strong>${int(T)}</strong>；每層 self-attention 要算 ${int(T)}² = ${int(T * T)} 對關係<br>`;
      html += `<span class="muted">CNN 對照：3×3 卷積要看到 ${I} 像素寬，約需 ${L} 層（每層 +2）；self-attention 第一層就看到全圖。</span>`;
      if (I === 224 && P === 16) html += ok('ViT-B/16：196、768、197');
      $('#vit-out').innerHTML = html;
    }
    iIn.addEventListener('change', upd); pIn.addEventListener('change', upd); upd();
  })();

  /* ===== 匈牙利配對 ===== */
  (function hung() {
    const DEF = [[7, 15, 11, 8], [7, 19, 11, 11], [4, 8, 3, 2], [12, 6, 2, 1]];
    let M = DEF.map((r) => r.slice());
    let view = 'opt';
    const perm = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
    // 貪婪法：每步拿剩下最小的；平手時每種選法都走一遍
    function greedyAll(usedR = [], usedC = [], pairs = []) {
      if (pairs.length === 4) return [pairs];
      let m = Infinity;
      for (let i = 0; i < 4; i++) if (!usedR.includes(i)) for (let j = 0; j < 4; j++) if (!usedC.includes(j)) m = Math.min(m, M[i][j]);
      const out = [];
      for (let i = 0; i < 4; i++) if (!usedR.includes(i)) for (let j = 0; j < 4; j++) if (!usedC.includes(j) && M[i][j] === m) {
        out.push(...greedyAll([...usedR, i], [...usedC, j], [...pairs, [i, j, m]]));
      }
      return out;
    }
    function greedy() {
      const paths = greedyAll().map((p) => ({ p, c: p.reduce((s, x) => s + x[2], 0) })).sort((a, b) => a.c - b.c);
      return { best: paths[0], worst: paths[paths.length - 1] };
    }
    function upd() {
      const all = perm([0, 1, 2, 3]).map((p) => ({ p, c: p.reduce((s, j, i) => s + M[i][j], 0) })).sort((a, b) => a.c - b.c);
      const opt = all[0], G = greedy(), g = G.best.p, gc = G.best.c;
      const sel = view === 'opt' ? opt.p.map((j, i) => [i, j]) : g.map(([i, j]) => [i, j]);
      let t = '<table><tr><th></th><th>預測 1</th><th>預測 2</th><th>預測 3</th><th>預測 4</th></tr>';
      for (let i = 0; i < 4; i++) {
        t += `<tr><th>標註 ${i + 1}</th>`;
        for (let j = 0; j < 4; j++) {
          const on = sel.some(([a, b]) => a === i && b === j);
          t += `<td style="${on ? 'background:color-mix(in srgb, var(--pos) 30%, transparent);font-weight:700' : ''}"><input type="number" data-hm="${i},${j}" value="${M[i][j]}" style="width:3.6em" min="0" max="99"></td>`;
        }
        t += '</tr>';
      }
      $('#hg-table').innerHTML = t + '</table>';
      $$('[data-hm]').forEach((inp) => inp.addEventListener('change', () => {
        const [i, j] = inp.dataset.hm.split(',').map(Number);
        M[i][j] = Math.max(0, Number(inp.value) || 0); upd();
      }));
      const optStr = opt.p.map((j, i) => `標註${i + 1}–預測${j + 1}（${M[i][j]}）`).join('、');
      const gStr = g.map(([i, j, c], k) => `${k + 1}. 標註${i + 1}–預測${j + 1}（${c}）`).join(' → ');
      let html = `<strong>最佳配對</strong>：${optStr}，總成本 <strong>${opt.c}</strong>（24 種配法中最小；第二名 ${all[1].c}）<br>`;
      html += `<strong>貪婪配對</strong>（每次拿剩下最小的）：${gStr}，總成本 <strong>${gc}</strong>`;
      if (G.worst.c !== gc) html += `（遇到平手時挑法不同，最差會到 ${G.worst.c}，所以「至少 ${gc}」）`;
      html += gc > opt.c ? `，比最佳多 ${gc - opt.c}` : '，這次剛好和最佳相同';
      if (JSON.stringify(M) === JSON.stringify(DEF)) html += ok('講義：最佳 8 + 7 + 3 + 6 = 24；貪婪法先選 1，結果 26');
      $('#hg-out').innerHTML = html;
    }
    bindSeg('hg', (v) => { view = v; upd(); });
    $('#hg-reset').addEventListener('click', () => { M = DEF.map((r) => r.slice()); upd(); });
    upd();
  })();
})();
