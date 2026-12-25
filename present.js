// Presentations: a cover gallery, a full-screen show with page transitions, and animation of any part of a slide.
// Uses h, t, call, queue, store, say, explain, S, lang, SHELL from main.js. Slides are drawn from a PDF.
window.Present = (() => {
  const T = {
    show: ['▶ Namoyish', '▶ Present', '▶ Показ', '▶ 발표'], more: ['⋯ Boshqarish', '⋯ Manage', '⋯ Управление', '⋯ 관리'], edit: ['✨ Animatsiya', '✨ Animate', '✨ Анимация', '✨ 애니메이션'], full: ['⛶ To\'liq ekran', '⛶ Full screen', '⛶ На весь экран', '⛶ 전체 화면'],
    prep: ['Taqdimot tayyorlanmoqda… birinchi safar bir daqiqagacha', 'Preparing the slides… up to a minute the first time', 'Готовим слайды… в первый раз до минуты', '슬라이드 준비 중… 처음에는 최대 1분'],
    trans: ['Sahifa almashishi', 'Page transition', 'Переход между слайдами', '슬라이드 전환'], one: ['Shu sahifa', 'This slide', 'Этот слайд', '이 슬라이드'], all: ['Hamma sahifa', 'All slides', 'Все слайды', '모든 슬라이드'], same: ['Umumiydek', 'Same as all', 'Как у всех', '전체와 같게'],
    auto1: ['🪄 Shu sahifani avtomatik', '🪄 Animate this slide', '🪄 Этот слайд автоматически', '🪄 이 슬라이드 자동'], autoN: ['🪄 Hammasini avtomatik', '🪄 Animate all slides', '🪄 Все слайды автоматически', '🪄 모두 자동'], clear: ['Tozalash', 'Clear', 'Очистить', '지우기'],
    hint: ['Animatsiya qilmoqchi bo\'lgan joyni slayd ustida chizib belgilang.', 'Draw a box on the slide around the part you want to animate.', 'Обведите на слайде часть, которую нужно анимировать.', '애니메이션할 부분을 슬라이드 위에 드래그해 표시하세요.'],
    fx: ['Effekt', 'Effect', 'Эффект', '효과'], start: ['Boshlanishi', 'Starts', 'Начало', '시작'], speed: ['Tezligi', 'Speed', 'Скорость', '속도'], click: ['Bosganda', 'On click', 'По клику', '클릭 시'], with: ['Oldingisi bilan', 'With previous', 'Вместе с предыдущим', '이전과 함께'], after: ['Oldingisidan keyin', 'After previous', 'После предыдущего', '이전 다음'],
    slow: ['Sekin', 'Slow', 'Медленно', '느리게'], mid: ['O\'rtacha', 'Normal', 'Обычно', '보통'], fast: ['Tez', 'Fast', 'Быстро', '빠르게'], test: ['▶ Ko\'rish', '▶ Preview', '▶ Просмотр', '▶ 미리보기'], ready: ['Tayyor', 'Done', 'Готово', '완료'],
    enter: ['Paydo bo\'lish', 'Appear', 'Появление', '나타내기'], stress: ['E\'tibor qaratish', 'Emphasis', 'Акцент', '강조'],
    none: ['Yo\'q', 'None', 'Нет', '없음'], fade: ['Mayin', 'Fade', 'Растворение', '페이드'], push: ['Surilish', 'Push', 'Сдвиг', '밀기'], zoom: ['Kattalashish', 'Zoom', 'Масштаб', '확대'], flip: ['Ag\'darilish', 'Flip', 'Переворот', '뒤집기'], cube: ['Kub', 'Cube', 'Куб', '큐브'], wipe: ['Parda', 'Wipe', 'Шторка', '닦아내기'], circle: ['Doira', 'Circle', 'Круг', '원'], stack: ['Ustma-ust', 'Cover', 'Наложение', '덮기'], blur: ['Xira', 'Blur', 'Размытие', '흐림'], any: ['Har safar boshqa', 'Surprise me', 'Каждый раз другой', '무작위'],
    rise: ['Pastdan', 'Rise', 'Снизу', '아래에서'], left: ['Chapdan', 'From left', 'Слева', '왼쪽에서'], right: ['O\'ngdan', 'From right', 'Справа', '오른쪽에서'], drop: ['Tepadan sakrab', 'Drop', 'Сверху', '위에서'], pop: ['Sakrab chiqish', 'Pop', 'Всплывание', '팝'], spin: ['Aylanib', 'Spin', 'Вращение', '회전'], write: ['Yozilib', 'Write', 'Написание', '쓰기'],
    pulse: ['Urib turish', 'Pulse', 'Пульс', '맥박'], mark: ['Marker', 'Marker', 'Маркер', '형광펜'], spot: ['Projektor', 'Spotlight', 'Прожектор', '스포트라이트'], camera: ['Yaqinlashtirish', 'Zoom in', 'Приближение', '가까이 보기'],
    PDF_FAIL: ['Taqdimotni o\'girib bo\'lmadi. Uni PDF qilib yuklab ko\'ring.', 'Could not convert this file. Try uploading it as a PDF.', 'Не удалось преобразовать файл. Загрузите его как PDF.', '변환하지 못했습니다. PDF로 업로드해 보세요.'],
    old: ['Namoyish uchun Google qismini yangilash kerak. Hozircha fayl Drive\'da ochiladi.', 'The show needs the Google part updated. For now the file opens in Drive.', 'Для показа нужно обновить часть в Google. Пока файл открывается в Drive.', '발표 기능은 Google 쪽 업데이트가 필요합니다. 지금은 Drive에서 열립니다.'],
    empty: ['Birinchi taqdimotingizni yuklang', 'Upload your first presentation', 'Загрузите первую презентацию', '첫 발표자료를 올려 보세요']
  };
  const L4 = () => Object.keys(LANGS).indexOf(lang), x = k => T[k][L4()];
  const TRANS = ['none', 'fade', 'push', 'zoom', 'flip', 'cube', 'wipe', 'circle', 'stack', 'blur', 'any'];
  const ENTER = ['fade', 'rise', 'left', 'right', 'drop', 'zoom', 'pop', 'spin', 'write', 'blur'], STRESS = ['pulse', 'mark', 'spot', 'camera'];
  const SPEED = { slow: 1300, mid: 750, fast: 400 }, EASE = 'cubic-bezier(.2,.8,.2,1)';
  let covers = null;
  // Document names in the server's store allow only small letters and digits.
  const keyOf = id => { let a = 5381, b = 52711; for (const c of id) { a = (a * 33 ^ c.charCodeAt(0)) >>> 0; b = (b * 31 ^ c.charCodeAt(0)) >>> 0; } return a.toString(36) + b.toString(36); };

  // ---- gallery
  function gallery(body, list, detail) {
    if (!list.length) { body.replaceChildren(h('div', { className: 'panel done' }, h('p', {}, '🎬'), h('p', { className: 'mute' }, x('empty')))); return; }
    body.replaceChildren(h('div', { className: 'decks' }, ...list.map(i => {
      const hue = [...i.title].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 360, src = covers && covers.data && covers.data[keyOf(i.id)];
      return h('div', { className: 'deck' }, h('button', { className: 'cover', ariaLabel: x('show') + ' ' + i.title, onclick: () => !i.mime ? detail(i) : open(i, () => body.isConnected && gallery(body, list, detail)), style: src ? '' : `background:linear-gradient(135deg,hsl(${hue} 55% 38%),hsl(${(hue + 50) % 360} 60% 24%))` }, src ? h('img', { src, alt: '' }) : h('span', {}, i.title), h('i', {}, '▶')),
        h('div', { className: 'under' }, h('b', {}, i.title), h('button', { onclick: () => detail(i) }, x('more'))));
    })));
    if (!covers && S.v >= 3) { covers = { rev: 0, data: {} }; call('readData', 'slides', 'covers').then(g => { covers = { rev: g.rev, data: g.data || {} }; if (body.isConnected && g.data) gallery(body, list, detail); }, () => {}); }
  }

  // ---- file → pages
  let lib = null;
  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('pdf.js')); document.head.append(s); });
  const pdfjs = () => lib ||= script('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js').then(() => script('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js')).then(() => window.pdfjsLib).catch(e => { lib = null; throw e; });
  const db = (mode, fn) => new Promise((ok, no) => { const r = indexedDB.open('decks', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onerror = () => no(r.error); r.onsuccess = () => { const q = fn(r.result.transaction('f', mode).objectStore('f')); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }; });
  async function bytes(i, section) {
    try { const had = await db('readonly', s => s.get(i.id)); if (had) return had.slice(0); } catch {}
    const raw = atob(await call('readFile', section, i.id)), b = new Uint8Array(raw.length);
    for (let n = 0; n < raw.length; n++) b[n] = raw.charCodeAt(n);
    try { await db('readwrite', s => s.put(b.slice(0), i.id)); } catch {}
    return b;
  }

  const CDN = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/';
  const load = async data => (await pdfjs()).getDocument({ data, cMapUrl: CDN + 'cmaps/', cMapPacked: true, standardFontDataUrl: CDN + 'standard_fonts/' }).promise;

  // ---- the show
  async function open(item, closed) {
    if (!(S.v >= 5)) { say(x('old')); window.open(`https://drive.google.com/file/d/${encodeURIComponent(item.id)}/view?authuser=${encodeURIComponent(S.me)}`, '_blank'); return; }
    const may = S.roles.slides === 'edit', key = 'show-' + keyOf(item.id), stage = h('div', { className: 'stage' }), bar = h('div', { className: 'showbar' }), panel = h('div', { className: 'fxpanel' }), wait = h('p', { className: 'wait' }, x('prep'));
    const box = h('dialog', { className: 'show', onclose: () => { alive = false; removeEventListener('resize', fit); if (dirty) save(); fullscreen(false); box.remove(); closed(); } }, stage, panel, bar, wait);
    let alive = true, pdf, n = 0, el = null, step = 0, editing = false, sel = -1, dirty = false, busy = false, doc = { rev: 0, data: null }, D, size = { w: 0, h: 0 }, ratio = 16 / 9, loose = null, again = null, timer;
    document.body.append(box); box.showModal();
    try {
      const [data, saved] = await Promise.all([bytes(item, 'slides'), call('readData', 'slides', key)]);
      pdf = await load(data); doc = saved;
    } catch (e) { wait.textContent = /PDF_FAIL/.test(e.message) ? x('PDF_FAIL') : explain(e); bar.append(h('button', { onclick: () => box.close() }, '✕')); return; }
    if (!alive) return;
    D = doc.data || { trans: 'fade', slides: {} };
    const pages = new Map(), items = k => ((D.slides[k] ||= {}).items ||= []);
    wait.remove();

    async function page(k) {
      if (!pages.has(k)) pages.set(k, (async () => {
        const p = await pdf.getPage(k + 1), v0 = p.getViewport({ scale: 1 }), px = Math.min(2400, Math.max(1280, innerWidth * (devicePixelRatio || 1))), v = p.getViewport({ scale: px / v0.width }), c = h('canvas', { width: Math.round(v.width), height: Math.round(v.height) });
        await p.render({ canvasContext: c.getContext('2d', { willReadFrequently: true }), viewport: v }).promise;
        return c;
      })());
      for (const old of pages.keys()) if (Math.abs(old - k) > 3) pages.delete(old);
      return pages.get(k);
    }
    const copy = c => { const o = h('canvas', { width: c.width, height: c.height }); o.getContext('2d').drawImage(c, 0, 0); return o; };
    // Cover a part with the colors around it, so that it can arrive later.
    function patch(ctx, c, r) {
      const X = Math.round(r.x * c.width), Y = Math.round(r.y * c.height), W = Math.max(2, Math.round(r.w * c.width)), H = Math.max(2, Math.round(r.h * c.height)), g = c.getContext('2d');
      const at = (px, py) => { const a = []; for (let k = 0; k < 24; k++) { const f = k / 24 / 2.2; for (const [sx, sy] of [[X + (px ? W * (1 - f) : W * f), Y + (py ? H + 2 : -3)], [X + (px ? W + 2 : -3), Y + (py ? H * (1 - f) : H * f)]]) { const qx = Math.min(c.width - 1, Math.max(0, Math.round(sx))), qy = Math.min(c.height - 1, Math.max(0, Math.round(sy))); a.push([...g.getImageData(qx, qy, 1, 1).data]); } } a.sort((p, q) => p[0] + p[1] + p[2] - q[0] - q[1] - q[2]); return a[a.length >> 1]; };
      const s = h('canvas', { width: 2, height: 2 }), sg = s.getContext('2d');
      [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([a, b]) => { const [R, G, B] = at(a, b); sg.fillStyle = `rgb(${R},${G},${B})`; sg.fillRect(a, b, 1, 1); });
      ctx.imageSmoothingEnabled = true; ctx.drawImage(s, .5, .5, 1, 1, X - 1, Y - 1, W + 2, H + 2);
    }
    async function build(k, all) {
      const c = await page(k), base = copy(c), s = h('div', { className: 'slide' }), inner = h('div', { className: 'inner' }, base), list = items(k), pieces = [];
      ratio = c.width / c.height; fit();
      const ctx = base.getContext('2d');
      if (!all) list.forEach(r => { if (ENTER.includes(r.fx)) patch(ctx, c, r); });
      list.forEach(r => {
        const o = h('canvas', { className: 'piece', width: Math.max(1, Math.round(r.w * c.width)), height: Math.max(1, Math.round(r.h * c.height)) });
        o.getContext('2d').drawImage(c, r.x * c.width, r.y * c.height, r.w * c.width, r.h * c.height, 0, 0, o.width, o.height);
        o.style.cssText = `left:${r.x * 100}%;top:${r.y * 100}%;width:${r.w * 100}%;height:${r.h * 100}%`;
        o.style.visibility = 'hidden'; pieces.push(o); inner.append(o);
      });
      s.append(inner); s.pieces = pieces; s.inner = inner; s.done = all; return s;
    }
    function fit() {
      const W = stage.clientWidth, H = stage.clientHeight; size.w = Math.min(W, H * ratio); size.h = size.w / ratio;
      stage.style.setProperty('--w', size.w + 'px'); stage.style.setProperty('--h', size.h + 'px');
    }
    addEventListener('resize', fit);

    const MOVE = {
      fade: () => [[{ opacity: 1 }, { opacity: 0 }], [{ opacity: 0 }, { opacity: 1 }]],
      push: d => [[{ transform: 'none' }, { transform: `translateX(${-105 * d}%)` }], [{ transform: `translateX(${105 * d}%)` }, { transform: 'none' }]],
      zoom: d => [[{ transform: 'none', opacity: 1 }, { transform: `scale(${d > 0 ? 1.7 : .6})`, opacity: 0 }], [{ transform: `scale(${d > 0 ? .6 : 1.7})`, opacity: 0 }, { transform: 'none', opacity: 1 }]],
      flip: d => [[{ transform: 'rotateY(0)' }, { transform: `rotateY(${-90 * d}deg)`, offset: .5 }, { transform: `rotateY(${-90 * d}deg)` }], [{ transform: `rotateY(${90 * d}deg)` }, { transform: `rotateY(${90 * d}deg)`, offset: .5 }, { transform: 'rotateY(0)' }]],
      cube: d => { const z = size.w / 2; return [[{ transform: `translateZ(${-z}px) rotateY(0) translateZ(${z}px)` }, { transform: `translateZ(${-z}px) rotateY(${-90 * d}deg) translateZ(${z}px)` }], [{ transform: `translateZ(${-z}px) rotateY(${90 * d}deg) translateZ(${z}px)` }, { transform: `translateZ(${-z}px) rotateY(0) translateZ(${z}px)` }]]; },
      wipe: d => [[{ opacity: 1 }, { opacity: 1 }], [{ clipPath: d > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }]],
      circle: () => [[{ opacity: 1 }, { opacity: 1 }], [{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)' }]],
      stack: d => [[{ transform: 'none', filter: 'brightness(1)' }, { transform: 'scale(.88)', filter: 'brightness(.4)' }], [{ transform: `translateY(${105 * d}%)` }, { transform: 'none' }]],
      blur: () => [[{ filter: 'blur(0)', opacity: 1 }, { filter: 'blur(28px)', opacity: 0 }], [{ filter: 'blur(28px)', opacity: 0 }, { filter: 'blur(0)', opacity: 1 }]]
    };
    async function go(k, d = 1, all = false) {
      if (busy || k < 0 || k >= pdf.numPages) return;
      busy = true;
      const old = el, fresh = await build(k, all || editing); if (!alive) return;
      n = k; el = fresh; step = 0; sel = -1; loose = null;
      const from = D.slides[d > 0 ? k : k + 1] || {}; let kind = (d > 0 ? D.slides[k] || {} : from).trans || D.trans || 'fade';
      if (kind === 'any') { const a = TRANS.slice(1, -1); kind = a[Math.floor(Math.random() * a.length)]; }
      stage.append(fresh); tools();
      if (old && kind !== 'none' && !editing) {
        const [out, into] = MOVE[kind](d), o = { duration: SPEED[D.speed || 'mid'] * 1.1, easing: EASE, fill: 'both' };
        await Promise.all([old.animate(out, o).finished, fresh.animate(into, o).finished]).catch(() => {});
        fresh.getAnimations().forEach(a => a.cancel());
      }
      if (old) old.remove();
      busy = false; if (!alive) return;
      page(Math.min(k + 1, pdf.numPages - 1)).catch(() => {});
      const more = again; again = null;
      if (editing) frames(); else if (more) more(); else if (!all && items(k)[0] && items(k)[0].on !== 'click') play();
    }
    const IN = {
      fade: [{ opacity: 0 }, { opacity: 1 }], rise: [{ transform: 'translateY(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], left: [{ transform: 'translateX(-120%)', opacity: 0 }, { transform: 'none', opacity: 1 }], right: [{ transform: 'translateX(120%)', opacity: 0 }, { transform: 'none', opacity: 1 }],
      drop: [{ transform: 'translateY(-160%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1, offset: .55 }, { transform: 'translateY(-12%)', offset: .75 }, { transform: 'none' }], zoom: [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'none', opacity: 1 }], pop: [{ transform: 'scale(0)' }, { transform: 'scale(1.14)', offset: .65 }, { transform: 'none' }],
      spin: [{ transform: 'rotate(-200deg) scale(.1)', opacity: 0 }, { transform: 'none', opacity: 1 }], write: [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], blur: [{ filter: 'blur(22px)', opacity: 0 }, { filter: 'blur(0)', opacity: 1 }]
    };
    function one(k) {
      const r = items(n)[k], p = el.pieces[k], ms = SPEED[r.sp || 'mid'], o = { duration: ms, easing: EASE, fill: 'both' };
      if (loose) { loose(); loose = null; }
      if (IN[r.fx]) { p.style.visibility = 'visible'; return p.animate(IN[r.fx], o).finished.then(a => a.cancel()); }
      if (r.fx === 'pulse') { p.style.visibility = 'visible'; p.classList.add('lift'); return p.animate([{ transform: 'none' }, { transform: 'scale(1.12)' }, { transform: 'none' }, { transform: 'scale(1.12)' }, { transform: 'none' }], { duration: ms * 2 }).finished.then(() => { p.style.visibility = 'hidden'; p.classList.remove('lift'); }); }
      if (r.fx === 'mark') { const m = h('div', { className: 'marker' }); m.style.cssText = p.style.cssText.replace('hidden', 'visible'); el.inner.append(m); return m.animate(IN.write, o).finished; }
      if (r.fx === 'spot') { const m = h('div', { className: 'spot' }); m.style.cssText = p.style.cssText.replace('hidden', 'visible'); el.inner.append(m); loose = () => m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).finished.then(() => m.remove()); return m.animate(IN.fade, o).finished; }
      const z = Math.min(3, .92 / Math.max(r.w, r.h)), cam = `translate(${(.5 - (r.x + r.w / 2)) * z * 100}%,${(.5 - (r.y + r.h / 2)) * z * 100}%) scale(${z})`, s = el.inner;
      loose = () => { s.style.transform = ''; s.animate([{ transform: cam }, { transform: 'none' }], { duration: ms, easing: EASE }); };
      s.style.transform = cam; return s.animate([{ transform: 'none' }, { transform: cam }], o).finished.then(a => a.cancel());
    }
    // Plays the next part, with everything set to come with it or after it.
    async function play() {
      const list = items(n), here = el; if (step >= list.length || el.done) return false;
      let now = [one(step++)];
      while (step < list.length && list[step].on !== 'click') { if (list[step].on === 'after') { await Promise.all(now).catch(() => {}); if (el !== here || !alive) return true; now = []; } now.push(one(step++)); }
      return true;
    }
    const next = () => { if (editing) return; if (busy) { again = next; return; } if (step < items(n).length && !el.done) play(); else if (loose) { loose(); loose = null; } else go(n + 1, 1); };
    const prev = () => { if (editing) return; if (busy) { again = prev; return; } go(n - 1, -1, true); };

    // ---- editing
    const change = () => { dirty = true; clearTimeout(timer); timer = setTimeout(save, 2500); };
    function save() {
      clearTimeout(timer); dirty = false; if (!may) return;
      const write = () => call('writeData', 'slides', key, D, doc.rev);
      queue(() => write().catch(async e => { if (!String(e.message).includes('CONFLICT')) throw e; doc.rev = (await call('readData', 'slides', key)).rev; return write(); })).then(v => { doc.rev = v; }, e => say(explain(e)));
    }
    function frames() {
      el.querySelectorAll('.frame').forEach(f => f.remove());
      items(n).forEach((r, k) => { const f = h('div', { className: 'frame' + (k === sel ? ' on' : '') }, h('b', {}, String(k + 1))); f.dataset.k = k; f.style.cssText = `left:${r.x * 100}%;top:${r.y * 100}%;width:${r.w * 100}%;height:${r.h * 100}%`; el.inner.append(f); });
      tools();
    }
    function draw(e) {
      const b = el.getBoundingClientRect(), at = m => [Math.min(1, Math.max(0, (m.clientX - b.left) / b.width)), Math.min(1, Math.max(0, (m.clientY - b.top) / b.height))], [x0, y0] = at(e), hit = e.target.closest('.frame');
      e.preventDefault();
      let r, was;
      if (hit) { sel = +hit.dataset.k; r = items(n)[sel]; was = { ...r }; frames(); } else sel = -1;
      const move = m => { if (m.pointerId !== e.pointerId) return; const [x1, y1] = at(m);
        if (was) { r.x = Math.min(1 - r.w, Math.max(0, was.x + x1 - x0)); r.y = Math.min(1 - r.h, Math.max(0, was.y + y1 - y0)); change(); }
        else { if (!r) { r = { fx: 'rise', on: 'click', sp: 'mid' }; items(n).push(r); sel = items(n).length - 1; } Object.assign(r, { x: Math.min(x0, x1), y: Math.min(y0, y1), w: Math.abs(x1 - x0), h: Math.abs(y1 - y0) }); }
        frames(); };
      const up = m => { if (m.pointerId !== e.pointerId) return; removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
        if (!was && r) { if (r.w < .02 || r.h < .02) { items(n).pop(); sel = -1; } else change(); } frames(); };
      addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    }
    // Finds the separate blocks on a slide (title, lines, pictures) by looking for what differs from the background.
    async function auto(k) {
      const c = await page(k), W = 96, H = Math.round(W / (c.width / c.height)), s = h('canvas', { width: W, height: H }), g = s.getContext('2d'); let from = c; while (from.width > W * 2) { const half = h('canvas', { width: from.width >> 1, height: from.height >> 1 }); half.getContext('2d').drawImage(from, 0, 0, half.width, half.height); from = half; } g.drawImage(from, 0, 0, W, H);
      const d = g.getImageData(0, 0, W, H).data, tally = {}; for (let i = 0; i < d.length; i += 4) { const q = (d[i] >> 4) + ',' + (d[i + 1] >> 4) + ',' + (d[i + 2] >> 4); tally[q] = (tally[q] || 0) + 1; }
      const bg = Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0].split(',').map(v => v * 16 + 8), on = new Uint8Array(W * H), wide = new Uint8Array(W * H);
      for (let i = 0; i < W * H; i++) on[i] = Math.abs(d[i * 4] - bg[0]) + Math.abs(d[i * 4 + 1] - bg[1]) + Math.abs(d[i * 4 + 2] - bg[2]) > 30 ? 1 : 0;
      for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) if (on[y * W + X]) for (let a = -2; a <= 2; a++) if (X + a >= 0 && X + a < W) wide[y * W + X + a] = 1;
      const seen = new Uint8Array(W * H), out = [];
      for (let i = 0; i < W * H; i++) { if (!wide[i] || seen[i]) continue; const q = [i]; seen[i] = 1; let l = W, t0 = H, R = 0, B = 0, sum = 0; while (q.length) { const j = q.pop(), X = j % W, y = (j - X) / W; if (on[j]) { l = Math.min(l, X); R = Math.max(R, X); t0 = Math.min(t0, y); B = Math.max(B, y); sum++; } for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = X + a, ny = y + b, m = ny * W + nx; if (nx >= 0 && ny >= 0 && nx < W && ny < H && wide[m] && !seen[m]) { seen[m] = 1; q.push(m); } } } if (sum > 3) out.push([l, t0, R + 1, B + 1]); }
      for (let again = true; again;) { again = false; for (let a = 0; a < out.length && !again; a++) for (let b = a + 1; b < out.length; b++) { const p = out[a], q = out[b]; if (p[0] < q[2] && q[0] < p[2] && p[1] < q[3] && q[1] < p[3]) { out[a] = [Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[2], q[2]), Math.max(p[3], q[3])]; out.splice(b, 1); again = true; break; } } }
      const blocks = out.filter(b => (b[2] - b[0]) * (b[3] - b[1]) > W * H * .004 && !(b[2] - b[0] > W * .93 && b[3] - b[1] > H * .85)).sort((a, b) => Math.abs(a[1] - b[1]) > 5 ? a[1] - b[1] : a[0] - b[0]).slice(0, 9);
      const fx = ['rise', 'left', 'zoom', 'rise', 'right', 'pop'];
      (D.slides[k] ||= {}).items = blocks.map((b, m) => { const X = Math.max(0, (b[0] - 1) / W), y = Math.max(0, (b[1] - 1) / H); return { x: X, y, w: Math.min(1, (b[2] + 1) / W) - X, h: Math.min(1, (b[3] + 1) / H) - y, fx: m ? fx[m % fx.length] : 'fade', on: m ? 'click' : 'after', sp: 'mid' }; });
    }
    const choose = (opts, val, fn) => h('select', { onchange: e => fn(e.target.value) }, ...opts.map(o => Array.isArray(o) ? h('optgroup', { label: x(o[0]) }, ...o[1].map(v => h('option', { value: v, selected: v === val }, x(v)))) : h('option', { value: o, selected: o === val }, x(o))));
    async function edit(v) { editing = v; stage.focus(); if (!v) panel.replaceChildren(); box.classList.toggle('editing', v); await new Promise(requestAnimationFrame); fit(); const k = n; busy = false; await go(k, 1, v); if (!v && dirty) save(); }
    function tools() {
      const l = items(n), r = l[sel];
      bar.replaceChildren(h('button', { ariaLabel: '←', disabled: n === 0, onclick: () => editing ? go(n - 1, -1) : prev() }, '‹'), h('span', {}, `${n + 1} / ${pdf.numPages}`), h('button', { ariaLabel: '→', onclick: () => editing ? go(n + 1, 1) : next() }, '›'),
        may ? h('button', { onclick: () => edit(!editing) }, editing ? '✓ ' + x('ready') : x('edit')) : '', editing ? '' : h('button', { onclick: () => fullscreen(!isFull) }, x('full')), h('button', { ariaLabel: t('close'), onclick: () => box.close() }, '✕'));
      if (!box.contains(document.activeElement) || document.activeElement === box) stage.focus();
      if (!editing) return;
      const s = D.slides[n] ||= {}, set = (k, v) => { r[k] = v; change(); frames(); };
      panel.replaceChildren(h('label', {}, `${x('trans')} · ${x('all')}`, choose(TRANS, D.trans, v => { D.trans = v; change(); })), h('label', {}, `${x('trans')} · ${x('one')}`, choose(['same', ...TRANS], s.trans || 'same', v => { if (v === 'same') delete s.trans; else s.trans = v; change(); })),
        h('div', { className: 'row' }, h('button', { onclick: async () => { await auto(n); change(); sel = -1; frames(); } }, x('auto1')), h('button', { onclick: async e => { e.target.disabled = true; for (let k = 0; k < pdf.numPages; k++) { e.target.textContent = `${k + 1}/${pdf.numPages}`; await auto(k); } change(); sel = -1; frames(); } }, x('autoN')), l.length ? h('button', { onclick: () => { s.items = []; sel = -1; change(); go(n); } }, x('clear')) : ''),
        r ? h('div', { className: 'one' }, h('b', {}, `${sel + 1}`), h('label', {}, x('fx'), choose([['enter', ENTER], ['stress', STRESS]], r.fx, v => set('fx', v))), h('label', {}, x('start'), choose(['click', 'with', 'after'], r.on, v => set('on', v))), h('label', {}, x('speed'), choose(['slow', 'mid', 'fast'], r.sp || 'mid', v => set('sp', v))),
          h('div', { className: 'row' }, h('button', { ariaLabel: '↑', disabled: sel === 0, onclick: () => { [l[sel - 1], l[sel]] = [l[sel], l[sel - 1]]; sel--; change(); frames(); } }, '↑'), h('button', { ariaLabel: '↓', disabled: sel === l.length - 1, onclick: () => { [l[sel + 1], l[sel]] = [l[sel], l[sel + 1]]; sel++; change(); frames(); } }, '↓'), h('button', { onclick: () => { l.splice(sel, 1); sel = -1; change(); frames(); } }, t('del')))) : h('p', { className: 'mute' }, x('hint')),
        l.length ? h('button', { className: 'primary', onclick: () => edit(false) }, x('test')) : '');
    }
    let isFull = false;
    // The outer page owns the window, so it is asked to go full screen.
    function fullscreen(v) { if (isFull === v) return; isFull = v; window.top.postMessage(v ? 'full' : 'window', SHELL); if (v && window.top === window && box.requestFullscreen) box.requestFullscreen().catch(() => {}); setTimeout(fit, 400); }

    let downX = 0, idle;
    const awake = () => { box.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => !editing && box.classList.add('idle'), 2500); };
    box.onpointermove = awake; awake();
    stage.onpointerdown = e => { awake(); if (editing) return draw(e); downX = e.clientX; };
    stage.onpointerup = e => { if (editing) return; const d = e.clientX - downX; if (Math.abs(d) > 50) d < 0 ? next() : prev(); else e.clientX < innerWidth * .25 ? prev() : next(); };
    box.addEventListener('keydown', e => {
      if (/SELECT|INPUT/.test(e.target.tagName)) return;
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { if (e.target.tagName === 'BUTTON' && [' ', 'Enter'].includes(e.key)) return; e.preventDefault(); editing ? go(n + 1, 1) : next(); }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); editing ? go(n - 1, -1) : prev(); }
      else if (e.key === 'Delete' && editing && sel >= 0) { items(n).splice(sel, 1); sel = -1; change(); frames(); }
      else if (e.key === 'f' && !editing) fullscreen(!isFull);
    });
    stage.tabIndex = -1; stage.focus();
    await go(0);
    // Keep the first page as the cover for the gallery.
    const kk = keyOf(item.id);
    if (may && covers && !covers.data[kk]) { const c = await page(0), s = h('canvas', { width: 480, height: Math.round(480 / ratio) }); s.getContext('2d').drawImage(c, 0, 0, s.width, s.height); covers.data[kk] = s.toDataURL('image/jpeg', .78); queue(() => call('writeData', 'slides', 'covers', covers.data, covers.rev)).then(v => { covers.rev = v; }, () => { covers = null; }); }
  }
  return { gallery, bytes, load, keyOf };
})();
