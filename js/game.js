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

  // Несколько папок с озвучкой ответов на вопросы без ответа (выбирается случайная папка и случайный файл)
  wrongAudioFolders: [
    'audio/wrong_ba_me/',
    'audio/wrong_tired/'
  ],
  wrongAudioFiles: [
    'wrong_1.mp3',
    'wrong_2.mp3',
    'wrong_3.mp3'
  ]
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
  { id: 'standard', name: 'Стандартный внешний вид', desc: 'Базовый эфирный образ без лишнего пафоса.', xpCost: 0, starsCost: 0, outfitColor: '#4c1d95', hairColor: '#2b1b3d', extraType: 'none' },
  { id: 'succubus', name: 'Суккуб', desc: 'Рожки, тёмно-алый акцент и драма для чата.', xpCost: 90, starsCost: 25, outfitColor: '#7f1d1d', hairColor: '#1f1024', extraType: 'horns' },
  { id: 'catgirl', name: 'Кошкодевочка', desc: 'Ушки на месте, мяу по настроению.', xpCost: 140, starsCost: 40, outfitColor: '#831843', hairColor: '#3b2354', extraType: 'ears' },
  { id: 'larpmila', name: 'Ларпмила', desc: 'Легендарный постироничный ЛАРП-образ.', xpCost: 220, starsCost: 75, outfitColor: '#155e75', hairColor: '#164e63', extraType: 'visor' },
  { id: 'clown', name: 'Костюм клоуна', desc: 'Самый дорогой элитный наряд для тех, кто прошёл всё.', xpCost: 650, starsCost: 250, outfitColor: '#b91c1c', hairColor: '#ca8a04', extraType: 'clown' }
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

async function loadPoolsFromJson() {
  const entries = Object.entries(CONFIG.dataUrls);
  for (const [key, url] of entries) {
    try {
      const res = await fetch(url + '?t=' + Date.now());
      if (!res.ok) continue;
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        pools[key] = data;
      }
    } catch (_) {}
  }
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
const kamilaSvg = document.getElementById('kamilaSvg');
const svgOutfit = document.getElementById('svgOutfit');
const svgHairBack = document.getElementById('svgHairBack');
const svgBangs = document.getElementById('svgBangs');
const svgCostumeExtras = document.getElementById('svgCostumeExtras');
const svgMouth = document.getElementById('svgMouth');
const speechBubble = document.getElementById('speechBubble');
const speechText = document.getElementById('speechText');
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

  const cost = COSTUMES.find(c => c.id === saveData.equippedCostume) || COSTUMES[0];
  svgOutfit.setAttribute('fill', cost.outfitColor);
  svgHairBack.setAttribute('fill', cost.hairColor);
  svgBangs.setAttribute('fill', cost.hairColor);

  let extrasHtml = '';
  if (cost.extraType === 'horns') {
    extrasHtml = `<path d="M84 56 C72 30, 82 14, 96 48 Z" fill="#dc2626" /><path d="M156 56 C168 30, 158 14, 144 48 Z" fill="#dc2626" />`;
  } else if (cost.extraType === 'ears') {
    extrasHtml = `<polygon points="74,64 64,26 98,48" fill="${cost.hairColor}" /><polygon points="76,58 70,34 92,48" fill="#f472b6" /><polygon points="166,64 176,26 142,48" fill="${cost.hairColor}" /><polygon points="164,58 170,34 148,48" fill="#f472b6" />`;
  } else if (cost.extraType === 'visor') {
    extrasHtml = `<rect x="82" y="92" width="76" height="18" rx="7" fill="rgba(34, 211, 238, 0.35)" stroke="#22d3ee" stroke-width="2" />`;
  } else if (cost.extraType === 'clown') {
    extrasHtml = `<circle cx="120" cy="113" r="7" fill="#ef4444" /><circle cx="72" cy="128" r="14" fill="#ef4444" /><circle cx="168" cy="128" r="14" fill="#ef4444" /><path d="M74 176 L120 202 L166 176 L146 210 L120 192 L94 210 Z" fill="#facc15" />`;
  }
  svgCostumeExtras.innerHTML = extrasHtml;
  updateSpriteState();
}

function updateSpriteState() {
  const stateName = game.isTalking ? 'talk' : (game.fatigue >= 65 ? 'tired' : 'idle');
  const pngPath = CONFIG.sprites[stateName];
  const probe = new Image();
  probe.onload = () => {
    kamilaSprite.src = pngPath;
    kamilaSprite.style.display = 'block';
    kamilaSvg.style.display = 'none';
  };
  probe.onerror = () => {
    kamilaSprite.style.display = 'none';
    kamilaSvg.style.display = 'block';
  };
  probe.src = pngPath + '?v=' + stateName;

  if (game.isTalking) {
    if (!game.mouthInterval) {
      let open = true;
      game.mouthInterval = setInterval(() => {
        open = !open;
        svgMouth.setAttribute('ry', open ? '8.5' : '2.5');
        svgMouth.setAttribute('rx', open ? '9.5' : '7.5');
      }, 135);
    }
  } else {
    if (game.mouthInterval) {
      clearInterval(game.mouthInterval);
      game.mouthInterval = null;
    }
    svgMouth.setAttribute('ry', game.fatigue >= 65 ? '2' : '3.5');
    svgMouth.setAttribute('rx', game.fatigue >= 65 ? '5.5' : '8');
  }
}

function kamilaSpeak(text, audioUrl = null, durationMs = 2200) {
  speechText.textContent = text;
  speechBubble.classList.add('visible');
  if (game.talkTimeout) clearTimeout(game.talkTimeout);
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  game.isTalking = true;
  updateSpriteState();

  const finishTalking = () => {
    game.isTalking = false;
    updateSpriteState();
    setTimeout(() => { if (!game.isTalking) speechBubble.classList.remove('visible'); }, 900);
  };

  if (audioUrl) {
    currentAudio = new Audio(audioUrl);
    currentAudio.onended = finishTalking;
    currentAudio.onerror = () => { game.talkTimeout = setTimeout(finishTalking, durationMs); };
    currentAudio.play().catch(() => { game.talkTimeout = setTimeout(finishTalking, durationMs); });
  } else {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'ru-RU';
        utter.rate = 1.08;
        utter.onend = finishTalking;
        utter.onerror = () => { game.talkTimeout = setTimeout(finishTalking, durationMs); };
        window.speechSynthesis.speak(utter);
        return;
      } catch (_) {}
    }
    game.talkTimeout = setTimeout(finishTalking, durationMs);
  }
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

  if (msg.isColored) {
    addXp(CONFIG.xpPerRight);
    setFatigue(game.fatigue - CONFIG.fatigueDropRight);
    kamilaSpeak(msg.answerText, msg.answerAudio, 2200);
  } else {
    if (game.shieldActive) {
      game.shieldActive = false;
      kamilaSpeak('Щит спас от серого байта, красавчики!', null, 1500);
      return;
    }
    const wrongReply = WRONG_RESPONSES[Math.floor(Math.random() * WRONG_RESPONSES.length)];
    const wrongAudio = pickRandomWrongAudio();
    setFatigue(game.fatigue + CONFIG.fatigueGainWrong);
    kamilaSpeak(wrongReply, wrongAudio, 2000);
  }
}

let slowMultiplier = 1;
let slowTimer = 0;

function triggerSlowChat() {
  if (game.cooldowns.slow > 0 || !game.running) return;
  slowMultiplier = 0.35; slowTimer = 5.0; game.cooldowns.slow = 12;
  kamilaSpeak('Включаю слоу-чат, дышим потише…', null, 1600);
}
function triggerCalmFatigue() {
  if (game.cooldowns.calm > 0 || !game.running) return;
  setFatigue(game.fatigue - 30); game.cooldowns.calm = 15;
  kamilaSpeak('Холодный глоточек — усталость чуть отпустила.', null, 1600);
}
function triggerShield() {
  if (game.cooldowns.shield > 0 || !game.running) return;
  game.shieldActive = true; game.cooldowns.shield = 12;
  kamilaSpeak('Щит поднял — следующий серый клик не ударит.', null, 1600);
}
function triggerAutoAnswer() {
  if (game.cooldowns.auto > 0 || !game.running) return;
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
  chatPanel.style.height = Math.max(Math.max(130, vh * 0.20), Math.min(vh * 0.86, newHeightPx)) + 'px';
});
chatResizeHandle.addEventListener('pointerup', () => { isResizingChat = false; });
chatResizeHandle.addEventListener('pointercancel', () => { isResizingChat = false; });

function syncStartXpBadge() {
  if (startXpBadge) startXpBadge.textContent = `Баланс: ${saveData.xp} XP`;
}

function showStartScreen() {
  game.mode = 'start';
  game.running = false;
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (_) {}
  }
  game.isTalking = false;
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
  let html = '<div class="section-label">Костюмы Камилы</div>';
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
  document.getElementById('gameOverQuote').textContent = '«Всё, ребят, пора заканчивать стрим — я в хлам уставшая!»';
  kamilaSpeak('Пора заканчивать стрим… я всё!', null, 2400);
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
  game.running = true; game.elapsedSec = 0; game.earnedXp = 0; game.fatigue = 0;
  game.spawnTimer = 0.25; game.shieldActive = false;
  game.cooldowns = { slow: 0, calm: 0, shield: 0, auto: 0 };
  slowMultiplier = 1; slowTimer = 0;
  setFatigue(0); updateHudCounters(); updateViewersUi();
  spawnMessage();
  game.lastFrameTime = performance.now();
}

document.getElementById('restartStreamBtn').addEventListener('click', restartStream);

function gameLoop(now) {
  const dt = Math.min(0.1, (now - game.lastFrameTime) / 1000);
  game.lastFrameTime = now;
  if (game.running) {
    game.elapsedSec += dt;
    if (slowTimer > 0) { slowTimer -= dt; if (slowTimer <= 0) slowMultiplier = 1; }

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
  await loadPoolsFromJson();
  applyAppearance();
  updateHudCounters();
  updateViewersUi();
  setFatigue(0);
  showStartScreen();
  requestAnimationFrame(gameLoop);
})();
