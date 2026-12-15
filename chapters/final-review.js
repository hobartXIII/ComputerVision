/* 期末總整理：依 FINAL_DATA 的 at，替每個主題加上「考法」（出了幾題、問答題怎麼問），並統計各章題數 */
(() => {
  const { $, $$, el } = window.CV;

  document.addEventListener('DOMContentLoaded', () => {
    const D = window.FINAL_DATA;
    const byAt = {};
    const add = (q, type) => { (byAt[q.at] = byAt[q.at] || { mcq: [], short: [] })[type].push(q); };
    D.mcq.forEach((q) => add(q, 'mcq'));
    D.short.forEach((q) => add(q, 'short'));

    for (const sec of $$('.rv-topic')) {
      const g = byAt[sec.dataset.at] || { mcq: [], short: [] };
      const head = el('p', { class: 'rv-count' }, [
        el('span', { class: 'rv-tag', text: '考法' }),
        `選擇 ${g.mcq.length} 題、問答 ${g.short.length} 題`,
      ]);
      const box = el('div', { class: 'rv-exam' }, [head]);
      // 問答題：題目＋參考答案（a 以 \n 分段）
      if (g.short.length) {
        box.append(el('details', { class: 'rv-q' }, [
          el('summary', { text: `問答題（${g.short.length} 題，附參考答案）` }),
          el('ol', {}, g.short.map((q) => el('li', {}, [
            el('p', { class: 'rv-qq', text: q.q }),
            el('div', { class: 'rv-qa' }, q.a.split('\n').map((t) => el('p', { text: t }))),
          ]))),
        ]));
      }
      // 選擇題：題目、選項（正解標示）、解析
      if (g.mcq.length) {
        box.append(el('details', { class: 'rv-q' }, [
          el('summary', { text: `選擇題（${g.mcq.length} 題，附答案）` }),
          el('ol', {}, g.mcq.map((q) => el('li', {}, [
            el('p', { class: 'rv-qq', text: q.q }),
            el('ol', { class: 'rv-opts', type: 'A' }, q.o.map((o, i) =>
              el('li', { class: i === q.a ? 'ok' : '', text: i === q.a ? `${o} ✔` : o }))),
            el('div', { class: 'rv-qa' }, [el('p', { text: `答案 ${'ABCD'[q.a]}：${q.e}` })]),
          ]))),
        ]));
      }
      sec.append(box);
    }

    // 各章題數：C6-2 併入 C6 計算主題以外的題數
    const CH = [['c6', 'C6'], ['c6-2', 'C6-2'], ['c7', 'C7'], ['c8', 'C8'], ['c9', 'C9']];
    const count = (page, type) => Object.entries(byAt)
      .filter(([at]) => at.split(':')[0] === page)
      .reduce((s, [, g]) => s + g[type].length, 0);
    const rows = CH.map(([id, no]) => el('tr', {}, [
      el('td', {}, [el('a', { href: '#rv-' + id, text: no })]),
      el('td', { class: 'num', text: String($$(`.rv-topic[data-at^="${id}:"]`).length) }),
      el('td', { class: 'num', text: String(count(id, 'mcq')) }),
      el('td', { class: 'num', text: String(count(id, 'short')) }),
    ]));
    $('#rv-stats').append(el('div', { class: 'table-wrap' }, [el('table', {}, [
      el('tr', {}, ['章', '主題', '選擇', '問答'].map((t, i) => el('th', { class: i ? 'num' : '', text: t }))),
      ...rows,
      el('tr', {}, [el('td', { text: '合計' }), el('td', { class: 'num', text: String($$('.rv-topic').length) }),
        el('td', { class: 'num', text: String(D.mcq.length) }), el('td', { class: 'num', text: String(D.short.length) })]),
    ])]));
  });
})();
