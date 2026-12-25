// Reads an article inside the app: comfortable pages, selected text in color, notes, and a list of what was marked.
// Uses globals from main.js and the PDF helpers of present.js.
window.Reader = (() => {
  const T = {
    y: ['Asosiy fikr', 'Main idea', 'Главная мысль', '핵심 내용'], g: ['Natija, raqam', 'Result, number', 'Результат, цифра', '결과·수치'], b: ['Usul', 'Method', 'Метод', '방법'], p: ['Tushunmadim', 'Unclear', 'Непонятно', '이해 안 됨'],
    wait: ['Maqola ochilmoqda…', 'Opening the article…', 'Открываем статью…', '논문을 여는 중…'], marks: ['Belgilanganlar', 'Highlights', 'Выделенное', '표시한 부분'],
    none: ['Matnni sichqoncha yoki barmoq bilan belgilang, keyin rangni tanlang.', 'Select text with the mouse or a finger, then choose a color.', 'Выделите текст мышью или пальцем и выберите цвет.', '마우스나 손가락으로 글을 선택한 뒤 색을 고르세요.'],
    box: ['Ramka bilan belgilash', 'Mark with a box', 'Выделить рамкой', '상자로 표시'], area: ['Rasm yoki jadval', 'Figure or table', 'Рисунок или таблица', '그림 또는 표'], note: ['Izoh yozing…', 'Write a note…', 'Заметка…', '메모…'],
    look: ['Qog\'oz rangi', 'Paper color', 'Цвет бумаги', '종이 색'], small: ['Kichiklashtirish', 'Zoom out', 'Уменьшить', '축소'], big: ['Kattalashtirish', 'Zoom in', 'Увеличить', '확대']
  };
  const x = k => T[k][Object.keys(LANGS).indexOf(lang)], COLORS4 = ['y', 'g', 'b', 'p'], LOOKS = ['white', 'cream', 'night'];

  async function open(item, section) {
    const may = S.roles[section] === 'edit', key = 'marks-' + Present.keyOf(item.id), read = h('main', { className: 'pages', tabIndex: 0 }), side = h('aside', { className: 'marks' }), bar = h('div', { className: 'readbar' }), tip = h('div', { className: 'tip', hidden: true }), wait = h('p', { className: 'wait' }, x('wait'));
    let look = LOOKS.includes(store.get('look')) ? store.get('look') : 'cream', zoom = 1, alive = true, pdf, doc = { rev: 0, data: null }, M = [], sheets = [], boxing = false, timer, dirty = false, eye, now = 1;
    const box = h('dialog', { className: 'reader ' + look, onclose: () => { alive = false; if (dirty) save(); eye && eye.disconnect(); document.removeEventListener('selectionchange', picked); removeEventListener('resize', resized); box.remove(); } }, bar, h('div', { className: 'readbody' }, read, side), tip, wait);
    bar.append(h('button', { ariaLabel: t('close'), onclick: () => box.close() }, '✕'));
    document.body.append(box); box.showModal();
    try {
      const [p, saved] = await Promise.all([Present.bytes(item, section).then(Present.load), call('readData', section, key)]);
      pdf = p; doc = saved; M = doc.data || [];
    } catch (e) { wait.textContent = explain(e); return; }
    if (!alive) return;
    wait.remove();
    side.hidden = innerWidth < 900;

    const change = () => { dirty = true; clearTimeout(timer); timer = setTimeout(save, 1500); };
    // Only marks touched here are sent over newer ones from another device.
    const touched = new Set();
    function save() {
      clearTimeout(timer); if (!may) return;
      dirty = false;
      const write = () => call('writeData', section, key, M, doc.rev);
      queue(() => write().catch(async e => {
        if (!String(e.message).includes('CONFLICT')) throw e;
        const got = await call('readData', section, key); doc.rev = got.rev;
        M = [...(got.data || []).filter(m => !touched.has(m.id)), ...M.filter(m => touched.has(m.id))];
        return write();
      })).then(v => { doc.rev = v; }, e => { dirty = true; say(explain(e)); });
    }

    // ---- pages
    const width = () => Math.round(Math.min(read.clientWidth - (innerWidth < 760 ? 12 : 48), 880) * zoom);
    async function lay() {
      const at = now, w = width(); eye && eye.disconnect(); sheets = [];
      const first = (await pdf.getPage(1)).getViewport({ scale: 1 });
      for (let n = 1; n <= pdf.numPages; n++) { const el = h('section', { className: 'sheet' }); el.dataset.n = n; el.style.width = w + 'px'; el.style.height = w * first.height / first.width + 'px'; sheets.push(el); }
      read.replaceChildren(head(), ...sheets);
      eye = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) paint(e.target); }), { root: read, rootMargin: '900px 0px' });
      sheets.forEach(s => eye.observe(s));
      if (at > 1) sheets[at - 1].scrollIntoView();
      tools();
    }
    const head = () => h('header', { className: 'arthead' }, h('h1', {}, item.title), tname(item) && h('p', {}, tname(item)), h('small', {}, [item.authors, item.year].filter(Boolean).join(' · ')));
    async function paint(el) {
      if (el.done) return; el.done = true;
      const p = await pdf.getPage(+el.dataset.n), v0 = p.getViewport({ scale: 1 }), w = parseFloat(el.style.width), v = p.getViewport({ scale: w / v0.width }), r = Math.min(devicePixelRatio || 1, 2) * (w < 500 ? 1.5 : 1);
      el.style.height = v.height + 'px';
      const c = h('canvas', { width: Math.round(v.width * r), height: Math.round(v.height * r) }), over = h('div', { className: 'over' }), text = h('div', { className: 'textlayer' });
      text.style.setProperty('--scale-factor', v.scale);
      el.replaceChildren(c, over, text); el.over = over; show(el);
      try {
        await p.render({ canvasContext: c.getContext('2d'), viewport: v, transform: [r, 0, 0, r, 0, 0] }).promise;
        await window.pdfjsLib.renderTextLayer({ textContentSource: await p.getTextContent(), container: text, viewport: v, textDivs: [] }).promise;
      } catch (e) { if (alive && el.isConnected) { el.done = false; say(explain(e)); } }
    }
    function show(el) {
      if (!el.over) return;
      el.over.replaceChildren(...M.filter(m => m.p === +el.dataset.n).flatMap(m => m.r.map((q, k) => { const d = h('i', { className: 'hl ' + m.c + (m.t ? '' : ' area') + (m.n && !k ? ' noted' : '') }); d.style.cssText = `left:${q[0] * 100}%;top:${q[1] * 100}%;width:${q[2] * 100}%;height:${q[3] * 100}%`; return d; })));
    }
    const refresh = () => { sheets.forEach(show); list(); };

    // ---- marking
    // One strip per line of text, from the many small boxes the browser gives.
    function strips(range, b) {
      const out = [];
      for (const q of range.getClientRects()) {
        if (q.width < 2 || q.height < 3 || q.left < b.left - 2 || q.right > b.right + 2 || q.top < b.top - 2 || q.bottom > b.bottom + 2 || q.height > b.height * .2) continue;
        const l = out.find(o => Math.min(o.b, q.bottom) - Math.max(o.t, q.top) > Math.min(o.b - o.t, q.height) * .6 && q.left - o.r < b.width * .03 && o.l - q.right < b.width * .03);
        if (l) { l.l = Math.min(l.l, q.left); l.r = Math.max(l.r, q.right); l.t = Math.min(l.t, q.top); l.b = Math.max(l.b, q.bottom); } else out.push({ l: q.left, r: q.right, t: q.top, b: q.bottom });
      }
      return out.map(o => [(o.l - b.left) / b.width, (o.t - b.top) / b.height, (o.r - o.l) / b.width, (o.b - o.t) / b.height].map(n => +n.toFixed(5)));
    }
    const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const add = m => { M.push(m); touched.add(m.id); change(); refresh(); };
    function color(c) {
      const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return;
      const range = s.getRangeAt(0), made = [];
      for (const el of sheets) {
        const layer = el.querySelector('.textlayer'); if (!layer || !range.intersectsNode(layer)) continue;
        const part = document.createRange(); part.selectNodeContents(layer);
        if (range.compareBoundaryPoints(Range.START_TO_START, part) > 0) part.setStart(range.startContainer, range.startOffset);
        if (range.compareBoundaryPoints(Range.END_TO_END, part) < 0) part.setEnd(range.endContainer, range.endOffset);
        const words = [...layer.querySelectorAll('span')].filter(q => part.intersectsNode(q)).map(q => { const z = q.firstChild; if (!z) return ''; return z.data.slice(z === part.startContainer ? part.startOffset : 0, z === part.endContainer ? part.endOffset : undefined); }).join(' ').replace(/-\s+(?=\p{Ll})/gu, '').replace(/\s+/g, ' ').trim();
        const r = strips(part, el.getBoundingClientRect()); if (r.length && words) made.push({ id: id(), p: +el.dataset.n, c, r, t: words.slice(0, 1500) });
      }
      s.removeAllRanges(); tip.hidden = true; made.forEach(add);
    }
    const swatch = (c, fn, on) => h('button', { className: 'sw ' + c, title: x(c), ariaLabel: x(c), ariaPressed: String(!!on), onpointerdown: e => e.preventDefault(), onclick: fn }, h('i'), h('span', {}, x(c)));
    function picked() {
      if (!may || boxing || tip.dataset.id) return;
      const s = getSelection(), yes = s.rangeCount && !s.isCollapsed && read.contains(s.anchorNode) && s.toString().trim();
      if (!yes) { tip.hidden = true; return; }
      if (tip.hidden) { tip.replaceChildren(...COLORS4.map(c => swatch(c, () => color(c)))); tip.hidden = false; }
    }
    document.addEventListener('selectionchange', picked);
    function card(m) {
      const drop = () => { delete tip.dataset.id; tip.hidden = true; };
      tip.dataset.id = m.id; tip.hidden = false;
      tip.replaceChildren(...(may ? COLORS4.map(c => swatch(c, () => { m.c = c; touched.add(m.id); change(); refresh(); card(m); }, c === m.c)) : []),
        may ? h('textarea', { rows: 2, placeholder: x('note'), value: m.n || '', oninput: e => { m.n = e.target.value.slice(0, 2000); touched.add(m.id); change(); }, onchange: refresh }) : h('p', {}, m.n || ''),
        h('div', { className: 'row' }, may && h('button', { onclick: () => { M = M.filter(q => q !== m); touched.add(m.id); change(); drop(); refresh(); } }, t('del')), h('button', { onclick: () => { drop(); refresh(); } }, 'OK')));
    }
    read.addEventListener('click', e => {
      const el = e.target.closest('.sheet'); if (!el || boxing || !getSelection().isCollapsed) return;
      const b = el.getBoundingClientRect(), X = (e.clientX - b.left) / b.width, Y = (e.clientY - b.top) / b.height;
      const m = [...M].reverse().find(q => q.p === +el.dataset.n && q.r.some(r => X >= r[0] && X <= r[0] + r[2] && Y >= r[1] && Y <= r[1] + r[3]));
      if (m) card(m); else if (tip.dataset.id) { delete tip.dataset.id; tip.hidden = true; refresh(); }
    });
    // Figures, tables and scanned pages have no text to select, so they are marked with a box.
    read.addEventListener('pointerdown', e => {
      const el = boxing && e.target.closest('.sheet'); if (!el) return;
      e.preventDefault();
      const b = el.getBoundingClientRect(), at = q => [Math.min(1, Math.max(0, (q.clientX - b.left) / b.width)), Math.min(1, Math.max(0, (q.clientY - b.top) / b.height))], a = at(e), g = h('i', { className: 'hl y area' }); el.append(g); let r = [0, 0, 0, 0];
      const move = q => { if (q.pointerId !== e.pointerId) return; const z = at(q); r = [Math.min(a[0], z[0]), Math.min(a[1], z[1]), Math.abs(a[0] - z[0]), Math.abs(a[1] - z[1])].map(n => +n.toFixed(5)); g.style.cssText = `left:${r[0] * 100}%;top:${r[1] * 100}%;width:${r[2] * 100}%;height:${r[3] * 100}%`; };
      const up = q => { if (q.pointerId !== e.pointerId) return; for (const n of ['pointerup', 'pointercancel']) removeEventListener(n, up); removeEventListener('pointermove', move); g.remove(); if (r[2] < .02 || r[3] < .01) return; const m = { id: id(), p: +el.dataset.n, c: 'y', r: [r], t: '' }; setBox(false); add(m); setTimeout(() => card(m)); };
      addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
    function setBox(v) { boxing = v; read.classList.toggle('boxing', v); tools(); }

    // ---- list and bar
    function list() {
      const by = [...M].sort((a, b) => a.p - b.p || a.r[0][1] - b.r[0][1]);
      side.replaceChildren(h('h3', {}, `${x('marks')} (${M.length})`), M.length ? '' : h('p', { className: 'mute' }, may ? x('none') : '—'), ...by.map(m => h('button', { className: 'mk ' + m.c, onclick: () => { if (innerWidth < 900) side.hidden = true; const el = sheets[m.p - 1]; read.scrollTo({ top: el.offsetTop + m.r[0][1] * el.offsetHeight - 120, behavior: 'smooth' }); } }, h('small', {}, `${m.p} · ${x(m.c)}`), h('span', {}, m.t || '▭ ' + x('area')), m.n && h('em', {}, m.n))));
      count.textContent = '🖍 ' + M.length;
    }
    const count = h('button', { ariaLabel: x('marks'), title: x('marks'), onclick: () => { side.hidden = !side.hidden; lay(); } }), place = h('span', { className: 'place' });
    function tools() {
      const size = d => { zoom = Math.min(3, Math.max(.6, +(zoom + d).toFixed(2))); lay(); };
      place.textContent = `${now} / ${pdf.numPages}`;
      bar.replaceChildren(h('button', { ariaLabel: t('close'), title: t('close'), onclick: () => box.close() }, '✕'), h('b', {}, item.title), place,
        h('button', { ariaLabel: x('small'), title: x('small'), onclick: () => size(-.2) }, 'A−'), h('button', { ariaLabel: x('big'), title: x('big'), onclick: () => size(.2) }, 'A+'),
        h('button', { ariaLabel: x('look'), title: x('look'), onclick: () => { box.classList.remove(look); look = LOOKS[(LOOKS.indexOf(look) + 1) % 3]; box.classList.add(look); store.set('look', look); } }, '🎨'),
        may ? h('button', { ariaLabel: x('box'), title: x('box'), ariaPressed: String(boxing), onclick: () => setBox(!boxing) }, '▭') : '', count);
    }
    const spot = 'page-' + item.id;
    read.addEventListener('scroll', () => { const mid = read.scrollTop + read.clientHeight / 2; let n = 1; for (const s of sheets) if (s.offsetTop <= mid) n = +s.dataset.n; if (n !== now) { now = n; place.textContent = `${n} / ${pdf.numPages}`; store.set(spot, n); } }, { passive: true });
    let last = innerWidth, wide;
    function resized() { if (innerWidth === last) return; last = innerWidth; clearTimeout(wide); wide = setTimeout(lay, 200); }
    addEventListener('resize', resized);
    now = Math.min(pdf.numPages, Math.max(1, +store.get(spot) || 1));
    list(); await lay(); read.focus();
  }
  return { open };
})();
