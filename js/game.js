const CONFIG = {
  // Пассивный рост усталости: от 0 до 100 за 50 секунд без действий (2.0% в секунду)
  passiveFatiguePerSec: 2.0,
  fatigueDropRight: 9,
  fatigueGainWrong: 14,
  xpPerRight: 15,
  maxVisibleMessages: 36,

  // Три JSON-пула сообщений
  dataUrls: {
    first: 'data/first_messages.json',
    answered: 'data/answered_messages.json',
    gray: 'data/gray_messages.json'
  },

  // Картинки локаций лежат в drawable/location/
  locationImages: {
    room: 'drawable/location/room.png',
    closet: 'drawable/location/closet.png',
    astana: 'drawable/location/astana.png'
  },

  // Аватарки ключевых персон из ТГК (если у сообщения не задан свой avatar)
  keyAvatars: {
    yura_dev: 'drawable/avatar/tg_yura.png',
    kamila_main: 'drawable/avatar/tg_kamila.png',
    tgk_insider: 'drawable/avatar/tg_insider.png'
  },

  // Одна папка с озвучкой ответов на неправильные (серые) вопросы — файл выбирается наугад
  wrongAudioFolders: [
    'audio/wrong/'
  ],
  wrongAudioFiles: [
    'wrong_1.mp3',
    'wrong_2.mp3',
    'wrong_3.mp3'
  ],

  // Папка для стартовой озвучки (15–25 сек) — файл выбирается наугад
  startAudioFolders: [
    'audio/start/'
  ],
  startAudioFiles: [
    'start_1.mp3',
    'start_2.mp3',
    'start_3.mp3'
  ],

  // Папка для финальной озвучки при усталости 100% — файл выбирается наугад
  endAudioFolders: [
    'audio/end/'
  ],
  endAudioFiles: [
    'end_1.mp3',
    'end_2.mp3',
    'end_3.mp3'
  ],

  // Папка для озвучки через 6 сек тишины после вступительного аудио или ответа — файл выбирается наугад
  idleAudioFolders: [
    'audio/silence/'
  ],
  idleAudioFiles: [
    'idle_1.mp3',
    'idle_2.mp3',
    'idle_3.mp3'
  ],
  idleDelaySec: 6.0,

  manifestUrl: 'audio/manifest.json',
  requestTimeoutMs: 1500,

  autoProbeMaxIndex: 30
};

// Фолбэк-пулы на случай открытия напрямую с диска (file://)
const FALLBACK_POOLS = {
  first: [
    {
      id: 'first_1',
      nick: 'yura_dev',
      message: 'Стрим пошёл! Проверяю звук и чат — как настроение?',
      answerRef: {
        text: 'Всем ку! Стрим запущен, погнали смотреть что будет дальше!',
        audio: 'audio/answers/first_hello.mp3'
      },
      avatar: 'drawable/avatar/tg_yura.png',
      type: 'base'
    },
    {
      id: 'first_2',
      nick: 'tgk_insider',
      message: 'Первый на месте! С чего сегодня начинаем эфир?',
      answerRef: {
        text: 'С самого начала — почитаем чат, пока он ещё не разогнался.',
        audio: 'audio/answers/first_start.mp3'
      },
      avatar: null,
      type: 'alt'
    }
  ],
  answered: [
    {
      id: 'q_name',
      nick: 'viewer_kz',
      message: 'Как тебя зовут?',
      answerRef: {
        text: 'Меня зовут Камила! Всем привет!',
        audio: 'audio/answers/name.mp3'
      },
      avatar: null,
      type: 'base'
    },
    {
      id: 'q_city',
      nick: 'astana_boy',
      message: 'Ты откуда вообще?',
      answerRef: {
        text: 'Я из Астаны, если кто ещё не в курсе.',
        audio: 'audio/answers/city.mp3'
      },
      avatar: null,
      type: 'base'
    },
    {
      id: 'q_genre',
      nick: 'tgk_insider',
      message: 'Какой тут основной жанр контента?',
      answerRef: {
        text: 'Чистая постирония, хаос и немного здравого смысла.',
        audio: 'audio/answers/genre.mp3'
      },
      avatar: null,
      type: 'alt'
    },
    {
      id: 'q_yura',
      nick: 'yura_dev',
      message: 'Стрим из шкафа — это канон?',
      answerRef: {
        text: 'Конечно, акустика в шкафу вообще топ.',
        audio: 'audio/answers/closet.mp3'
      },
      avatar: 'drawable/avatar/tg_yura.png',
      type: 'alt'
    },
    {
      id: 'q_clown',
      nick: 'circus_fan',
      message: 'Когда уже костюм клоуна?',
      answerRef: {
        text: 'Копите опыт или звёзды — он стоит целое состояние!',
        audio: 'audio/answers/clown.mp3'
      },
      avatar: null,
      type: 'base'
    }
  ],
  gray: [
    { id: 'g_1', nick: 'yura_dev', message: 'Поток пошёл, смотрим как растёт онлайн', answerRef: null, avatar: 'drawable/avatar/tg_yura.png' },
    { id: 'g_2', nick: 'tgk_insider', message: 'А где лор про набережную Астаны?', answerRef: null, avatar: null },
    { id: 'g_3', nick: 'anon_999', message: 'ку', answerRef: null, avatar: null },
    { id: 'g_4', nick: 'spam_bot_0', message: '++++++++++++', answerRef: null, avatar: null },
    { id: 'g_5', nick: 'larp_enjoyer', message: 'Ларпмила уже в чате или нет?', answerRef: null, avatar: null },
    { id: 'g_6', nick: 'chat_runner', message: 'опа, уже быстрее едет', answerRef: null, avatar: null },
    { id: 'g_7', nick: 'night_owl', message: 'че по онлайну там', answerRef: null, avatar: null },
    { id: 'g_8', nick: 'pixel_cat', message: 'мяу в чат', answerRef: null, avatar: null }
  ]
};

const WRONG_RESPONSES = [
  'Бэ, мэ… я сейчас вообще не поняла, что нажала.',
  'Почему вас так много в чате?!',
  'Что-то я устала, мозг уже в тумане…',
  'Э-э-э, это был серый байт, я не виновата!',
  'Мэ-э-э, следующий вопрос, пожалуйста!'
];

const COSTUMES = [
  { id: 'standard', name: 'Домашний', desc: 'Уютный домашний образ без лишнего пафоса.', xpCost: 0, starsCost: 0, avatar: 'drawable/avatar/standard/idle/1.png' },
  { id: 'succubus', name: 'Суккуб', desc: 'Тёмно-алый акцент и драма для чата.', xpCost: 90, starsCost: 25, avatar: 'drawable/avatar/succubus/idle/1.png' },
  { id: 'catgirl', name: 'Кошкодевочка', desc: 'Ушки на месте, мяу по настроению.', xpCost: 140, starsCost: 40, avatar: 'drawable/avatar/catgirl/idle/1.png' },
  { id: 'larpmila', name: 'Ларпмила', desc: 'Легендарный постироничный ЛАРП-образ.', xpCost: 220, starsCost: 75, avatar: 'drawable/avatar/larpmila/idle/1.png' },
  { id: 'altushka', name: 'Альтушка', desc: 'Тёмный альтернативный вайб и характер.', xpCost: 340, starsCost: 120, avatar: 'drawable/avatar/altushka/idle/1.png' },
  { id: 'hacker', name: 'Хакер', desc: 'Неоновый терминал, капюшон и взлом эфира.', xpCost: 480, starsCost: 180, avatar: 'drawable/avatar/hacker/idle/1.png' },
  { id: 'clown', name: 'Арлекин', desc: 'Элитный финальный образ для тех, кто прошёл всё.', xpCost: 650, starsCost: 250, avatar: 'drawable/avatar/clown/idle/1.png' },
  { id: 'pioneer', name: 'Пионерка', desc: 'Особый образ.', lockedOnly: true, avatar: 'drawable/avatar/pioneer/idle/1.png' }
];

// Пул стартовых фраз (длительность ~15–25 сек; звучит, пока не перебьёт ответ на вопрос)
const START_PHRASES = [
  {
    text: 'Так, всем привет, запускаем эфир… сейчас посмотрим, как проснётся чат, какие будут вопросы, кто вообще зашёл на огонёк, и постараемся не отлететь в усталость на первых же минутах стрима.',
    durationMs: 18000
  },
  {
    text: 'Погнали потихоньку: проверяем связь, настраиваем вайб, читаем первые сообщения и готовимся к тому, что через пару минут лента начнёт лететь так, что глаза будут разбегаться.',
    durationMs: 21000
  },
  {
    text: 'Стрим стартовал! Если кто только подрубился — устраивайтесь поудобнее, задавайте нормальные цветные вопросы, а серый флуд оставим на совести чата.',
    durationMs: 24000
  }
];

// Пул финальных фраз (при усталости 100% / завершении стрима)
const END_PHRASES = [
  'Всё, ребят, пора заканчивать стрим — я в хлам уставшая!',
  'На сегодня эфир всё, батарейка села на ноль, всем спасибо за активность!',
  'Я выдохлась окончательно, закругляемся до следующего потока!'
];

// Пул реплик, когда после вступительной озвучки или ответа прошло 6 сек тишины
const IDLE_FILLER_PHRASES = [
  'Чат, вы чего молчите… я тут одна что ли?',
  'Тишина какая-то подозрительная, закиньте хоть вопрос.',
  'Так, ну что там, кто живой вообще?',
  'Шесть секунд тишины — для стрима это вечность!'
];

const LOCATIONS = [
  { id: 'room', name: 'Стандартная комната', desc: 'Уютная базойка для старта стрима.', xpCost: 0, starsCost: 0, bgStyle: 'radial-gradient(circle at 50% 25%, #2e1065 0%, #111827 65%, #090b10 100%)' },
  { id: 'closet', name: 'Шкаф', desc: 'Открывается за каплю опыта. Тесно, но атмосферно.', xpCost: 15, starsCost: 10, bgStyle: 'linear-gradient(180deg, #3f2e21 0%, #1f1610 60%, #0c0907 100%)' },
  { id: 'astana', name: 'Набережная Астаны', desc: 'Самая дорогая локация — вид на закат и простор.', xpCost: 500, starsCost: 199, bgStyle: 'linear-gradient(180deg, #1d4ed8 0%, #7c3aed 48%, #f59e0b 85%, #1e293b 100%)' }
];

function formatClassWord(n) {
  const abs = Math.abs(Math.trunc(Number(n) || 0));
  const lastTwo = abs % 100;
  if (lastTwo >= 11 && lastTwo <= 14) return 'классов';
  const lastOne = abs % 10;
  if (lastOne === 1) return 'класс';
  if (lastOne >= 2 && lastOne <= 4) return 'класса';
  return 'классов';
}

function formatClasses(n) {
  const val = Math.trunc(Number(n) || 0);
  return `${val.toLocaleString('ru-RU')} ${formatClassWord(val)}`;
}

const STORAGE_KEY = 'stream_sim_kamila_save_v3';

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        xp: Number.isFinite(parsed.xp) ? parsed.xp : 0,
        unlockedCostumes: Array.isArray(parsed.unlockedCostumes) ? parsed.unlockedCostumes : ['standard'],
        unlockedLocations: Array.isArray(parsed.unlockedLocations) ? parsed.unlockedLocations : ['room'],
        equippedCostume: parsed.equippedCostume || 'standard',
        equippedLocation: parsed.equippedLocation || 'room'
      };
    }
  } catch (_) {}
  return { xp: 0, unlockedCostumes: ['standard'], unlockedLocations: ['room'], equippedCostume: 'standard', equippedLocation: 'room' };
}

let saveData = loadSave();

function persistSave() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData)); } catch (_) {}
}

let pools = {
  first: [...FALLBACK_POOLS.first],
  answered: [...FALLBACK_POOLS.answered],
  gray: [...FALLBACK_POOLS.gray]
};

let seenAnsweredIds = new Set();
let seenFirstIds = new Set();
let seenGrayIds = new Set();
let recentMessageIds = [];
const RECENT_HISTORY_WINDOW = 6;
let spawnedMessageCount = 0;
let messagesSinceAnswered = 0;
let nextAnsweredTargetGap = randomInt(5, 25);

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function rememberMessageId(item) {
  if (!item || !item.id) return;
  recentMessageIds.push(item.id);
  if (recentMessageIds.length > RECENT_HISTORY_WINDOW) {
    recentMessageIds.shift();
  }
}

function pickRandomFrom(arr) {
  if (!arr || !arr.length) return null;
  const withoutRecent = arr.filter(item => !item.id || !recentMessageIds.includes(item.id));
  const pool = withoutRecent.length > 0 ? withoutRecent : arr;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  rememberMessageId(chosen);
  return chosen;
}

function pickUniqueFromPool(list, seenSet) {
  if (!list || !list.length) return null;
  let available = list.filter(item => !seenSet.has(item.id));
  if (!available.length) {
    seenSet.clear();
    available = [...list];
  }
  const notRecent = available.filter(item => !item.id || !recentMessageIds.includes(item.id));
  const pool = notRecent.length > 0 ? notRecent : available;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  if (chosen && chosen.id) seenSet.add(chosen.id);
  rememberMessageId(chosen);
  return chosen;
}

function getNextChatEntry() {
  spawnedMessageCount += 1;

  // 1. Первое сообщение на стриме — строго из пула первых сообщений
  if (spawnedMessageCount === 1 && pools.first.length > 0) {
    const firstMsg = pickUniqueFromPool(pools.first, seenFirstIds);
    messagesSinceAnswered = 0;
    nextAnsweredTargetGap = randomInt(5, 25);
    return firstMsg;
  }

  // 2. Сообщения со 2-го по 10-е — наугад из пула с ответами или из серого пула
  if (spawnedMessageCount >= 2 && spawnedMessageCount <= 10) {
    const pickAnswered = Math.random() < 0.35 && pools.answered.length > 0;
    if (pickAnswered) {
      messagesSinceAnswered = 0;
      nextAnsweredTargetGap = randomInt(5, 25);
      return pickUniqueFromPool(pools.answered, seenAnsweredIds);
    }
    messagesSinceAnswered += 1;
    return pickUniqueFromPool(pools.gray, seenGrayIds) || pickUniqueFromPool(pools.answered, seenAnsweredIds);
  }

  // 3. После 10-го: правило 5-25 сообщений между вопросами с ответами
  if (pools.answered.length > 0) {
    if (messagesSinceAnswered >= 25) {
      messagesSinceAnswered = 0;
      nextAnsweredTargetGap = randomInt(5, 25);
      return pickUniqueFromPool(pools.answered, seenAnsweredIds);
    }
    if (messagesSinceAnswered >= nextAnsweredTargetGap && Math.random() < 0.45) {
      messagesSinceAnswered = 0;
      nextAnsweredTargetGap = randomInt(5, 25);
      return pickUniqueFromPool(pools.answered, seenAnsweredIds);
    }
  }

  messagesSinceAnswered += 1;
  return pickUniqueFromPool(pools.gray, seenGrayIds) || pickUniqueFromPool(pools.answered, seenAnsweredIds) || {
    nick: 'chat_bot',
    message: '...',
    answerRef: null,
    avatar: null
  };
}

// fetch с таймаутом, чтобы зависший запрос не блокировал запуск
async function fetchWithTimeout(url, options = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), CONFIG.requestTimeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: ctrl.signal });
    const body = options.method === 'HEAD' ? '' : await res.text();
    return { ok: res.ok, type: res.headers.get('content-type') || '', body };
  } finally {
    clearTimeout(timer);
  }
}

async function loadPoolsFromJson() {
  const entries = Object.entries(CONFIG.dataUrls);
  await Promise.all(entries.map(async ([key, url]) => {
    try {
      const res = await fetchWithTimeout(url + '?t=' + Date.now());
      if (!res.ok) return;
      const data = JSON.parse(res.body);
      if (Array.isArray(data) && data.length > 0) {
        pools[key] = data;
      }
    } catch (_) {}
  }));
  seenAnsweredIds.clear();
  seenFirstIds.clear();
  seenGrayIds.clear();
  recentMessageIds = [];
}

function resolveMessageAvatar(item) {
  if (!item) return null;
  if (item.avatar) return item.avatar;
  if (item.nick && CONFIG.keyAvatars[item.nick]) return CONFIG.keyAvatars[item.nick];
  return null;
}

function pickRandomWrongAudio() {
  if (discoveredWrongAudios.length > 0) {
    return discoveredWrongAudios[Math.floor(Math.random() * discoveredWrongAudios.length)];
  }
  if (!CONFIG.wrongAudioFolders.length || !CONFIG.wrongAudioFiles.length) return null;
  const folder = pickRandomFrom(CONFIG.wrongAudioFolders);
  const file = pickRandomFrom(CONFIG.wrongAudioFiles);
  const normalizedFolder = folder.endsWith('/') ? folder : folder + '/';
  return normalizedFolder + file;
}

let currentViewers = 0;
let viewerTickAccum = 0;

function computeTargetViewers(sec) {
  if (sec <= 0) return 0;
  if (sec < 60) {
    const t = sec / 60;
    return Math.round(7000 * Math.pow(t, 1.15));
  }
  if (sec < 120) {
    const t = (sec - 60) / 60;
    return Math.round(7000 + (25000 - 7000) * Math.pow(t, 1.1));
  }
  if (sec < 180) {
    const t = (sec - 120) / 60;
    return Math.round(100000 + (300000 - 100000) * t);
  }
  const extraSec = sec - 180;
  return Math.round(300000 + extraSec * 3500 + Math.pow(extraSec, 1.35) * 450);
}

function stepViewers(dt) {
  viewerTickAccum += dt;
  if (viewerTickAccum < 1.0) return;
  viewerTickAccum -= 1.0;

  const target = computeTargetViewers(game.elapsedSec);
  if (currentViewers === 0 && game.elapsedSec > 0 && game.elapsedSec < 3) {
    currentViewers = Math.max(1, Math.round(target * (0.7 + Math.random() * 0.4)));
  } else {
    const drift = (target - currentViewers) * 0.35;
    const jitterAmplitude = Math.max(2, target * 0.045);
    const jitter = (Math.random() * 2 - 1) * jitterAmplitude;
    currentViewers = Math.max(0, Math.round(currentViewers + drift + jitter));
  }
  updateViewersUi();
}

function formatCompactK(num) {
  const n = Math.max(0, Math.trunc(Number(num) || 0));
  if (n < 1000) return String(n);
  const kVal = n / 1000;
  const rounded = Math.round(kVal * 10) / 10;
  const str = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(/\.0$/, '');
  return `${str}k`;
}

function formatFullNumber(num) {
  const n = Math.max(0, Math.trunc(Number(num) || 0));
  return n.toLocaleString('ru-RU');
}

function formatViewersCompact(num) {
  return formatCompactK(num);
}

function formatViewersFull(num) {
  return formatFullNumber(num);
}

function updateViewersUi() {
  const compact = formatCompactK(currentViewers);
  if (viewersBadge) viewersBadge.textContent = `👁 ${compact}`;
  const viewersHudCount = document.getElementById('viewersHudCount');
  if (viewersHudCount) viewersHudCount.textContent = compact;
}

const CHAT_ACCEL_RATE_SCALE = 0.70; // Замедление разгона чата на 30% (скорость потока = 70% от прежней)

function getSpawnIntervalSec(sec) {
  let baseInterval;
  if (sec < 8) {
    baseInterval = 1.40 - (sec / 8) * 0.65;
  } else if (sec < 30) {
    const t = (sec - 8) / 22;
    baseInterval = 0.75 * Math.pow(0.11 / 0.75, t);
  } else if (sec < 60) {
    const t = (sec - 30) / 30;
    baseInterval = 0.11 * Math.pow(0.024 / 0.11, t);
  } else if (sec < 95) {
    const t = (sec - 60) / 35;
    baseInterval = 0.024 * Math.pow(0.006 / 0.024, t);
  } else {
    baseInterval = 0.005;
  }
  return baseInterval / CHAT_ACCEL_RATE_SCALE;
}

let game = {
  mode: 'start',
  running: false,
  elapsedSec: 0,
  earnedXp: 0,
  fatigue: 0,
  spawnTimer: 0.4,
  nextMsgId: 1,
  shieldActive: false,
  isTalking: false,
  talkTimeout: null,
  mouthInterval: null,
  cooldowns: { slow: 0, calm: 0, shield: 0, auto: 0 },
  lastFrameTime: performance.now()
};

let returnModeAfterOptions = 'start';

const timerDisplay = document.getElementById('timerDisplay');
const fatiguePct = document.getElementById('fatiguePct');
const fatigueBar = document.getElementById('fatigueBar');
const xpDisplay = document.getElementById('xpDisplay');
const viewersBadge = document.getElementById('viewersBadge');
const locationBg = document.getElementById('locationBg');
const chatPanel = document.getElementById('chatPanel');
const chatResizeHandle = document.getElementById('chatResizeHandle');
const chatStream = document.getElementById('chatStream');
const startScreen = document.getElementById('startScreen');
const startXpBadge = document.getElementById('startXpBadge');
const wardrobeModal = document.getElementById('wardrobeModal');
const wardrobeBody = document.getElementById('wardrobeBody');
const wardrobeXp = document.getElementById('wardrobeXp');
const gameOverModal = document.getElementById('gameOverModal');

let currentAudio = null;

function applyAppearance() {
  const loc = LOCATIONS.find(l => l.id === saveData.equippedLocation) || LOCATIONS[0];
  locationBg.style.background = loc.bgStyle;
  locationBg.style.backgroundImage = 'none';

  const locImgPath = CONFIG.locationImages[loc.id];
  if (locImgPath) {
    const imgProbe = new Image();
    imgProbe.onload = () => {
      locationBg.style.backgroundImage = `url('${locImgPath}')`;
      locationBg.style.backgroundSize = 'cover';
      locationBg.style.backgroundPosition = 'center';
    };
    imgProbe.onerror = () => {
      locationBg.style.backgroundImage = 'none';
      locationBg.style.background = loc.bgStyle;
    };
    imgProbe.src = locImgPath;
  }

  loadCostume(saveData.equippedCostume);
}

// === Анимация Камилы ===
// Кадры: drawable/avatar/<костюм>/<анимация>/1.png, 2.png, 3.png … (без пропусков в нумерации)
const ANIMS = {
  idle:  { frameMs: 220 },  // спокойное состояние, по кругу
  move:  { frameMs: 140 },  // шевелится, изредка один раз
  talk:  { frameMs: 0 },    // открытый рот, пока играет озвучка
  tired: { frameMs: 220 },  // усталая
  drink: { frameMs: 160 }   // пьёт Швепс, один раз
};
const MAX_FRAMES = 60;
const MOVE_PAUSE_MS = [6000, 12000];

// Как часто и надолго ли проскакивает усталое лицо (время в мс)
const TIRED_FX = {
  minFatigue: 40,            // ниже этой усталости не показываем
  highFatigue: 75,           // выше — показываем чаще
  show: [1300, 2200],        // сколько держится
  pause: [7000, 11000],      // перерыв при средней усталости
  pauseHigh: [3500, 6000]    // перерыв при высокой
};

const kamilaRig = document.getElementById('kamilaRig');
let frames = { idle: [], move: [], talk: [], tired: [], drink: [] };
let loadedCostume = null;
let shownFrame = null;
let isMouthOpen = false;
let talkFrame = 0;
let tiredUntil = 0;
let nextTiredAt = 0;
let oneShot = null; // { name, startedAt }
let nextMoveAt = performance.now() + randomInt(...MOVE_PAUSE_MS);

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.alt = '';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function loadFrames(costume, anim) {
  const list = [];
  for (let i = 1; i <= MAX_FRAMES; i++) {
    const img = await loadImage(`drawable/avatar/${costume}/${anim}/${i}.png`);
    if (!img) break;
    list.push(img);
  }
  return list;
}

async function loadCostume(costume) {
  if (loadedCostume === costume) return;
  loadedCostume = costume;
  const names = Object.keys(ANIMS);
  let id = costume;
  // Нет кадров у костюма — берём домашний
  if (!(await loadImage(`drawable/avatar/${id}/idle/1.png`))) id = 'standard';
  const lists = await Promise.all(names.map(name => loadFrames(id, name)));
  if (loadedCostume !== costume) return; // пока грузили, надели другой
  frames = Object.fromEntries(names.map((name, i) => [name, lists[i]]));
  shownFrame = null;
  oneShot = null;
  kamilaRig.replaceChildren(...lists.flat());
  renderFrame();
}

function showFrame(img) {
  if (!img || img === shownFrame) return;
  if (shownFrame) shownFrame.classList.remove('on');
  img.classList.add('on');
  shownFrame = img;
}

function playOnce(name) {
  if (frames[name].length) oneShot = { name, startedAt: performance.now() };
}

function renderFrame() {
  const now = performance.now();
  const loop = (name) => frames[name][Math.floor(now / ANIMS[name].frameMs) % frames[name].length];

  if (oneShot) {
    const index = Math.floor((now - oneShot.startedAt) / ANIMS[oneShot.name].frameMs);
    if (index < frames[oneShot.name].length) return showFrame(frames[oneShot.name][index]);
    oneShot = null;
  }
  if (game.isTalking) {
    return showFrame(isMouthOpen && frames.talk.length ? frames.talk[talkFrame % frames.talk.length] : loop('idle'));
  }
  if (now < tiredUntil && frames.tired.length) return showFrame(loop('tired'));
  if (now >= nextMoveAt) {
    nextMoveAt = now + randomInt(...MOVE_PAUSE_MS);
    playOnce('move');
  }
  showFrame(loop('idle'));
}
setInterval(renderFrame, 50);

function setMouth(open) {
  if (open && !isMouthOpen) talkFrame = randomInt(0, 999);
  isMouthOpen = open;
  renderFrame();
}

function stopMouthAnimation() {
  clearTimeout(game.mouthInterval);
  game.mouthInterval = null;
  setMouth(false);
}

// Неровный ритм, как у живой речи: слоги разной длины и короткие паузы
function mouthStep() {
  if (!game.isTalking) {
    stopMouthAnimation();
    return;
  }
  const audioPlaying = Boolean(currentAudio && !currentAudio.paused);
  const open = audioPlaying && !isMouthOpen;
  let delay = open ? randomInt(90, 170) : randomInt(70, 140);
  if (!open && Math.random() < 0.14) delay = randomInt(220, 420);
  setMouth(open);
  game.mouthInterval = setTimeout(mouthStep, delay);
}

function updateSpriteState() {
  if (game.isTalking) {
    tiredUntil = 0;
    if (!game.mouthInterval) game.mouthInterval = setTimeout(mouthStep, 80);
    return;
  }
  stopMouthAnimation();
}

setInterval(() => {
  const now = performance.now();
  const allowed = game.running && !game.isTalking && game.fatigue >= TIRED_FX.minFatigue;
  if (!allowed) {
    tiredUntil = 0;
  } else if (now >= nextTiredAt) {
    const pause = game.fatigue >= TIRED_FX.highFatigue ? TIRED_FX.pauseHigh : TIRED_FX.pause;
    tiredUntil = now + randomInt(...TIRED_FX.show);
    nextTiredAt = tiredUntil + randomInt(...pause);
  }
}, 200);

let discoveredStartAudios = [];
let discoveredEndAudios = [];
let discoveredIdleAudios = [];
let discoveredWrongAudios = [];

let voiceChannel = 'none'; // 'none' | 'intro' | 'answer' | 'idle' | 'wrong' | 'end'
let answerAudioPlaying = false;
let answerVoiceActive = false; // true пока звучит ответ на вопрос (правильный или неправильный)
let silenceTimerSec = 0;
let waitingForSilenceAfterVoice = false;
let answeredClicksCount = 0;

const AUDIO_EXT = /\.(mp3|ogg|wav)(\?.*)?$/i;

const AUDIO_CATEGORIES = {
  start: { folders: CONFIG.startAudioFolders, files: CONFIG.startAudioFiles, prefix: 'start', aliases: ['start', 'intro'] },
  end: { folders: CONFIG.endAudioFolders, files: CONFIG.endAudioFiles, prefix: 'end', aliases: ['end', 'final'] },
  idle: { folders: CONFIG.idleAudioFolders, files: CONFIG.idleAudioFiles, prefix: 'silence', aliases: ['silence', 'idle'] },
  wrong: { folders: CONFIG.wrongAudioFolders, files: CONFIG.wrongAudioFiles, prefix: 'wrong', aliases: ['wrong'] }
};

function setAudioPool(key, list) {
  if (key === 'start') discoveredStartAudios = list;
  else if (key === 'end') discoveredEndAudios = list;
  else if (key === 'idle') discoveredIdleAudios = list;
  else discoveredWrongAudios = list;
}

function categoryOf(name) {
  const lower = String(name).toLowerCase();
  return Object.keys(AUDIO_CATEGORIES).find(key =>
    AUDIO_CATEGORIES[key].aliases.some(a => lower === a || new RegExp(`(^|/)${a}(/|_|-)`).test(lower))
  ) || null;
}

function parseManifest(data) {
  const result = { start: [], end: [], idle: [], wrong: [] };
  const walk = (node, category) => {
    if (typeof node === 'string') {
      if (!AUDIO_EXT.test(node)) return;
      const key = category || categoryOf(node) || 'start';
      let url = node.replace(/^\.\//, '');
      if (!/^(https?:|\/|audio\/)/.test(url)) {
        url = url.includes('/') || !category ? 'audio/' + url : AUDIO_CATEGORIES[key].folders[0] + url;
      }
      result[key].push(url);
    } else if (Array.isArray(node)) {
      node.forEach(item => walk(item, category));
    } else if (node && typeof node === 'object') {
      const file = node.path || node.url || node.src || node.file;
      if (typeof file === 'string') {
        walk(file, category || categoryOf(node.category || node.type || ''));
        return;
      }
      for (const [name, value] of Object.entries(node)) {
        walk(value, categoryOf(name) || category);
      }
    }
  };
  walk(data, null);
  return result;
}

async function loadManifest() {
  try {
    const res = await fetchWithTimeout(CONFIG.manifestUrl + '?t=' + Date.now());
    if (res.ok) return parseManifest(JSON.parse(res.body));
  } catch (err) {
    console.warn('audio/manifest.json не прочитан:', err);
  }
  return parseManifest([]);
}

async function listFolderAudios(folder) {
  try {
    const res = await fetchWithTimeout(folder);
    if (!res.ok || !res.type.includes('text/html')) return [];
    const base = new URL(folder, location.href);
    const links = [...res.body.matchAll(/href="([^"]+)"/gi)].map(m => m[1]).filter(h => AUDIO_EXT.test(h));
    return links.map(h => new URL(h, base).href);
  } catch (_) {
    return [];
  }
}

async function probeAudioUrl(url) {
  if (location.protocol !== 'file:') {
    try {
      const res = await fetchWithTimeout(url, { method: 'HEAD' });
      return res.ok && !res.type.includes('text/html');
    } catch (_) {
      return false;
    }
  }
  return new Promise((resolve) => {
    const probe = new Audio();
    let settled = false;
    const done = (ok) => {
      if (settled) return;
      settled = true;
      resolve(ok);
    };
    probe.addEventListener('loadedmetadata', () => done(true), { once: true });
    probe.addEventListener('error', () => done(false), { once: true });
    setTimeout(() => done(false), 700);
    probe.src = url;
  });
}

async function probePoolAudios(key) {
  const { folders, files, prefix } = AUDIO_CATEGORIES[key];
  const candidates = new Set();
  for (const folder of folders) {
    files.forEach(f => candidates.add(folder + f));
    for (let i = 1; i <= CONFIG.autoProbeMaxIndex; i++) {
      ['mp3', 'ogg', 'wav'].forEach(ext => candidates.add(`${folder}${prefix}_${i}.${ext}`));
    }
  }
  const queue = [...candidates];
  const found = [];
  const worker = async () => {
    while (queue.length) {
      const url = queue.shift();
      if (await probeAudioUrl(url)) {
        found.push(url);
        setAudioPool(key, found);
      }
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
}

async function discoverAudioPools() {
  const manifest = await loadManifest();
  await Promise.all(Object.entries(AUDIO_CATEGORIES).map(async ([key, category]) => {
    let list = manifest[key];
    if (!list.length) list = (await Promise.all(category.folders.map(listFolderAudios))).flat();
    if (list.length) setAudioPool(key, list);
    else probePoolAudios(key);
  }));
}

function pickIdlePhrase() {
  const text = IDLE_FILLER_PHRASES[Math.floor(Math.random() * IDLE_FILLER_PHRASES.length)];
  const audioUrl = discoveredIdleAudios.length > 0
    ? discoveredIdleAudios[Math.floor(Math.random() * discoveredIdleAudios.length)]
    : null;
  return { text, audio: audioUrl };
}

function pickStartPhrase() {
  const phraseObj = START_PHRASES[Math.floor(Math.random() * START_PHRASES.length)];
  const audioUrl = discoveredStartAudios.length > 0
    ? discoveredStartAudios[Math.floor(Math.random() * discoveredStartAudios.length)]
    : null;
  return {
    text: phraseObj.text,
    audio: audioUrl,
    durationMs: phraseObj.durationMs || 20000
  };
}

function pickEndPhrase() {
  const text = END_PHRASES[Math.floor(Math.random() * END_PHRASES.length)];
  const audioUrl = discoveredEndAudios.length > 0
    ? discoveredEndAudios[Math.floor(Math.random() * discoveredEndAudios.length)]
    : null;
  return { text, audio: audioUrl };
}

const voicePlayer = new Audio();
let voiceToken = 0;

function clearCurrentVoicePlayback() {
  voiceToken += 1;
  if (game.talkTimeout) {
    clearTimeout(game.talkTimeout);
    game.talkTimeout = null;
  }
  if (currentAudio) {
    currentAudio.onended = null;
    currentAudio.onerror = null;
    currentAudio.onplaying = null;
    currentAudio.onloadedmetadata = null;
    currentAudio.pause();
    currentAudio = null;
  }
  answerAudioPlaying = false;
  answerVoiceActive = false;
  voiceChannel = 'none';
  game.isTalking = false;
}

function kamilaSpeak(text, audioUrl = null, durationMs = 2200, options = {}) {
  const {
    channel = 'general' // 'intro' | 'answer' | 'idle' | 'wrong' | 'end' | 'general'
  } = options;

  // Финальную фразу не перебивает ничего (новый стрим и стартовый экран останавливают её сами)
  if (voiceChannel === 'end' && game.isTalking) {
    return false;
  }

  // Озвучку вопроса (правильного или неправильного) может перебить ТОЛЬКО финишная озвучка ('end')
  if (answerVoiceActive && channel !== 'end') {
    return false;
  }

  // Если сейчас идёт вступительная озвучка и это НЕ ответ на вопрос и НЕ финал — не сбрасываем её
  if (voiceChannel === 'intro' && game.isTalking && channel !== 'answer' && channel !== 'end') {
    return false;
  }

  // Озвучка только из файлов: нет файла — Камила молчит
  if (!audioUrl) {
    if (channel !== 'end' && game.mode === 'live') {
      waitingForSilenceAfterVoice = true;
      silenceTimerSec = 0;
    }
    return false;
  }

  clearCurrentVoicePlayback();

  voiceChannel = channel;
  game.isTalking = true;
  waitingForSilenceAfterVoice = false;
  silenceTimerSec = 0;
  updateSpriteState();

  const isAnswerChannel = (channel === 'answer');
  const tracksSilenceAfter = (channel !== 'end');
  if (isAnswerChannel) {
    answerAudioPlaying = true;
    answerVoiceActive = true;
  }

  const token = voiceToken;
  const finishTalking = () => {
    if (token !== voiceToken) return;
    voiceToken += 1;
    clearTimeout(game.talkTimeout);
    game.talkTimeout = null;
    const finishedChannel = voiceChannel;
    if (finishedChannel === 'answer') {
      answerAudioPlaying = false;
      answerVoiceActive = false;
    }
    voiceChannel = 'none';
    currentAudio = null;
    game.isTalking = false;
    updateSpriteState();

    if (tracksSilenceAfter && game.mode === 'live') {
      waitingForSilenceAfterVoice = true;
      silenceTimerSec = 0;
    }
  };

  const armFallback = (fallbackMs = durationMs) => {
    if (token !== voiceToken) return;
    clearTimeout(game.talkTimeout);
    game.talkTimeout = setTimeout(finishTalking, Math.max(500, fallbackMs));
  };

  currentAudio = voicePlayer;
  voicePlayer.onended = finishTalking;
  voicePlayer.onerror = finishTalking;
  voicePlayer.onplaying = () => {
    if (token !== voiceToken) return;
    if (Number.isFinite(voicePlayer.duration) && voicePlayer.duration > 0) {
      armFallback(voicePlayer.duration * 1000 + 600);
    } else {
      clearTimeout(game.talkTimeout);
    }
  };
  voicePlayer.src = audioUrl;
  armFallback(Math.max(durationMs, 6000));
  const playPromise = voicePlayer.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(finishTalking);
  }
  return true;
}

function setFatigue(val) {
  game.fatigue = Math.max(0, Math.min(100, val));
  const rounded = Math.round(game.fatigue);
  if (fatiguePct) fatiguePct.textContent = rounded + '%';
  if (fatigueBar) fatigueBar.style.width = rounded + '%';

  const vBar = document.getElementById('verticalFatigueBar');
  const vPct = document.getElementById('verticalFatiguePct');
  if (vPct) vPct.textContent = rounded + '%';
  if (vBar) vBar.style.height = rounded + '%';

  let color = '#22c55e';
  if (game.fatigue >= 75) color = '#ef4444';
  else if (game.fatigue >= 40) color = '#eab308';

  if (fatigueBar) fatigueBar.style.backgroundColor = color;
  if (vBar) vBar.style.backgroundColor = color;

  updateSpriteState();
  if (game.fatigue >= 100 && game.running) triggerGameOver();
}

function addXp(amount) {
  const clean = Math.max(0, Math.trunc(Number(amount) || 0));
  saveData.xp = Math.max(0, saveData.xp + clean);
  game.earnedXp += clean;
  persistSave();
  updateHudCounters();
}

function updateHudCounters() {
  if (xpDisplay) xpDisplay.textContent = formatCompactK(game.earnedXp);
  const mins = String(Math.floor(game.elapsedSec / 60)).padStart(2, '0');
  const secs = String(Math.floor(game.elapsedSec % 60)).padStart(2, '0');
  if (timerDisplay) timerDisplay.textContent = `${mins}:${secs}`;
}

function trimOverflowMessages() {
  while (chatStream.children.length > CONFIG.maxVisibleMessages) {
    const oldest = chatStream.lastElementChild;
    if (oldest) chatStream.removeChild(oldest);
    else break;
  }
}

function spawnMessage() {
  const entry = getNextChatEntry();
  const hasAnswer = Boolean(entry && entry.answerRef && (entry.answerRef.text || entry.answerRef.audio));
  const avatarPath = resolveMessageAvatar(entry);

  const payload = {
    id: game.nextMsgId++,
    isColored: hasAnswer,
    altType: entry && entry.type === 'alt',
    author: (entry && entry.nick) || 'viewer',
    text: (entry && entry.message) || '',
    answerText: entry && entry.answerRef && entry.answerRef.text ? entry.answerRef.text : '...',
    answerAudio: entry && entry.answerRef && entry.answerRef.audio ? entry.answerRef.audio : null,
    avatar: avatarPath
  };

  const el = document.createElement('div');
  el.className = 'chat-msg ' + (payload.isColored ? (payload.altType ? 'colored alt-type' : 'colored') : 'gray');

  const avatarHtml = avatarPath
    ? `<img class="msg-avatar" src="${avatarPath}" alt="${payload.author}" onerror="this.style.display='none'" />`
    : '';

  el.innerHTML = `
    ${avatarHtml}
    <div class="msg-content">
      <div class="msg-author">
        <span>@${payload.author}</span>
        <span>${payload.isColored ? '● ВОПРОС' : 'чат'}</span>
      </div>
      <div class="msg-text">${payload.text}</div>
    </div>
  `;

  const runClick = () => {
    if (!game.running) return;
    handleMessageClick(payload, el);
  };
  el._triggerAnswer = runClick;
  el.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    runClick();
  });

  chatStream.prepend(el);
  trimOverflowMessages();
}

function handleMessageClick(msg, el) {
  if (!msg.isColored && enlightenmentTimer > 0) {
    const nearestColored = findNearestColoredMsgEl(el);
    if (nearestColored && typeof nearestColored._triggerAnswer === 'function') {
      nearestColored._triggerAnswer();
      return;
    }
  }
  if (el && el.parentNode) {
    el.parentNode.removeChild(el);
  }

  waitingForSilenceAfterVoice = false;
  silenceTimerSec = 0;

  if (msg.isColored) {
    answeredClicksCount += 1;
    answerStreak += 1;
    streakMultiplier = getNextStreakMultiplier(streakMultiplier, answerStreak);
    canDoubleCurrentStage = true;
    const baseReward = randomInt(30, 99);
    const totalReward = Math.max(1, Math.round(baseReward * streakMultiplier));
    addXp(totalReward);
    updateComboUi();
    setFatigue(game.fatigue - CONFIG.fatigueDropRight);

    // Пока звучит озвучка прошлого вопроса, клик засчитан, но новая озвучка не запускается
    if (answerVoiceActive) {
      return;
    }

    kamilaSpeak(msg.answerText, msg.answerAudio, 2200, {
      channel: 'answer'
    });
  } else {
    answerStreak = 0;
    streakMultiplier = 1.0;
    canDoubleCurrentStage = false;
    updateComboUi();
    if (game.shieldActive) {
      game.shieldActive = false;
      if (!answerVoiceActive) {
        kamilaSpeak('Щит спас от серого байта, красавчики!', null, 1500, { channel: 'general' });
      }
      return;
    }
    const wrongReply = WRONG_RESPONSES[Math.floor(Math.random() * WRONG_RESPONSES.length)];
    const wrongAudio = pickRandomWrongAudio();
    setFatigue(game.fatigue + CONFIG.fatigueGainWrong);

    // Пока звучит озвучка прошлого вопроса, клик засчитан, но новая озвучка не запускается
    if (answerVoiceActive) {
      return;
    }

    kamilaSpeak(wrongReply, wrongAudio, 2000, { channel: 'answer' });
  }
}

let answerStreak = 0;
let streakMultiplier = 1.0;
let passiveClassTickAccum = 0;
let canDoubleCurrentStage = false;

function getNextStreakMultiplier(currentMult, streakCount) {
  if (streakCount <= 1) return 1.1;
  return Number((currentMult * 1.1).toFixed(2));
}

function doubleStreakMultiplier() {
  if (!canDoubleCurrentStage || streakMultiplier <= 1.0) return;
  streakMultiplier = Number((streakMultiplier * 2).toFixed(2));
  canDoubleCurrentStage = false;
  updateComboUi();
}

function updateComboUi() {
  const banner = document.getElementById('comboBanner');
  const multText = document.getElementById('comboMultText');
  const doubleBtn = document.getElementById('doubleMultBtn');
  if (!banner || !multText || !doubleBtn) return;
  if (answerStreak > 0 || streakMultiplier > 1.0) {
    banner.style.display = 'flex';
    multText.textContent = `Серия: ${answerStreak} | Множитель: x${streakMultiplier}`;
    doubleBtn.style.display = canDoubleCurrentStage ? 'inline-block' : 'none';
  } else {
    banner.style.display = 'none';
  }
}

function stepPassiveClasses(dt) {
  passiveClassTickAccum += dt;
  while (passiveClassTickAccum >= 1.0) {
    passiveClassTickAccum -= 1.0;
    const bonus = randomInt(0, 3);
    if (bonus > 0) {
      addXp(bonus);
    }
  }
}

const SLOW_DURATION_SEC = 9.0;
const SLOW_RAMP_UP_SEC = 6.0;
const SLOW_FLOOR_MULTIPLIER = 0.35;

let slowMultiplier = 1.0;
let slowTimer = 0.0;
let slowRampTimer = 0.0;
let slowPreMultiplier = 1.0;

function getEffectiveSlowMultiplier() {
  if (slowTimer > 0) {
    return SLOW_FLOOR_MULTIPLIER;
  }
  if (slowRampTimer > 0) {
    const progress = 1.0 - Math.max(0, Math.min(1.0, slowRampTimer / SLOW_RAMP_UP_SEC));
    return SLOW_FLOOR_MULTIPLIER + (slowPreMultiplier - SLOW_FLOOR_MULTIPLIER) * progress;
  }
  return 1.0;
}

function updateSlowChat(dt) {
  if (slowTimer > 0) {
    slowTimer = Math.max(0, slowTimer - dt);
    if (slowTimer === 0) {
      slowRampTimer = SLOW_RAMP_UP_SEC;
    }
    slowMultiplier = getEffectiveSlowMultiplier();
    return;
  }
  if (slowRampTimer > 0) {
    slowRampTimer = Math.max(0, slowRampTimer - dt);
    slowMultiplier = getEffectiveSlowMultiplier();
    if (slowRampTimer === 0) {
      slowMultiplier = 1.0;
      slowPreMultiplier = 1.0;
    }
  }
}

let enlightenmentTimer = 0.0;
const ENLIGHTENMENT_DURATION_SEC = 8.0;

function applyEnlightenmentVisuals(active) {
  document.body.classList.toggle('enlightenment-active', active);
}

function updateEnlightenment(dt) {
  if (enlightenmentTimer > 0) {
    enlightenmentTimer = Math.max(0, enlightenmentTimer - dt);
    if (enlightenmentTimer === 0) {
      applyEnlightenmentVisuals(false);
    }
  }
}

function findNearestColoredMsgEl(clickedGrayEl) {
  const coloredList = [...chatStream.querySelectorAll('.chat-msg.colored')];
  if (!coloredList.length) return null;
  if (!clickedGrayEl) return coloredList[0];

  const grayRect = clickedGrayEl.getBoundingClientRect();
  const grayCenterY = grayRect.top + grayRect.height / 2;

  let bestEl = coloredList[0];
  let bestDist = Infinity;
  for (const cEl of coloredList) {
    const r = cEl.getBoundingClientRect();
    const cy = r.top + r.height / 2;
    const dist = Math.abs(cy - grayCenterY);
    if (dist < bestDist) {
      bestDist = dist;
      bestEl = cEl;
    }
  }
  return bestEl;
}

function triggerSchweppes() {
  if (game.cooldowns.calm > 0 || !game.running) return;
  waitingForSilenceAfterVoice = false; silenceTimerSec = 0;
  setFatigue(game.fatigue - 35);
  playOnce('drink');
  game.cooldowns.calm = 15;
  kamilaSpeak('Холодный Швепс зашёл — усталость отступила!', null, 1600);
}

function triggerConcentration() {
  if (game.cooldowns.slow > 0 || !game.running) return;
  waitingForSilenceAfterVoice = false; silenceTimerSec = 0;
  if (slowTimer <= 0 && slowRampTimer <= 0) {
    slowPreMultiplier = 1.0;
  }
  slowTimer = SLOW_DURATION_SEC;
  slowRampTimer = 0.0;
  slowMultiplier = SLOW_FLOOR_MULTIPLIER;
  game.cooldowns.slow = 16;
  kamilaSpeak('Концентрация включена — замедляю чат на 9 секунд…', null, 1600);
}

function triggerEnlightenment() {
  if (game.cooldowns.shield > 0 || !game.running) return;
  waitingForSilenceAfterVoice = false; silenceTimerSec = 0;
  enlightenmentTimer = ENLIGHTENMENT_DURATION_SEC;
  applyEnlightenmentVisuals(true);
  game.cooldowns.shield = 14;
  kamilaSpeak('Просветление! Вопросы подсвечены, клик по серому зачтёт ближайший нужный.', null, 1800);
}

document.getElementById('fxCalmBtn').addEventListener('click', triggerSchweppes);
document.getElementById('fxSlowBtn').addEventListener('click', triggerConcentration);
document.getElementById('fxShieldBtn').addEventListener('click', triggerEnlightenment);

function updateCooldownsUi(dt) {
  const map = [['calm', 'fxCalmBtn', 'cd-calm'], ['slow', 'fxSlowBtn', 'cd-slow'], ['shield', 'fxShieldBtn', 'cd-shield']];
  for (const [key, btnId, cdId] of map) {
    if (game.cooldowns[key] > 0) game.cooldowns[key] = Math.max(0, game.cooldowns[key] - dt);
    const btn = document.getElementById(btnId);
    const cdEl = document.getElementById(cdId);
    if (!btn || !cdEl) continue;
    if (game.cooldowns[key] > 0) {
      btn.disabled = true; btn.classList.add('on-cd'); cdEl.textContent = Math.ceil(game.cooldowns[key]) + 'с';
    } else {
      btn.disabled = false; btn.classList.remove('on-cd'); cdEl.textContent = '';
    }
  }
}

let isResizingChat = false;
chatResizeHandle.addEventListener('pointerdown', (e) => { e.preventDefault(); isResizingChat = true; chatResizeHandle.setPointerCapture(e.pointerId); });
chatResizeHandle.addEventListener('pointermove', (e) => {
  if (!isResizingChat) return;
  const vh = window.innerHeight;
  const newHeightPx = vh - e.clientY;
  chatPanel.style.height = Math.max(90, Math.min(vh * 0.86, newHeightPx)) + 'px';
});
chatResizeHandle.addEventListener('pointerup', () => { isResizingChat = false; });
chatResizeHandle.addEventListener('pointercancel', () => { isResizingChat = false; });

function updateStartAvatar() {
  const img = document.getElementById('startAvatarImg');
  if (!img) return;
  const costume = COSTUMES.find(c => c.id === saveData.equippedCostume) || COSTUMES[0];
  const targetSrc = costume.avatar;
  img.style.display = 'block';
  // Если у костюма ещё нет картинки — показываем домашний образ
  img.onerror = () => { img.onerror = null; img.src = COSTUMES[0].avatar; };
  img.src = targetSrc;
}

function syncStartXpBadge() {
  if (startXpBadge) startXpBadge.textContent = `Баланс: ${formatClasses(saveData.xp)}`;
}

function showStartScreen() {
  const keepEndAudio = (voiceChannel === 'end' && game.isTalking);
  game.mode = 'start';
  game.running = false;
  if (!keepEndAudio) {
    clearCurrentVoicePlayback();
  }
  waitingForSilenceAfterVoice = false;
  silenceTimerSec = 0;
  chatStream.innerHTML = '';
  document.body.classList.remove('stream-ended');
  document.body.classList.add('stream-inactive');
  gameOverModal.classList.remove('open');
  wardrobeModal.classList.remove('open');
  syncStartXpBadge();
  updateStartAvatar();
  startScreen.classList.add('active');
}

function openWardrobe() {
  returnModeAfterOptions = game.mode;
  if (game.mode === 'live') {
    game.running = false;
  }
  renderWardrobe();
  wardrobeModal.classList.add('open');
}

function closeWardrobe() {
  wardrobeModal.classList.remove('open');
  syncStartXpBadge();
  if (returnModeAfterOptions === 'live') {
    game.mode = 'live';
    game.running = true;
    game.lastFrameTime = performance.now();
  } else if (returnModeAfterOptions === 'gameover') {
    game.mode = 'gameover';
    gameOverModal.classList.add('open');
  } else {
    updateStartAvatar();
  showStartScreen();
  }
}

function buyWithXp(kind, itemId, cost) {
  if (saveData.xp < cost) return;
  saveData.xp -= cost;
  if (kind === 'costume') {
    if (!saveData.unlockedCostumes.includes(itemId)) saveData.unlockedCostumes.push(itemId);
    saveData.equippedCostume = itemId;
  } else {
    if (!saveData.unlockedLocations.includes(itemId)) saveData.unlockedLocations.push(itemId);
    saveData.equippedLocation = itemId;
  }
  persistSave(); updateHudCounters(); applyAppearance(); renderWardrobe();
}

function buyWithStarsPlaceholder(kind, itemId, starsCost) {
  if (kind === 'costume') {
    if (!saveData.unlockedCostumes.includes(itemId)) saveData.unlockedCostumes.push(itemId);
    saveData.equippedCostume = itemId;
  } else {
    if (!saveData.unlockedLocations.includes(itemId)) saveData.unlockedLocations.push(itemId);
    saveData.equippedLocation = itemId;
  }
  persistSave(); applyAppearance(); updateStartAvatar(); renderWardrobe();
  kamilaSpeak(`Демо-оплата ${starsCost} ⭐ прошла — образ обновлён!`, null, 1800);
}

function equipItem(kind, itemId) {
  if (kind === 'costume') saveData.equippedCostume = itemId;
  else saveData.equippedLocation = itemId;
  persistSave(); applyAppearance(); updateStartAvatar(); renderWardrobe();
}

let openDropdownSection = null;
let lastPromoMessage = '';

function toggleOptionsDropdown(sectionName) {
  openDropdownSection = (openDropdownSection === sectionName) ? null : sectionName;
  renderWardrobe();
}

function handleLockedPioneerClick() {
  lastPromoMessage = 'Персонаж заблокирован';
  renderWardrobe();
}

function applyPromoCode() {
  const input = document.getElementById('promoCodeInput');
  if (!input) return;
  const code = input.value.trim().toLowerCase();
  if (!code) {
    lastPromoMessage = 'Введите промокод';
    renderWardrobe();
    return;
  }
  if (code === 'ларп') {
    saveData.xp = Math.max(0, saveData.xp + 1000);
    lastPromoMessage = `Промокод «ЛАРП» активирован: +${formatClasses(1000)}!`;
  } else if (code === 'императрица') {
    saveData.xp = 999999999999;
    lastPromoMessage = `Промокод «ИМПЕРАТРИЦА» активирован: баланс ${formatClasses(999999999999)}!`;
  } else if (code === 'лох') {
    saveData.xp = 0;
    lastPromoMessage = `Промокод «ЛОХ» активирован: баланс ${formatClasses(0)}.`;
  } else {
    lastPromoMessage = 'Неизвестный промокод';
  }
  persistSave();
  updateHudCounters();
  syncStartXpBadge();
  renderWardrobe();
}

function renderWardrobe() {
  wardrobeXp.textContent = `Баланс: ${formatClasses(saveData.xp)}`;

  let personalityItemsHtml = '';
  for (const c of COSTUMES) {
    if (c.lockedOnly) {
      personalityItemsHtml += `
        <div class="item-card locked-card">
          <div>
            <div class="item-name">${c.name}</div>
            <div class="item-desc">${c.desc}</div>
          </div>
          <div class="item-actions">
            <button class="act-btn btn-locked" type="button" onclick="handleLockedPioneerClick()">🔒 Заблокировано</button>
          </div>
        </div>`;
      continue;
    }

    const unlocked = saveData.unlockedCostumes.includes(c.id);
    const equipped = saveData.equippedCostume === c.id;
    let buttonsHtml = '';
    if (equipped) {
      buttonsHtml = `<button class="act-btn btn-equipped" type="button" disabled>✓ Надет</button>`;
    } else if (unlocked) {
      buttonsHtml = `<button class="act-btn btn-equip" type="button" onclick="equipItem('costume', '${c.id}'); openDropdownSection = null; renderWardrobe();">Надеть</button>`;
    } else {
      const canAfford = saveData.xp >= c.xpCost;
      buttonsHtml = `
        <button class="act-btn btn-xp" type="button" ${canAfford ? '' : 'disabled'} onclick="buyWithXp('costume', '${c.id}', ${c.xpCost}); openDropdownSection = null; renderWardrobe();">${formatClasses(c.xpCost)}</button>
        <button class="act-btn btn-stars" type="button" onclick="buyWithStarsPlaceholder('costume', '${c.id}', ${c.starsCost}); openDropdownSection = null; renderWardrobe();">${c.starsCost} ⭐</button>`;
    }
    personalityItemsHtml += `<div class="item-card ${equipped ? 'equipped' : ''}"><div><div class="item-name">${c.name}</div><div class="item-desc">${c.desc}</div></div><div class="item-actions">${buttonsHtml}</div></div>`;
  }

  let locationItemsHtml = '';
  for (const l of LOCATIONS) {
    const unlocked = saveData.unlockedLocations.includes(l.id);
    const equipped = saveData.equippedLocation === l.id;
    let buttonsHtml = '';
    if (equipped) {
      buttonsHtml = `<button class="act-btn btn-equipped" type="button" disabled>✓ Выбрана</button>`;
    } else if (unlocked) {
      buttonsHtml = `<button class="act-btn btn-equip" type="button" onclick="equipItem('location', '${l.id}'); openDropdownSection = null; renderWardrobe();">Выбрать</button>`;
    } else {
      const canAfford = saveData.xp >= l.xpCost;
      buttonsHtml = `
        <button class="act-btn btn-xp" type="button" ${canAfford ? '' : 'disabled'} onclick="buyWithXp('location', '${l.id}', ${l.xpCost}); openDropdownSection = null; renderWardrobe();">${formatClasses(l.xpCost)}</button>
        <button class="act-btn btn-stars" type="button" onclick="buyWithStarsPlaceholder('location', '${l.id}', ${l.starsCost}); openDropdownSection = null; renderWardrobe();">${l.starsCost} ⭐</button>`;
    }
    locationItemsHtml += `<div class="item-card ${equipped ? 'equipped' : ''}"><div><div class="item-name">${l.name}</div><div class="item-desc">${l.desc}</div></div><div class="item-actions">${buttonsHtml}</div></div>`;
  }

  const isPersonalityOpen = openDropdownSection === 'personality';
  const isLocationOpen = openDropdownSection === 'location';

  const html = `
    <div class="dropdown-section ${isPersonalityOpen ? 'open' : ''}">
      <button class="dropdown-toggle-btn" type="button" onclick="toggleOptionsDropdown('personality')">
        <span>Личность</span>
        <span>${isPersonalityOpen ? '▲' : '▼'}</span>
      </button>
      <div class="dropdown-panel">${personalityItemsHtml}</div>
    </div>

    <div class="dropdown-section ${isLocationOpen ? 'open' : ''}">
      <button class="dropdown-toggle-btn" type="button" onclick="toggleOptionsDropdown('location')">
        <span>Локация</span>
        <span>${isLocationOpen ? '▲' : '▼'}</span>
      </button>
      <div class="dropdown-panel">${locationItemsHtml}</div>
    </div>

    <div class="promo-box">
      <div class="section-label" style="margin:0 0 4px;">Ввести промокод</div>
      <div class="promo-row">
        <input id="promoCodeInput" class="promo-input" type="text" placeholder="Введите промокод..." autocomplete="off" />
        <button id="promoApplyBtn" class="promo-apply-btn" type="button" onclick="applyPromoCode()">Применить</button>
      </div>
      <div id="promoStatusText" class="promo-status">${lastPromoMessage}</div>
    </div>
  `;

  wardrobeBody.innerHTML = html;
}

const openWardrobeBtn = document.getElementById('openWardrobeBtn');
if (openWardrobeBtn) {
  openWardrobeBtn.addEventListener('click', openWardrobe);
}
const abortStreamCrossBtn = document.getElementById('abortStreamCrossBtn');
if (abortStreamCrossBtn) {
  abortStreamCrossBtn.addEventListener('click', () => {
    if (game.mode === 'live' || game.running) {
      triggerGameOver();
    }
  });
}
document.getElementById('closeWardrobeBtn').addEventListener('click', closeWardrobe);
document.getElementById('startOptionsBtn').addEventListener('click', openWardrobe);
document.getElementById('startStreamBtn').addEventListener('click', restartStream);
document.getElementById('closeGameOverBtn').addEventListener('click', showStartScreen);
document.getElementById('backToStartBtn').addEventListener('click', showStartScreen);

function triggerGameOver() {
  game.mode = 'gameover';
  game.running = false;
  enlightenmentTimer = 0.0;
  applyEnlightenmentVisuals(false);
  document.body.classList.add('stream-ended');
  document.body.classList.add('stream-inactive');
  chatStream.innerHTML = '';
  const mins = String(Math.floor(game.elapsedSec / 60)).padStart(2, '0');
  const secs = String(Math.floor(game.elapsedSec % 60)).padStart(2, '0');
  document.getElementById('finalTime').textContent = `${mins}:${secs}`;
  document.getElementById('finalEarnedXp').textContent = `+${formatClasses(game.earnedXp)}`;
  const finalViewersEl = document.getElementById('finalViewersCount');
  if (finalViewersEl) {
    finalViewersEl.textContent = formatFullNumber(currentViewers);
  }
  document.getElementById('finalTotalXp').textContent = `Всего на балансе: ${formatClasses(saveData.xp)}`;
  const endPhrase = pickEndPhrase();
  document.getElementById('gameOverQuote').textContent = `«${endPhrase.text}»`;
  kamilaSpeak(endPhrase.text, endPhrase.audio, 2600, { channel: 'end' });
  gameOverModal.classList.add('open');
}

function restartStream() {
  startScreen.classList.remove('active');
  if (chatPanel) {
    chatPanel.style.height = '';
  }
  gameOverModal.classList.remove('open');
  wardrobeModal.classList.remove('open');
  document.body.classList.remove('stream-ended');
  document.body.classList.remove('stream-inactive');
  chatStream.innerHTML = '';
  seenAnsweredIds.clear();
  seenFirstIds.clear();
  seenGrayIds.clear();
  recentMessageIds = [];
  spawnedMessageCount = 0;
  messagesSinceAnswered = 0;
  nextAnsweredTargetGap = randomInt(5, 25);
  currentViewers = 0;
  viewerTickAccum = 0;
  game.mode = 'live';
  game.running = false;
  game.elapsedSec = 0; game.earnedXp = 0; game.fatigue = 0;
  game.spawnTimer = getSpawnIntervalSec(0); game.shieldActive = false;
  game.cooldowns = { slow: 0, calm: 0, shield: 0, auto: 0 };
  slowMultiplier = 1.0; slowTimer = 0.0; slowRampTimer = 0.0; slowPreMultiplier = 1.0;
  enlightenmentTimer = 0.0; applyEnlightenmentVisuals(false);
  answerStreak = 0; streakMultiplier = 1.0; canDoubleCurrentStage = false; passiveClassTickAccum = 0; updateComboUi();
  setFatigue(0); updateHudCounters(); updateViewersUi(); updateCooldownsUi(0);

  clearCurrentVoicePlayback();
  answeredClicksCount = 0;
  silenceTimerSec = 0;
  waitingForSilenceAfterVoice = false;

  game.running = true;
  game.lastFrameTime = performance.now();
  const startPhrase = pickStartPhrase();
  kamilaSpeak(startPhrase.text, startPhrase.audio, startPhrase.durationMs, {
    channel: 'intro'
  });
  spawnMessage();
}

document.getElementById('restartStreamBtn').addEventListener('click', restartStream);

function gameLoop(now) {
  const dt = Math.max(0, Math.min(0.1, (now - game.lastFrameTime) / 1000));
  game.lastFrameTime = now;
  if (game.running) {
    game.elapsedSec += dt;
    updateSlowChat(dt);
    updateEnlightenment(dt);

    if (waitingForSilenceAfterVoice && !game.isTalking) {
      silenceTimerSec += dt;
      if (silenceTimerSec >= (CONFIG.idleDelaySec || 6.0)) {
        waitingForSilenceAfterVoice = false;
        silenceTimerSec = 0;
        const idlePhrase = pickIdlePhrase();
        kamilaSpeak(idlePhrase.text, idlePhrase.audio, 2400, { channel: 'idle' });
      }
    }

    stepPassiveClasses(dt);
    setFatigue(game.fatigue + CONFIG.passiveFatiguePerSec * dt);
    if (!game.running) { requestAnimationFrame(gameLoop); return; } // стрим закончился в этом кадре
    stepViewers(dt);
    updateCooldownsUi(dt);
    updateHudCounters();

    const interval = getSpawnIntervalSec(game.elapsedSec) / Math.max(0.2, slowMultiplier);
    game.spawnTimer -= dt;
    if (game.spawnTimer <= 0) {
      spawnMessage();
      game.spawnTimer = interval;
    }
  }
  requestAnimationFrame(gameLoop);
}

(async function init() {
  applyAppearance();
  updateHudCounters();
  updateViewersUi();
  setFatigue(0);
  showStartScreen();
  requestAnimationFrame(gameLoop);

  const startBtn = document.getElementById('startStreamBtn');
  const startLabel = startBtn.textContent;
  startBtn.disabled = true;
  startBtn.textContent = 'Загрузка…';
  try {
    await Promise.all([loadPoolsFromJson(), discoverAudioPools()]);
  } finally {
    startBtn.disabled = false;
    startBtn.textContent = startLabel;
  }
})();
