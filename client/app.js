const API = '/api';
const DISC = ['road', 'track', 'mtb', 'bmx'];
const T = {
  kz: {
    m_fed: 'Федерация', m_news: 'Жаңалықтар', m_partners: 'Серіктестер',
    m_disc: 'Дисциплина', m_cal: 'Күнтізбе', m_res: 'Нәтижелер', m_login: 'Кіру', m_cabinet: 'Кабинет', band: 'Әр жарыс — жаңа жол',
    cal_next: 'Жақын жарыс', cal_none: 'Бұл күні жарыс жоқ', cal_more: 'Толығырақ', cal_prev: 'Алдыңғы ай', cal_nextm: 'Келесі ай',
    hero1: 'Қазақстан велоспорты бір жерде', hero2: 'Жарысқа дайынсың ба?', open: 'ашу',
    disc_title: 'Велоспорт бағыттары', cal_title: 'Жарыс күнтізбесі', res_title: 'Нәтижелер',
    news_title: 'Соңғы жаңалықтар', partners_title: 'Демеушілер мен серіктестер', partner_role: 'Серіктес',
    partners_text: 'Демеуші болғыңыз келсе, бізге жазыңыз.',
    all: 'Барлығы', road: 'Шоссе', track: 'Трек', mtb: 'МТБ', bmx: 'BMX',
    d_road: 'Асфальт жолдағы ұзақ қашықтық гонкалары.', d_track: 'Жабық велотректегі жылдамдық пен тактика жарысы.',
    d_mtb: 'Тау, тас және тамырлы жолдардағы велоспорт.', d_bmx: 'Кедергілері бар қысқа трассадағы жарыстар мен трюктер.',
    choose: 'Жарысты таңдаңыз', place: 'Орын', athlete: 'Спортшы', region: 'Аймақ', time: 'Уақыт', points: 'Ұпай',
    empty_news: 'Жаңалықтар әзірге жоқ.', read_more: 'Толығырақ', read_less: 'Жасыру', empty_sec: 'Бұл бөлімде әзірге жазба жоқ.', empty_comp: 'Бұл бағытта жарыс жоқ.',
    empty_res: 'Бұл жарыстың нәтижесі әлі қосылмаған.', error: 'Деректер жүктелмеді. Сервер қосулы ма?',
    links: 'Сілтемелер', contacts: 'Байланыс',
  },
  ru: {
    m_fed: 'Федерация', m_news: 'Новости', m_partners: 'Партнёры',
    m_disc: 'Дисциплины', m_cal: 'Календарь', m_res: 'Результаты', m_login: 'Войти', m_cabinet: 'Кабинет', band: 'Каждый старт — новая дорога',
    cal_next: 'Ближайший старт', cal_none: 'В этот день стартов нет', cal_more: 'Подробнее', cal_prev: 'Предыдущий месяц', cal_nextm: 'Следующий месяц',
    hero1: 'Велоспорт Казахстана в одном месте', hero2: 'Готов к старту?', open: 'открыть',
    disc_title: 'Направления велоспорта', cal_title: 'Календарь стартов', res_title: 'Результаты',
    news_title: 'Последние новости', partners_title: 'Спонсоры и партнёры', partner_role: 'Партнёр',
    partners_text: 'Хотите стать спонсором? Напишите нам.',
    all: 'Все', road: 'Шоссе', track: 'Трек', mtb: 'МТБ', bmx: 'BMX',
    d_road: 'Многодневные и однодневные гонки по асфальту.', d_track: 'Гонки на скорость и тактику на крытом велотреке.',
    d_mtb: 'Велоспорт по горным, каменистым и корневым тропам.', d_bmx: 'Короткие гонки и трюки на трассе с препятствиями.',
    choose: 'Выберите старт', place: 'Место', athlete: 'Спортсмен', region: 'Регион', time: 'Время', points: 'Очки',
    empty_news: 'Новостей пока нет.', read_more: 'Подробнее', read_less: 'Свернуть', empty_sec: 'В этом разделе пока нет записей.', empty_comp: 'В этой дисциплине стартов нет.',
    empty_res: 'Результаты этого старта ещё не добавлены.', error: 'Не удалось загрузить данные. Запущен ли сервер?',
    links: 'Ссылки', contacts: 'Контакты',
  },
};
const S = { lang: localStorage.getItem('lang') || 'kz', disc: '', news: [], sections: [], posts: [], comps: [], results: [], error: false, signed: false, cal: null, sel: '' };
const $ = (id) => document.getElementById(id);
const t = (k) => T[S.lang][k];
const tr = (o) => (o && (o[S.lang] || o.kz)) || '';
const fmt = (d, o) => new Date(d).toLocaleDateString(S.lang === 'kz' ? 'kk-KZ' : 'ru-RU', { timeZone: 'UTC', ...o });

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}
async function api(path) {
  const r = await fetch(API + path);
  if (!r.ok) throw new Error(r.status);
  return r.json();
}

function renderDisc() {
  const grid = $('discGrid'), sub = $('subDisc');
  grid.replaceChildren();
  sub.replaceChildren();
  DISC.forEach((d) => {
    const pick = () => { S.disc = d; renderFilters(); renderComps(); $('menu').classList.remove('open'); };
    const a = el('a', 'disc');
    a.href = '#calendar';
    a.onclick = pick;
    a.append(el('h3', null, t(d)), el('p', null, t('d_' + d)));
    grid.append(a);
    const s = el('a', null, t(d));
    s.href = '#calendar';
    s.onclick = pick;
    sub.append(s);
  });
}

function renderFilters() {
  const box = $('filters');
  box.replaceChildren();
  ['', ...DISC].forEach((d) => {
    const b = el('button', 'chip', t(d || 'all'));
    b.type = 'button';
    b.setAttribute('aria-pressed', String(S.disc === d));
    b.onclick = () => { S.disc = d; renderFilters(); renderComps(); };
    box.append(b);
  });
}

function renderComps() {
  renderCalendar();
  const box = $('compList');
  box.replaceChildren();
  if (S.error) return box.append(el('p', 'note', t('error')));
  const list = S.comps.filter((c) => !S.disc || c.discipline === S.disc);
  if (!list.length) return box.append(el('p', 'note', t('empty_comp')));
  list.forEach((c) => {
    const row = el('article', 'row');
    const date = el('div', 'date');
    date.append(el('b', null, fmt(c.date, { day: 'numeric' })), el('span', 'muted', fmt(c.date, { month: 'short', year: 'numeric' })));
    const meta = el('p', 'meta');
    meta.append(el('span', 'tag', t(c.discipline)));
    if (c.location) meta.append(el('span', 'muted', c.location));
    const body = el('div');
    const h = el('h3');
    const link = el('a', null, tr(c.title));
    link.href = 'competition.html?id=' + c._id;
    h.append(link);
    body.append(h, meta);
    row.append(date, body);
    box.append(row);
  });
}

function renderSelect() {
  const sel = $('compSelect');
  const cur = sel.value;
  sel.replaceChildren();
  S.comps.slice().reverse().forEach((c) => {
    const o = el('option', null, `${tr(c.title)} (${fmt(c.date, { day: 'numeric', month: 'short', year: 'numeric' })})`);
    o.value = c._id;
    sel.append(o);
  });
  if (cur) sel.value = cur;
}

function renderResults() {
  const box = $('resTable');
  box.replaceChildren();
  if (S.error || !S.results) return box.append(el('p', 'note', t('error')));
  if (!S.results.length) return box.append(el('p', 'note', t('empty_res')));
  const head = el('tr');
  ['place', 'athlete', 'region', 'time', 'points'].forEach((k) => head.append(el('th', null, t(k))));
  const thead = el('thead');
  thead.append(head);
  const tbody = el('tbody');
  S.results.forEach((r) => {
    const row = el('tr');
    [r.place, r.athlete, r.region, r.time, r.points].forEach((v, i) => {
      row.append(el('td', i === 0 && r.place <= 3 ? 'podium' : '', v ?? ''));
    });
    tbody.append(row);
  });
  const table = el('table');
  table.append(thead, tbody);
  const wrap = el('div', 'scroll');
  wrap.append(table);
  box.append(wrap);
}

function renderNews() {
  const box = $('newsList');
  box.replaceChildren();
  if (S.error) return box.append(el('p', 'note', t('error')));
  if (!S.news.length) return box.append(el('p', 'note', t('empty_news')));
  S.news.slice(0, 3).forEach((n) => {
    const card = el('article', 'card');
    const thumb = el('div', 'thumb');
    if (n.imageUrl) thumb.style.backgroundImage = 'url("' + n.imageUrl.replace(/"/g, '%22') + '")';
    card.append(thumb, el('h3', null, tr(n.title)), el('time', 'muted', fmt(n.createdAt, { day: 'numeric', month: 'long', year: 'numeric' })));
    const txt = tr(n.body);
    if (txt) {
      const short = txt.length > 120 ? txt.slice(0, 120) + '…' : txt;
      const p = el('p');
      p.append(short);
      if (txt.length > 120) {
        // "Толығырақ" sits right after the dots and expands the card in place
        const b = el('button', 'readmore', t('read_more'));
        b.type = 'button';
        b.setAttribute('aria-expanded', 'false');
        b.onclick = () => {
          const open = b.getAttribute('aria-expanded') === 'false';
          b.setAttribute('aria-expanded', String(open));
          b.textContent = t(open ? 'read_less' : 'read_more');
          p.replaceChildren(open ? txt : short, ' ', b);
          p.classList.toggle('full', open);
        };
        p.append(' ', b);
      }
      card.append(p);
    }
    box.append(card);
  });
}

// custom sections made in the admin panel with the "+" button
function renderCustom() {
  const box = $('customSections'), sub = $('subFed');
  box.replaceChildren();
  sub.querySelectorAll('.cs').forEach((n) => n.remove());
  S.sections.forEach((sec, idx) => {
    const id = 'sec-' + sec._id;
    const link = el('a', 'cs', tr(sec.name));
    link.href = '#' + id;
    sub.append(link);
    const posts = S.posts.filter((p) => p.section === sec._id);
    const wrap = el('section', 'pad' + (idx % 2 ? '' : ' light'));
    wrap.id = id;
    wrap.append(el('h2', null, tr(sec.name)));
    const grid = el('div', 'grid3');
    posts.forEach((n) => {
      const card = el('article', 'card');
      const thumb = el('div', 'thumb');
      if (n.imageUrl) thumb.style.backgroundImage = 'url("' + n.imageUrl.replace(/"/g, '%22') + '")';
      else thumb.hidden = true;
      card.append(thumb, el('h3', null, tr(n.title)), el('time', 'muted', fmt(n.createdAt, { day: 'numeric', month: 'long', year: 'numeric' })));
      const txt = tr(n.body);
      if (txt) card.append(el('p', 'full', txt));
      grid.append(card);
    });
    wrap.append(posts.length ? grid : el('p', 'note', t('empty_sec')));
    box.append(wrap);
  });
}

async function loadResults() {
  const id = $('compSelect').value;
  if (S.error || !id) { S.results = []; return renderResults(); }
  try {
    S.results = await api('/results?competition=' + encodeURIComponent(id));
  } catch {
    S.results = null;
  }
  renderResults();
}

function applyStatic() {
  document.documentElement.lang = S.lang === 'kz' ? 'kk' : 'ru';
  document.querySelectorAll('[data-i18n]').forEach((n) => {
    const k = n.dataset.i18n;
    n.textContent = t(k === 'm_login' && S.signed ? 'm_cabinet' : k);
  });
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === S.lang)));
}

function renderAll() {
  renderDisc(); renderFilters(); renderComps(); renderSelect(); renderResults(); renderNews(); renderCustom(); renderPartners();
  reveal();
}

// language
document.querySelectorAll('[data-lang]').forEach((b) => {
  b.onclick = () => { S.lang = b.dataset.lang; localStorage.setItem('lang', S.lang); applyStatic(); renderAll(); };
});

// hero slider
const slides = [...document.querySelectorAll('.slide')];
const dots = [...document.querySelectorAll('.dots button')];
let cur = 0, timer;
function show(i) {
  cur = i;
  slides.forEach((s, k) => s.classList.toggle('on', k === i));
  dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
}
function auto() {
  clearInterval(timer);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => show((cur + 1) % slides.length), 6000);
}
dots.forEach((d, k) => { d.onclick = () => { show(k); auto(); }; });
show(0);
auto();

// header, mobile menu, back to top
function onScroll() {
  $('top').classList.toggle('solid', scrollY > 40);
  $('toTop').hidden = scrollY < 500;
  const max = document.documentElement.scrollHeight - innerHeight;
  $('progress').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--py', Math.round(scrollY * 0.25) + 'px');
  }
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
$('burger').onclick = () => {
  const open = $('menu').classList.toggle('open');
  $('burger').setAttribute('aria-expanded', String(open));
};
$('menu').addEventListener('click', (e) => { if (e.target.closest('a')) $('menu').classList.remove('open'); });
$('toTop').onclick = () => scrollTo({ top: 0 });

// scroll reveal: blocks fade and rise into place as they enter the screen
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 })
  : null;
function reveal() {
  if (REDUCED || !io) return;
  document.querySelectorAll('main h2, .row, .card, .disc, .leader, .logos div, .band p, .cal').forEach((n) => {
    if (n.dataset.r) return;
    n.dataset.r = '1';
    n.style.setProperty('--i', Math.min([...n.parentElement.children].indexOf(n), 6));
    n.classList.add('reveal');
    io.observe(n);
  });
}

// calendar: month grid, days with competitions are highlighted and clickable
const pad2 = (n) => String(n).padStart(2, '0');
const todayKey = () => { const n = new Date(); return `${n.getFullYear()}-${pad2(n.getMonth() + 1)}-${pad2(n.getDate())}`; };
function eventsByDay() {
  const map = {};
  S.comps.filter((c) => !S.disc || c.discipline === S.disc).forEach((c) => { (map[c.date.slice(0, 10)] ||= []).push(c); });
  return map;
}
function shiftMonth(dm) {
  const d = new Date(Date.UTC(S.cal.y, S.cal.m + dm, 1));
  S.cal = { y: d.getUTCFullYear(), m: d.getUTCMonth() };
  renderCalendar();
}
function renderCalendar() {
  const box = $('cal');
  box.replaceChildren();
  if (!S.cal) { const n = new Date(); S.cal = { y: n.getFullYear(), m: n.getMonth() }; }
  const { y, m } = S.cal, loc = S.lang === 'kz' ? 'kk-KZ' : 'ru-RU', ev = eventsByDay(), today = todayKey();
  const head = el('div', 'cal-head');
  const prev = el('button', null, '‹');
  prev.type = 'button';
  prev.setAttribute('aria-label', t('cal_prev'));
  prev.onclick = () => shiftMonth(-1);
  const next = el('button', null, '›');
  next.type = 'button';
  next.setAttribute('aria-label', t('cal_nextm'));
  next.onclick = () => shiftMonth(1);
  head.append(prev, el('b', null, new Date(Date.UTC(y, m, 1)).toLocaleDateString(loc, { month: 'long', year: 'numeric', timeZone: 'UTC' })), next);
  const grid = el('div', 'cal-grid');
  for (let i = 0; i < 7; i++) grid.append(el('span', 'wd', new Date(Date.UTC(2024, 0, 1 + i)).toLocaleDateString(loc, { weekday: 'short', timeZone: 'UTC' })));
  const offset = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7;
  for (let i = 0; i < offset; i++) grid.append(el('span'));
  const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  for (let d = 1; d <= days; d++) {
    const key = `${y}-${pad2(m + 1)}-${pad2(d)}`;
    const b = el('button', 'day' + (ev[key] ? ' has' : '') + (key === today ? ' today' : '') + (key === S.sel ? ' sel' : ''), String(d));
    b.type = 'button';
    if (ev[key]) b.onclick = () => { S.sel = key; renderCalendar(); };
    else b.disabled = true;
    grid.append(b);
  }
  box.append(head, grid);
  renderDayPanel();
}
function renderDayPanel() {
  const box = $('dayPanel');
  box.replaceChildren();
  const ev = eventsByDay();
  let list, upcoming = false;
  if (S.sel && ev[S.sel]) {
    list = ev[S.sel];
  } else {
    const k = Object.keys(ev).sort().find((x) => x >= todayKey());
    if (!k) return box.append(el('p', 'note', S.error ? t('error') : t('cal_none')));
    list = ev[k];
    upcoming = true;
  }
  if (upcoming) box.append(el('p', 'muted', t('cal_next')));
  list.forEach((c) => {
    const card = el('article', 'evt');
    const meta = el('p', 'meta');
    meta.append(el('span', 'tag', t(c.discipline)));
    if (c.location) meta.append(el('span', 'muted', c.location));
    const h = el('h3');
    const link = el('a', null, tr(c.title));
    link.href = 'competition.html?id=' + c._id;
    h.append(link);
    const more = el('a', 'more', t('cal_more'));
    more.href = link.href;
    card.append(el('span', 'pill', fmt(c.date, { day: 'numeric', month: 'long', year: 'numeric' })), h, meta, more);
    box.append(card);
  });
}

// partners: logo cards that slide on their own; dots show the position
const PARTNERS = [
  { name: 'Samruk-Kazyna', ig: 'samrukkazyna_official', logo: 'img/partners/samruk-kazyna.png' },
  { name: 'Allur', ig: 'allur.kz', logo: 'img/partners/allur.png' },
  { name: 'Sport Qory', ig: 'sportqory', logo: 'img/partners/sport-qory.png' },
  { name: 'Ulutau Group', ig: 'ulutau.group', logo: 'img/partners/ulutau.png' },
  { name: 'Tassay', ig: 'tassay.kz', logo: 'img/partners/tassay.png' },
];
const P_GAP = 24;
let pIdx = 0, pTimer;
function pStep() {
  const c = $('pTrack').children[0];
  return c ? c.getBoundingClientRect().width + P_GAP : 1;
}
function pMax() {
  const track = $('pTrack');
  const visible = Math.max(1, Math.round((track.clientWidth + P_GAP) / pStep()));
  return Math.max(0, PARTNERS.length - visible);
}
function markDot() {
  const dots = $('pDots'), n = pMax() + 1;
  if (dots.children.length !== n) {
    dots.replaceChildren();
    for (let i = 0; i < n; i++) {
      const d = el('button');
      d.type = 'button';
      d.setAttribute('aria-label', String(i + 1));
      d.onclick = () => { goPartner(i); autoPartners(); };
      dots.append(d);
    }
  }
  [...dots.children].forEach((d, i) => d.setAttribute('aria-current', String(i === pIdx)));
}
function goPartner(i) {
  pIdx = Math.min(Math.max(i, 0), pMax());
  $('pTrack').scrollTo({ left: pIdx * pStep(), behavior: REDUCED ? 'auto' : 'smooth' });
  markDot();
}
function autoPartners() {
  clearInterval(pTimer);
  if (REDUCED) return;
  pTimer = setInterval(() => goPartner(pIdx >= pMax() ? 0 : pIdx + 1), 3500);
}
function renderPartners() {
  const track = $('pTrack');
  track.replaceChildren();
  pIdx = 0;
  PARTNERS.forEach((p) => {
    const card = el('a', 'pcard');
    card.href = 'https://instagram.com/' + p.ig;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    const tile = el('div', 'plogo');
    const img = el('img');
    img.src = p.logo;
    img.alt = p.name;
    img.loading = 'lazy';
    img.onerror = () => img.replaceWith(el('span', 'pname', p.name)); // no logo file yet: show the name
    tile.append(img);
    card.append(tile, el('b', null, p.name), el('span', 'muted', t('partner_role')));
    track.append(card);
  });
  markDot();
}
$('pTrack').addEventListener('scroll', () => {
  pIdx = Math.min(pMax(), Math.round($('pTrack').scrollLeft / pStep()));
  markDot();
}, { passive: true });
['mouseenter', 'focusin', 'touchstart'].forEach((ev) => $('pTrack').addEventListener(ev, () => clearInterval(pTimer), { passive: true }));
['mouseleave', 'focusout', 'touchend'].forEach((ev) => $('pTrack').addEventListener(ev, autoPartners, { passive: true }));
addEventListener('resize', () => { markDot(); goPartner(pIdx); });

// header: "Кіру" becomes "Кабинет" when the visitor is signed in
async function checkSession() {
  const token = localStorage.getItem('token');
  if (!token) return;
  try {
    const r = await fetch(API + '/auth/me', { headers: { Authorization: 'Bearer ' + token } });
    if (r.ok) S.signed = true;
    else if (r.status === 401) localStorage.removeItem('token');
  } catch { /* server unreachable: keep the default label */ }
  applyStatic();
}

async function init() {
  applyStatic();
  checkSession();
  renderDisc(); renderFilters(); renderPartners(); autoPartners();
  try {
    [S.news, S.comps] = await Promise.all([api('/news'), api('/competitions')]);
  } catch {
    S.error = true;
  }
  try {
    [S.sections, S.posts] = await Promise.all([api('/sections'), api('/posts')]);
  } catch { /* custom sections are optional */ }
  renderComps(); renderNews(); renderCustom(); renderSelect();
  const past = S.comps.filter((c) => new Date(c.date) <= Date.now()).pop();
  if (past) $('compSelect').value = past._id;
  $('compSelect').onchange = loadResults;
  await loadResults();
  reveal();
}
init();
