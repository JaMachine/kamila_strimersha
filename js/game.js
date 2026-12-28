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

  // Спрайты Камилы лежат в drawable/avatar/
  sprites: {
    idle: 'drawable/avatar/kamila_idle.png',
    talk: 'drawable/avatar/kamila_talk.png',
    tired: 'drawable/avatar/kamila_tired.png'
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
  { id: 'standard', name: 'Домашний', desc: 'Уютный домашний образ без лишнего пафоса.', xpCost: 0, starsCost: 0 },
  { id: 'succubus', name: 'Суккуб', desc: 'Тёмно-алый акцент и драма для чата.', xpCost: 90, starsCost: 25 },
  { id: 'catgirl', name: 'Кошкодевочка', desc: 'Ушки на месте, мяу по настроению.', xpCost: 140, starsCost: 40 },
  { id: 'larpmila', name: 'Ларпмила', desc: 'Легендарный постироничный ЛАРП-образ.', xpCost: 220, starsCost: 75 },
  { id: 'altushka', name: 'Альтушка', desc: 'Тёмный альтернативный вайб и характер.', xpCost: 340, starsCost: 120 },
  { id: 'clown', name: 'Демон ларпа', desc: 'Элитный финальный образ для тех, кто прошёл всё.', xpCost: 650, starsCost: 250 }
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
    // тело читаем под тем же таймаутом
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

// Рост онлайна зрителей по времени стрима (с микроколебаниями каждую секунду, но в целом вверх):
// 0..60 сек: ~0 .. 7 000
// 60..120 сек: набирает до ~25 000
// 120..180 сек: 100 000 .. 300 000
// >180 сек: дальше больше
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
    // Двигаемся к тренду + небольшой живой откат/всплеск
    const drift = (target - currentViewers) * 0.35;
    const jitterAmplitude = Math.max(2, target * 0.045);
    const jitter = (Math.random() * 2 - 1) * jitterAmplitude;
    currentViewers = Math.max(0, Math.round(currentViewers + drift + jitter));
  }
  updateViewersUi();
}

function formatViewers(num) {
  return num.toLocaleString('ru-RU');
}

function updateViewersUi() {
  viewersBadge.textContent = `👁 ${formatViewers(currentViewers)}`;
}

// Частота появления сообщений:
// Первые ~15 сек — комфортно медленно (~1.4–2.0 сек между сообщениями)
// К ~180 сек (3-я минута) — сверхбыстрый поток (~0.025 сек / ~40 сообщ в сек), где текст смазывается
function getSpawnIntervalSec(sec) {
  if (sec < 15) {
    return 1.85 - (sec / 15) * 0.45; // 1.85s -> 1.40s
  }
  if (sec < 60) {
    const t = (sec - 15) / 45;
    return 1.40 * Math.pow(0.32 / 1.40, t); // -> 0.32s
  }
  if (sec < 120) {
    const t = (sec - 60) / 60;
    return 0.32 * Math.pow(0.09 / 0.32, t); // -> 0.09s
  }
  if (sec < 180) {
    const t = (sec - 120) / 60;
    return 0.09 * Math.pow(0.022 / 0.09, t); // -> 0.022s (сплошной размытый поток к 3-й минуте)
  }
  return 0.018;
}

let game = {
  mode: 'start', // 'start' | 'live' | 'gameover'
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
const kamilaSprite = document.getElementById('kamilaSprite');
const speechBubble = document.getElementById('speechBubble');
const speechText = document.getElementById('speechText');
const chatPanel = document.getElementById('chatPanel');
const chatResizeHandle = document.getElementById('chatResizeHandle');
const chatStream = document.getElementById('chatStream');
const loadingScreen = document.getElementById('loadingScreen');
const loadingStatusText = document.getElementById('loadingStatusText');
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

  updateSpriteState();
}

function updateSpriteState() {
  const stateName = game.isTalking ? 'talk' : (game.fatigue >= 65 ? 'tired' : 'idle');
  const pngPath = CONFIG.sprites[stateName];
  if (!pngPath) {
    kamilaSprite.style.display = 'none';
    return;
  }
  const probe = new Image();
  probe.onload = () => {
    kamilaSprite.src = pngPath;
    kamilaSprite.style.display = 'block';
  };
  probe.onerror = () => {
    kamilaSprite.style.display = 'none';
  };
  probe.src = pngPath;
}

// Авто-обнаружение доступных аудиофайлов из папок (без JSON, чтобы можно было просто докидывать файлы)
let discoveredStartAudios = [];
let discoveredEndAudios = [];
let discoveredIdleAudios = [];
let discoveredWrongAudios = [];

let voiceChannel = 'none'; // 'none' | 'intro' | 'answer' | 'idle' | 'wrong' | 'end'
let answerAudioPlaying = false;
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

// Понимает и объект по категориям ({ "start": ["test1.ogg"] }), и плоский список путей.
// Файлы без категории в плоском списке считаются стартовыми.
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

// Листинг папки (его отдают Live Server, python -m http.server и т.п.) — ловит любые имена файлов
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

// Запасной перебор типовых имён: идёт в фоне, по 6 запросов сразу, запуск не ждёт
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

// Выполняется один раз при загрузке страницы: manifest → листинг папок → фоновый перебор
async function discoverAudioPools() {
  const manifest = await loadManifest();
  await Promise.all(Object.entries(AUDIO_CATEGORIES).map(async ([key, category]) => {
    let list = manifest[key];
    if (!list.length) list = (await Promise.all(category.folders.map(listFolderAudios))).flat();
    if (list.length) setAudioPool(key, list);
    else probePoolAudios(key); // без await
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

// Один плеер на всю озвучку: после первого запуска по нажатию браузеры (особенно iOS)
// позволяют ему играть и реплики по таймеру
const voicePlayer = new Audio();
let voiceToken = 0; // отсекает запоздалые события от прерванных реплик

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
    currentAudio.pause();
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (_) {}
  }
  answerAudioPlaying = false;
  voiceChannel = 'none';
  game.isTalking = false;
}

function kamilaSpeak(text, audioUrl = null, durationMs = 2200, options = {}) {
  const {
    channel = 'general', // 'intro' | 'answer' | 'idle' | 'wrong' | 'end' | 'general'
    interruptibleByAnswer = false
  } = options;

  // Финальную фразу не перебивает ничего (новый стрим и стартовый экран останавливают её сами)
  if (voiceChannel === 'end' && game.isTalking) {
    return false;
  }

  // Когда идёт озвучка ответа на вопрос, перебить озвучку другими ответами нельзя
  if (voiceChannel === 'answer' && answerAudioPlaying && channel === 'answer') {
    return false;
  }

  // Если сейчас идёт неперебиваемый ответ на вопрос, другие фоновые/простойные реплики его не перебивают
  if (voiceChannel === 'answer' && answerAudioPlaying && channel !== 'answer' && channel !== 'end') {
    return false;
  }

  // Если сейчас идёт вступительная озвучка и это НЕ ответ на вопрос и НЕ финал — не сбрасываем её
  if (voiceChannel === 'intro' && game.isTalking && channel !== 'answer' && channel !== 'end') {
    return false;
  }

  clearCurrentVoicePlayback();

  speechText.textContent = text;
  speechBubble.classList.add('visible');
  voiceChannel = channel;
  game.isTalking = true;
  waitingForSilenceAfterVoice = false;
  silenceTimerSec = 0;
  updateSpriteState();

  const isAnswerChannel = (channel === 'answer');
  const tracksSilenceAfter = (channel !== 'end');
  if (isAnswerChannel) {
    answerAudioPlaying = true;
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
    }
    voiceChannel = 'none';
    currentAudio = null;
    game.isTalking = false;
    updateSpriteState();

    if (tracksSilenceAfter && game.mode === 'live') {
      waitingForSilenceAfterVoice = true;
      silenceTimerSec = 0;
    }

    setTimeout(() => {
      if (!game.isTalking) speechBubble.classList.remove('visible');
    }, 900);
  };

  // Запасной таймаут durationMs: только если аудио не заиграло
  const armFallback = () => {
    if (token !== voiceToken) return;
    clearTimeout(game.talkTimeout);
    game.talkTimeout = setTimeout(finishTalking, durationMs);
  };

  if (audioUrl) {
    currentAudio = voicePlayer;
    voicePlayer.onended = finishTalking;
    voicePlayer.onerror = armFallback;
    voicePlayer.onplaying = () => {
      if (token === voiceToken) clearTimeout(game.talkTimeout);
    };
    voicePlayer.src = audioUrl;
    armFallback();
    const playPromise = voicePlayer.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(armFallback);
    }
  } else {
    // Для стартовой реплики синтез речи не используем: только настоящий файл или текст
    if (channel !== 'intro' && 'speechSynthesis' in window) {
      try {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'ru-RU';
        utter.rate = 1.05;
        utter.onend = finishTalking;
        utter.onerror = armFallback;
        window.speechSynthesis.speak(utter);
        return true;
      } catch (_) {}
    }
    armFallback();
  }
  return true;
}

function setFatigue(val) {
  game.fatigue = Math.max(0, Math.min(100, val));
  const rounded = Math.round(game.fatigue);
  fatiguePct.textContent = rounded + '%';
  fatigueBar.style.width = rounded + '%';
  if (game.fatigue < 40) fatigueBar.style.backgroundColor = '#22c55e';
  else if (game.fatigue < 75) fatigueBar.style.backgroundColor = '#eab308';
  else fatigueBar.style.backgroundColor = '#ef4444';
  updateSpriteState();
  if (game.fatigue >= 100 && game.running) triggerGameOver();
}

function addXp(amount) {
  saveData.xp += amount;
  game.earnedXp += amount;
  persistSave();
  updateHudCounters();
}

function updateHudCounters() {
  xpDisplay.textContent = saveData.xp + ' XP';
  const mins = String(Math.floor(game.elapsedSec / 60)).padStart(2, '0');
  const secs = String(Math.floor(game.elapsedSec % 60)).padStart(2, '0');
  timerDisplay.textContent = `${mins}:${secs}`;
}

function trimOverflowMessages() {
  while (chatStream.children.length > CONFIG.maxVisibleMessages) {
    const oldest = chatStream.lastElementChild;
    if (oldest) chatStream.removeChild(oldest);
    else break;
  }
}

// Сообщение добавляется внизу потока (column-reverse) и ступенчато вытесняет предыдущие вверх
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

  el.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    if (!game.running) return;
    handleMessageClick(payload, el);
  });

  // prepend в column-reverse ставит новое сообщение в самый низ
  chatStream.prepend(el);
  trimOverflowMessages();
}

function handleMessageClick(msg, el) {
  if (el && el.parentNode) {
    el.parentNode.removeChild(el);
  }

  // Любое нажатие игрока сбрасывает ожидание 6-секундной тишины
  waitingForSilenceAfterVoice = false;
  silenceTimerSec = 0;

  if (msg.isColored) {
    answeredClicksCount += 1;
    addXp(CONFIG.xpPerRight);
    setFatigue(game.fatigue - CONFIG.fatigueDropRight);

    // Если предыдущий файл ответа ещё не закончился — новый старт озвучки ответа игнорируется,
    // но само нажатие уже засчитано в статистику выше
    if (voiceChannel === 'answer' && answerAudioPlaying) {
      return;
    }

    kamilaSpeak(msg.answerText, msg.answerAudio, 2200, {
      channel: 'answer',
      interruptibleByAnswer: false
    });
  } else {
    if (game.shieldActive) {
      game.shieldActive = false;
      kamilaSpeak('Щит спас от серого байта, красавчики!', null, 1500, { channel: 'general' });
      return;
    }
    const wrongReply = WRONG_RESPONSES[Math.floor(Math.random() * WRONG_RESPONSES.length)];
    const wrongAudio = pickRandomWrongAudio();
    setFatigue(game.fatigue + CONFIG.fatigueGainWrong);
    kamilaSpeak(wrongReply, wrongAudio, 2000, { channel: 'wrong' });
  }
}

let slowMultiplier = 1;
let slowTimer = 0;

function triggerSlowChat() {
  if (game.cooldowns.slow > 0 || !game.running) return;
  waitingForSilenceAfterVoice = false; silenceTimerSec = 0;
  slowMultiplier = 0.35; slowTimer = 5.0; game.cooldowns.slow = 12;
  kamilaSpeak('Включаю слоу-чат, дышим потише…', null, 1600);
}
function triggerCalmFatigue() {
  if (game.cooldowns.calm > 0 || !game.running) return;
  waitingForSilenceAfterVoice = false; silenceTimerSec = 0;
  setFatigue(game.fatigue - 30); game.cooldowns.calm = 15;
  kamilaSpeak('Холодный глоточек — усталость чуть отпустила.', null, 1600);
}
function triggerShield() {
  if (game.cooldowns.shield > 0 || !game.running) return;
  waitingForSilenceAfterVoice = false; silenceTimerSec = 0;
  game.shieldActive = true; game.cooldowns.shield = 12;
  kamilaSpeak('Щит поднял — следующий серый клик не ударит.', null, 1600);
}
function triggerAutoAnswer() {
  if (game.cooldowns.auto > 0 || !game.running) return;
  waitingForSilenceAfterVoice = false; silenceTimerSec = 0;
  const coloredEl = chatStream.querySelector('.chat-msg.colored');
  game.cooldowns.auto = 10;
  if (coloredEl) {
    coloredEl.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
  } else {
    addXp(5);
    kamilaSpeak('Цветных вопросов нет, но 5 XP на авто-пилоте залутала!', null, 1600);
  }
}

document.getElementById('fxSlowBtn').addEventListener('click', triggerSlowChat);
document.getElementById('fxCalmBtn').addEventListener('click', triggerCalmFatigue);
document.getElementById('fxShieldBtn').addEventListener('click', triggerShield);
document.getElementById('fxAutoBtn').addEventListener('click', triggerAutoAnswer);

function updateCooldownsUi(dt) {
  const map = [['slow', 'fxSlowBtn', 'cd-slow'], ['calm', 'fxCalmBtn', 'cd-calm'], ['shield', 'fxShieldBtn', 'cd-shield'], ['auto', 'fxAutoBtn', 'cd-auto']];
  for (const [key, btnId, cdId] of map) {
    if (game.cooldowns[key] > 0) game.cooldowns[key] = Math.max(0, game.cooldowns[key] - dt);
    const btn = document.getElementById(btnId);
    const cdEl = document.getElementById(cdId);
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

function syncStartXpBadge() {
  if (startXpBadge) startXpBadge.textContent = `Баланс: ${saveData.xp} XP`;
}

function showStartScreen() {
  game.mode = 'start';
  game.running = false;
  clearCurrentVoicePlayback();
  waitingForSilenceAfterVoice = false;
  silenceTimerSec = 0;
  speechBubble.classList.remove('visible');
  chatStream.innerHTML = '';
  document.body.classList.remove('stream-ended');
  document.body.classList.add('stream-inactive');
  gameOverModal.classList.remove('open');
  wardrobeModal.classList.remove('open');
  syncStartXpBadge();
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
  persistSave(); applyAppearance(); renderWardrobe();
  kamilaSpeak(`Демо-оплата ${starsCost} ⭐ прошла — образ обновлён!`, null, 1800);
}

function equipItem(kind, itemId) {
  if (kind === 'costume') saveData.equippedCostume = itemId;
  else saveData.equippedLocation = itemId;
  persistSave(); applyAppearance(); renderWardrobe();
}

function renderWardrobe() {
  wardrobeXp.textContent = `Баланс: ${saveData.xp} XP`;
  let html = '<div class="section-label">Личность</div>';
  for (const c of COSTUMES) {
    const unlocked = saveData.unlockedCostumes.includes(c.id);
    const equipped = saveData.equippedCostume === c.id;
    let buttonsHtml = '';
    if (equipped) buttonsHtml = `<button class="act-btn btn-equipped" type="button" disabled>✓ Надет</button>`;
    else if (unlocked) buttonsHtml = `<button class="act-btn btn-equip" type="button" onclick="equipItem('costume', '${c.id}')">Надеть</button>`;
    else {
      const canAffordXp = saveData.xp >= c.xpCost;
      buttonsHtml = `<button class="act-btn btn-xp" type="button" ${canAffordXp ? '' : 'disabled'} onclick="buyWithXp('costume', '${c.id}', ${c.xpCost})">${c.xpCost} XP</button><button class="act-btn btn-stars" type="button" onclick="buyWithStarsPlaceholder('costume', '${c.id}', ${c.starsCost})">${c.starsCost} ⭐</button>`;
    }
    html += `<div class="item-card ${equipped ? 'equipped' : ''}"><div><div class="item-name">${c.name}</div><div class="item-desc">${c.desc}</div></div><div class="item-actions">${buttonsHtml}</div></div>`;
  }
  html += '<div class="section-label">Локации стрима</div>';
  for (const l of LOCATIONS) {
    const unlocked = saveData.unlockedLocations.includes(l.id);
    const equipped = saveData.equippedLocation === l.id;
    let buttonsHtml = '';
    if (equipped) buttonsHtml = `<button class="act-btn btn-equipped" type="button" disabled>✓ Выбрана</button>`;
    else if (unlocked) buttonsHtml = `<button class="act-btn btn-equip" type="button" onclick="equipItem('location', '${l.id}')">Выбрать</button>`;
    else {
      const canAffordXp = saveData.xp >= l.xpCost;
      buttonsHtml = `<button class="act-btn btn-xp" type="button" ${canAffordXp ? '' : 'disabled'} onclick="buyWithXp('location', '${l.id}', ${l.xpCost})">${l.xpCost} XP</button><button class="act-btn btn-stars" type="button" onclick="buyWithStarsPlaceholder('location', '${l.id}', ${l.starsCost})">${l.starsCost} ⭐</button>`;
    }
    html += `<div class="item-card ${equipped ? 'equipped' : ''}"><div><div class="item-name">${l.name}</div><div class="item-desc">${l.desc}</div></div><div class="item-actions">${buttonsHtml}</div></div>`;
  }
  wardrobeBody.innerHTML = html;
}

document.getElementById('openWardrobeBtn').addEventListener('click', openWardrobe);
document.getElementById('closeWardrobeBtn').addEventListener('click', closeWardrobe);
document.getElementById('startOptionsBtn').addEventListener('click', openWardrobe);
document.getElementById('startStreamBtn').addEventListener('click', restartStream);
document.getElementById('closeGameOverBtn').addEventListener('click', showStartScreen);
document.getElementById('backToStartBtn').addEventListener('click', showStartScreen);

function triggerGameOver() {
  game.mode = 'gameover';
  game.running = false;
  document.body.classList.add('stream-ended');
  document.body.classList.add('stream-inactive');
  chatStream.innerHTML = '';
  const mins = String(Math.floor(game.elapsedSec / 60)).padStart(2, '0');
  const secs = String(Math.floor(game.elapsedSec % 60)).padStart(2, '0');
  document.getElementById('finalTime').textContent = `${mins}:${secs}`;
  document.getElementById('finalEarnedXp').textContent = `+${game.earnedXp} XP`;
  document.getElementById('finalTotalXp').textContent = `Всего XP на балансе: ${saveData.xp}`;
  const endPhrase = pickEndPhrase();
  document.getElementById('gameOverQuote').textContent = `«${endPhrase.text}»`;
  kamilaSpeak(endPhrase.text, endPhrase.audio, 2600, { channel: 'end' });
  gameOverModal.classList.add('open');
}

function restartStream() {
  startScreen.classList.remove('active');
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
  slowMultiplier = 1; slowTimer = 0;
  setFatigue(0); updateHudCounters(); updateViewersUi(); updateCooldownsUi(0);

  clearCurrentVoicePlayback();
  answeredClicksCount = 0;
  silenceTimerSec = 0;
  waitingForSilenceAfterVoice = false;

  // Всё синхронно, прямо в обработчике нажатия: так браузер разрешает звук
  game.running = true;
  game.lastFrameTime = performance.now();
  const startPhrase = pickStartPhrase();
  kamilaSpeak(startPhrase.text, startPhrase.audio, startPhrase.durationMs, {
    channel: 'intro',
    interruptibleByAnswer: true
  });
  spawnMessage();
}

document.getElementById('restartStreamBtn').addEventListener('click', restartStream);

function gameLoop(now) {
  const dt = Math.max(0, Math.min(0.1, (now - game.lastFrameTime) / 1000));
  game.lastFrameTime = now;
  if (game.running) {
    game.elapsedSec += dt;
    if (slowTimer > 0) { slowTimer -= dt; if (slowTimer <= 0) slowMultiplier = 1; }

    // Если вступительный файл или ответ на вопрос закончился и игрок ничего не жмёт 6 сек —
    // рандомно включаем файл из папки idle
    if (waitingForSilenceAfterVoice && !game.isTalking) {
      silenceTimerSec += dt;
      if (silenceTimerSec >= (CONFIG.idleDelaySec || 6.0)) {
        waitingForSilenceAfterVoice = false;
        silenceTimerSec = 0;
        const idlePhrase = pickIdlePhrase();
        kamilaSpeak(idlePhrase.text, idlePhrase.audio, 2400, { channel: 'idle' });
      }
    }

    // Усталость копится сама собой: от 0 до 100 за 50 секунд без действий
    setFatigue(game.fatigue + CONFIG.passiveFatiguePerSec * dt);

    // Зрители обновляются раз в секунду с микроколебаниями и общим ростом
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

  // Кнопка старта ждёт только JSON и список аудио (с таймаутами)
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
