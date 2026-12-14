/* 考題問答：依各章內容整理排列，每段內容下面接對應的考題（題目 → 輸入框 → 正確答案） */
(() => {
  const { $, $$, el } = window.CV;
  const KEY = 'cv-exam-input';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* 無法儲存時只是不記住 */ } };

  // 期中：重點章節（CNN、C3、C4、C5）排前面，C1 放最後；期末：C6～C9 依章節順序
  const KEY_CH = new Set(['c2', 'c3', 'c4', 'c5']);
  const PERIODS = {
    final: {
      label: '期末', eyebrow: '期末考 2026-12-17 · 範圍 C6～C9',
      lead: '以各章要考的內容整理為主，每段內容下面接對應的考題：先在輸入框寫下答案，再按「正確答案」對照。考題來自練習網站的簡答題（去掉重複、改寫成考卷問法），另依期中考的題型擴充（多小題、「列出兩個…」、「各寫一個優缺點」）。',
      order: ['c6', 'c6-2', 'c7', 'c8', 'c9'],
      filters: [['all', '全部'], ['c6', 'C6'], ['c7', 'C7'], ['c8', 'C8'], ['c9', 'C9']],
      badge: () => el('span', { class: 'ex-badge', text: '期末範圍' }),
    },
    mid: {
      label: '期中', eyebrow: '期中考 2026-10-29 · 範圍 C1～C5',
      lead: '以各章要考的內容整理為主，每段內容下面接對應的考題：先在輸入框寫下答案，再按「正確答案」對照。重點在 CNN（C2）、C3、C4、C5，排在前面；C1 是基礎，放在最後。講義標 (Skip) 的內容與太難的推導不列。',
      order: ['c2', 'c3', 'c4', 'c4-2', 'c5', 'c1'],
      filters: [['all', '全部'], ['c2', 'C2'], ['c3', 'C3'], ['c4', 'C4'], ['c5', 'C5'], ['c1', 'C1']],
      badge: (ch) => (KEY_CH.has(ch) ? el('span', { class: 'ex-badge', text: '⭐ 重點' }) : el('span', { class: 'ex-badge base', text: '基礎' })),
    },
  };
  let period = 'final';

  // 期中題以在 EXAM_DATA 的位置為 key（沿用舊資料）；期末題用 id，前面加 f: 以免撞號
  function allQuestions() {
    const mid = window.EXAM_DATA.map((d, i) => ({ ...d, id: i }));
    const fin = ((window.FINAL_DATA && window.FINAL_DATA.short) || []).map((d) => ({ ...d, id: 'f:' + d.id }));
    return mid.concat(fin);
  }

  function question(d, inputs) {
    const box = el('textarea', { class: 'ex-input', rows: '3', placeholder: 'Please Input', 'aria-label': '作答' });
    box.value = inputs[d.id] || '';
    box.addEventListener('input', () => { const v = load(); v[d.id] = box.value; save(v); });
    const ans = el('div', { class: 'ex-ans', hidden: '' }, [el('p', { class: 'ex-ans-text', text: d.a })]);
    if (d.f) {
      // 公式列在答案下方，作答時用文字說明即可
      const math = el('div', { class: 'ex-f-math', text: d.f });
      CV.tex(math, d.f, true);
      ans.append(el('div', { class: 'ex-formula' }, [
        el('p', { class: 'ex-f-head', text: '📐 公式（參考，作答用文字說明即可）' }), math,
        d.fn ? el('p', { class: 'ex-f-note', text: d.fn }) : null,
      ]));
    }
    const btn = el('button', { class: 'btn', type: 'button', text: '正確答案', 'aria-expanded': 'false' });
    btn.addEventListener('click', () => {
      ans.hidden = !ans.hidden;
      btn.setAttribute('aria-expanded', String(!ans.hidden));
      btn.textContent = ans.hidden ? '正確答案' : '收起答案';
    });
    return el('div', { class: 'ex-item' }, [el('p', { class: 'ex-q', text: d.q }), box, btn, ans]);
  }

  function render(filter) {
    const inputs = load();
    const byAt = {};
    allQuestions().forEach((d) => { (byAt[d.at] = byAt[d.at] || []).push(d); });
    const P = PERIODS[period];
    const chapters = Object.fromEntries(window.EXAM_CONTENT.map((c) => [c.id, c]));
    const list = $('#ex-list');
    list.textContent = '';
    for (const id of P.order) {
      const c = chapters[id];
      if (!c || (filter !== 'all' && c.ch !== filter)) continue;
      const badge = P.badge(c.ch);
      list.append(el('h2', { class: 'ex-ch' }, [document.createTextNode(c.title + ' '), badge]));
      for (const g of c.groups) {
        list.append(el('h3', { class: 'ex-group', text: g.title }));
        for (const it of g.items) {
          const qs = byAt[it.at] || [];
          const sec = el('section', { class: 'ex-sec' }, [
            el('div', { class: 'ex-note' }, [el('h4', { text: it.label }), el('div', { html: it.html })]),
          ]);
          if (qs.length) sec.append(el('p', { class: 'ex-label', text: '✍️ 考題' }), ...qs.map((d) => question(d, inputs)));
          list.append(sec);
        }
      }
    }
    if (window.renderMathInElement) CV.renderMath(list);
  }

  function setPeriod(p) {
    period = p;
    const P = PERIODS[p];
    $$('#ex-period button').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.p === p)));
    $('#ex-eyebrow').textContent = P.eyebrow;
    $('#ex-lead').textContent = P.lead;
    const seg = $('#ex-chs');
    seg.textContent = '';
    for (const [id, label] of P.filters) {
      const b = el('button', { class: 'btn', type: 'button', text: label, 'aria-pressed': String(id === 'all') });
      b.addEventListener('click', () => {
        $$('button', seg).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        render(id);
      });
      seg.append(b);
    }
    render('all');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const ps = $('#ex-period');
    for (const p of ['final', 'mid']) {
      const b = el('button', { class: 'btn', type: 'button', text: PERIODS[p].label });
      b.dataset.p = p;
      b.addEventListener('click', () => setPeriod(p));
      ps.append(b);
    }
    setPeriod('final');
  });
})();
