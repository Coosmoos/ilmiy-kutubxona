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
  error: ['Xato: ', 'Error: ', 'Ошибка: ', '오류: ']
};
const LANGS = { uz: 'O\'zbek', en: 'English', ru: 'Русский', ko: '한국어' };
const DIRS = ['A', 'B', 'C'];
const MAX = 25 * 1024 * 1024;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};
let lang = LANGS[store.get('lang')] ? store.get('lang') : 'uz';
const shut = new Set();
let S = null, tab = 'papers', query = '', busy = false;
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
async function run(message, work) {
  if (busy) return false;
  busy = true; say(message);
  try { await work(); draw(); say(t('done')); return true; }
  catch (e) { draw(); say(explain(e)); return false; }
  finally { busy = false; }
}

function draw() {
  root.lang = lang;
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
  if (tab === 'settings') return settings(main);
  const body = h('div');
  main.append(h('div', { className: 'bar' },
    h('input', { type: 'search', placeholder: t('search'), ariaLabel: t('search'), value: query, oninput: e => { query = e.target.value; files(body); } }),
    S.roles[tab] === 'edit' && h('button', { className: 'primary', onclick: () => pick('') }, t('add'))), body);
  files(body);
}
function refresh() {
  // The outer page reloads everything; opened without it, only the data is refreshed.
  window.top.postMessage('reload', 'https://coosmoos.github.io');
  run(t('loading'), async () => { S = await call('boot'); });
}
function flip() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark'; store.set('theme', root.dataset.theme);
}

function files(body) {
  const all = S.lists[tab], q = query.trim().toLowerCase();
  const list = all.filter(i => !q || [i.title, i.authors, i.year, i.topic, i.note].join(' ').toLowerCase().includes(q));
  const card = i => h('button', { className: 'item', onclick: () => detail(i) }, h('b', {}, i.title),
    i.summary && h('em', {}, i.summary), h('span', {}, [i.authors, i.year, i.read && t('isread'), i.noAi && '🔒'].filter(Boolean).join(' · ')));
  if (tab !== 'papers') {
    body.replaceChildren(list.length ? h('div', { className: 'grid' }, ...list.map(card)) : h('p', { className: 'mute' }, t('none')));
    return;
  }
  const sides = [h('div', { className: 'side' }), h('div', { className: 'side' })];
  const dirOf = i => DIRS.includes(i.topic) ? i.topic : '';
  [...DIRS, ''].forEach((k, n) => {
    const inside = list.filter(i => dirOf(i) === k);
    if (!k && !inside.length) return;
    sides[n >> 1].append(h('details', { className: 'group', open: !shut.has(k), ontoggle: e => { e.target.open ? shut.delete(k) : shut.add(k); wires(); } },
      h('summary', {}, `📁 ${t('dir' + k)} (${inside.length})`),
      ...inside.map(card), !inside.length && h('p', { className: 'mute' }, t('none')),
      k && S.roles[tab] === 'edit' && h('button', { className: 'small', onclick: () => pick(k) }, '+ ' + t('addto'))));
  });
  const center = h('div', { className: 'center' }, h('small', {}, t('mine')), h('h2', {}, S.title || t('notitle')),
    h('p', {}, t('count').replace('{n}', all.length).replace('{r}', all.filter(i => i.read).length)));
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const map = h('div', { className: 'map' }, svg, sides[0], center, sides[1]);
  body.replaceChildren(map);
  const wires = () => {
    const m = map.getBoundingClientRect(), c = center.getBoundingClientRect();
    svg.replaceChildren(...[...map.querySelectorAll('.group[open] .item')].map(b => {
      const r = b.getBoundingClientRect(), left = r.left < c.left;
      const x1 = (left ? c.left : c.right) - m.left, y1 = c.top + c.height / 2 - m.top;
      const x2 = (left ? r.right : r.left) - m.left, y2 = r.top + r.height / 2 - m.top, mx = (x1 + x2) / 2;
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`);
      return p;
    }));
  };
  new ResizeObserver(wires).observe(map);
}

function pick(dir) {
  const section = tab;
  h('input', { type: 'file', multiple: true, accept: '.pdf,.ppt,.pptx,.doc,.docx', onchange: async e => {
    const failed = [];
    for (const f of [...e.target.files]) {
      const ok = await run(t('uploading') + f.name, async () => {
        if (f.size > MAX) throw new Error('TOO_BIG');
        const data = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = () => no(r.error); r.readAsDataURL(f); });
        const mime = /\.pdf$/i.test(f.name) ? 'application/pdf' : f.type || 'application/octet-stream';
        S.lists[section] = await call('upload', section, f.name, mime, data);
        if (dir) S.lists[section] = await call('saveItem', section, S.lists[section].at(-1).id, { topic: dir });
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
  const folder = section === 'papers' && canEdit && h('label', {}, t('ftopic'), h('select', { onchange: async e => {
    e.target.disabled = true;
    try { S.lists[section] = await call('saveItem', section, i.id, { topic: e.target.value }); d.close(); draw(); say(t('done')); }
    catch (err) { text.textContent = explain(err); e.target.disabled = false; }
  } }, ...['', ...DIRS].map(k => h('option', { value: k, selected: k === (DIRS.includes(i.topic) ? i.topic : '') }, t('dir' + k)))));
  let armed = false;
  d.append(h('h2', {}, i.title), text, folder || '', h('div', { className: 'row' },
    h('a', { className: 'btn primary', target: '_blank', rel: 'noopener', href: `https://drive.google.com/file/d/${encodeURIComponent(i.id)}/view?authuser=${encodeURIComponent(S.me)}` }, t('open')),
    canEdit && !i.noAi && i.mime === 'application/pdf' && h('button', { onclick: async e => {
      e.target.disabled = true; text.textContent = t('working');
      try { S.lists[section] = await call('summarize', section, i.id, lang); i = S.lists[section].find(x => x.id === i.id); text.textContent = i.summary; draw(); }
      catch (err) { text.textContent = explain(err); }
      e.target.disabled = false;
    } }, t('sum')),
    canEdit && h('button', { onclick: e => {
      if (!armed) { armed = true; e.target.textContent = t('sure'); return; }
      d.close(); run(t('loading'), async () => { S.lists[section] = await call('removeItem', section, i.id); });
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
        run(t('loading'), async () => { S.lists[section] = await call('saveItem', section, i.id, data); });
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

document.getElementById('app').append(h('p', { id: 'status' }, t('loading')));
call('boot').then(s => { S = s; draw(); say(Object.values(s.roles).some(Boolean) ? '' : t('NO_ACCESS')); }, e => say(explain(e)));
