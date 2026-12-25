const L = {
  app: ['Ilmiy kutubxona', 'Research library', 'Научная библиотека', '연구 서재'],
  papers: ['Maqolalar', 'Articles', 'Статьи', '논문'],
  thesis: ['Tezis', 'Thesis', 'Диссертация', '학위논문'],
  slides: ['Taqdimotlar', 'Presentations', 'Презентации', '발표자료'],
  settings: ['Sozlamalar', 'Settings', 'Настройки', '설정'],
  mine: ['Mening ilmiy ishim', 'My research', 'Моя научная работа', '나의 연구'],
  notitle: ['Mavzuni Sozlamalarda yozing', 'Add your title in Settings', 'Укажите тему в настройках', '설정에서 제목을 입력하세요'],
  search: ['Qidirish…', 'Search…', 'Поиск…', '검색…'],
  refresh: ['Yangilash', 'Refresh', 'Обновить', '새로고침'],
  add: ['+ Fayl yuklash', '+ Upload file', '+ Загрузить файл', '+ 파일 업로드'],
  loading: ['Yuklanmoqda…', 'Loading…', 'Загрузка…', '불러오는 중…'],
  uploading: ['Yuklanmoqda: ', 'Uploading: ', 'Загружается: ', '업로드 중: '],
  done: ['Tayyor.', 'Done.', 'Готово.', '완료되었습니다.'],
  dirA: ['A. Xalqaro maqolalar', 'A. International articles', 'A. Международные статьи', 'A. 국제 논문'],
  dirB: ['B. Mintaqaviy maqolalar (O\'zbekiston)', 'B. Regional papers (Uzbekistan)', 'B. Региональные статьи (Узбекистан)', 'B. 지역 논문 (우즈베키스탄)'],
  dirC: ['C. Hisobot va hujjatlar', 'C. Reports and documents', 'C. Отчёты и документы', 'C. 보고서 및 문서'],
  dir: ['Papkasiz', 'No folder', 'Без папки', '폴더 없음'],
  addto: ['Shu papkaga yuklash', 'Upload to this folder', 'Загрузить в эту папку', '이 폴더에 업로드'],
  none: ['Hali fayl yo\'q', 'No files yet', 'Файлов пока нет', '아직 파일이 없습니다'],
  isread: ['✓ o\'qilgan', '✓ read', '✓ прочитано', '✓ 읽음'],
  count: ['{n} ta manba · {r} tasi o\'qilgan', 'Sources: {n} · read: {r}', 'Источников: {n} · прочитано: {r}', '자료 {n}개 · 읽음 {r}개'],
  open: ['Ochish', 'Open', 'Открыть', '열기'],
  close: ['Yopish', 'Close', 'Закрыть', '닫기'],
  sum: ['Gemini bilan qisqacha', 'Summarize with Gemini', 'Кратко через Gemini', 'Gemini로 요약'],
  nosum: ['Qisqacha mazmun hali tuzilmagan.', 'No summary yet.', 'Краткого содержания пока нет.', '아직 요약이 없습니다.'],
  working: ['Gemini o\'qiyapti…', 'Gemini is reading…', 'Gemini читает…', 'Gemini가 읽는 중…'],
  noAi: ['Maxfiy: Gemini\'ga yuborilmasin', 'Confidential: never send to Gemini', 'Конфиденциально: не отправлять в Gemini', '기밀: Gemini로 보내지 않기'],
  edit: ['Ma\'lumotlarini tahrirlash', 'Edit details', 'Редактировать данные', '정보 수정'],
  ftitle: ['Sarlavha', 'Title', 'Название', '제목'],
  fauthors: ['Mualliflar', 'Authors', 'Авторы', '저자'],
  fyear: ['Yil', 'Year', 'Год', '연도'],
  ftopic: ['Papka', 'Folder', 'Папка', '폴더'],
  fnote: ['Izoh', 'Note', 'Заметка', '메모'],
  fread: ['O\'qib chiqdim', 'I have read it', 'Прочитано', '다 읽었음'],
  save: ['Saqlash', 'Save', 'Сохранить', '저장'],
  del: ['O\'chirish', 'Delete', 'Удалить', '삭제'],
  sure: ['Rostdan o\'chirilsinmi?', 'Really delete?', 'Точно удалить?', '정말 삭제할까요?'],
  lang: ['Til', 'Language', 'Язык', '언어'],
  theme: ['Tungi / kunduzgi', 'Dark / light', 'Тёмная / светлая', '어두운 / 밝은 화면'],
  ttitle: ['Ilmiy ish mavzusi', 'Research title', 'Тема работы', '연구 제목'],
  account: ['Akkaunt', 'Account', 'Аккаунт', '계정'],
  key: ['Gemini kaliti', 'Gemini key', 'Ключ Gemini', 'Gemini 키'],
  yes: ['ulangan', 'connected', 'подключён', '연결됨'],
  no: ['ulanmagan', 'not connected', 'не подключён', '연결 안 됨'],
  members: ['Kim nimani ko\'radi', 'Who can see what', 'Кто что видит', '공개 범위'],
  hint: ['Yangi Gmail tanlamaguningizcha hech narsa ko\'rmaydi. "Tahrirlash" fayl qo\'shish va o\'chirishga ham ruxsat beradi.', 'A new Gmail sees nothing until you choose. "Edit" also lets them add and delete files.', 'Новый Gmail ничего не видит, пока вы не выберете. «Правка» разрешает добавлять и удалять файлы.', '선택하기 전에는 아무것도 보이지 않습니다. "편집"은 파일 추가와 삭제도 허용합니다.'],
  r0: ['Ko\'rmaydi', 'No access', 'Нет доступа', '접근 불가'],
  rview: ['Ko\'radi', 'View', 'Просмотр', '보기'],
  redit: ['Tahrirlaydi', 'Edit', 'Правка', '편집'],
  revoke: ['Ruxsatni olish', 'Remove access', 'Закрыть доступ', '권한 해제'],
  NO_ACCESS: ['Ruxsat yo\'q.', 'No access.', 'Нет доступа.', '접근 권한이 없습니다.'],
  TOO_BIG: ['Fayl juda katta.', 'The file is too large.', 'Файл слишком большой.', '파일이 너무 큽니다.'],
  NO_KEY: ['Gemini kaliti hali qo\'yilmagan.', 'The Gemini key is not set yet.', 'Ключ Gemini ещё не задан.', 'Gemini 키가 설정되지 않았습니다.'],
  NO_AI: ['Bu fayl maxfiy deb belgilangan.', 'This file is marked confidential.', 'Файл отмечен как конфиденциальный.', '기밀로 표시된 파일입니다.'],
  PDF_ONLY: ['Qisqacha mazmun faqat PDF uchun.', 'Summaries work for PDF only.', 'Только для PDF.', 'PDF만 요약할 수 있습니다.'],
  BAD_EMAIL: ['Gmail manzilini tekshiring.', 'Check the email address.', 'Проверьте адрес.', '이메일 주소를 확인하세요.'],
  saving: ['Saqlanmoqda…', 'Saving…', 'Сохранение…', '저장 중…'],
  noPdf: ['PDF yo\'q', 'no PDF', 'нет PDF', 'PDF 없음'],
  page: ['Maqola sahifasi ↗', 'Article page ↗', 'Страница статьи ↗', '논문 페이지 ↗'],
  attach: ['PDF biriktirish', 'Attach PDF', 'Прикрепить PDF', 'PDF 첨부'],
  rename: ['✏️ Nomini o\'zgartirish', '✏️ Rename', '✏️ Переименовать', '✏️ 이름 바꾸기'],
  move: ['Surib joyini o\'zgartiring', 'Drag to move', 'Перетащите, чтобы переместить', '끌어서 이동'],
  dirs: ['Papka nomlari', 'Folder names', 'Названия папок', '폴더 이름'],
  color: ['Dastur rangi', 'App color', 'Цвет приложения', '앱 색상'],
  old: ['Yangi imkoniyatlar uchun Apps Script\'dagi Code.gs ni yangilang.', 'Update Code.gs in Apps Script to get the new features.', 'Обновите Code.gs в Apps Script, чтобы получить новые функции.', '새 기능을 쓰려면 Apps Script의 Code.gs를 업데이트하세요.'],
  error: ['Xato: ', 'Error: ', 'Ошибка: ', '오류: ']
};
const LANGS = { uz: 'O\'zbek', en: 'English', ru: 'Русский', ko: '한국어' };
const DIRS = ['A', 'B', 'C'];
const COLORS = { brown: ['#8a4b2a', '#d58a62'], blue: ['#1f5f8b', '#74b4dd'], teal: ['#17666b', '#6cc0c4'], green: ['#2f6b45', '#7fc097'], purple: ['#5b4a9c', '#b0a3ec'], red: ['#98303d', '#e58c96'] };
const SHELL = 'https://coosmoos.github.io';
const MAX = 25 * 1024 * 1024;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};
let lang = LANGS[store.get('lang')] ? store.get('lang') : 'uz';
const shut = new Set();
let S = null, tab = 'papers', query = '', waiting = 0, rev = 0, line = Promise.resolve(), folded = false;
// Where each folder stands around the thesis: {left: [...], right: [...], below: [...]}.
let layout = { rev: 0, data: null };
try { layout = JSON.parse(store.get('layout')) || layout; } catch {}
const canMove = () => S.v >= 3 && S.roles.notes === 'edit';
function places() {
  const all = [...DIRS, ''], home = { left: ['A', 'B'], right: ['C', ''], below: [] }, out = { left: [], right: [], below: [] }, seen = new Set();
  for (const z in out) for (const k of (layout.data && layout.data[z]) || []) if (all.includes(k) && !seen.has(k)) { seen.add(k); out[z].push(k); }
  for (const z in home) for (const k of home[z]) if (!seen.has(k)) out[z].push(k);
  return out;
}
function saveLayout(data) {
  layout.data = data; store.set('layout', JSON.stringify(layout)); say(t('saving'));
  const write = () => call('writeData', 'notes', 'layout', data, layout.rev);
  queue(() => write().catch(async e => {
    if (!String(e.message).includes('CONFLICT')) throw e;
    layout.rev = (await call('readData', 'notes', 'layout')).rev;
    return write();
  })).then(n => { layout.rev = n; store.set('layout', JSON.stringify(layout)); say(t('done')); }, e => say(explain(e)));
}
const isNew = () => S.v >= 2;
const dirName = k => (k && S.prefs && S.prefs.dirs && S.prefs.dirs[k]) || t('dir' + k);
const t = k => L[k][Object.keys(LANGS).indexOf(lang)];
const root = document.documentElement;
if (store.get('theme')) root.dataset.theme = store.get('theme');

function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) k in e ? e[k] = v : e.setAttribute(k, v);
  e.append(...kids.filter(x => x != null && x !== false));
  return e;
}
const call = (fn, ...args) => new Promise((ok, no) => google.script.run.withSuccessHandler(ok).withFailureHandler(no)[fn](...args));
const say = m => { const s = document.getElementById('status'); if (s) s.textContent = m; };
const explain = e => {
  const code = Object.keys(L).find(k => /^[A-Z_]+$/.test(k) && String(e.message).includes(k));
  return code ? t(code) : t('error') + e.message;
};
// Changes go to the server one after another, so answers can't overtake each other.
function queue(work) {
  waiting++; rev++;
  const p = line.then(work).finally(() => { waiting--; });
  line = p.catch(() => {});
  return p;
}
async function run(message, work) {
  say(message);
  try { await queue(work); draw(); say(t('done')); return true; }
  catch (e) { draw(); say(explain(e)); return false; }
}
// Show a change at once, then save it. If saving fails, go back to what the server has.
function edit(section, local, fn, ...args) {
  local(S.lists[section]); draw(); say(t('saving'));
  queue(() => call(fn, section, ...args)).then(
    list => { if (!waiting) { S.lists[section] = list; draw(); say(t('done')); } },
    async e => { await load().catch(() => {}); draw(); say(explain(e)); });
}
async function load() {
  const at = rev, fresh = await call('boot');
  if (at !== rev && S) return;
  const changed = JSON.stringify(fresh) !== JSON.stringify(S);
  S = fresh;
  if (changed) draw();
  if (!Object.values(S.roles).some(Boolean)) { store.set('S', ''); say(t('NO_ACCESS')); return; }
  say(S.owner && !isNew() ? t('old') : '');
  if (S.owner && isNew()) {
    const list = await call('importRefs');
    if (list && !waiting) { S.lists.papers = list; draw(); }
  }
  if (canMove()) {
    const got = await call('readData', 'notes', 'layout');
    if (!waiting && got.rev !== layout.rev) { layout = got; store.set('layout', JSON.stringify(layout)); draw(); }
  }
}
function paint() {
  const [light, dark] = COLORS[S.prefs && S.prefs.color] || COLORS.brown;
  root.style.setProperty('--al', light); root.style.setProperty('--ad', dark);
  window.top.postMessage({ color: light }, SHELL);
}

function draw() {
  root.lang = lang; paint();
  store.set('S', JSON.stringify({ ...S, members: {} }));
  const y = scrollY;
  const tabs = ['papers', 'thesis', 'slides'].filter(s => S.roles[s]);
  if (tab !== 'settings' && !tabs.includes(tab)) tab = tabs[0] || 'settings';
  const old = document.getElementById('status');
  const main = h('main');
  document.getElementById('app').replaceChildren(
    h('header', {}, h('h1', {}, t('app')),
      h('select', { ariaLabel: t('lang'), onchange: e => { lang = e.target.value; store.set('lang', lang); draw(); } },
        ...Object.entries(LANGS).map(([k, v]) => h('option', { value: k, selected: k === lang }, v))),
      h('button', { className: 'desk', onclick: refresh }, '⟳ ' + t('refresh')),
      h('button', { ariaLabel: t('theme'), title: t('theme'), onclick: flip }, '🌓')),
    h('nav', {}, ...[...tabs, 'settings'].map(s =>
      h('button', { 'aria-current': String(s === tab), onclick: () => { tab = s; query = ''; draw(); } }, t(s)))),
    h('div', { id: 'status', role: 'status' }, old ? old.textContent : ''), main);
  if (tab === 'settings') { settings(main); scrollTo(0, y); return; }
  const body = h('div');
  main.append(h('div', { className: 'bar' },
    h('input', { type: 'search', placeholder: t('search'), ariaLabel: t('search'), value: query, oninput: e => { query = e.target.value; files(body); } }),
    S.roles[tab] === 'edit' && h('button', { className: 'primary', onclick: () => pick('') }, t('add'))), body);
  files(body); scrollTo(0, y);
}
function refresh() {
  // The outer page reloads everything; opened without it, only the data is refreshed.
  window.top.postMessage('reload', SHELL);
  say(t('loading')); load().catch(e => say(explain(e)));
}
function flip() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark'; store.set('theme', root.dataset.theme);
}

function files(body) {
  const all = S.lists[tab], q = query.trim().toLowerCase();
  const list = all.filter(i => !q || [i.title, i.authors, i.year, i.topic, i.note].join(' ').toLowerCase().includes(q));
  const card = i => h('button', { className: 'item', onclick: () => detail(i) }, h('b', {}, i.title),
    i.summary && h('em', {}, i.summary), h('span', {}, [i.authors, i.year, i.read && t('isread'), !i.mime && t('noPdf'), i.noAi && '🔒'].filter(Boolean).join(' · ')));
  if (tab !== 'papers') {
    body.replaceChildren(list.length ? h('div', { className: 'grid' }, ...list.map(card)) : h('p', { className: 'mute' }, t('none')));
    return;
  }
  const zone = {}, where = places();
  for (const z in where) { zone[z] = h('div', { className: 'side ' + z }); zone[z].dataset.zone = z; }
  if (!folded && all.length > 12) { folded = true; [...DIRS, ''].forEach(k => shut.add(k)); }
  const dirOf = i => DIRS.includes(i.topic) ? i.topic : '';
  for (const z in where) for (const k of where[z]) {
    const inside = list.filter(i => dirOf(i) === k);
    if (!k && !inside.length) continue;
    const group = h('details', { className: 'group', open: !shut.has(k) || !!q, ontoggle: e => { if (!q) e.target.open ? shut.delete(k) : shut.add(k); wires(); } },
      h('summary', {}, h('span', {}, `📁 ${dirName(k)} (${inside.length})`), canMove() && grip(k)),
      ...inside.map(card), !inside.length && h('p', { className: 'mute' }, t('none')),
      k && S.roles[tab] === 'edit' && h('button', { className: 'small', onclick: () => pick(k) }, '+ ' + t('addto')),
      k && S.owner && isNew() && h('button', { className: 'small', onclick: () => { tab = 'settings'; draw(); } }, t('rename')));
    group.dataset.dir = k;
    zone[z].append(group);
  }
  const center = h('div', { className: 'center' }, h('small', {}, t('mine')), h('h2', {}, S.title || t('notitle')),
    h('p', {}, t('count').replace('{n}', all.length).replace('{r}', all.filter(i => i.read).length)));
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const map = h('div', { className: 'map' }, svg, zone.left, h('div', { className: 'mid' }, center, zone.below), zone.right);
  body.replaceChildren(map);
  const wires = () => {
    const m = map.getBoundingClientRect(), c = center.getBoundingClientRect();
    svg.replaceChildren(...[...map.querySelectorAll('.side:not(.below) .group[open] .item, .side:not(.below) .group:not([open]) > summary, .below summary')].map(b => {
      const r = b.getBoundingClientRect(), left = r.left < c.left;
      if (b.closest('.below')) {
        const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('d', `M${c.left + 14 - m.left} ${c.bottom - 6 - m.top}V${r.top + r.height / 2 - m.top}H${r.left - 4 - m.left}`);
        return p;
      }
      const x1 = (left ? c.left : c.right) - m.left, y1 = c.top + c.height / 2 - m.top;
      const x2 = (left ? r.right : r.left) - m.left, y2 = r.top + r.height / 2 - m.top, mx = (x1 + x2) / 2;
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`);
      return p;
    }));
  };
  new ResizeObserver(wires).observe(map);

  function done() {
    map.classList.remove('moving'); wires();
    saveLayout(Object.fromEntries(Object.keys(zone).map(z => [z, [...zone[z].children].map(g => g.dataset.dir)])));
  }
  // The handle on a folder: drag it with mouse or finger, or use the arrow keys.
  function grip(k) {
    const b = h('button', { className: 'grip', title: t('move'), ariaLabel: t('move') + ': ' + dirName(k) }, '⠿');
    const group = () => b.closest('.group');
    b.onclick = e => e.preventDefault();
    b.onpointerdown = e => {
      if (e.button) return;
      e.preventDefault(); b.focus();
      const g = group(), from = g.parentNode, next = g.nextSibling;
      map.classList.add('moving'); g.classList.add('held');
      // On window: moving the folder in the page would end a capture held by the handle itself.
      const move = m => {
        if (m.pointerId !== e.pointerId) return;
        if (m.clientY < 50) scrollBy(0, -12); else if (m.clientY > innerHeight - 50) scrollBy(0, 12);
        const over = document.elementsFromPoint(m.clientX, m.clientY).map(x => x.closest('[data-zone]')).find(Boolean);
        if (!over) return;
        const after = [...over.children].filter(x => x !== g).find(x => { const r = x.getBoundingClientRect(); return m.clientY < r.top + Math.min(r.height, 60) / 2; }) || null;
        if (g.parentNode !== over || g.nextSibling !== after) { over.insertBefore(g, after); wires(); }
      };
      const drop = m => {
        if (m.pointerId !== e.pointerId) return;
        removeEventListener('pointermove', move); removeEventListener('pointerup', drop); removeEventListener('pointercancel', drop);
        g.classList.remove('held');
        if (g.parentNode === from && g.nextSibling === next) { map.classList.remove('moving'); wires(); } else done();
      };
      addEventListener('pointermove', move); addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
    };
    b.onkeydown = e => {
      const g = group(), to = { ArrowLeft: 'left', ArrowRight: 'right' }[e.key];
      if (to && g.parentNode !== zone[to]) zone[to].append(g);
      else if (e.key === 'ArrowUp' && g.previousSibling) g.previousSibling.before(g);
      else if (e.key === 'ArrowDown' && g.nextSibling) g.nextSibling.after(g);
      else if (e.key === 'ArrowDown' && g.parentNode !== zone.below) zone.below.prepend(g);
      else return;
      e.preventDefault(); b.focus(); done();
    };
    return b;
  }
}

function pick(dir, ref) {
  const section = tab;
  h('input', { type: 'file', multiple: !ref, accept: '.pdf,.ppt,.pptx,.doc,.docx', onchange: async e => {
    const failed = [];
    for (const f of [...e.target.files]) {
      const ok = await run(t('uploading') + f.name, async () => {
        if (f.size > MAX) throw new Error('TOO_BIG');
        const data = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = () => no(r.error); r.readAsDataURL(f); });
        const mime = /\.pdf$/i.test(f.name) ? 'application/pdf' : f.type || 'application/octet-stream';
        S.lists[section] = await call('upload', section, f.name, mime, data, { topic: dir, ref: ref && ref.id });
        if (dir && !isNew()) S.lists[section] = await call('saveItem', section, S.lists[section].at(-1).id, { topic: dir });
      });
      if (!ok) failed.push(f.name + ' — ' + document.getElementById('status').textContent);
    }
    if (failed.length) say(failed.join('; '));
  } }).click();
}

function detail(i) {
  const section = tab, canEdit = S.roles[section] === 'edit', f = {};
  const d = h('dialog', { onclose: () => d.remove() });
  const field = (k, el) => (f[k] = el, h('label', {}, t('f' + k), el));
  const check = (k, label) => h('label', {}, f[k] = h('input', { type: 'checkbox', checked: i[k] }), ' ' + label);
  const text = h('div', { className: 'summary' }, i.summary || t('nosum'));
  const folder = section === 'papers' && canEdit && h('label', {}, t('ftopic'), h('select', { onchange: e => {
    const topic = e.target.value; d.close();
    edit(section, l => { (l.find(x => x.id === i.id) || i).topic = topic; }, 'saveItem', i.id, { topic });
  } }, ...['', ...DIRS].map(k => h('option', { value: k, selected: k === (DIRS.includes(i.topic) ? i.topic : '') }, dirName(k)))));
  let armed = false;
  d.append(h('h2', {}, i.title), text, folder || '', h('div', { className: 'row' },
    !i.mime && /^https:\/\//.test(i.link) && h('a', { className: 'btn', target: '_blank', rel: 'noopener', href: i.link }, t('page')),
    !i.mime && canEdit && h('button', { className: 'primary', onclick: () => { d.close(); pick('', i); } }, t('attach')),
    i.mime && h('a', { className: 'btn primary', target: '_blank', rel: 'noopener', href: `https://drive.google.com/file/d/${encodeURIComponent(i.id)}/view?authuser=${encodeURIComponent(S.me)}` }, t('open')),
    canEdit && !i.noAi && i.mime === 'application/pdf' && h('button', { onclick: async e => {
      e.target.disabled = true; text.textContent = t('working');
      try { const got = (await call('summarize', section, i.id, lang)).find(x => x.id === i.id); i.summary = got.summary; (S.lists[section].find(x => x.id === i.id) || {}).summary = got.summary; text.textContent = i.summary; draw(); }
      catch (err) { text.textContent = explain(err); }
      e.target.disabled = false;
    } }, t('sum')),
    canEdit && h('button', { onclick: e => {
      if (!armed) { armed = true; e.target.textContent = t('sure'); return; }
      d.close(); edit(section, l => { S.lists[section] = l.filter(x => x.id !== i.id); }, 'removeItem', i.id);
    } }, t('del')),
    h('button', { onclick: () => d.close() }, t('close'))));
  if (canEdit) d.append(h('details', {}, h('summary', {}, t('edit')),
    field('title', h('input', { value: i.title })), field('authors', h('input', { value: i.authors })),
    field('year', h('input', { value: i.year })),
    field('note', h('textarea', { rows: 3, value: i.note })), check('read', t('fread')), check('noAi', t('noAi')),
    h('div', { className: 'row' },
      h('button', { className: 'primary', onclick: () => {
        const data = {}; for (const k in f) data[k] = f[k].type === 'checkbox' ? f[k].checked : f[k].value.trim();
        data.title ||= i.title; d.close();
        edit(section, () => { Object.assign(S.lists[section].find(x => x.id === i.id) || {}, data); }, 'saveItem', i.id, data);
      } }, t('save')))));
  else if (i.note) d.append(h('p', { className: 'mute' }, i.note));
  document.body.append(d); d.showModal();
}

function settings(main) {
  main.append(h('div', { className: 'panel' }, h('p', {}, t('account') + ': ' + S.me),
    S.owner && h('p', {}, t('key') + ': ' + t(S.gemini ? 'yes' : 'no'))));
  if (!S.owner) return;
  const title = h('textarea', { rows: 3, value: S.title });
  main.append(h('div', { className: 'panel' }, h('label', {}, t('ttitle'), title), h('div', { className: 'row' },
    h('button', { className: 'primary', onclick: () => { const v = title.value.trim(); run(t('loading'), async () => { await call('setTitle', v); S.title = v; }); } }, t('save')))));
  if (isNew()) {
    const now = S.prefs || {}, name = {};
    const save = p => { S.prefs = { ...now, ...p }; draw(); run(t('saving'), async () => { S.prefs = await call('setPrefs', S.prefs); }); };
    main.append(h('div', { className: 'panel' }, h('h3', {}, t('dirs')),
      ...DIRS.map(k => h('label', {}, t('dir' + k), name[k] = h('input', { maxLength: 80, placeholder: t('dir' + k), value: (now.dirs || {})[k] || '' }))),
      h('div', { className: 'row' }, h('button', { className: 'primary', onclick: () => save({ dirs: Object.fromEntries(DIRS.map(k => [k, name[k].value.trim()])) }) }, t('save')))),
    h('div', { className: 'panel' }, h('h3', {}, t('color')), h('div', { className: 'row' }, ...Object.entries(COLORS).map(([k, c]) => {
      const b = h('button', { className: 'swatch', ariaLabel: k, 'aria-pressed': String(k === (now.color || 'brown')), onclick: () => save({ color: k }) });
      b.style.background = c[0]; return b;
    }))));
  }
  const box = h('div', { className: 'panel' }, h('h3', {}, t('members')), h('p', { className: 'mute' }, t('hint')));
  const member = (email, roles) => {
    const sel = {}, mail = email ? null : h('input', { type: 'email', placeholder: 'name@gmail.com', ariaLabel: 'Gmail' });
    const send = r => { const who = email || mail.value; run(t('loading'), async () => { S.members = await call('setMember', who, r); }); };
    return h('div', { className: 'member' }, email ? h('b', {}, email) : mail, h('div', { className: 'row' },
      ...['thesis', 'papers', 'slides'].map(s => h('label', {}, t(s), sel[s] = h('select', {},
        ...['', 'view', 'edit'].map(r => h('option', { value: r, selected: (roles[s] || '') === r }, t('r' + (r || '0')))))))),
      h('div', { className: 'row' }, h('button', { className: 'primary', onclick: () => send(Object.fromEntries(Object.entries(sel).map(([s, e]) => [s, e.value]))) }, t('save')),
        email && h('button', { onclick: () => send({}) }, t('revoke'))));
  };
  box.append(...Object.entries(S.members).map(([e, r]) => member(e, r)), member('', {}));
  main.append(box);
}

// Start from what this browser saw last time, then bring in the current state.
try { S = JSON.parse(store.get('S')); } catch {}
if (S && S.roles && S.lists) draw(); else { S = null; document.getElementById('app').append(h('p', { id: 'status' })); }
say(t('loading'));
load().catch(e => {
  if (String(e.message).includes('NO_ACCESS')) { store.set('S', ''); document.getElementById('app').replaceChildren(h('p', { id: 'status' })); }
  say(explain(e));
});
