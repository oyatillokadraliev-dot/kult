/* ============================================================
   КУЛЬТ — публичный сайт
   Данные (тренеры, расписание, абонементы, контакты) — из Firestore.
   Константы ниже — только запасные значения, если база пуста.
   ============================================================ */

const TELEGRAM_BOT_USERNAME = 'kult_astrakhan_bot'; // TODO: заменить на реальный username бота

/* Запасные значения (используются, если в Firestore нет документов) */
const DEFAULT_CONTACTS = {
  address: 'ул. Кремлёвская, 1, ЖК Кремлёвский, Астрахань',
  phone: '+7 (989) 794-94-11',
  phoneRaw: '79897949411',
  hours: 'Пн–Сб, с 9:00 до 20:00',
  instagram: 'https://www.instagram.com/fizkult_ast',
  vk: 'https://vk.ru/fizkult_ast_30',
  telegram: 'https://t.me/+79897949411',
  whatsapp: 'https://wa.me/79897949411',
};

const DEFAULT_ABONEMENTS = {
  single: { label: 'Разовое посещение', price: 700,  sessions: 1,  count: '1 занятие' },
  ab8:    { label: '8 тренировок',      price: 4300, sessions: 8,  count: 'в месяц' },
  ab12:   { label: '12 тренировок',     price: 4800, sessions: 12, count: 'в месяц' },
  ab16:   { label: '16 тренировок',     price: 6000, sessions: 16, count: 'в месяц' },
};

/* Описания тренировок (текст — не меняется админкой) */
const TRAININGS = {
  trx:         { name: 'TRX / Функциональный тренинг', tags: ['Функциональная', 'Все уровни', '55 мин'], what: 'Тренировка с подвесными петлями TRX. Вес собственного тела — для проработки всех мышечных групп.', includes: 'Разминка, основной блок на пресс, спину, ноги и руки, заминка и растяжка.', who: 'Подходит для всех уровней — нагрузка регулируется углом наклона тела.' },
  silovaya:    { name: 'Силовая', tags: ['Силовая', 'Начинающим', '55 мин'], what: 'Классическая силовая тренировка со штангой, гантелями и тренажёрами.', includes: 'Разминка, базовые упражнения: приседания, тяги, жимы, заминка.', who: 'Для всех, кто хочет стать сильнее и улучшить тонус мышц.' },
  crossfit:    { name: 'Crossfit', tags: ['Высокая интенсивность', 'Продвинутый', '55 мин'], what: 'Функциональные круговые тренировки высокой интенсивности.', includes: 'Разминка, WOD: гимнастика, тяжёлая атлетика, кардио, растяжка.', who: 'Рекомендуется при наличии базовой физической подготовки.' },
  shpagat:     { name: 'Шпагат / Растяжка', tags: ['Растяжка', 'Гибкость', '55 мин'], what: 'Специализированная тренировка для развития гибкости и освоения шпагата.', includes: 'Разогрев суставов, пассивная и активная растяжка, работа с тренером, релаксация.', who: 'Для всех — от новичков до тех, кто хочет улучшить растяжку.' },
  zdorovye:    { name: 'Женское здоровье + мобильность', tags: ['Здоровье', 'Мягкие практики', '55 мин'], what: 'Тренировки с учётом женской физиологии: тазовое дно, глубокие мышцы, гормональный баланс, подвижность суставов.', includes: 'Дыхательные практики, упражнения для тазового дна, мягкие силовые блоки, работа на мобильность, растяжка.', who: 'Для женщин любого возраста, особенно после родов.' },
  mama:        { name: 'Мама + Малыш', tags: ['Для мам', 'С детьми', '55 мин'], what: 'Тренировка для мамы, пока малыш рядом. Восстановление после родов.', includes: 'Упражнения с весом малыша, восстановительные упражнения, игры для ребёнка.', who: 'Для мам с детьми от 3 месяцев до 2 лет.' },
  spina:       { name: 'Здоровая спина', tags: ['Реабилитация', 'Спина', '55 мин'], what: 'Укрепление мышечного корсета и снятие напряжения со спины.', includes: 'Упражнения для глубоких мышц спины, растяжка, релаксация.', who: 'При болях в спине, сидячей работе, после беременности.' },
  silovayapro: { name: 'Силовая PRO', tags: ['Продвинутый', 'Силовая', '55 мин'], what: 'Продвинутая силовая программа с прогрессивной нагрузкой.', includes: 'Тяжёлые базовые движения, суперсеты, работа на гипертрофию.', who: 'Для женщин с опытом силовых тренировок от 6 месяцев.' },
  osanka:      { name: 'Здоровая спина + Растяжка', tags: ['Спина', 'Гибкость', '55 мин'], what: 'Комплексная тренировка для здоровья спины и развития гибкости.', includes: 'Укрепление спины и плечевого пояса, растяжка передней поверхности тела.', who: 'Для всех, кто хочет красиво держать спину и стать гибче.' },
};

const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const DAY_MAP = { 'Пн': 1, 'Вт': 2, 'Ср': 3, 'Чт': 4, 'Пт': 5, 'Сб': 6, 'Вс': 0 };
const DAY_LABEL_TO_KEY = { 'Пн': 'mon', 'Вт': 'tue', 'Ср': 'wed', 'Чт': 'thu', 'Пт': 'fri', 'Сб': 'sat' };
const GROUP_DAYS = { mwf: ['mon', 'wed', 'fri'], tts: ['tue', 'thu', 'sat'] };
const GROUP_DAYS_LABEL = { mwf: 'Пн, Ср, Пт', tts: 'Вт, Чт, Сб' };
/* ── STATE ───────────────────────────────────────── */
let user = JSON.parse(localStorage.getItem('xk_user') || 'null');
let bookings = [];
let pendingBook = null;
let activeTrainer = null;
let currentPage = 'home';

let TRAINERS_FROM_DB = {};
let SCHEDULE = {};            // { mon: [...], tue: [...], ... }
let ABONEMENTS = [];          // [{id,label,count,price,total}]
let CONTACTS = { ...DEFAULT_CONTACTS };

/* ── HELPERS ─────────────────────────────────────── */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));
const jsArg = (v) => esc(JSON.stringify(v));

const fmtPrice = (n) => Number(n).toLocaleString('ru-RU').replace(/,/g, ' ') + ' ₽';

const fb = () => window._fb;

/* Ждём готовности Firebase, возвращаем Firestore-инстанс */
function getDB() {
  return new Promise((resolve, reject) => {
    if (window._firebaseReady) return resolve(window._db);
    document.addEventListener('firebase-ready', () => resolve(window._db), { once: true });
    document.addEventListener('firebase-error', () => reject(window._firebaseError), { once: true });
  });
}

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 3200);
}

function closeOv(id) { document.getElementById(id).classList.remove('open'); }
function openOv(id) { document.getElementById(id).classList.add('open'); }

function setBtn(id, text, disabled) {
  const b = document.getElementById(id);
  if (!b) return;
  b.disabled = disabled;
  b.textContent = text;
}

/* ── FIRESTORE: ЧТЕНИЕ НАСТРОЕК ─────────────────── */

async function loadTrainersFromDB() {
  try {
    const db = await getDB();
    const snap = await db.collection('trainers').get();
    TRAINERS_FROM_DB = {};
    snap.docs.forEach((doc) => {
      const t = doc.data();
      TRAINERS_FROM_DB[doc.id] = {
        name: t.name || '',
        spec: t.spec || '',
        bio: t.bio || '',
        phone: t.phone || '',
        photoBase64: t.photoBase64 || null,
        schedule: Array.isArray(t.schedule) ? t.schedule : [],
        reviews: Array.isArray(t.reviews) ? t.reviews : [],
      };
    });
  } catch (e) {
    console.error('Ошибка загрузки тренеров:', e);
    TRAINERS_FROM_DB = {};
  }
}

/* Запасное расписание: используется, если коллекция schedule пуста.
   Только Пн / Ср / Пт, как на картинке с новым временем. */
const FALLBACK_SCHEDULE_MWF = [
  { time: '17:00', name: 'Силовая тренировка', trainer: 'Ксюша', key: 'silovaya' },
  { time: '18:15', name: 'TRX / Функциональный тренинг', trainer: 'Ксюша', key: 'trx' },
  { time: '19:30', name: 'CrossFit', trainer: 'Вика', key: 'crossfit' },
];

async function loadScheduleFromDB() {
  try {
    const db = await getDB();
    const snap = await db.collection('schedule').get();
    const byDay = { mon: [], tue: [], wed: [], thu: [], fri: [], sat: [] };

    snap.docs.forEach((doc) => {
      const s = doc.data();
      if (!s.time || !s.name) return;
      const days = GROUP_DAYS[s.group] || [];
      days.forEach((dayKey) => {
        byDay[dayKey].push({
          id: doc.id,
          time: s.time,
          name: s.name,
          trainer: s.trainer || '',
          key: s.key || null,
          group: s.group || '', 
        });
      });
    });
    // Если в базе пусто — показываем запасное расписание Пн/Ср/Пт
    if (snap.empty) {
      ['mon', 'wed', 'fri'].forEach((dayKey) => {
        byDay[dayKey] = FALLBACK_SCHEDULE_MWF.map((s) => ({ ...s, id: null }));
      });
    }

    Object.values(byDay).forEach((arr) => arr.sort((a, b) => a.time.localeCompare(b.time)));
    SCHEDULE = byDay;
  } catch (e) {
    console.error('Ошибка загрузки расписания:', e);
    SCHEDULE = { mon: [], tue: [], wed: [], thu: [], fri: [], sat: [] };
  }
}

async function loadAbonementsFromDB() {
  try {
    const db = await getDB();
    const snap = await db.collection('settings').doc('abonements').get();
    const data = snap.exists ? snap.data() : {};
    ABONEMENTS = Object.entries(DEFAULT_ABONEMENTS).map(([id, def]) => {
      const cur = data[id] || {};
      const price = Number(cur.price ?? def.price);
      const sessions = Number(cur.sessions ?? def.sessions);
      return {
        id,
        label: cur.label || def.label,
        count: def.count,
        price: fmtPrice(price),
        priceNum: price,
        total: sessions,
      };
    });
  } catch (e) {
    console.error('Ошибка загрузки абонементов:', e);
    ABONEMENTS = Object.entries(DEFAULT_ABONEMENTS).map(([id, def]) => ({
      id, label: def.label, count: def.count,
      price: fmtPrice(def.price), priceNum: def.price, total: def.sessions,
    }));
  }
}

async function loadContactsFromDB() {
  try {
    const db = await getDB();
    const snap = await db.collection('settings').doc('contacts').get();
    CONTACTS = { ...DEFAULT_CONTACTS, ...(snap.exists ? snap.data() : {}) };
  } catch (e) {
    console.error('Ошибка загрузки контактов:', e);
    CONTACTS = { ...DEFAULT_CONTACTS };
  }
}

/* ── FIRESTORE: ПОЛЬЗОВАТЕЛИ И ЗАПИСИ ──────────── */

async function dbGetUser(phone) {
  const d = await getDB();
  const snap = await fb().getDoc(fb().doc(d, 'users', phone));
  return snap.exists ? { id: snap.id, ...snap.data() } : null;
}

async function dbSaveUser(phone, data) {
  const d = await getDB();
  await fb().setDoc(fb().doc(d, 'users', phone), data, { merge: true });
}

async function dbGetBookings(phone) {
  const d = await getDB();
  const q = fb().query(fb().collection(d, 'bookings'), fb().where('phone', '==', phone));
  const snap = await fb().getDocs(q);
  return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

async function dbAddBooking(data) {
  const d = await getDB();
  const ref = await fb().addDoc(fb().collection(d, 'bookings'), { ...data, createdAt: fb().serverTimestamp() });
  return ref.id;
}

async function dbDeleteBooking(id) {
  const d = await getDB();
  await fb().deleteDoc(fb().doc(d, 'bookings', id));
}

async function dbUpdateBookingStatus(id, status) {
  const d = await getDB();
  await fb().updateDoc(fb().doc(d, 'bookings', id), { status });
}

async function dbGetTrainerBookings(trainerKey, trainerName) {
  const d = await getDB();
  const col = fb().collection(d, 'bookings');

  // Новые записи — по trainerKey
  const byKey = await fb().getDocs(fb().query(col, fb().where('trainerKey', '==', trainerKey)));

  // Старые записи — по имени тренера (без trainerKey)
  const byName = await fb().getDocs(fb().query(col, fb().where('trainer', '==', trainerName)));

  const map = new Map();
  byKey.docs.forEach((doc) => map.set(doc.id, { id: doc.id, ...doc.data() }));
  byName.docs.forEach((doc) => {
    if (!map.has(doc.id)) map.set(doc.id, { id: doc.id, ...doc.data() });
  });
  return [...map.values()];
}

async function dbGetReviews(trainerKey) {
  const d = await getDB();
  const q = fb().query(fb().collection(d, 'reviews'), fb().where('trainerKey', '==', trainerKey));
  const snap = await fb().getDocs(q);
  return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

async function dbAddReview(data) {
  const d = await getDB();
  await fb().addDoc(fb().collection(d, 'reviews'), { ...data, createdAt: fb().serverTimestamp() });
}

/* ── FIRESTORE: ПОСТОЯННЫЕ КЛИЕНТЫ (recurringAssignments) ──── */
/* Документ recurringAssignments: { phone, userName, slotId, slotName, time, group, daysLabel, trainerName, sessionsGenerated, active, createdAt } */
/*
   МОДЕЛЬ: при прикреплении клиента к слоту (делается в admin.html) сразу генерируется
   РОВНО sessionsLeft обычных документов в bookings (status: 'upcoming', source: 'recurring',
   recurringId: <id прикрепления>) — по одному на каждое оставшееся занятие абонемента,
   подряд по дням слота. Благодаря этому:
   - клиент видит свои постоянные тренировки в личном кабинете как обычные записи
     и может отменить конкретную дату (не всё прикрепление целиком);
   - тренер видит слот и клиента в нём даже до отметки посещения;
   - списание sessionsLeft происходит НЕ в момент создания этих записей, а только
     когда тренер отмечает «пришла» ИЛИ «не пришла» — любая отметка занимает
     зарезервированный слот (см. markAttendance ниже).
   Прикрепление ОДНОРАЗОВОЕ: когда у клиента заканчиваются сгенерированные тренировки
   и он покупает новый абонемент, админ заходит в раздел "Постоянные" и прикрепляет
   клиента заново — никакой автоматической "доливки" здесь больше нет (раньше была,
   она создавала записи на фиксированное число недель вперёд вне зависимости от
   абонемента, из-за чего клиенту нагенерировалось тренировок больше, чем у него
   реально осталось занятий — это и был баг с "лишними" тренировками в ЛК).
*/

async function dbGetRecurringForTrainer(trainerName) {
  const d = await getDB();
  const q = fb().query(fb().collection(d, 'recurringAssignments'), fb().where('trainerName', '==', trainerName));
  const snap = await fb().getDocs(q);
  return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })).filter((r) => r.active !== false);
}

/* Отмена ОДНОЙ даты постоянной тренировки клиентом из личного кабинета.
   В отличие от cancelBook() для обычной записи — НЕ возвращает занятие на sessionsLeft,
   потому что оно ещё не было списано (списание происходит только по факту отметки тренером).
   ВАЖНО: пишем cancelledAt (когда) и cancelledVia (откуда) — это не влияет на логику,
   но даёт возможность проверить происхождение отмены (увидеть точное время и канал
   в кабинете тренера), а не просто доверять статусу "cancelled_by_client" на слово. */
async function dbCancelRecurringBooking(bookingId) {
  const d = await getDB();
  await d.collection('bookings').doc(bookingId).set({
    status: 'cancelled_by_client',
    cancelledAt: new Date().toISOString(),
    cancelledVia: 'client_site',
  }, { merge: true });
}

/* ── INIT ────────────────────────────────────────── */
window.addEventListener('load', async () => {
  // Сначала подгружаем все данные из Firestore, потом рисуем страницу
  await Promise.all([
    loadTrainersFromDB(),
    loadScheduleFromDB(),
    loadAbonementsFromDB(),
    loadContactsFromDB(),
  ]);

  applyContactsToPage();
  renderNav();
  renderSchedule();
  renderTrainers();
  renderPrices();
  initSiteImages();

  window.addEventListener('scroll', () => {
    document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 10);
  });

  document.querySelectorAll('.overlay').forEach((o) =>
    o.addEventListener('click', (e) => { if (e.target === o) o.classList.remove('open'); })
  );

  if (user && !user.isTrainer) {
    try { bookings = await dbGetBookings(user.phone); } catch (e) { bookings = []; }
  }
});

/* ── КОНТАКТЫ НА СТРАНИЦЕ ────────────────────────── */
function applyContactsToPage() {
  const c = CONTACTS;
  const phoneDigits = String(c.phone || '').replace(/\D/g, '');

  const addr = document.getElementById('c-address');
  if (addr) addr.textContent = c.address;

  const phoneLink = document.getElementById('c-phone-link');
  if (phoneLink) {
    phoneLink.textContent = c.phone;
    phoneLink.href = 'tel:+' + phoneDigits;
  }

  const hours = document.getElementById('c-hours');
  if (hours) hours.textContent = c.hours;

  const socials = document.getElementById('socials-grid');
  if (socials) {
    const items = [
      { url: c.instagram, name: 'Instagram', bg: 'rgba(201,169,110,.2)', color: 'var(--gold)',
        icon: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="var(--gold)" stroke="none"/>' },
      { url: c.vk, name: 'ВКонтакте', bg: 'rgba(93,131,177,.2)', color: '#5d83b1',
        icon: '<ellipse cx="12" cy="12" rx="10" ry="10"/>' },
      { url: c.telegram, name: 'Telegram', bg: 'rgba(41,182,246,.15)', color: '#29b6f6',
        icon: '<path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/>' },
      { url: c.whatsapp, name: 'WhatsApp', bg: 'rgba(72,187,120,.15)', color: '#48bb78',
        icon: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>' },
    ].filter((i) => i.url);

    socials.innerHTML = items.map((i) => `
      <a href="${esc(i.url)}" target="_blank" rel="noopener noreferrer" class="social-btn">
        <div class="social-icon-wrap" style="background:${i.bg}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${i.color}" stroke-width="1.5">${i.icon}</svg>
        </div>
        <span class="social-btn-name">${i.name}</span>
      </a>`).join('');
  }

  // Schema.org — телефон и часы из базы
  const ld = document.getElementById('ld-json');
  if (ld) {
    try {
      const data = JSON.parse(ld.textContent);
      data.telephone = '+' + phoneDigits;
      data.openingHours = c.hours;
      data.sameAs = [c.instagram, c.vk].filter(Boolean);
      ld.textContent = JSON.stringify(data);
    } catch (e) { /* ignore */ }
  }
}

/* ── IMAGES ──────────────────────────────────────── */
function initSiteImages() {
  const navLogo = document.getElementById('nav-logo-img');
  if (navLogo) navLogo.src = 'images/logo-dark.png';

  const heroBg = document.getElementById('hero-bg-photo');
  const isMobile = window.innerWidth <= 680;
  if (heroBg) {
    const src = isMobile ? 'images/hero-mobile.jpg' : 'images/hero-collage.jpg';
    heroBg.style.backgroundImage = `url('${src}')`;
    if (isMobile) heroBg.classList.add('mobile-contain');
    requestAnimationFrame(() => heroBg.classList.add('loaded'));
  }

  ['lk-bg-photo', 'tc-bg-photo'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.backgroundImage = "url('images/equipment.jpg')";
    requestAnimationFrame(() => el.classList.add('loaded'));
  });
}

/* ── NAV / AUTH UI ───────────────────────────────── */
function renderNav() {
  const el = document.getElementById('nav-auth');
  const mm = document.getElementById('mm-auth-section');
  const adminLink = document.getElementById('admin-link');

  if (user) {
    const first = esc(user.name.split(' ')[0]);
    const pg = user.isTrainer ? 'tc' : 'lk';
    el.innerHTML = `
      <button class="btn-outline" onclick="showPage('${pg}')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right:6px;vertical-align:middle"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>${first}
      </button>
      <button class="btn-primary" onclick="doLogout()">Выйти</button>`;
    mm.innerHTML = `
      <div class="mm-section-label">Личный кабинет</div>
      <button onclick="showPage('${pg}');closeMenu()">Мой профиль</button>
      <button onclick="doLogout();closeMenu()">Выйти</button>`;
    // Ссылка на админку — только для администратора (проверка на сервере — в правилах Firestore)
    if (adminLink) adminLink.style.display = user.isAdmin ? 'inline' : 'none';
  } else {
    el.innerHTML = `
      <button class="btn-outline" onclick="openAuth('login')">Войти</button>
      <button class="btn-primary" onclick="openAuth('register')">Записаться</button>`;
    mm.innerHTML = `
      <button onclick="openAuth('login');closeMenu()">Войти</button>
      <button onclick="openAuth('register');closeMenu()">Записаться</button>`;
    if (adminLink) adminLink.style.display = 'none';
  }
}

function navTo(id) {
  const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  if (currentPage !== 'home') { showPage('home'); setTimeout(scroll, 80); }
  else scroll();
}
function backToSchedule() { showPage('home'); setTimeout(() => navTo('schedule'), 60); }
function backToTrainers() { showPage('home'); setTimeout(() => navTo('trainers'), 60); }
function toggleMenu() { document.getElementById('mobile-menu').classList.toggle('open'); }
function closeMenu() { document.getElementById('mobile-menu').classList.remove('open'); }

/* ── PAGES ───────────────────────────────────────── */
async function showPage(p) {
  ['home-page', 'trainer-page', 'lk-page', 'tc-page'].forEach((id) => {
    document.getElementById(id).style.display = 'none';
  });
  currentPage = p;
  const map = { home: 'home-page', trainer: 'trainer-page', lk: 'lk-page', tc: 'tc-page' };
  document.getElementById(map[p]).style.display = 'block';

  if (p === 'lk') {
    if (user && !user.isTrainer) {
      try {
        const fresh = await dbGetUser(user.phone);
        if (fresh) user = { ...user, ...fresh };
        bookings = await dbGetBookings(user.phone);
      } catch (e) { console.error(e); }
    }
    renderLK();
  }
  if (p === 'tc') renderTC();
  window.scrollTo(0, 0);
}

/* ── PHONE ───────────────────────────────────────── */
function formatPhone(input) {
  let v = input.value.replace(/\D/g, '');
  if (v.startsWith('7') || v.startsWith('8')) v = v.slice(1);
  v = v.slice(0, 10);
  let out = '';
  if (v.length > 0) out = '(' + v.slice(0, 3);
  if (v.length >= 4) out += ') ' + v.slice(3, 6);
  if (v.length >= 7) out += '-' + v.slice(6, 8);
  if (v.length >= 9) out += '-' + v.slice(8, 10);
  input.value = out;
}
/* Единая нормализация: всегда 11 цифр, начинается с 7 */
function normalizePhone(raw) {
  let d = String(raw || '').replace(/\D/g, '');
  if (d.length === 10) d = '7' + d;
  if (d.length === 11 && d.startsWith('8')) d = '7' + d.slice(1);
  return d;
}
function getRawPhone(val) { return normalizePhone(val); }

/* ── SCHEDULE ────────────────────────────────────── */
function renderSchedule() {
  DAY_KEYS.forEach((day) => {
    const el = document.getElementById('sched-' + day);
    if (!el) return;
    const items = SCHEDULE[day] || [];
    el.innerHTML = items.length
      ? items.map((s) => `
            <div class="sched-card" onclick="openTraining(${jsArg(s.key || '')}, ${jsArg(s.name)}, ${jsArg(s.trainer)}, ${jsArg(s.time)}, ${jsArg(day)})">
          <span class="sched-time">${esc(s.time)}</span>
          <div>
            <div class="sched-info-name">${esc(s.name)}</div>
            <div class="sched-info-trainer">${esc(s.trainer)}</div>
          </div>
          <button class="sched-book-btn">Записаться</button>
        </div>`).join('')
      : '<div style="color:var(--ink-muted);padding:16px">На этот день тренировок пока нет</div>';
  });
}

function switchDay(day, btn) {
  document.querySelectorAll('.day-tab').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.sched-grid').forEach((g) => g.classList.remove('active'));
  document.getElementById('sched-' + day)?.classList.add('active');
}

/* ── PRICES ──────────────────────────────────────── */
function renderPrices() {
  const grid = document.getElementById('prices-grid');
  if (!grid) return;
  grid.innerHTML = ABONEMENTS.map((a) => {
    const perSession = a.total > 1 ? Math.round(a.priceNum / a.total) : null;
    const featured = a.id === 'ab12';
    return `
      <div class="price-card${featured ? ' featured' : ''}">
        ${featured ? '<div class="price-tag-popular">Популярный</div>' : ''}
        <div class="price-sessions">${esc(a.label)}</div>
        <div class="price-amount">${esc(a.price)}</div>
        <div class="price-per">${perSession ? fmtPrice(perSession) + ' за занятие' : 'одно занятие'}</div>
      </div>`;
  }).join('');
}

/* ── TRAINERS ────────────────────────────────────── */
function renderTrainers() {
  const grid = document.getElementById('trainers-grid');
  const entries = Object.entries(TRAINERS_FROM_DB);
  if (!entries.length) {
    grid.innerHTML = '<div style="color:var(--ink-muted);padding:24px">Тренеры не добавлены</div>';
    return;
  }
  grid.innerHTML = entries.map(([k, t]) => `
    <div class="trainer-card" onclick="openTrainerPage('${esc(k)}')">
      <div class="trainer-photo-wrap">
        ${t.photoBase64
          ? `<img src="${esc(t.photoBase64)}" alt="${esc(t.name)}" style="width:100%;height:100%;object-fit:cover;display:block">`
          : `<div class="trainer-photo-placeholder">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="1">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </div>`}
      </div>
      <div class="trainer-card-info">
        <div class="trainer-card-name">${esc(t.name)}</div>
        <div class="trainer-card-spec">${esc(t.spec)}</div>
      </div>
    </div>`).join('');
}

async function openTrainerPage(key) {
  activeTrainer = key;
  const t = TRAINERS_FROM_DB[key];
  if (!t) return;

  document.getElementById('tp-name').textContent = t.name;
  document.getElementById('tp-spec').textContent = t.spec;

  document.getElementById('tp-avatar').innerHTML = t.photoBase64
    ? `<img src="${esc(t.photoBase64)}" alt="${esc(t.name)}" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius)">`
    : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width=".8">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
        </svg></div>`;

  document.getElementById('tp-bio').innerHTML = esc(t.bio)
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((p) => `<p style="margin-bottom:16px">${p}</p>`)
    .join('');

// ВАЖНО: берём расписание тренера из актуальной коллекции `schedule`
// (то же самое, что рисуется на вкладке "Расписание" и редактируется в админке),
// а НЕ из устаревшего поля trainer.schedule, которое не поддерживается в актуальной
// версии сайта и может быть пустым/рассинхронизированным — именно это было причиной
// того, что "дни" терялись (days: "") и дата тренировки не вычислялась (trainingDate: null).
const trainerSlots = [];
DAY_KEYS.forEach((dayKey) => {
  (SCHEDULE[dayKey] || []).forEach((s) => {
    if (s.trainer !== t.name) return;
    trainerSlots.push({ ...s, dayKey });
  });
});
// Группируем одинаковые тренировки (одно и то же время+название), объединяя дни в одну строку,
// чтобы не показывать Пн/Ср/Пт тремя отдельными одинаковыми строками.
const slotGroups = {};
trainerSlots.forEach((s) => {
  const gKey = `${s.time}|${s.name}`;
  if (!slotGroups[gKey]) slotGroups[gKey] = { time: s.time, name: s.name, dayKeys: [] };
  slotGroups[gKey].dayKeys.push(s.dayKey);
});
const trainerSchedule = Object.values(slotGroups)
  .map((g) => ({
    time: g.time,
    name: g.name,
    days: g.dayKeys.map((dk) => DAY_KEY_TO_LABEL[dk]).join(', '),
  }))
  .sort((a, b) => a.time.localeCompare(b.time));

document.getElementById('tp-sched').innerHTML = trainerSchedule.map((s) => `
  <div class="tsched-item">
    <span class="tsched-time">${esc(s.time)}</span>
    <span class="tsched-name">${esc(s.name)}</span>
    <span class="tsched-days">${esc(s.days)}</span>
    <button class="tsched-btn" onclick="openBookingModal(${jsArg(s.name)}, ${jsArg(t.name)}, ${jsArg(s.time)}, ${jsArg(s.days)})">Записаться</button>
  </div>`).join('') || '<div style="color:var(--ink-muted)">Расписание не добавлено</div>';

  document.getElementById('tp-reviews').innerHTML = '<div class="lk-empty-state" style="padding:20px">Загружаем отзывы...</div>';
  showPage('trainer');

  try {
    const fbReviews = await dbGetReviews(key);
    const allR = [...(t.reviews || []), ...fbReviews];
    document.getElementById('tp-reviews').innerHTML = allR.length
      ? allR.map((r) => `
          <div class="review-card">
            <div class="review-author">${esc(r.author)}</div>
            <div class="review-body">${esc(r.text)}</div>
          </div>`).join('')
      : '<div class="lk-empty-state">Пока нет отзывов. Будьте первыми!</div>';
  } catch (e) {
    document.getElementById('tp-reviews').innerHTML = '<div class="lk-empty-state">Не удалось загрузить отзывы.</div>';
  }
}

/* ── TRAINING MODAL ──────────────────────────────── */
const DAY_KEY_TO_LABEL = { mon: 'Пн', tue: 'Вт', wed: 'Ср', thu: 'Чт', fri: 'Пт', sat: 'Сб' };

function openTraining(key, name, trainer, time, day) {
  const t = (key && TRAININGS[key]) || Object.values(TRAININGS).find((x) => x.name === name) || { name, tags: [], what: '', includes: '', who: '' };

  // Теперь days — это ОДИН конкретный день, а не весь список "Пн, Ср, Пт"
  const days = DAY_KEY_TO_LABEL[day] || '';

  document.getElementById('training-content').innerHTML = `
    <h2 class="modal-title">${esc(t.name)}</h2>
    <div class="training-tags">${(t.tags || []).map((tg) => `<span class="t-tag">${esc(tg)}</span>`).join('')}</div>
    ${t.what ? `<div class="t-block"><h4>Что это</h4><p>${esc(t.what)}</p></div>` : ''}
    ${t.includes ? `<div class="t-block"><h4>Что входит</h4><p>${esc(t.includes)}</p></div>` : ''}
    ${t.who ? `<div class="t-block"><h4>Для кого</h4><p>${esc(t.who)}</p></div>` : ''}
    <div class="t-block"><h4>Тренер</h4><p>${esc(trainer)}</p></div>
    <button class="form-submit" style="margin-top:20px" onclick="closeOv('ov-training');openBookingModal(${jsArg(name)}, ${jsArg(trainer)}, ${jsArg(time)}, ${jsArg(days)})">Записаться</button>`;
  openOv('ov-training');
}

/* ── DATES ───────────────────────────────────────── */
function nextDateForDays(daysStr, timeStr) {
  if (!daysStr) return null;
  const targetDows = daysStr.split(',').map((s) => DAY_MAP[s.trim()]).filter((d) => d !== undefined);
  if (!targetDows.length) return null;
  const now = new Date();
  const [hh, mm] = (timeStr || '00:00').split(':').map(Number);
  for (let i = 0; i < 14; i++) {
    const cand = new Date(now);
    cand.setDate(now.getDate() + i);
    cand.setHours(hh, mm, 0, 0);
    if (targetDows.includes(cand.getDay()) && cand > now) return cand.toISOString();
  }
  return null;
}

function formatDateShort(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  const months = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  return `${d.getDate()} ${months[d.getMonth()]}`;
}
function fmtWeekday(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  const days = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  return days[d.getDay()];
}
/* "22 окт, 14:32" — для аудита: показывает точный момент, когда произошло событие
   (например, отмена клиентом), чтобы это можно было проверить, а не просто поверить
   статусу на слово. */
function fmtDateTimeShort(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${formatDateShort(iso)}, ${hh}:${mm}`;
}

/* ── BOOKING ─────────────────────────────────────── */
function openBookingModal(name, trainer, time, days) {
  if (!user) { openAuth('login'); return; }
  pendingBook = { name, trainer, time, days };
  const t = Object.values(TRAININGS).find((x) => x.name === name);
  const tName = t ? t.name : name;
  const nextDate = nextDateForDays(days, time);
  document.getElementById('bk-title').textContent = tName;
  document.getElementById('bk-sub').textContent =
    `Тренер: ${trainer}${time ? ' · ' + time : ''}` +
    (nextDate ? ' · Ближайшая: ' + formatDateShort(nextDate) : (days ? ' · ' + days : ''));
  openOv('ov-booking');
}

let bookInFlight = false; // защита от двойного/тройного клика по "Подтвердить запись"

async function confirmBook() {
  // ПЕРВАЯ строка функции — синхронная проверка-и-установка флага, ДО любых await
  // и ДО setBtn(). Это исключает ситуацию, когда два быстрых клика успевают оба пройти
  // проверки до того, как кнопка реально задизейблится (именно так ранее создавались
  // дубликаты записей на одну и ту же тренировку).
  if (bookInFlight) return;
  bookInFlight = true;

  if (!pendingBook) { bookInFlight = false; return; }
  if (!user) { toast('Войдите, чтобы записаться'); bookInFlight = false; return; }

  if (!user.abonement) {
    toast('Сначала выберите абонемент в личном кабинете');
    bookInFlight = false;
    return;
  }

  const left = user.sessionsLeft;
  if (left !== null && left !== undefined && left <= 0) {
    toast('Занятия по абонементу закончились. Обратитесь к администратору.');
    bookInFlight = false;
    return;
  }

  // nextDate вычисляем один раз здесь — она нужна и для bookingData, и для toast ниже
  const nextDate = nextDateForDays(pendingBook.days, pendingBook.time);
  if (!nextDate) {
    // Если дата не вычислилась (например, дни расписания не распознаны) — лучше
    // прервать запись и показать понятную ошибку, чем создавать "битую" бронь без даты,
    // которую тренер потом не увидит в своём кабинете.
    toast('Не удалось определить дату тренировки. Обратитесь к администратору.');
    bookInFlight = false;
    return;
  }

  const trainerKey = Object.keys(TRAINERS_FROM_DB).find(
    (k) => TRAINERS_FROM_DB[k].name === pendingBook.trainer
  ) || null;

  const bookingData = {
    ...pendingBook,
    trainerKey,
    phone: user.phone,
    userName: user.name,
    status: 'upcoming',
    trainingDate: nextDate,
  };

  setBtn('btn-confirm-book', 'Записываем...', true);
  try {
    const db = await getDB();
    const userRef = db.collection('users').doc(user.phone);
    const bookRef = db.collection('bookings').doc();

    await db.runTransaction(async (tx) => {
      const userSnap = await tx.get(userRef);
      if (!userSnap.exists) throw new Error('no_user');

      const currentLeft = userSnap.data().sessionsLeft;
      if (currentLeft !== null && currentLeft !== undefined && currentLeft <= 0) {
        throw new Error('no_sessions');
      }

      // Серверная защита от дублей: если на этот же слот (телефон+название+время+дата)
      // уже есть активная ("upcoming") запись — не создаём вторую. Это подстраховка
      // на случай двух вкладок/устройств или сетевых ретраев, не зависящая от UI-флага выше.
      // ФИКС: раньше здесь запрос собирался в "модульном" стиле Firebase SDK
      // (fb().query/fb().collection/fb().where) и передавался в tx.get() той же
      // транзакции, которая вся остальная — "compat"-стиля (db.collection().doc()).
      // Смешивать два стиля SDK внутри одной транзакции нельзя — Firestore бросал
      // внутреннюю ошибку несовпадения типов ("Expected type 'Vd', but it was: a
      // custom Pd object"), и запись вообще не создавалась. Теперь запрос собран
      // в том же compat-стиле, что и весь остальной confirmBook().
      const dupQuery = await tx.get(
        db.collection('bookings')
          .where('phone', '==', user.phone)
          .where('name', '==', bookingData.name)
          .where('time', '==', bookingData.time)
          .where('trainingDate', '==', bookingData.trainingDate)
          .where('status', '==', 'upcoming')
      );
      if (!dupQuery.empty) throw new Error('duplicate_booking');

      tx.set(bookRef, { ...bookingData, createdAt: firebase.firestore.FieldValue.serverTimestamp() });

      if (currentLeft !== null && currentLeft !== undefined) {
        tx.update(userRef, { sessionsLeft: currentLeft - 1 });
      }
    });

    const newLeft = (left !== null && left !== undefined) ? left - 1 : null;
    user.sessionsLeft = newLeft;
    save();

    bookings.push({ ...bookingData, id: bookRef.id });
    closeOv('ov-booking');
    toast(newLeft !== null
      ? `Вы записаны! Осталось занятий: ${newLeft}`
      : 'Вы записаны! Напоминание придёт в Telegram');
  } catch (e) {
    const msg = {
      no_user: 'Пользователь не найден',
      no_sessions: 'Занятия по абонементу закончились. Обратитесь к администратору.',
      duplicate_booking: 'Вы уже записаны на эту тренировку',
    }[e.message];
    if (msg) toast(msg);
    else {
      console.error(e);
      toast('Не удалось записаться: ' + (e.message || ''));
    }
  } finally {
    setBtn('btn-confirm-book', 'Подтвердить запись', false);
    pendingBook = null;
    bookInFlight = false;
  }
}

/* ── REVIEWS ─────────────────────────────────────── */
function openReviewModal() {
  if (!user) { openAuth('login'); return; }
  const t = TRAINERS_FROM_DB[activeTrainer];
  document.getElementById('rv-sub').textContent = `Отзыв о тренере ${t ? t.name : ''}`;
  document.getElementById('rv-text').value = '';
  openOv('ov-review');
}

async function submitReview() {
  if (!user) { toast('Войдите, чтобы оставить отзыв'); return; }
  const text = document.getElementById('rv-text').value.trim();
  if (!text) { toast('Напишите отзыв'); return; }

  setBtn('btn-review', 'Отправляем...', true);
  try {
    const author = user.name.split(' ').slice(0, 2).join(' ');
    await dbAddReview({ trainerKey: activeTrainer, author, text, phone: user.phone });
    closeOv('ov-review');
    toast('Спасибо за отзыв!');
    openTrainerPage(activeTrainer);
  } catch (e) {
    console.error(e);
    toast('Не удалось отправить отзыв');
  } finally {
    setBtn('btn-review', 'Отправить', false);
  }
}

/* ── AUTH ────────────────────────────────────────── */
function openAuth(view) { switchAuth(view); openOv('ov-auth'); }
function switchAuth(v) {
  document.getElementById('auth-login').style.display = v === 'login' ? 'block' : 'none';
  document.getElementById('auth-register').style.display = v === 'register' ? 'block' : 'none';
}

async function doLogin() {
  const phone = getRawPhone(document.getElementById('li-phone').value);
  if (phone.length !== 11) { toast('Введите номер телефона'); return; }

  setBtn('btn-login', 'Загрузка...', true);
  try {
    // 1. Тренер?
    await loadTrainersFromDB();
    const trainerEntry = Object.entries(TRAINERS_FROM_DB).find(([, t]) => normalizePhone(t.phone) === phone);
    if (trainerEntry) {
      const [trainerKey, trainerData] = trainerEntry;
      user = { name: trainerData.name, phone, isTrainer: true, trainerKey };
      save();
      closeOv('ov-auth');
      renderNav();
      showPage('tc');
      return;
    }

    // 2. Клиент?
    const found = await dbGetUser(phone);
    if (!found) {
      toast('Пользователь не найден. Зарегистрируйтесь.');
      return;
    }
    user = { ...found, phone };
    bookings = await dbGetBookings(phone);
    save();
    closeOv('ov-auth');
    renderNav();
    showPage('lk');
  } catch (e) {
    console.error(e);
    toast('Ошибка входа. Проверьте соединение.');
  } finally {
    setBtn('btn-login', 'Войти', false);
  }
}

async function doRegister() {
  const name = document.getElementById('rg-name').value.trim();
  const phone = getRawPhone(document.getElementById('rg-phone').value);
  if (!name || phone.length !== 11) { toast('Заполните все поля'); return; }

  setBtn('btn-register', 'Создаём...', true);
  try {
    const existing = await dbGetUser(phone);
    if (existing) { toast('Этот номер уже зарегистрирован'); return; }

    const userData = { name, phone, isTrainer: false, abonement: null, createdAt: new Date().toISOString() };
    await dbSaveUser(phone, userData);
    user = { ...userData };
    save();
    closeOv('ov-auth');
    renderNav();
    toast('Добро пожаловать в КУЛЬТ!');
    showPage('lk');
  } catch (e) {
    console.error(e);
    toast('Не удалось зарегистрироваться. Попробуйте ещё раз.');
  } finally {
    setBtn('btn-register', 'Создать аккаунт', false);
  }
}

function doLogout() {
  user = null;
  bookings = [];
  localStorage.removeItem('xk_user');
  renderNav();
  showPage('home');
}

function save() { localStorage.setItem('xk_user', JSON.stringify(user)); }

/* ── LK (клиент) ─────────────────────────────────── */
function renderLK() {
  if (!user) return;
  document.getElementById('lk-greeting').textContent = `Привет, ${user.name.split(' ')[0]}!`;
  document.getElementById('lk-phone').textContent = '+' + user.phone;
 
  const ab     = user.abonement ? ABONEMENTS.find((a) => a.id === user.abonement) : null;
  const left   = user.sessionsLeft;    // число или null
  const hasAb  = !!ab;
 
  // Значок абонемента в шапке
  const abEl = document.getElementById('lk-header-ab');
  abEl.innerHTML = hasAb
    ? `<div class="lk-ab-badge">
        <div class="lk-ab-badge-dot"></div>
        <span class="lk-ab-badge-text">${esc(ab.label)}</span>
       </div>`
    : '';
 
  // Сайдбар
const sb = document.getElementById('lk-sidebar');
if (hasAb) {
  const total   = ab.total;
  const used    = (left !== null && left !== undefined)
    ? total - left
    : bookings.filter((b) => b.status === 'attended').length;
  const pct     = Math.min(100, Math.round(Math.max(0, used) / total * 100));
  const leftStr = (left !== null && left !== undefined) ? left : '—';

  // Кнопка "Сменить абонемент" показывается только когда занятия закончились
  const canChangeAb = (left !== null && left !== undefined) ? left <= 0 : false;

  sb.innerHTML = `
    <div class="lk-ab-active">
      <div class="lk-ab-tag">Активный абонемент</div>
      <div class="lk-ab-title">${esc(ab.label)}</div>
      <div class="lk-ab-track">
        <div class="lk-ab-fill" style="width:${pct}%"></div>
      </div>
      <div class="lk-ab-meta">Осталось занятий: <b>${leftStr}</b> из ${total}</div>
      ${canChangeAb
        ? `<div style="margin-top:10px;padding:10px;background:rgba(220,38,38,.08);border-radius:8px;font-size:13px;color:var(--red)">Абонемент закончился</div>
           <button class="lk-ab-change" onclick="renderAbSelect()">Выбрать новый абонемент</button>`
        : ''}
    </div>`;
} else {
  sb.innerHTML = renderAbSelectHTML();
}
 
  // Telegram-баннер
  const tgBanner = document.getElementById('lk-telegram-banner');
  tgBanner.innerHTML = !user.telegramChatId ? `
    <div class="tg-banner">
      <div class="tg-banner-icon">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#29b6f6" stroke-width="1.8">
          <path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/>
        </svg>
      </div>
      <div style="flex:1">
        <div class="tg-banner-title">Подключи уведомления в Telegram</div>
        <div class="tg-banner-text">Напоминания о тренировках за 10 часов</div>
      </div>
      <a href="https://t.me/${esc(TELEGRAM_BOT_USERNAME)}?start=${esc(user.phone)}"
         target="_blank" rel="noopener noreferrer" class="tg-banner-btn">Подключить</a>
    </div>` : '';
 
  // Список записей
  const list   = document.getElementById('lk-list');
  const sorted = [...bookings].sort((a, b) =>
    new Date(a.trainingDate || 0) - new Date(b.trainingDate || 0)
  );
 
  list.innerHTML = sorted.length
    ? sorted.map((b) => {
        const status = b.status || 'upcoming';
        const isRecurring = b.source === 'recurring';
        // Запись могла остаться в статусе "upcoming" с уже прошедшей датой, если
        // тренер по какой-то причине не отметил посещение (например, до того как
        // в кабинете тренера появилась возможность отмечать прошедшие дни). Такую
        // запись НЕЛЬЗЯ подписывать "Предстоит" — это вводит в заблуждение (как
        // будто тренировка ещё впереди, хотя она уже прошла много дней назад).
        const isStaleUpcoming = status === 'upcoming' && b.trainingDate && new Date(b.trainingDate) < new Date();
        const badge  =
          status === 'attended' ? '<span class="lk-status-badge lk-status-attended">Посещено</span>' :
          status === 'missed'   ? '<span class="lk-status-badge lk-status-missed">Пропуск</span>'   :
          status === 'cancelled_by_client' ? '<span class="lk-status-badge lk-status-missed">Отменено</span>' :
          isStaleUpcoming ? '<span class="lk-status-badge lk-status-missed">⏳ Не отмечено тренером</span>' :
          '<span class="lk-status-badge lk-status-upcoming">Предстоит</span>';
        const label = Object.values(TRAININGS).find((x) => x.name === b.name)?.name || b.name;
        return `
        <div class="lk-booking-row">
          <div class="lk-booking-time">
            ${esc(b.time || '—')}
            ${b.trainingDate
              ? `<div class="lk-booking-date">${esc(formatDateShort(b.trainingDate))}</div>`
              : ''}
          </div>
          <div>
            <div class="lk-booking-name">${esc(label)}${isRecurring ? ' <span style="font-size:11px;color:var(--gold,#C9A96E);font-weight:600">· постоянная</span>' : ''}</div>
            <div class="lk-booking-trainer">${esc(b.trainer)}${b.days ? ' · ' + esc(b.days) : ''}</div>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            ${badge}
            ${status === 'upcoming' && !isStaleUpcoming
              ? (isRecurring
                  ? `<button class="lk-cancel-btn" onclick="cancelRecurringOccurrence('${esc(b.id)}')">Не смогу прийти</button>`
                  : `<button class="lk-cancel-btn" onclick="cancelBook('${esc(b.id)}')">Отменить</button>`)
              : ''}
          </div>
        </div>`;
      }).join('')
    : '<div class="lk-empty-state">Вы ещё не записаны ни на одну тренировку.<br>Перейдите в расписание и выберите занятие.</div>';
}

/* Клиент отменяет ОДНУ дату своей постоянной тренировки (сама постоянная привязка
   к слоту остаётся — отменяется только этот конкретный день). Занятие НЕ возвращается
   на sessionsLeft, т.к. оно ещё не было списано (спишется только если бы тренер её отметил). */
async function cancelRecurringOccurrence(id) {
  if (!id || !confirm('Отменить эту тренировку? Постоянная запись на остальные дни сохранится.')) return;
  try {
    await dbCancelRecurringBooking(id);
    bookings = bookings.map((b) => (b.id === id ? { ...b, status: 'cancelled_by_client' } : b));
    renderLK();
    toast('Эта тренировка отменена');
  } catch (e) {
    console.error(e);
    toast('Не удалось отменить тренировку');
  }
}

function renderAbSelectHTML(selectedId) {
  return `<div class="ab-select-card">
    <div class="ab-select-title">Выбери абонемент</div>
    <div class="ab-select-sub">Выбери подходящий формат занятий</div>
    <div class="ab-options">
      ${ABONEMENTS.map((a) => `
        <div class="ab-option${selectedId === a.id ? ' selected' : ''}" onclick="selectAb('${esc(a.id)}',this)">
          <div class="ab-option-left">
            <div class="ab-radio"><div class="ab-radio-dot"></div></div>
            <div><div class="ab-option-name">${esc(a.label)}</div><div class="ab-option-count">${esc(a.count)}</div></div>
          </div>
          <div class="ab-option-price">${esc(a.price)}</div>
        </div>`).join('')}
    </div>
    <button class="ab-save-btn" onclick="saveAb()">Выбрать абонемент</button>
  </div>`;
}

let pendingAbId = null;
function renderAbSelect() {
  document.getElementById('lk-sidebar').innerHTML = renderAbSelectHTML(user.abonement);
  pendingAbId = user.abonement;
}
function selectAb(id, el) {
  pendingAbId = id;
  document.querySelectorAll('.ab-option').forEach((o) => o.classList.remove('selected'));
  el.classList.add('selected');
}

async function saveAb() {
  if (!pendingAbId) { toast('Выберите абонемент'); return; }
  try {
    const ab = ABONEMENTS.find((a) => a.id === pendingAbId);
    const total = ab ? ab.total : 0;

    await dbSaveUser(user.phone, { abonement: pendingAbId, sessionsLeft: total });
    user.abonement = pendingAbId;
    user.sessionsLeft = total;
    save();
    renderLK();
    toast('Абонемент выбран!');
  } catch (e) {
    console.error(e);
    toast('Не удалось сохранить абонемент');
  }
}

async function cancelBook(id) {
  if (!id || !confirm('Отменить запись?')) return;
  try {
    const db      = await getDB();
    const bookRef = db.collection('bookings').doc(id);
    const userRef = db.collection('users').doc(user.phone);
 
    await db.runTransaction(async (tx) => {
      const bookSnap = await tx.get(bookRef);
      if (!bookSnap.exists) return;
      const userSnap = await tx.get(userRef);
 
      // ФИКС: раньше запись при отмене клиентом полностью УДАЛЯЛАСЬ — из-за этого
      // тренер никак не узнавал об отмене разовой записи (ни на сайте — показывать
      // уже нечего, документ стёрт, — ни в боте, т.к. его периодическая проверка
      // ищет именно документы со статусом cancelled_by_client, а не удалённые).
      // Теперь, как и для постоянных тренировок, МЯГКО отменяем (меняем статус,
      // пишем время/канал отмены) — это даёт тренеру то же предупреждение
      // "Отменили сегодня" и одинаковое поведение для разовых и постоянных записей.
      tx.update(bookRef, {
        status: 'cancelled_by_client',
        cancelledAt: new Date().toISOString(),
        cancelledVia: 'client_site',
      });
 
      // Возвращаем занятие если счётчик задан
      const currentLeft = userSnap.exists ? userSnap.data().sessionsLeft : null;
      if (currentLeft !== null && currentLeft !== undefined) {
        tx.update(userRef, { sessionsLeft: currentLeft + 1 });
        user.sessionsLeft = currentLeft + 1;
        save();
      }
    });
 
    bookings = bookings.map((b) => (b.id === id ? { ...b, status: 'cancelled_by_client' } : b));
    renderLK();
    toast('Запись отменена, занятие возвращено');
  } catch (e) {
    console.error(e);
    toast('Не удалось отменить запись');
  }
}

/* ── TC (кабинет тренера) ────────────────────────── */
/* ФИКС (важно): кабинет тренера теперь показывает ТОЛЬКО СЕГОДНЯШНИЙ день —
   список слотов тренера на сегодня и клиентов, у которых trainingDate = сегодня.
   Раньше здесь подбиралась "ближайшая предстоящая" дата отдельно для каждого
   клиента, из-за чего был двойной эффект:
   1) после того как тренер отмечал клиента "пришла/не пришла", этот booking
      переставал быть status:'upcoming' и на следующей перезагрузке страницы
      его МЕСТО В СПИСКЕ занимало СЛЕДУЮЩЕЕ (будущее) занятие того же клиента —
      выглядело так, будто отметка "слетела", хотя на самом деле она сохранилась,
      просто показывалась уже другая (следующая по счёту) запись;
   2) ошибочные отметки на будущие даты (например, из-за старого бага группировки)
      были тренеру не видны вообще, потому что такие записи переставали попадать
      в фильтр "upcoming" — они годами могли "висеть" помеченными в календаре
      клиента незамеченными (это и давало эффект "уже отмечено на 23/26 число,
      хотя сегодня 22-е" в личном кабинете клиента).
   Теперь вместо "ближайшей даты" берётся РОВНО сегодняшний календарный день:
   список слотов — из SCHEDULE по дню недели = сегодня, список клиентов —
   все bookings с trainingDate = сегодня (независимо от статуса, кроме отменённых
   клиентом). Поэтому после отметки посещения и перезагрузки страницы тренер
   видит ТУ ЖЕ запись с ТЕМ ЖЕ статусом — ничего не "слетает" и не подменяется
   записью на другую дату. */
async function renderTC() {
  if (!user || !user.isTrainer) return;

  if (!TRAINERS_FROM_DB[user.trainerKey]) await loadTrainersFromDB();
  const trainer = TRAINERS_FROM_DB[user.trainerKey] || {};

  document.getElementById('tc-greeting').textContent = trainer.name || user.name;
  document.getElementById('tc-role').textContent = trainer.spec || '';

  const list = document.getElementById('tc-list');
  list.innerHTML = '<div class="lk-empty-state">Загружаем данные...</div>';

  const allRaw = await dbGetTrainerBookings(user.trainerKey, trainer.name);

  const now = new Date();
  // Понедельник=1 ... суббота=6, воскресенье(0) — клуб закрыт, слотов нет.
  const DOW_TO_KEY = { 1: 'mon', 2: 'tue', 3: 'wed', 4: 'thu', 5: 'fri', 6: 'sat' };
  const todayKey = DOW_TO_KEY[now.getDay()] || null;

  const startToday = new Date(); startToday.setHours(0, 0, 0, 0);
  const endToday = new Date(startToday.getTime() + 86400000);

  // Слоты тренера, которые идут СЕГОДНЯ по расписанию (даже если на них пока
  // никто не записан — чтобы тренер видел полную картину дня).
  const todaySlots = todayKey
    ? (SCHEDULE[todayKey] || []).filter((s) => s.trainer === trainer.name)
    : [];

  // Все записи (любой источник — обычная/постоянная/гость), чья дата — сегодня,
  // ВКЛЮЧАЯ отменённые клиентом — их тренер должен видеть как предупреждение
  // "не придёт сегодня", а не терять из виду молча.
  const todaysBookings = allRaw.filter((b) => {
    if (!b.trainingDate) return false;
    const dt = new Date(b.trainingDate);
    return dt >= startToday && dt < endToday;
  });

  const groups = {};
  todaySlots.forEach((s) => {
    const key = `${s.time}|${s.name}`;
    if (!groups[key]) {
      groups[key] = { time: s.time, name: s.name, daysLabel: GROUP_DAYS_LABEL[s.group] || '', clients: [] };
    }
  });
  // Запись могла остаться от слота, который сегодня переименовали/удалили в админке —
  // чтобы не потерять её молча, заводим под неё отдельную группу (помечаем isOrphaned,
  // чтобы ниже решить, стоит ли вообще её показывать).
  todaysBookings.forEach((b) => {
    const key = `${b.time}|${b.name}`;
    if (!groups[key]) {
      groups[key] = { time: b.time, name: b.name, daysLabel: '', clients: [], isOrphaned: true };
    }
    groups[key].clients.push(b);
  });
  Object.values(groups).forEach((g) => {
    g.clients.sort((a, b) => (a.userName || '').localeCompare(b.userName || '', 'ru'));
  });

  // ФИКС: группа "осиротевшего" слота (которого больше нет в расписании) показывалась
  // бесконечно, даже когда у неё остались ТОЛЬКО отменённые клиенты (0 активных) — это
  // старое предупреждение об отмене, актуальное событие давно прошло, а сама тренировка
  // физически не существует. Если очистить такие записи через админку ("Записи вне
  // текущего расписания"), их статус станет cancelled_by_client — но группа всё равно
  // продолжала бы маячить до конца дня, потому что отменённые записи специально
  // показываются как предупреждение. Поэтому: "осиротевшую" группу без единого живого
  // (неотменённого) клиента скрываем полностью — показывать нечего и некого.
  const items = Object.values(groups)
    .filter((g) => !g.isOrphaned || g.clients.some((c) => c.status !== 'cancelled_by_client'))
    .sort((a, b) => String(a.time).localeCompare(String(b.time)));

  // ФИКС: кабинет тренера теперь показывает только "сегодня" — это решило путаницу
  // с датами, но создало побочный эффект: если тренер в какой-то день НЕ отметил
  // посещение (например, был день, когда в кабинете ещё был старый баг, или просто
  // забыл), эта запись осталась в статусе "upcoming" с уже прошедшей датой — и больше
  // НИКОГДА не попадёт в список "сегодня", то есть отметить её было бы просто негде.
  // Именно такие "зависшие" записи потом удивляли клиентов в личном кабинете и боте
  // ("14:00, 13 октября, Ожидает" — хотя дата давно прошла). Этот блок находит все
  // такие просроченные неотмеченные записи этого тренера (любая дата в прошлом,
  // статус всё ещё "upcoming") и даёт тренеру отметить их задним числом.
  const staleBookings = allRaw
    .filter((b) => b.status === 'upcoming' && b.trainingDate && new Date(b.trainingDate) < startToday)
    .sort((a, b) => new Date(a.trainingDate) - new Date(b.trainingDate));

  const recPhones = [...new Set(
    [...items.flatMap((g) => g.clients), ...staleBookings]
      .filter((c) => c.source === 'recurring').map((c) => c.phone).filter(Boolean)
  )];
  if (recPhones.length) await ensureClientLookup(recPhones);

  const staleHtml = staleBookings.length ? `
    <div class="tc-group" style="border:1.5px solid rgba(220,38,38,.35)">
      <div class="tc-group-header" onclick="toggleTC('stale')">
        <span class="tc-group-time">⏳</span>
        <div>
          <div class="tc-group-name" style="color:var(--red,#dc2626)">Не отмечено с прошлых дней</div>
          <div class="tc-group-days">Пожалуйста, отметьте посещаемость — иначе клиент будет видеть эту запись как "предстоящую"</div>
        </div>
        <span class="tc-group-count" style="color:var(--red,#dc2626)">${staleBookings.length}</span>
      </div>
      <div class="tc-clients-list" id="tc-cl-stale">
        ${staleBookings.map((c) => {
          const isRecurring = c.source === 'recurring';
          const noSessionsLeft = (() => {
            if (!isRecurring) return false;
            const u = clientLookupCache[c.phone];
            return u && u.sessionsLeft !== null && u.sessionsLeft !== undefined && u.sessionsLeft <= 0;
          })();
          return `
          <div class="tc-client-row-full" data-booking-id="${esc(c.id)}">
            <div class="tc-client-info">
              <div class="tc-client-name">${esc(c.userName || '—')}${isRecurring ? ' <span style="font-size:11px;color:var(--gold,#C9A96E);font-weight:600">· ПОСТОЯННЫЙ</span>' : ''}</div>
              <div class="tc-client-meta">${esc(c.name || '')} · ${esc(c.time || '')} · ${esc(formatDateShort(c.trainingDate))}${noSessionsLeft ? ' · <span style="color:var(--red,#dc2626)">абонемент закончился</span>' : ''}</div>
            </div>
            <div class="tc-attend-buttons">
              <button class="tc-attend-btn tc-attend-yes" onclick="markAttendance('${esc(c.id)}','attended',this)" title="Пришла">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              </button>
              <button class="tc-attend-btn tc-attend-no" onclick="markAttendance('${esc(c.id)}','missed',this)" title="Не пришла">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>` : '';

  // Явная дата сверху — без этого непонятно, на какой именно день смотрит тренер
  // (список и так всегда "сегодня", но само слово "сегодня" ничего не подтверждает).
  const todayLabel = now.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', weekday: 'long' });
  const dateHeaderHtml = `<div style="padding:4px 2px 14px;font-size:13px;color:var(--ink-muted,#78716C)">Сегодня, ${esc(todayLabel)}</div>`;

  list.innerHTML = dateHeaderHtml + staleHtml + (items.length
    ? items.map((s, i) => {
      // cancelledVia === 'admin_unassign' — это не отмена клиентом, а то, что админ
      // сам отвязал клиента в разделе "Постоянные" (admin.html). Показывать это как
      // "клиент отменил, ⚠️" было бы вводящим в заблуждение — админ и так знает,
      // что сделал это сам, предупреждать тренера не нужно.
      const activeClients = s.clients.filter((c) => c.status !== 'cancelled_by_client');
      const CLIENT_CANCEL_SOURCES = ['client_site', 'client_bot', 'client_bot_reminder'];
const cancelledClients = s.clients.filter(
  (c) => c.status === 'cancelled_by_client' && CLIENT_CANCEL_SOURCES.includes(c.cancelledVia)
);
       return `
      <div class="tc-group">
        <div class="tc-group-header" onclick="toggleTC(${i})">
          <span class="tc-group-time">${esc(s.time)}</span>
          <div>
            <div class="tc-group-name">${esc(s.name)}</div>
            <div class="tc-group-days">${esc(s.daysLabel || '')}</div>
          </div>
          <span class="tc-group-count">${activeClients.length} ${activeClients.length===1?'клиент':'клиентов'}${cancelledClients.length ? ` <span style="color:var(--red,#dc2626)">· ⚠️ ${cancelledClients.length} отмен.</span>` : ''}</span>
        </div>
        <div class="tc-clients-list" id="tc-cl-${i}">
          ${activeClients.length ? activeClients.map((c) => {
            const isRecurring = c.source === 'recurring';
            const noSessionsLeft = (() => {
              if (!isRecurring) return false;
              const u = clientLookupCache[c.phone];
              return u && u.sessionsLeft !== null && u.sessionsLeft !== undefined && u.sessionsLeft <= 0;
            })();
            return `
            <div class="tc-client-row-full" data-booking-id="${esc(c.id)}">
              <div class="tc-client-info">
                <div class="tc-client-name">${esc(c.userName || '—')}${isRecurring ? ' <span style="font-size:11px;color:var(--gold,#C9A96E);font-weight:600">· ПОСТОЯННЫЙ</span>' : ''}</div>
                <div class="tc-client-meta">+${esc(c.phone || '')}${noSessionsLeft ? ' · <span style="color:var(--red,#dc2626)">абонемент закончился</span>' : ''}</div>
              </div>
              <div class="tc-attend-buttons">
                <button class="tc-attend-btn tc-attend-yes${c.status === 'attended' ? ' active' : ''}"
                  onclick="markAttendance('${esc(c.id)}','attended',this)" title="Пришла (нажмите ещё раз, чтобы отменить отметку)">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                </button>
                <button class="tc-attend-btn tc-attend-no${c.status === 'missed' ? ' active' : ''}"
                  onclick="markAttendance('${esc(c.id)}','missed',this)" title="Не пришла (нажмите ещё раз, чтобы отменить отметку)">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            </div>`;
          }).join('') : '<div class="lk-empty-state" style="padding:14px">На это занятие пока никто не записан</div>'}
          ${cancelledClients.length ? `
          <div style="margin:10px 14px 0;padding:10px 14px;background:rgba(220,38,38,.06);border-radius:8px">
            <div style="font-size:12px;font-weight:600;color:var(--red,#dc2626);margin-bottom:6px">⚠️ Отменили сегодня:</div>
            ${cancelledClients.map((c) => {
              const viaLabel = { client_site: 'на сайте', client_bot: 'в боте', client_bot_reminder: 'в боте, из напоминания' }[c.cancelledVia] || '';
              // Если cancelledAt не записан (старая запись, отменённая до этого фикса) —
              // честно показываем "время отмены не зафиксировано", а не скрываем молча.
              const whenText = c.cancelledAt
                ? `отменила ${esc(fmtDateTimeShort(c.cancelledAt))}${viaLabel ? ' · ' + viaLabel : ''}`
                : 'время отмены не зафиксировано (отменено до обновления)';
              return `
              <div style="font-size:13px;color:var(--ink-muted,#78716C);padding:3px 0">${esc(c.userName || '—')} · +${esc(c.phone || '')} · ${whenText}</div>`;
            }).join('')}
          </div>` : ''}
        </div>
        <button class="btn-outline tc-guest-btn" style="margin:10px 14px 14px" onclick="openGuestModal(${jsArg(s.name)}, ${jsArg(trainer.name)}, ${jsArg(s.time)}, ${jsArg(s.daysLabel)})">+ Гость (разовый визит без записи)</button>
      </div>`;
    }).join('')
    : (staleBookings.length ? '' : '<div class="lk-empty-state">Сегодня в расписании нет ваших тренировок</div>'));
}
function toggleTC(i) {
  document.getElementById('tc-cl-' + i)?.classList.toggle('open');
}

const DAY_ABBR_RU = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

/* Кэш данных клиентов (для проверки sessionsLeft у постоянных) — наполняется лениво */
let clientLookupCache = {};
async function ensureClientLookup(phones) {
  const d = await getDB();
  const missing = phones.filter((p) => !(p in clientLookupCache));
  await Promise.all(missing.map(async (p) => {
    try {
      const snap = await fb().getDoc(fb().doc(d, 'users', p));
      clientLookupCache[p] = snap.exists ? snap.data() : null;
    } catch (e) { clientLookupCache[p] = null; }
  }));
}

/* Отмечает посещение (разовой ИЛИ постоянной записи — они теперь одинаковые документы).
   ФИКС: теперь это ПЕРЕКЛЮЧАТЕЛЬ (toggle):
   - нажатие на кнопку, когда она ещё не активна → ставит отметку (как раньше);
   - повторное нажатие на УЖЕ АКТИВНУЮ кнопку → снимает отметку, возвращая статус
     "Предстоит" (на случай, если отметили по ошибке);
   - нажатие на вторую кнопку, когда первая уже активна → просто переключает
     между "пришла"/"не пришла" без повторного списания занятия.
   Списание/возврат sessionsLeft для постоянных клиентов (source: 'recurring'):
   списываем только при ПЕРВИЧНОЙ отметке (переход из "upcoming"), возвращаем —
   только при снятии отметки (переход обратно в "upcoming"). Переключение между
   "пришла"/"не пришла" не трогает счётчик — занятие уже было использовано один раз.
   Для обычных (не recurring) записей sessionsLeft уже списан в момент confirmBook(),
   поэтому здесь для них счётчик не трогаем в любом случае.
   Проверка даты (нельзя отметить ещё не наступившую тренировку) применяется только
   к ПЕРВИЧНОЙ отметке — снятие отметки или переключение между статусами разрешены
   всегда, это не новая отметка посещения, а исправление уже стоящей. */
async function markAttendance(bookingId, status, btn) {
  try {
    const d = await getDB();
    const bookRef = d.collection('bookings').doc(bookingId);
    let resultStatus = status;

    await d.runTransaction(async (tx) => {
      // ВАЖНО: все чтения (tx.get) — раньше всех записей (tx.update), иначе Firestore
      // выбросит "transactions require all reads to be executed before all writes".
      const bookSnap = await tx.get(bookRef);
      if (!bookSnap.exists) throw new Error('booking_not_found');
      const booking = bookSnap.data();
      const prevStatus = booking.status;

      const isUnmarking = prevStatus === status;
      const newStatus = isUnmarking ? 'upcoming' : status;

      if (!isUnmarking && prevStatus === 'upcoming' && booking.trainingDate) {
        const sessionStart = new Date(booking.trainingDate);
        if (sessionStart > new Date()) throw new Error('future_session');
      }

      const isRecurring = booking.source === 'recurring' && !!booking.phone;
      const userRef = isRecurring ? d.collection('users').doc(booking.phone) : null;
      const userSnap = userRef ? await tx.get(userRef) : null;

      tx.update(bookRef, { status: newStatus });

      if (isRecurring && userSnap && userSnap.exists) {
        const currentLeft = userSnap.data().sessionsLeft;
        if (currentLeft !== null && currentLeft !== undefined) {
          if (prevStatus === 'upcoming' && newStatus !== 'upcoming') {
            // Первичная отметка — списываем занятие (как раньше).
            tx.update(userRef, { sessionsLeft: Math.max(0, currentLeft - 1) });
          } else if (prevStatus !== 'upcoming' && newStatus === 'upcoming') {
            // Отметка снята — возвращаем занятие на счётчик.
            tx.update(userRef, { sessionsLeft: currentLeft + 1 });
          }
          // attended <-> missed: занятие уже было списано один раз, второй раз не трогаем.
        }
      }

      resultStatus = newStatus;
    });

    const msgMap = { attended: 'Отмечено: пришла', missed: 'Отмечено: не пришла', upcoming: 'Отметка снята' };
    toast(msgMap[resultStatus] || 'Сохранено');
    // Перерисовываем кабинет целиком: так запись сразу пропадает из "не отмечено
    // с прошлых дней" и все счётчики/группы остаются в актуальном состоянии —
    // вместо точечного патча одной кнопки в DOM, который раньше мог разойтись
    // с реальным списком при наличии блока просроченных записей.
    await renderTC();
  } catch (e) {
    console.error(e);
    if (e.message === 'future_session') {
      toast('Эта тренировка ещё не началась — отметить посещение пока нельзя');
    } else {
      toast('Не удалось сохранить отметку');
    }
  }
}

/* ── ГОСТЬ: разовая фиксация клиента, который пришёл без записи на сайте ───── */
let pendingGuest = null;
function openGuestModal(slotName, trainerName, time, daysLabel) {
  pendingGuest = { slotName, trainerName, time, daysLabel };
  document.getElementById('guest-name').value = '';
  document.getElementById('guest-phone').value = '';
  document.getElementById('guest-sub').textContent = `${slotName} · ${trainerName}${time ? ' · ' + time : ''}`;
  openOv('ov-guest');
}

async function confirmGuest() {
  if (!pendingGuest) return;
  const name = document.getElementById('guest-name').value.trim();
  const phoneRaw = document.getElementById('guest-phone').value.trim();

  if (!name) { toast('Введите имя гостя'); return; }

  setBtn('btn-confirm-guest', 'Добавляем...', true);
  try {
    const d = await getDB();
    const phone = phoneRaw ? normalizePhone(phoneRaw) : null;

    // Если указан телефон и такой клиент уже существует — используем его существующее имя
    // (чтобы не плодить рассинхрон), иначе создаём лёгкую "гостевую" карточку клиента без абонемента.
    if (phone && phone.length === 11) {
      const existing = await dbGetUser(phone);
      if (!existing) {
        await dbSaveUser(phone, {
          name, phone, isTrainer: false, abonement: null, sessionsLeft: null,
          isGuest: true, createdAt: new Date().toISOString(),
        });
      }
    }

    await d.collection('bookings').add({
      name: pendingGuest.slotName,
      trainer: pendingGuest.trainerName,
      time: pendingGuest.time,
      days: pendingGuest.daysLabel || '',
      phone: phone || null,
      userName: name,
      trainerKey: null,
      status: 'attended', // гостя тренер фиксирует по факту прихода, сразу "пришла"
      trainingDate: new Date().toISOString(),
      source: 'guest',
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    });

    closeOv('ov-guest');
    toast('Гость добавлен');
    await renderTC();
  } catch (e) {
    console.error(e);
    toast('Не удалось добавить гостя');
  } finally {
    setBtn('btn-confirm-guest', 'Добавить гостя', false);
    pendingGuest = null;
  }
}
