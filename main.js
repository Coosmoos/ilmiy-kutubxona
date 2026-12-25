const L = {
  app: ['Ilmiy kutubxona', 'Research library', 'Научная библиотека', '연구 서재'],
  papers: ['Maqolalar', 'Articles', 'Статьи', '논문'],
  thesis: ['Tezis', 'Thesis', 'Диссертация', '학위논문'],
  slides: ['Taqdimotlar', 'Presentations', 'Презентации', '발표자료'],
  english: ['Ingliz tili', 'English', 'Английский', '영어'],
  home: ['🏠 Bosh sahifa', '🏠 Home', '🏠 Главная', '🏠 홈'],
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
  readIt: ['📖 O\'qish', '📖 Read', '📖 Читать', '📖 읽기'],
  inDriveOpen: ['Drive\'da ochish ↗', 'Open in Drive ↗', 'Открыть в Drive ↗', 'Drive에서 열기 ↗'],
  unread: ['☐ O\'qilgan deb belgilash', '☐ Mark as read', '☐ Отметить как прочитанное', '☐ 읽음으로 표시'],
  wasread: ['☑ O\'qilgan', '☑ Read', '☑ Прочитано', '☑ 읽음'],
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
  pickRole: ['Kamida bitta bo\'limga "Ko\'radi" yoki "Tahrirlaydi" ni tanlang.', 'Choose "View" or "Edit" for at least one section.', 'Выберите «Просмотр» или «Правка» хотя бы для одного раздела.', '하나 이상의 항목에서 "보기" 또는 "편집"을 선택하세요.'],
  SHARE_FAILED: ['Google Drive papkani ulashishga ruxsat bermadi. ', 'Google Drive refused to share the folder. ', 'Google Drive не разрешил открыть доступ к папке. ', 'Google Drive가 폴더 공유를 거부했습니다. '],
  invite: ['🔗 Havola yuborish', '🔗 Send link', '🔗 Отправить ссылку', '🔗 링크 보내기'],
  inApp: ['Dastur havolasi', 'Link to the app', 'Ссылка на приложение', '앱 링크'],
  inDrive: ['Faqat Drive papkasi', 'Drive folder only', 'Только папка Drive', 'Drive 폴더만'],
  appNote: ['Dastur undan o\'z Google Drive\'iga ruxsat so\'raydi. O\'zingizning boshqa akkauntingiz uchun mos.', 'The app will ask this person for access to their own Google Drive. Best for your own other accounts.', 'Приложение запросит у человека доступ к его Google Drive. Подходит для ваших других аккаунтов.', '앱이 상대방의 Google Drive 접근 권한을 요청합니다. 본인의 다른 계정에 적합합니다.'],
  driveNote: ['Hech qanday ruxsat so\'ralmaydi, fayllar to\'g\'ridan-to\'g\'ri Drive\'da ochiladi. Boshqa odamlar uchun mos.', 'Asks for no permissions; files open directly in Drive. Best for other people.', 'Не требует разрешений, файлы открываются прямо в Drive. Подходит для других людей.', '권한 요청 없이 Drive에서 바로 열립니다. 다른 사람에게 적합합니다.'],
  letter: ['Assalomu alaykum! Ilmiy kutubxonam uchun havola:\n{link}\n\nShu Gmail bilan kiring: {mail}', 'Hello! Here is the link to my research library:\n{link}\n\nPlease sign in with this Gmail: {mail}', 'Здравствуйте! Ссылка на мою научную библиотеку:\n{link}\n\nВойдите с этим Gmail: {mail}', '안녕하세요! 제 연구 서재 링크입니다:\n{link}\n\n이 Gmail로 로그인해 주세요: {mail}'],
  copy: ['Nusxalash', 'Copy', 'Скопировать', '복사'],
  copied: ['Nusxalandi ✓', 'Copied ✓', 'Скопировано ✓', '복사됨 ✓'],
  copyKey: ['Matn belgilandi, Ctrl+C bosing', 'Text selected, press Ctrl+C', 'Текст выделен, нажмите Ctrl+C', '선택됨, Ctrl+C를 누르세요'],
  BAD_EMAIL: ['Gmail manzilini tekshiring.', 'Check the email address.', 'Проверьте адрес.', '이메일 주소를 확인하세요.'],
  saving: ['Saqlanmoqda…', 'Saving…', 'Сохранение…', '저장 중…'],
  noPdf: ['PDF yo\'q', 'no PDF', 'нет PDF', 'PDF 없음'],
  page: ['Maqola sahifasi ↗', 'Article page ↗', 'Страница статьи ↗', '논문 페이지 ↗'],
  attach: ['PDF biriktirish', 'Attach PDF', 'Прикрепить PDF', 'PDF 첨부'],
  rename: ['✏️ Nomini o\'zgartirish', '✏️ Rename', '✏️ Переименовать', '✏️ 이름 바꾸기'],
  move: ['Surib joyini o\'zgartiring', 'Drag to move', 'Перетащите, чтобы переместить', '끌어서 이동'],
  sort: ['Turiga qarab ajratish', 'Sort by type', 'Разложить по типам', '유형별로 정리'],
  aboutWait: ['Tavsif yuklanmoqda…', 'Loading description…', 'Описание загружается…', '설명 불러오는 중…'],
  newDir: ['+ Yangi papka', '+ New folder', '+ Новая папка', '+ 새 폴더'],
  dirAsk: ['Papka nomi', 'Folder name', 'Название папки', '폴더 이름'],
  emptyShelf: ['Bo\'sh javon', 'Empty shelf', 'Пустая полка', '빈 책장'],
  moved: ['Papka o\'chirildi, ichidagilar yuqori papkaga o\'tdi.', 'Folder deleted, its contents moved up one level.', 'Папка удалена, содержимое перенесено на уровень выше.', '폴더를 삭제하고 내용은 상위 폴더로 옮겼습니다.'],
  ftype: ['Turi', 'Type', 'Тип', '유형'],
  k_review: ['Sharh', 'Review', 'Обзор', '리뷰'],
  k_lab: ['Tajriba', 'Experiment', 'Эксперимент', '실험'],
  k_ml: ['Mashinaviy o\'rganish', 'Machine learning', 'Машинное обучение', '머신러닝'],
  k_std: ['Standart', 'Standard', 'Стандарт', '표준'],
  k_report: ['Hisobot', 'Report', 'Отчёт', '보고서'],
  k_data: ['Ma\'lumotlar', 'Dataset', 'Данные', '데이터'],
  k_paper: ['Maqola', 'Article', 'Статья', '논문'],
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
let draft = { email: '', roles: {} };
let S = null, tab = 'papers', query = '', waiting = 0, rev = 0, line = Promise.resolve(), cur = null, shown = '';
// Small shared documents beside the file lists. layout: where folders stand around the thesis.
// folders: folders inside folders and corrected types. about: short descriptions, only read here. titles: article names in the other languages.
const docs = { layout: { sec: 'notes' }, folders: { sec: 'papers' }, about: { sec: 'papers' }, titles: { sec: 'papers' } };
for (const n in docs) {
  let old = null;
  try { old = JSON.parse(store.get('doc-' + n)); } catch {}
  docs[n] = { rev: 0, data: null, ...old, sec: docs[n].sec };
}
const keep = n => store.set('doc-' + n, JSON.stringify({ rev: docs[n].rev, data: docs[n].data }));
const can = n => S.v >= 3 && S.roles[docs[n].sec] === 'edit';
function saveDoc(n, change) {
  const d = docs[n];
  d.data = change(d.data || {}); keep(n); say(t('saving'));
  d.busy = (d.busy || 0) + 1;
  const write = () => call('writeData', d.sec, n, d.data, d.rev).then(v => { d.rev = v; keep(n); });
  queue(() => write().catch(async e => {
    if (!String(e.message).includes('CONFLICT')) throw e;
    const now = await call('readData', d.sec, n);
    d.rev = now.rev; d.data = change(now.data || {});
    return write();
  })).finally(() => { d.busy--; }).then(() => say(t('done')), e => say(explain(e)));
}
function places() {
  const all = [...DIRS, ''], home = { left: ['A', 'B'], right: ['C', ''], below: [] }, out = { left: [], right: [], below: [] }, seen = new Set();
  for (const z in out) for (const k of (docs.layout.data && docs.layout.data[z]) || []) if (all.includes(k) && !seen.has(k)) { seen.add(k); out[z].push(k); }
  for (const z in home) for (const k of home[z]) if (!seen.has(k)) out[z].push(k);
  return out;
}

// Folder tree. A, B, C are the roots; others are {id, name, parent}. A deleted one stays as {gone} so its contents fall to the parent.
const nodes = () => (docs.folders.data && docs.folders.data.list) || [];
const node = k => nodes().find(x => x.id === k);
// A type folder inside a folder of the same type says nothing new, so it counts as deleted.
const gone = n => n.gone || !!n.kind && (node(n.parent) || {}).kind === n.kind;
const kids = k => nodes().filter(x => !gone(x) && x.id !== k && home(x.parent) === k);
function home(k) {
  for (let i = 0; i < 50; i++) {
    if (DIRS.includes(k)) return k;
    const n = node(k);
    if (!n) return '';
    if (!gone(n)) return k;
    k = n.parent;
  }
  return '';
}
const label = k => { const n = node(k); return n ? n.name || t('k_' + n.kind) : dirName(k); };
function trail(k) {
  const out = [k];
  while (node(k) && out.length < 50) out.unshift(k = home(node(k).parent));
  return out;
}
const inside = (list, k) => list.filter(i => trail(home(i.topic)).includes(k));

// What an article is: the user's own choice, the prepared description, or a guess from the title.
const KINDS = ['review', 'lab', 'ml', 'std', 'report', 'data', 'paper'];
const key = title => title.toLowerCase().replace(/^\d+\s+/, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const about = i => (docs.about.data && docs.about.data[key(i.title)]) || {};
// The article keeps its own name; this is the same name in the app's language, shown under it.
const tname = i => { const n = ((docs.titles.data || {})[key(i.title)] || {})[lang] || ''; return key(n) === key(i.title) ? '' : n; };
// Names added later are translated by Gemini, never those marked as private.
let asked = false;
async function fillNames() {
  if (asked || !(S.v >= 5) || !S.gemini || !can('titles') || !docs.titles.got) return;
  const need = S.lists.papers.filter(i => !i.noAi && !(docs.titles.data || {})[key(i.title)]).slice(0, 30).map(i => i.title);
  if (!need.length) return;
  asked = true;
  try { const got = await call('translateTitles', need), add = {}; need.forEach((n, k) => { if (got[k]) add[key(n)] = got[k]; }); saveDoc('titles', d => ({ ...d, ...add })); draw(); } catch {}
}
function kind(i) {
  const own = docs.folders.data && docs.folders.data.types && docs.folders.data.types[key(i.title)], x = i.title.toLowerCase();
  if (KINDS.includes(own)) return own;
  if (KINDS.includes(about(i).k)) return about(i).k;
  if (/review|state.of.the.art|overview|обзор|sharh/.test(x)) return 'review';
  if (/database|dataset/.test(x)) return 'data';
  if (/machine.learning|predict|random forest|neural|ensemble|deep learning/.test(x)) return 'ml';
  if (/^(en|astm|iso|gost|гост|ks)[ -]?[a-z]?\d/.test(x)) return 'std';
  if (/report|yearbook|hisobot|отч[её]т/.test(x)) return 'report';
  if (/synthesis|characteri|effect|influence|experiment|strength|hydration|reactivity|properties/.test(x)) return 'lab';
  return 'paper';
}
const chips = i => (lang === 'uz' ? about(i).c : (about(i).cs || {})[lang]) || [];
function describe(i) {
  if (i.summary) return i.summary;
  const said = about(i)[lang === 'uz' ? 'u' : lang];
  if (said) return said;
  const n = (i.note || '').split('\n');
  return (n.length > 1 ? n.slice(1).join(' ') : n[0]).trim() || (S.v >= 3 && !docs.about.data && !docs.about.got ? t('aboutWait') : '');
}
// Fixed drawings, one per type; style.css moves them while they are on screen.
const ART = {
  review: '<rect class="p1" x="9" y="10" width="20" height="27" rx="2"/><rect class="p2" x="14" y="8" width="20" height="27" rx="2"/><path d="M18 15h12M18 20h12M18 25h8"/><g class="lens"><circle cx="30" cy="30" r="7"/><path d="M35 35l6 6"/></g>',
  lab: '<path d="M19 7h10M21 7v12L11 37a3 3 0 0 0 3 5h20a3 3 0 0 0 3-5L27 19V7"/><path class="fill" d="M16 30h16l4 8a2 2 0 0 1-2 3H14a2 2 0 0 1-2-3z"/><circle class="b1" cx="20" cy="36" r="2"/><circle class="b2" cx="25" cy="38" r="1.6"/><circle class="b3" cx="29" cy="35" r="2.2"/>',
  ml: '<path d="M10 14L24 10M10 14L24 24M10 34L24 24M10 34L24 38M24 10L38 24M24 24H38M24 38L38 24"/><circle class="n1" cx="10" cy="14" r="4"/><circle class="n1" cx="10" cy="34" r="4"/><circle class="n2" cx="24" cy="10" r="4"/><circle class="n2" cx="24" cy="24" r="4"/><circle class="n2" cx="24" cy="38" r="4"/><circle class="n3" cx="38" cy="24" r="5"/>',
  std: '<path d="M12 6h18l7 7v29H12z"/><path d="M18 15h10M18 21h13"/><path class="tick" pathLength="1" d="M17 31l5 5 10-10"/>',
  report: '<path d="M8 6v35h33"/><rect class="r1" x="13" y="26" width="5" height="13"/><rect class="r2" x="21" y="19" width="5" height="20"/><rect class="r3" x="29" y="12" width="5" height="27"/>',
  data: '<rect x="8" y="9" width="32" height="30" rx="2"/><path d="M8 17h32M8 24h32M8 31h32M19 9v30"/><g class="cells"><rect class="c1" x="22" y="19" width="14" height="3"/><rect class="c2" x="22" y="26" width="10" height="3"/><rect class="c3" x="22" y="33" width="15" height="3"/></g>',
  paper: '<path d="M24 13C19 9 12 9 7 11v27c5-2 12-2 17 2 5-4 12-4 17-2V11c-5-2-12-2-17 2z"/><path class="page" d="M24 13c4-4 9-4 13-3v26c-4-1-9-1-13 4z"/>'
};
const seen = window.IntersectionObserver && new IntersectionObserver(list => list.forEach(e => e.target.classList.toggle('on', e.isIntersecting)));
function art(k) {
  const e = h('span', { className: 'art k-' + k });
  e.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${ART[k]}</svg>`;
  e.append(h('small', {}, t('k_' + k)));
  if (seen) seen.observe(e);
  return e;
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
  if (code === 'SHARE_FAILED') return t(code) + String(e.message).split(code)[1];
  if (/Access denied: DriveApp/.test(e.message)) return t('SHARE_FAILED') + '(Access denied)';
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
// Each shared document arrives by itself, so a slow or failed one doesn't hold up the others.
function loadDocs() {
  for (const n in docs) {
    const d = docs[n];
    if (!(S.v >= 3 && S.roles[d.sec])) continue;
    const read = () => call('readData', d.sec, n);
    read().catch(() => new Promise(ok => setTimeout(ok, 1500)).then(read)).then(got => {
      const news = !d.got; d.got = true; if (n === 'titles') setTimeout(fillNames);
      if (d.busy || (got.rev === d.rev && !(news && !d.data))) return;
      d.rev = got.rev; d.data = got.data; keep(n); draw();
    }, () => { d.got = true; });
  }
}
async function load() {
  const early = !!S && S.v >= 3;
  if (early) loadDocs();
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
  if (!early) loadDocs();
  fillNames();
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
  const tabs = ['papers', 'thesis', 'slides', 'english'].filter(s => S.roles[s] && (s !== 'english' || S.v >= 3));
  if (tab !== 'settings' && !tabs.includes(tab)) tab = tabs[0] || 'settings';
  const old = document.getElementById('status');
  const main = h('main');
  document.getElementById('app').replaceChildren(
    h('header', {}, h('h1', {}, h('button', { onclick: goHome, title: t('home') }, t('app'))),
      h('select', { ariaLabel: t('lang'), onchange: e => { lang = e.target.value; store.set('lang', lang); draw(); } },
        ...Object.entries(LANGS).map(([k, v]) => h('option', { value: k, selected: k === lang }, v))),
      h('button', { className: 'desk', onclick: refresh }, '⟳ ' + t('refresh')),
      h('button', { ariaLabel: t('theme'), title: t('theme'), onclick: flip }, '🌓')),
    h('nav', {}, ...[...tabs, 'settings'].map(s =>
      h('button', { 'aria-current': String(s === tab), onclick: () => { tab = s; query = ''; cur = null; if (window.English) English.home(); draw(); } }, t(s)))),
    h('div', { id: 'status', role: 'status' }, old ? old.textContent : ''), main);
  if (tab === 'settings') { settings(main); scrollTo(0, y); return; }
  const body = h('div');
  if (tab === 'english') { main.append(body); extra('english').then(() => { if (body.isConnected) English.open(body); }, e => say(explain(e))); scrollTo(0, y); return; }
  main.append(h('div', { className: 'bar' },
    h('input', { type: 'search', placeholder: t('search'), ariaLabel: t('search'), value: query, oninput: e => { query = e.target.value; files(body); } }),
    S.roles[tab] === 'edit' && h('button', { className: 'primary', onclick: () => pick(tab === 'papers' && cur || '') }, t('add'))), body);
  files(body); scrollTo(0, y);
}
function refresh() {
  // The outer page reloads everything; opened without it, only the data is refreshed.
  window.top.postMessage('reload', SHELL);
  say(t('loading')); load().catch(e => say(explain(e)));
}
function goHome() { tab = 'papers'; query = ''; cur = null; draw(); scrollTo(0, 0); }
// Bigger sections live in their own files and load when first opened.
const extras = {};
const extra = name => extras[name] ||= new Promise((ok, no) => {
  const s = document.createElement('script');
  s.src = `${SHELL}/ilmiy-kutubxona/${name}.js?t=${Date.now()}`; s.onload = ok;
  s.onerror = () => { delete extras[name]; no(new Error(name + '.js')); };
  document.head.append(s);
});
function flip() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark'; store.set('theme', root.dataset.theme);
}

function files(body) {
  const all = S.lists[tab], q = query.trim().toLowerCase();
  const list = all.filter(i => !q || [i.title, tname(i), i.authors, i.year, i.topic, i.note].join(' ').toLowerCase().includes(q));
  const card = i => h('button', { className: 'item', onclick: () => detail(i) }, h('b', {}, i.title), tname(i) && h('span', { className: 'tname' }, tname(i)),
    i.summary && h('em', {}, i.summary), h('span', {}, [i.authors, i.year, i.read && t('isread'), !i.mime && t('noPdf'), i.noAi && '🔒'].filter(Boolean).join(' · ')));
  if (tab === 'slides') { extra('present').then(() => { if (body.isConnected) Present.gallery(body, list, detail); }, e => say(explain(e))); return; }
  if (tab !== 'papers') {
    body.replaceChildren(list.length ? h('div', { className: 'grid' }, ...list.map(card)) : h('p', { className: 'mute' }, t('none')));
    return;
  }
  if (cur && home(cur) !== cur) cur = home(cur) || null;
  const view = q ? 'q' : String(cur), first = view !== shown;
  shown = view;
  body.className = first ? 'fresh' : '';
  const scope = cur === null ? list : inside(list, cur);
  if (q || cur !== null) return folder(body, scope, q);
  const zone = {}, where = places();
  for (const z in where) { zone[z] = h('div', { className: 'side ' + z }); zone[z].dataset.zone = z; }
  for (const z in where) for (const k of where[z]) {
    if (!k && !inside(list, k).length) continue;
    const group = shelf(k, list, can('layout') && grip(k));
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
    svg.replaceChildren(...[...map.querySelectorAll('.group')].map(b => {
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
    const at = Object.fromEntries(Object.keys(zone).map(z => [z, [...zone[z].children].map(g => g.dataset.dir)]));
    saveDoc('layout', () => at);
  }
  // The handle on a folder: drag it with mouse or finger, or use the arrow keys.
  function grip(k) {
    const b = h('button', { className: 'grip', title: t('move'), ariaLabel: t('move') + ': ' + label(k) }, '⠿');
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

// A folder as a shelf: one book per article, colored by type. An empty one shows it is empty.
function shelf(k, list, handle) {
  const items = inside(list, k), sub = kids(k).length, max = 14;
  const books = items.slice(0, max).map((i, n) => {
    const b = h('i', { className: 'book k-' + kind(i), title: [i.title, tname(i)].filter(Boolean).join('\n') }), v = [...i.title].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
    b.style.cssText = `height:${38 + v % 22}px;width:${11 + v % 7}px;--n:${n}`;
    return b;
  });
  const row = items.length ? [...books, items.length > max && h('span', { className: 'more' }, '+' + (items.length - max))]
    : [h('i', { className: 'ghost' }), h('i', { className: 'ghost' }), h('i', { className: 'ghost' }), h('span', { className: 'more' }, t('emptyShelf'))];
  return h('div', { className: 'group' }, h('button', { className: 'shelf' + (items.length ? '' : ' empty'), onclick: () => { cur = k; draw(); scrollTo(0, 0); } },
    h('b', {}, `${label(k)} (${items.length})`, sub ? ` · 📁 ${sub}` : ''), h('span', { className: 'books' }, ...row)), handle);
}

// Inside a folder (or search results): its shelves, then its articles with what each is about.
function folder(body, list, q) {
  const mayEdit = can('folders'), root = DIRS.includes(cur);
  const here = q ? list : list.filter(i => home(i.topic) === cur);
  const go = (k, text) => h('button', { onclick: () => { cur = k; draw(); } }, text);
  const parts = [];
  if (!q) {
    parts.push(h('nav', { className: 'crumbs' }, go(null, t('home')), ...trail(cur).slice(0, -1).map(k => go(k, label(k))), h('b', {}, label(cur))));
    let armed = false;
    parts.push(h('div', { className: 'tools' },
      cur && mayEdit && h('button', { onclick: () => ask(t('dirAsk'), '', name => {
        const id = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), parent = cur;
        saveDoc('folders', d => ({ ...d, list: [...(d.list || []), { id, name, parent }] })); draw();
      }) }, t('newDir')),
      cur && mayEdit && sortable(cur, here) && h('button', { onclick: () => byType(cur, here) }, '🗂 ' + t('sort')),
      cur && (root ? S.owner && isNew() : mayEdit) && h('button', { onclick: () => ask(t('dirAsk'), label(cur), name => {
        const id = cur;
        if (root) { S.prefs = { ...S.prefs, dirs: { ...(S.prefs || {}).dirs, [id]: name } }; run(t('saving'), async () => { S.prefs = await call('setPrefs', S.prefs); }); }
        else saveDoc('folders', d => ({ ...d, list: (d.list || []).map(x => x.id === id ? { ...x, name, kind: undefined } : x) }));
        draw();
      }) }, t('rename')),
      cur && !root && mayEdit && h('button', { onclick: e => {
        if (!armed) { armed = true; e.target.textContent = t('sure'); return; }
        const id = cur; cur = home(node(id).parent);
        saveDoc('folders', d => ({ ...d, list: (d.list || []).map(x => x.id === id ? { ...x, gone: true } : x) })); draw(); say(t('moved'));
      } }, t('del'))));
    const sub = kids(cur);
    if (cur && sub.length) parts.push(h('div', { className: 'shelves' }, ...sub.map(x => shelf(x.id, S.lists.papers))));
  }
  parts.push(...here.map((i, n) => {
    const text = describe(i), e = h('button', { className: 'entry', onclick: () => detail(i) }, art(kind(i)), h('span', { className: 'what' }, h('b', {}, i.title), tname(i) && h('span', { className: 'tname' }, tname(i)),
      h('small', {}, [i.authors, i.year, i.read && t('isread'), !i.mime && t('noPdf'), i.noAi && '🔒', q && label(home(i.topic))].filter(Boolean).join(' · ')),
      text && h('span', { className: 'about' }, text),
      chips(i).length > 0 && h('span', { className: 'chips' }, ...chips(i).map(c => h('i', {}, c)))));
    e.style.setProperty('--n', Math.min(n, 12));
    return e;
  }));
  if (!here.length && !(cur && !q && kids(cur).length)) parts.push(h('div', { className: 'shelf empty big' }, h('span', { className: 'books' }, h('i', { className: 'ghost' }), h('i', { className: 'ghost' }), h('i', { className: 'ghost' }), h('span', { className: 'more' }, t(q ? 'none' : 'emptyShelf')))));
  body.replaceChildren(...parts);
}

// Sorting makes sense when types are mixed, or when there is already a folder waiting for one of them.
function sortable(k, items) {
  const types = new Set(items.map(kind).filter(x => x !== 'paper'));
  return !(node(k) || {}).kind && (types.size > 1 || kids(k).some(n => types.has(n.kind)));
}
// Put the articles lying in a folder into one subfolder per type, making those that are missing.
function byType(k, items) {
  const to = {}, add = [];
  for (const x of ['ml', 'lab', 'review', 'std', 'report', 'data']) {
    if (!items.some(i => kind(i) === x)) continue;
    const old = kids(k).find(n => n.kind === x);
    to[x] = old ? old.id : 'k' + x + Date.now().toString(36);
    if (!old) add.push({ id: to[x], name: '', kind: x, parent: k });
  }
  if (add.length) saveDoc('folders', d => ({ ...d, list: [...(d.list || []), ...add] }));
  const moves = items.filter(i => to[kind(i)]).map(i => [i.id, to[kind(i)]]);
  let left = moves.length;
  for (const [id, topic] of moves) (S.lists.papers.find(x => x.id === id) || {}).topic = topic;
  draw();
  for (const [id, topic] of moves) queue(() => call('saveItem', 'papers', id, { topic })).then(
    list => { left--; if (!waiting) { S.lists.papers = list; draw(); } say(left ? `${t('saving')} ${moves.length - left}/${moves.length}` : t('done')); },
    async e => { if (!--left || !waiting) await load().catch(() => {}); draw(); say(explain(e)); });
}

function ask(title, value, use) {
  const d = h('dialog', { onclose: () => d.remove() }), f = h('input', { value, maxLength: 80 });
  const ok = () => { const v = f.value.trim(); d.close(); if (v) use(v); };
  f.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); ok(); } };
  d.append(h('label', {}, title, f), h('div', { className: 'row' }, h('button', { className: 'primary', onclick: ok }, t('save')), h('button', { onclick: () => d.close() }, t('close'))));
  document.body.append(d); d.showModal(); f.select();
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

// Every folder with its depth, for a list to choose from.
function options() {
  const out = [['', 0]], add = (k, n) => { out.push([k, n]); if (n < 20) kids(k).forEach(x => add(x.id, n + 1)); };
  DIRS.forEach(k => add(k, 0));
  return out;
}
function detail(i) {
  const section = tab, canEdit = S.roles[section] === 'edit', f = {};
  const d = h('dialog', { onclose: () => d.remove() });
  const field = (k, el) => (f[k] = el, h('label', {}, t('f' + k), el));
  const check = (k, label) => h('label', {}, f[k] = h('input', { type: 'checkbox', checked: i[k] }), ' ' + label);
  const text = h('div', { className: 'summary' }, section === 'papers' && describe(i) || i.summary || t('nosum'));
  const folder = section === 'papers' && canEdit && h('label', {}, t('ftopic'), h('select', { onchange: e => {
    const topic = e.target.value; d.close();
    edit(section, l => { (l.find(x => x.id === i.id) || i).topic = topic; }, 'saveItem', i.id, { topic });
  } }, ...options().map(([k, n]) => h('option', { value: k, selected: k === home(i.topic) }, '\u00a0\u00a0\u00a0'.repeat(n) + label(k)))));
  const type = section === 'papers' && can('folders') && h('select', {}, ...KINDS.map(k => h('option', { value: k, selected: k === kind(i) }, t('k_' + k)))), was = type && type.value;
  const reads = S.v >= 5 && i.mime === 'application/pdf';
  let armed = false;
  d.append(h('h2', {}, i.title), tname(i) && h('p', { className: 'tname' }, tname(i)), section === 'papers' ? art(kind(i)) : '', text, folder || '', h('div', { className: 'row' },
    !i.mime && /^https:\/\//.test(i.link) && h('a', { className: 'btn', target: '_blank', rel: 'noopener', href: i.link }, t('page')),
    !i.mime && canEdit && h('button', { className: 'primary', onclick: () => { d.close(); pick('', i); } }, t('attach')),
    reads && h('button', { className: 'primary', onclick: () => { d.close(); extra('present').then(() => extra('reader')).then(() => Reader.open(i, section)).catch(e => say(explain(e))); } }, t('readIt')),
    i.mime && h('a', { className: reads ? 'btn' : 'btn primary', target: '_blank', rel: 'noopener', href: `https://drive.google.com/file/d/${encodeURIComponent(i.id)}/view?authuser=${encodeURIComponent(S.me)}` }, t(reads ? 'inDriveOpen' : 'open')),
    canEdit && section === 'papers' && h('button', { ariaPressed: String(!!i.read), onclick: e => {
      const read = !i.read; i.read = read; if (f.read) f.read.checked = read;
      e.currentTarget.textContent = t(read ? 'wasread' : 'unread'); e.currentTarget.ariaPressed = String(read);
      edit(section, l => { (l.find(x => x.id === i.id) || i).read = read; }, 'saveItem', i.id, { read });
    } }, t(i.read ? 'wasread' : 'unread')),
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
    field('year', h('input', { value: i.year })), type && h('label', {}, t('ftype'), type),
    field('note', h('textarea', { rows: 3, value: i.note })), check('read', t('fread')), check('noAi', t('noAi')),
    h('div', { className: 'row' },
      h('button', { className: 'primary', onclick: () => {
        const data = {}; for (const k in f) data[k] = f[k].type === 'checkbox' ? f[k].checked : f[k].value.trim();
        data.title ||= i.title; d.close();
        if (type && type.value !== was) saveDoc('folders', x => ({ ...x, types: { ...x.types, [key(data.title)]: type.value } }));
        edit(section, () => { Object.assign(S.lists[section].find(x => x.id === i.id) || {}, data); }, 'saveItem', i.id, data);
      } }, t('save')))));
  else if (i.note) d.append(h('p', { className: 'mute' }, i.note));
  document.body.append(d); d.showModal();
}

// A ready message for someone who was given access. The owner sends it; nothing goes out from here.
function invite(mail) {
  const roles = S.members[mail] || {}, d = h('dialog', { onclose: () => d.remove() });
  const drive = S.dirs ? Object.keys(roles).filter(s => S.dirs[s]).map(s => `${t(s)}: https://drive.google.com/drive/folders/${S.dirs[s]}`).join('\n') : '';
  const text = h('textarea', { rows: 7, ariaLabel: t('invite') }), note = h('p', { className: 'mute' }), row = h('div', { className: 'row' });
  const which = h('select', { ariaLabel: t('invite'), onchange: show }, h('option', { value: 'app' }, t('inApp')), drive && h('option', { value: 'drive' }, t('inDrive')));
  function links() {
    const q = encodeURIComponent, open = (name, href) => h('a', { className: 'btn', target: '_blank', rel: 'noopener', href }, name);
    row.replaceChildren(h('button', { className: 'primary', onclick: async e => {
      const b = e.target;
      try { await navigator.clipboard.writeText(text.value); b.textContent = t('copied'); }
      catch { text.focus(); text.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} b.textContent = t(ok ? 'copied' : 'copyKey'); }
    } }, t('copy')),
    open('Gmail', `https://mail.google.com/mail/?authuser=${q(S.me)}&view=cm&fs=1&to=${q(mail)}&su=${q(t('app'))}&body=${q(text.value)}`),
    open('Telegram', `https://t.me/share/url?url=${q(text.value)}`),
    h('button', { onclick: () => d.close() }, t('close')));
  }
  function show() {
    const app = which.value === 'app';
    text.value = t('letter').replace('{link}', () => app ? SHELL + '/ilmiy-kutubxona/' : drive).replace('{mail}', () => mail);
    note.textContent = t(app ? 'appNote' : 'driveNote'); links();
  }
  text.oninput = links; text.style.width = '100%'; which.style.width = '100%'; text.style.marginTop = '10px';
  d.append(h('h2', {}, mail), which, note, text, row); show();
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
    const sel = {}, mail = email ? null : h('input', { type: 'email', placeholder: 'name@gmail.com', ariaLabel: 'Gmail', value: draft.email });
    const send = r => {
      const who = email || mail.value.trim();
      if (!email) {
        if (!Object.values(r).some(Boolean)) return say(t('pickRole'));
        draft = { email: who, roles: r };  // kept if Google refuses, so nothing has to be typed again
      }
      run(t('saving'), async () => { S.members = await call('setMember', who, r); if (!email) draft = { email: '', roles: {} }; })
        .then(ok => { scrollTo(0, 0); if (ok && !email) invite(who.toLowerCase()); });
      scrollTo(0, 0);
    };
    return h('div', { className: 'member' }, email ? h('b', {}, email) : mail, h('div', { className: 'row' },
      ...['thesis', 'papers', 'slides', 'english'].map(s => h('label', {}, t(s), sel[s] = h('select', {},
        ...['', 'view', 'edit'].map(r => h('option', { value: r, selected: (roles[s] || '') === r }, t('r' + (r || '0')))))))),
      h('div', { className: 'row' }, h('button', { className: 'primary', onclick: () => send(Object.fromEntries(Object.entries(sel).map(([s, e]) => [s, e.value]))) }, t('save')),
        email && h('button', { onclick: () => invite(email) }, t('invite')),
        email && h('button', { onclick: () => send({}) }, t('revoke'))));
  };
  box.append(...Object.entries(S.members).map(([e, r]) => member(e, r)), member('', draft.roles));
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
