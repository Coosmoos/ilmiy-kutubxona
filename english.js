// English section: words with spaced repetition, grammar, practice. Works like the Korean flashcard app.
// Uses h, t, call, queue, store, say, ask, S and lang from main.js.
window.English = (() => {
  const T = {
    review: ['Takror', 'Review', 'Повторение', '복습'], words: ['So\'zlar', 'Words', 'Слова', '단어'],
    grammar: ['Grammatika', 'Grammar', 'Грамматика', '문법'], practice: ['Mashq', 'Practice', 'Практика', '연습'],
    plan: ['Bugungi reja', 'Today\'s plan', 'План на сегодня', '오늘의 계획'],
    pWords: ['So\'zlarni takrorlash', 'Review words', 'Повторить слова', '단어 복습'],
    pGram: ['Bitta grammatika mavzusi', 'One grammar topic', 'Одна тема грамматики', '문법 주제 하나'],
    pPrac: ['10 ta savol', '10 questions', '10 вопросов', '문제 10개'],
    dueN: ['{a} ta takror · {b} ta yangi', '{a} to review · {b} new', '{a} на повтор · {b} новых', '복습 {a} · 새 단어 {b}'],
    doneToday: ['Bugun bajarildi', 'Done for today', 'На сегодня готово', '오늘 완료'],
    perDay: ['Kuniga yangi so\'z', 'New words a day', 'Новых слов в день', '하루 새 단어'],
    streak: ['kun ketma-ket', 'days in a row', 'дней подряд', '일 연속'], known: ['o\'rganilgan', 'learned', 'изучено', '학습함'], right: ['bugun to\'g\'ri', 'right today', 'верно сегодня', '오늘 정답'],
    start: ['Boshlash', 'Start', 'Начать', '시작'], back: ['← Orqaga', '← Back', '← Назад', '← 뒤로'],
    tap: ['Ma\'nosini ko\'rish uchun bosing', 'Tap to see the meaning', 'Нажмите, чтобы увидеть значение', '눌러서 뜻 보기'],
    g0: ['Bilmadim', 'Again', 'Не знаю', '모름'], g1: ['Qiyin', 'Hard', 'Трудно', '어려움'], g2: ['Bildim', 'Good', 'Знаю', '앎'], g3: ['Oson', 'Easy', 'Легко', '쉬움'],
    min: ['daq', 'min', 'мин', '분'], day: ['kun', 'd', 'дн', '일'],
    all: ['Hammasi', 'All', 'Все', '전체'], mine: ['Mening so\'zlarim', 'My words', 'Мои слова', '내 단어'], hard: ['Qiyinlarim', 'My hard ones', 'Мои трудные', '어려운 것'],
    add: ['+ So\'z qo\'shish', '+ Add word', '+ Добавить слово', '+ 단어 추가'], fw: ['Inglizcha so\'z', 'English word', 'Английское слово', '영어 단어'], fm: ['Ma\'nosi', 'Meaning', 'Значение', '뜻'], fx: ['Misol gap', 'Example sentence', 'Пример', '예문'], ff: ['Papka', 'Folder', 'Папка', '폴더'],
    fill: ['✨ Gemini to\'ldirsin', '✨ Fill with Gemini', '✨ Заполнить через Gemini', '✨ Gemini로 채우기'],
    have: ['Bu so\'z allaqachon bor.', 'You already have this word.', 'Это слово уже есть.', '이미 있는 단어입니다.'],
    find: ['So\'z qidirish…', 'Search words…', 'Поиск слов…', '단어 검색…'],
    flash: ['Kartalarni takrorlash', 'Review as cards', 'Повторить карточками', '카드로 복습'], test: ['Mashq qilish', 'Practise', 'Тренироваться', '연습하기'],
    ex: ['Misollar', 'Examples', 'Примеры', '예문'], bad: ['Ko\'p uchraydigan xatolar', 'Common mistakes', 'Частые ошибки', '자주 하는 실수'], quiz: ['Testni boshlash', 'Start the quiz', 'Начать тест', '퀴즈 시작'], best: ['eng yaxshi', 'best', 'лучший', '최고'], unread: ['o\'qilmagan', 'not read', 'не прочитано', '안 읽음'],
    src: ['Qaysi so\'zlar', 'Which words', 'Какие слова', '단어 범위'], kindQ: ['Mashq turi', 'Question type', 'Тип вопросов', '문제 유형'], many: ['Savollar soni', 'How many', 'Сколько', '문제 수'], when: ['Javobni ko\'rsatish', 'Show answers', 'Показывать ответы', '정답 표시'],
    now: ['⚡ Darhol', '⚡ At once', '⚡ Сразу', '⚡ 바로'], end: ['🏁 Oxirida', '🏁 At the end', '🏁 В конце', '🏁 마지막에'],
    mix: ['Aralash', 'Mixed', 'Смешанный', '혼합'], en2: ['So\'z → ma\'no', 'Word → meaning', 'Слово → значение', '단어 → 뜻'], to2: ['Ma\'no → so\'z', 'Meaning → word', 'Значение → слово', '뜻 → 단어'], ls: ['Eshitib topish', 'Listening', 'На слух', '듣기'], gap: ['Bo\'sh joy', 'Fill the gap', 'Пропуск', '빈칸'], type: ['Yozish', 'Typing', 'Написать', '쓰기'],
    check: ['Tekshirish', 'Check', 'Проверить', '확인'], next: ['Keyingi', 'Next', 'Дальше', '다음'], prev: ['Oldingi', 'Previous', 'Назад', '이전'], finish: ['Yakunlash', 'Finish', 'Завершить', '끝내기'],
    result: ['Natija', 'Result', 'Результат', '결과'], again: ['Xatolar ustida ishlash', 'Work on mistakes', 'Работа над ошибками', '틀린 것 다시'], none: ['Hech narsa yo\'q', 'Nothing here', 'Пусто', '없음'], few: ['Mashq uchun kamida 4 ta so\'z kerak.', 'You need at least 4 words.', 'Нужно минимум 4 слова.', '단어가 4개 이상 필요합니다.'], noans: ['javobsiz', 'no answer', 'без ответа', '무응답'], great: ['Barakalla! Bugungi takror tugadi.', 'Well done! Today\'s review is finished.', 'Отлично! Повторение на сегодня закончено.', '잘했어요! 오늘 복습이 끝났습니다.']
  };
  const L4 = () => Object.keys(LANGS).indexOf(lang), x = (k, v) => { let s = T[k][L4()]; for (const n in v || {}) s = s.replace(`{${n}}`, v[n]); return s; };
  const MIN = 6e4, DAY = 864e5, dayKey = (d = Date.now()) => new Date(d).toLocaleDateString('sv');
  let base = null, host = null, view = { v: 'review' }, timer = 0, rev = 0;
  // p: progress per word, own: added words, g: grammar, d: days, set: settings. Every entry has m, the time it changed.
  let E = { p: {}, own: {}, g: {}, d: {}, set: { newN: 10, now: true, m: 0 } };
  try { E = { ...E, ...JSON.parse(store.get('en')) }; } catch {}

  // ---- saving: at once in this browser, a few seconds later in Drive
  function merge(a, b) {
    const out = { p: { ...a.p }, own: { ...a.own }, g: { ...a.g }, d: { ...a.d }, set: (b.set || {}).m > (a.set || {}).m ? b.set : a.set };
    for (const k of ['p', 'own', 'g']) for (const i in b[k] || {}) if (!out[k][i] || (b[k][i].m || 0) > (out[k][i].m || 0)) out[k][i] = b[k][i];
    for (const i in b.d || {}) { const o = out.d[i] || {}, n = b.d[i]; out.d[i] = { n: Math.max(o.n || 0, n.n || 0), ok: Math.max(o.ok || 0, n.ok || 0), nw: Math.max(o.nw || 0, n.nw || 0), q: Math.max(o.q || 0, n.q || 0), g: Math.max(o.g || 0, n.g || 0) }; }
    return out;
  }
  function save() {
    store.set('en', JSON.stringify(E));
    if (S.roles.english !== 'edit') return;
    clearTimeout(timer); timer = setTimeout(push, 4000);
  }
  function push() {
    clearTimeout(timer); timer = 0;
    const write = () => call('writeData', 'english', 'cards', E, rev);
    queue(() => write().catch(async e => {
      if (!String(e.message).includes('CONFLICT')) throw e;
      const got = await call('readData', 'english', 'cards');
      rev = got.rev; E = merge(E, got.data || {}); store.set('en', JSON.stringify(E));
      return write();
    })).then(n => { rev = n; }, e => say(explain(e)));
  }
  addEventListener('visibilitychange', () => { if (document.hidden && timer) push(); });
  async function begin() {
    const src = fetch(SHELL + '/ilmiy-kutubxona/english.json?t=' + Date.now()).then(r => { if (!r.ok) throw new Error('english.json ' + r.status); return r.json(); });
    call('readData', 'english', 'cards').then(got => {
      rev = got.rev;
      if (got.data) { E = merge(E, got.data); store.set('en', JSON.stringify(E)); if (base && ['review', 'words', 'grammar'].includes(view.v)) show(); }
    }, () => {});
    base = await src;
  }

  // ---- words
  const meaning = c => c.uz ? [c.uz, c.en, c.ru, c.ko][L4()] || c.uz : c.mean;
  const words = () => [...base.words.map(w => ({ id: w[0], w: w[1], pos: w[2], f: w[3], en: w[4], uz: w[5], ru: w[6], ko: w[7], ex: w[8], exu: w[9] })),
    ...Object.entries(E.own).filter(([, c]) => !c.del).map(([id, c]) => ({ ...c, id, f: c.f || 'mine' }))];
  const P = c => E.p[c.id] || {}, seen = c => (P(c).last || 0) > 0;
  const today = () => (E.d[dayKey()] ||= { n: 0, ok: 0, nw: 0, q: 0, g: 0 });
  const starFirst = l => [...l].sort((a, b) => !!P(b).star - !!P(a).star);
  function due(list = words()) {
    const old = starFirst(list.filter(c => seen(c) && P(c).due <= Date.now()));
    const fresh = list.filter(c => !seen(c)).slice(0, Math.max(0, E.set.newN - (today().nw || 0)));
    return { old, fresh, all: [...old, ...fresh] };
  }
  function schedule(c, g) {
    let { reps = 0, interval = 0, ease = 2.5, lapses = 0 } = c, wait;
    if (g === 0) { if (reps > 0) lapses++; reps = 0; interval = 0; ease = Math.max(1.3, ease - 0.2); wait = MIN; }
    else if (reps === 0) {
      if (g === 1) wait = 10 * MIN;
      else if (g === 2) { interval = 1; reps = 1; wait = DAY; }
      else { interval = 3; reps = 1; ease += 0.1; wait = 3 * DAY; }
    } else {
      if (g === 1) { interval = Math.max(1, interval * 1.2); ease = Math.max(1.3, ease - 0.15); }
      else if (g === 2) interval = Math.max(interval + 1, interval * ease);
      else { interval = Math.max(interval + 2, interval * ease * 1.3); ease += 0.15; }
      reps++; wait = interval * DAY;
    }
    if (c.star && interval > 3) { interval = 3; wait = 3 * DAY; }
    return { reps, interval, ease: Math.round(ease * 100) / 100, lapses, due: Date.now() + wait, last: Date.now(), wait };
  }
  function mark(c, g) {
    const d = today(), { wait, ...n } = schedule(P(c), g);
    if (!seen(c)) d.nw++;
    d.n++; if (g > 1) d.ok++;
    E.p[c.id] = { ...P(c), ...n, m: Date.now() }; save();
  }
  function star(c) { E.p[c.id] = { ...P(c), star: P(c).star ? 0 : Date.now(), m: Date.now() }; save(); }
  const starBtn = c => { const b = h('button', { className: 'star', ariaLabel: x('hard'), 'aria-pressed': String(!!P(c).star), onclick: e => { e.stopPropagation(); star(c); b.setAttribute('aria-pressed', String(!!P(c).star)); } }, '★'); return b; };
  let voice = null;
  const pickVoice = () => { const v = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(v => /^en/i.test(v.lang)); voice = v.find(v => /natural|google us|samantha/i.test(v.name)) || v.find(v => /en.US/i.test(v.lang)) || v[0] || null; };
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(s) { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); u.lang = 'en-US'; u.rate = 0.92; if (voice) u.voice = voice; speechSynthesis.speak(u); }
  const ear = s => h('button', { className: 'ear', ariaLabel: '🔊 ' + s, onclick: e => { e.stopPropagation(); speak(s); } }, '🔊');
  const rich = s => { const e = h('div', { className: 'rich' }); s.split('\n').forEach(l => { const p = h('p'); l.split(/(\*\*.+?\*\*|\*[^*]+?\*)/).forEach(z => p.append(/^\*\*/.test(z) ? h('b', {}, z.slice(2, -2)) : /^\*/.test(z) ? h('i', {}, z.slice(1, -1)) : z)); e.append(p); }); return e; };
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const go = v => { view = v; show(); scrollTo(0, 0); };
  const backBtn = v => h('button', { onclick: () => go(v) }, x('back'));

  // ---- screens
  function show() {
    if (!host || !host.isConnected) return;
    const top = { session: 'review', list: view.from === 'words' ? 'words' : 'review', topic: 'grammar', run: 'practice', result: 'practice' }[view.v] || view.v;
    host.replaceChildren(h('nav', { className: 'sub' }, ...['review', 'words', 'grammar', 'practice'].map(k => h('button', { 'aria-current': String(k === top), onclick: () => go({ v: k }) }, x(k)))),
      ...[SCREEN[view.v]()].flat().filter(Boolean));
  }
  const SCREEN = {
    review() {
      const d = due(), t0 = today(), gr = base.grammar.find(g => !(E.g[g.id] || {}).seen) || [...base.grammar].sort((a, b) => ((E.g[a.id] || {}).best || 0) - ((E.g[b.id] || {}).best || 0))[0];
      let streak = 0;
      for (let n = t0.n + t0.q + t0.g ? 0 : 1; ; n++) { const k = E.d[dayKey(Date.now() - n * DAY)]; if (!k || !(k.n + k.q + k.g)) break; streak++; }
      const row = (i, name, sub, done, act) => h('button', { className: 'plan' + (done ? ' done' : ''), onclick: act }, h('i', {}, done ? '✅' : i), h('span', {}, h('b', {}, name), h('small', {}, sub)), h('em', {}, '›'));
      const n = h('select', { onchange: e => { E.set = { ...E.set, newN: +e.target.value, m: Date.now() }; save(); show(); } }, ...[5, 10, 15, 20, 30].map(v => h('option', { value: v, selected: v === E.set.newN }, String(v))));
      const hard = words().filter(c => P(c).star || (P(c).lapses || 0) > 1);
      return [h('div', { className: 'stats' }, ...[[streak, 'streak'], [words().filter(c => (P(c).interval || 0) >= 7).length, 'known'], [t0.ok, 'right']].map(([v, k]) => h('div', {}, h('b', {}, String(v)), h('small', {}, x(k))))),
        h('h3', {}, x('plan')),
        row('🧠', x('pWords'), d.all.length ? x('dueN', { a: d.old.length, b: d.fresh.length }) : x('doneToday'), !d.all.length, () => d.all.length && go({ v: 'list', ids: d.all.map(c => c.id), name: x('pWords'), run: true })),
        row('📝', x('pGram'), t0.g ? x('doneToday') : gr.n, t0.g > 0, () => go({ v: 'topic', id: gr.id })),
        row('🎯', x('pPrac'), t0.q >= 10 ? x('doneToday') : `${t0.q}/10`, t0.q >= 10, () => go({ v: 'practice' })),
        hard.length ? row('⭐', x('hard'), String(hard.length), false, () => go({ v: 'list', ids: hard.map(c => c.id), name: x('hard') })) : null,
        h('label', { className: 'narrow' }, x('perDay'), n)];
    },
    words() {
      const all = words(), box = h('div', { className: 'shelves' }), list = h('div');
      const folder = (i, name, l) => { const k = l.filter(seen).length; return h('button', { className: 'shelf', onclick: () => go({ v: 'list', ids: l.map(c => c.id), name: i + ' ' + name, from: 'words' }) }, h('b', {}, i + ' ' + name), h('small', { className: 'mute' }, `${k}/${l.length}`), h('span', { className: 'bar2' }, h('i', { style: `width:${l.length ? k / l.length * 100 : 0}%` }))); };
      const mine = all.filter(c => c.f === 'mine'), hard = all.filter(c => P(c).star);
      box.append(...base.folders.map(f => folder(f.i, f.n[L4()], all.filter(c => c.f === f.id))), folder('✍️', x('mine'), mine), ...(hard.length ? [folder('⭐', x('hard'), hard)] : []));
      const q = h('input', { type: 'search', placeholder: x('find'), ariaLabel: x('find'), oninput: () => { const v = q.value.trim().toLowerCase(); box.hidden = !!v; list.replaceChildren(...(v ? all.filter(c => (c.w + ' ' + meaning(c)).toLowerCase().includes(v)).map(wordRow) : [])); } });
      return [h('div', { className: 'bar' }, q, S.roles.english === 'edit' && h('button', { className: 'primary', onclick: () => addWord() }, x('add'))), box, list];
    },
    list() {
      const ids = new Set(view.ids), l = starFirst(words().filter(c => ids.has(c.id)));
      return [h('div', { className: 'tools' }, backBtn({ v: view.from || 'review' }), h('button', { className: 'primary', disabled: !l.length, onclick: () => go({ v: 'session', q: (view.run ? l : shuffle(l)).map(c => c.id), i: 0, back: { ...view } }) }, '🃏 ' + (view.run ? x('start') : x('flash'))),
        h('button', { onclick: () => l.length < 4 ? say(x('few')) : go({ v: 'practice', ids: view.ids, name: view.name }) }, '🎯 ' + x('test'))),
        h('h3', {}, `${view.name} (${l.length})`), ...(l.length ? l.map(wordRow) : [h('p', { className: 'mute' }, x('none'))])];
    },
    session() {
      const c = words().find(w => w.id === view.q[view.i]);
      if (!c) { push(); return h('div', { className: 'panel done' }, h('p', {}, '🎉 ' + x('great')), h('button', { className: 'primary', onclick: () => go(view.back.run ? { v: 'review' } : view.back) }, 'OK')); }
      const wait = g => { const w = schedule(P(c), g).wait; return w < DAY ? Math.round(w / MIN) + ' ' + x('min') : Math.round(w / DAY) + ' ' + x('day'); };
      const rate = g => { mark(c, g); if (g === 0) view.q.splice(Math.min(view.i + 4, view.q.length), 0, c.id); view.i++; view.open = false; show(); };
      view.rate = rate;
      const card = h('div', { className: 'card' + (view.open ? ' open' : ''), tabIndex: 0, onclick: () => { if (!view.open) { view.open = true; show(); } } },
        h('div', { className: 'row' }, h('small', { className: 'mute' }, c.pos || ''), starBtn(c), ear(c.w)), h('h2', {}, c.w),
        view.open ? h('div', {}, h('p', { className: 'mean' }, meaning(c)), lang !== 'en' && c.en && h('p', { className: 'mute' }, c.en), c.ex && h('p', { className: 'exm' }, c.ex, ' ', ear(c.ex)), lang === 'uz' && c.exu && h('p', { className: 'mute' }, c.exu)) : h('p', { className: 'mute' }, x('tap')));
      return [h('div', { className: 'tools' }, backBtn(view.back), h('span', { className: 'mute' }, `${view.i + 1} / ${view.q.length}`)), card,
        view.open && h('div', { className: 'rate' }, ...[0, 1, 2, 3].map(g => h('button', { className: 'g' + g, onclick: () => rate(g) }, x('g' + g), h('small', {}, wait(g)))))];
    },
    grammar() {
      return base.grammar.map((g, n) => { const s = E.g[g.id] || {}; return h('button', { className: 'plan' + (s.best >= 80 ? ' done' : ''), onclick: () => go({ v: 'topic', id: g.id }) }, h('i', {}, s.best >= 80 ? '✅' : String(n + 1)), h('span', {}, h('b', {}, g.n), h('small', {}, [lang === 'uz' && g.u, s.best != null ? `${x('best')} ${s.best}%` : s.seen ? '' : x('unread')].filter(Boolean).join(' · '))), h('em', {}, '›')); });
    },
    topic() {
      const g = base.grammar.find(z => z.id === view.id), n = base.grammar.indexOf(g);
      if (!(E.g[g.id] || {}).seen) { E.g[g.id] = { ...E.g[g.id], seen: Date.now(), m: Date.now() }; save(); }
      const quiz = () => { run(shuffle(g.q).map(q => ({ q: q[0], a: q[1], o: shuffle(q.slice(1)), say: q[0].replace('___', q[1] === '–' ? '' : q[1]) })), { back: { v: 'topic', id: g.id }, gram: g.id }); };
      return [h('div', { className: 'tools' }, backBtn({ v: 'grammar' }), h('button', { className: 'primary', onclick: quiz }, '🎯 ' + x('quiz'))),
        h('div', { className: 'panel' }, h('h2', {}, g.n), lang === 'uz' && h('p', { className: 'mute' }, g.u), rich(lang === 'uz' ? g.xu : g.xe)),
        h('div', { className: 'panel' }, h('h3', {}, x('ex')), ...g.ex.map(e => h('p', { className: 'exm' }, e[0], ' ', ear(e[0]), lang === 'uz' && h('small', { className: 'mute' }, e[1])))),
        h('div', { className: 'panel' }, h('h3', {}, x('bad')), ...g.bad.map(b => h('p', {}, h('span', { className: 'no' }, '✗ ' + b[0]), h('span', { className: 'ok' }, '✓ ' + b[1])))),
        h('div', { className: 'tools' }, n > 0 && h('button', { onclick: () => go({ v: 'topic', id: base.grammar[n - 1].id }) }, '← ' + x('prev')), n < base.grammar.length - 1 && h('button', { onclick: () => go({ v: 'topic', id: base.grammar[n + 1].id }) }, x('next') + ' →'))];
    },
    practice() {
      const all = words(), pick = (opts, val) => h('select', {}, ...opts.map(([v, n]) => h('option', { value: v, selected: v === val }, n)));
      const src = pick([...(view.ids ? [['these', view.name]] : []), ['all', x('all')], ...(all.some(c => P(c).star) ? [['star', '⭐ ' + x('hard')]] : []), ...base.folders.map(f => [f.id, f.i + ' ' + f.n[L4()]]), ['mine', '✍️ ' + x('mine')]], view.ids ? 'these' : 'all');
      const kind = pick(['mix', 'en2', 'to2', 'gap', 'ls', 'type'].map(k => [k, x(k)]), 'mix'), many = pick([['10', '10'], ['20', '20'], ['40', '40']], '10'), when = pick([['now', x('now')], ['end', x('end')]], E.set.now ? 'now' : 'end');
      return [view.ids && h('div', { className: 'tools' }, backBtn({ v: 'words' })), h('div', { className: 'panel' }, ...[[src, 'src'], [kind, 'kindQ'], [many, 'many'], [when, 'when']].map(([e, k]) => h('label', {}, x(k), e)),
        h('div', { className: 'row' }, h('button', { className: 'primary', onclick: () => {
          const v = src.value, l = all.filter(c => v === 'all' || (v === 'these' ? view.ids.includes(c.id) : v === 'star' ? P(c).star : c.f === v));
          if (l.length < 4) return say(x('few'));
          if (E.set.now !== (when.value === 'now')) { E.set = { ...E.set, now: when.value === 'now', m: Date.now() }; save(); }
          run(make(l, kind.value, +many.value), { back: { v: 'practice' } });
        } }, x('start'))))];
    },
    run() {
      const r = view.r, q = r.q[r.i], given = r.got[r.i], shown = r.now && given != null, right = z => z.trim().toLowerCase() === q.a.toLowerCase();
      const answer = z => { if (shown) return; r.got[r.i] = z; if (r.now) { count(q, right(z)); if (q.say) speak(q.say); } show(); };
      const move = d => { r.i += d; show(); }, last = r.i === r.q.length - 1;
      let body;
      if (q.type) {
        const f = h('input', { value: given || '', disabled: shown, autocapitalize: 'none', autocomplete: 'off', spellcheck: false, ariaLabel: x('fw') });
        const ok = () => f.value.trim() && (answer(f.value), !r.now && !last && move(1));
        f.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); ok(); } };
        body = h('div', { className: 'bar' }, f, !shown && h('button', { className: 'primary', onclick: ok }, x('check'))); setTimeout(() => f.isConnected && !shown && f.focus(), 30);
      } else body = h('div', { className: 'opts' }, ...q.o.map((o, n) => h('button', { className: shown ? (right(o) ? 'yes' : o === given ? 'wrong' : '') : o === given ? 'sel' : '', onclick: () => answer(o) }, h('small', {}, String(n + 1)), o)));
      if (q.auto && !q.played) { q.played = true; speak(q.auto); }
      view.pick = n => !q.type && q.o[n] && answer(q.o[n]);
      view.next = () => { if (!r.now || shown) last ? finish() : move(1); };
      return [h('div', { className: 'tools' }, backBtn(r.o.back), h('span', { className: 'mute' }, `${r.i + 1} / ${r.q.length}`)), h('span', { className: 'bar2' }, h('i', { style: `width:${(r.i + (given != null)) / r.q.length * 100}%` })),
        h('div', { className: 'panel quiz' }, q.auto ? h('div', {}, h('button', { className: 'big-ear', ariaLabel: '🔊', onclick: () => speak(q.auto) }, '🔊')) : h('h2', {}, q.q), q.hint && h('p', { className: 'mute' }, q.hint), body,
          shown && h('p', { className: right(given) ? 'ok' : 'no' }, right(given) ? '✓' : '✗ ' + q.a, q.note ? ' — ' + q.note : '')),
        h('div', { className: 'tools' }, !r.now && r.i > 0 && h('button', { onclick: () => move(-1) }, '← ' + x('prev')), (!r.now || shown) && h('button', { className: 'primary', onclick: view.next }, last ? '🏁 ' + x('finish') : x('next') + ' →'))];
    },
    result() {
      const r = view.r, ok = r.q.filter((q, n) => good(r, n)).length, wrong = r.q.filter((q, n) => !good(r, n)), pct = Math.round(ok / r.q.length * 100);
      return [h('div', { className: 'panel done' }, h('h3', {}, x('result')), h('b', { className: 'pct' }, pct + '%'), h('p', {}, `${ok} / ${r.q.length}`), h('div', { className: 'row' }, wrong.length > 0 && h('button', { className: 'primary', onclick: () => run(shuffle(wrong).map(q => ({ ...q, played: false, o: q.o && shuffle(q.o) })), { ...r.o, drill: true }, true) }, x('again')), h('button', { onclick: () => go(r.o.back) }, x('back')))),
        ...r.q.map((q, n) => h('div', { className: 'ans ' + (good(r, n) ? 'ok' : 'no') }, h('b', {}, (good(r, n) ? '✓ ' : '✗ ') + (q.auto || q.q)), h('small', {}, good(r, n) ? q.a : `${r.got[n] == null ? x('noans') : r.got[n]} → ${q.a}`)))];
    }
  };
  const good = (r, n) => (r.got[n] || '').trim().toLowerCase() === r.q[n].a.toLowerCase();
  function count(q, ok) {
    const d = today(); d.q++; if (ok) d.ok++;
    if (q.c && !ok) { const p = P(q.c); E.p[q.c.id] = { ...p, lapses: (p.lapses || 0) + 1, ...(seen(q.c) ? { due: Date.now(), interval: Math.min(p.interval || 0, 1) } : {}), m: Date.now() }; }
    save();
  }
  function run(q, o, now) { view = { v: 'run', r: { q, o, i: 0, got: [], now: now || E.set.now } }; show(); scrollTo(0, 0); }
  function finish() {
    const r = view.r;
    if (!r.now) r.q.forEach((q, n) => count(q, good(r, n)));
    if (r.o.gram && !r.o.drill) { const pct = Math.round(r.q.filter((q, n) => good(r, n)).length / r.q.length * 100), g = E.g[r.o.gram] || {}; today().g++; E.g[r.o.gram] = { ...g, best: Math.max(g.best || 0, pct), m: Date.now() }; }
    save(); go({ v: 'result', r });
  }
  function make(l, kind, n) {
    const all = words(), kinds = ['en2', 'to2', 'gap', 'ls', 'type'];
    // A wrong option never shares a word of meaning with the right one, so only one answer fits.
    const other = (c, f) => { const mine = new Set(meaning(c).toLowerCase().split(/[,;]\s*/)); const ok = z => z.id !== c.id && f(z) !== f(c) && !meaning(z).toLowerCase().split(/[,;]\s*/).some(m => mine.has(m)); return [...shuffle(all.filter(z => ok(z) && z.pos === c.pos)), ...shuffle(all.filter(z => ok(z) && z.pos !== c.pos))].map(f).filter((v, i, a) => a.indexOf(v) === i).slice(0, 3); };
    return shuffle(l).slice(0, n).map((c, i) => {
      let k = kind === 'mix' ? kinds[i % 5] : kind;
      const at = (c.ex || '').toLowerCase().indexOf(c.w.toLowerCase());
      if (k === 'gap' && at < 0) k = 'to2';
      if (k === 'ls' && !window.speechSynthesis) k = 'en2';
      const W = z => z.w, base = { c, a: c.w, say: c.w, note: meaning(c) };
      if (k === 'en2') return { ...base, q: c.w, a: meaning(c), o: shuffle([meaning(c), ...other(c, meaning)]), note: '' };
      if (k === 'ls') return { ...base, q: c.w, auto: c.w, say: '', a: meaning(c), o: shuffle([meaning(c), ...other(c, meaning)]), note: c.w };
      if (k === 'type') return { ...base, q: meaning(c), hint: `${c.w[0]}${c.w.slice(1).replace(/[^\s-]/g, ' _')}`, type: true };
      if (k === 'gap') return { ...base, q: c.ex.slice(0, at) + '___' + c.ex.slice(at + c.w.length), hint: lang === 'uz' ? c.exu : '', o: shuffle([c.w, ...other(c, W)]), say: c.ex };
      return { ...base, q: meaning(c), o: shuffle([c.w, ...other(c, W)]) };
    });
  }
  const wordRow = c => h('div', { className: 'word' }, h('button', { onclick: () => card(c) }, h('b', {}, c.w), h('span', {}, meaning(c))), seen(c) && h('i', { title: x('known') }, (P(c).interval || 0) >= 7 ? '●●●' : (P(c).interval || 0) >= 1 ? '●●' : '●'), ear(c.w), starBtn(c));
  function card(c) {
    const d = h('dialog', { onclose: () => d.remove() }); let armed = false;
    d.append(h('h2', {}, c.w, ' ', ear(c.w)), h('p', { className: 'mute' }, c.pos || ''), h('p', { className: 'mean' }, meaning(c)), lang !== 'en' && c.en ? h('p', { className: 'mute' }, c.en) : '', c.ex ? h('p', { className: 'exm' }, c.ex, ' ', ear(c.ex)) : '', lang === 'uz' && c.exu ? h('p', { className: 'mute' }, c.exu) : '',
      h('div', { className: 'row' }, starBtn(c), E.own[c.id] && h('button', { onclick: () => { d.close(); addWord(c); } }, '✏️'), E.own[c.id] && h('button', { onclick: e => { if (!armed) { armed = true; e.target.textContent = t('sure'); return; } E.own[c.id] = { del: true, m: Date.now() }; save(); d.close(); show(); } }, t('del')), h('button', { onclick: () => d.close() }, t('close'))));
    document.body.append(d); d.showModal(); speak(c.w);
  }
  function addWord(c) {
    const d = h('dialog', { onclose: () => d.remove() }), w = h('input', { value: c ? c.w : '', autocapitalize: 'none' }), m = h('input', { value: c ? meaning(c) || '' : '' }), e = h('textarea', { rows: 2, value: c ? c.ex || '' : '' }), note = h('p', { className: 'mute' });
    const f = h('select', {}, h('option', { value: 'mine' }, '✍️ ' + x('mine')), ...base.folders.map(z => h('option', { value: z.id, selected: !!c && c.f === z.id }, z.i + ' ' + z.n[L4()])));
    let extra = c ? { pos: c.pos, en: c.en, exu: c.exu } : {};
    d.append(h('label', {}, x('fw'), w), S.v >= 5 && S.gemini ? h('div', { className: 'row' }, h('button', { onclick: async b => {
      if (!w.value.trim()) return;
      b.target.disabled = true; note.textContent = t('working');
      try { const g = await call('askWord', w.value.trim(), lang); m.value = g.mean; e.value = g.ex; extra = { pos: g.pos, en: g.en, exu: lang === 'uz' ? g.exm : '' }; note.textContent = ''; } catch (er) { note.textContent = explain(er); }
      b.target.disabled = false;
    } }, x('fill'))) : '', h('label', {}, x('fm'), m), h('label', {}, x('fx'), e), h('label', {}, x('ff'), f), note,
      h('div', { className: 'row' }, h('button', { className: 'primary', onclick: () => {
        const v = w.value.trim(), mean = m.value.trim();
        if (!v || !mean) return (v ? m : w).focus();
        if (words().some(z => z.w.toLowerCase() === v.toLowerCase() && (!c || z.id !== c.id))) { note.textContent = x('have'); return; }
        E.own[c ? c.id : 'o' + Date.now().toString(36)] = { w: v, mean, ex: e.value.trim(), f: f.value, ...extra, m: Date.now() }; save(); d.close(); show();
      } }, t('save')), h('button', { onclick: () => d.close() }, t('close'))));
    document.body.append(d); d.showModal(); if (!c) w.focus();
  }
  document.addEventListener('keydown', e => {
    if (!host || !host.isConnected || document.querySelector('dialog') || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    const n = +e.key;
    if (view.v === 'session' && (e.key === ' ' || e.key === 'Enter') && !view.open) { e.preventDefault(); view.open = true; show(); }
    else if (view.v === 'session' && view.open && n >= 1 && n <= 4) view.rate(n - 1);
    else if (view.v === 'run' && n >= 1) view.pick(n - 1);
    else if (view.v === 'run' && e.key === 'Enter') { e.preventDefault(); view.next(); }
  });
  return {
    async open(el) {
      host = el;
      if (!base) { el.append(h('p', { className: 'mute' }, t('loading'))); try { await begin(); } catch (e) { base = null; el.replaceChildren(h('p', {}, explain(e))); return; } }
      show();
    },
    home() { view = { v: 'review' }; }
  };
})();
