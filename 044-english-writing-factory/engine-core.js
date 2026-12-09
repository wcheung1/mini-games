/* =========================================================================
   English Writing Magic Factory — Core Engine (Stage 1B + Stage 2 Personalised)
   - Cross-Platform 100% UK English (en-GB) TTS Engine (Default 0.80x)
   - Isolated localStorage Persistence (eng_write_factory_v1)
   - Custom Student Name & Multi-Profile Support (No robotic "Writer" default!)
   - 3-Colour Spaced-Repetition Memory & 4-Tier Smart Recommender
   ========================================================================= */
(function () {
  "use strict";

  var EWF = (window.EWF = window.EWF || {});

  /* =========================================================================
     1. CURRICULUM CONSTANTS (HK Primary P1–P6)
     ========================================================================= */
  var STORAGE_KEY = "eng_write_factory_v1";
  var POINTS_PER_GIFT = 100;
  var DEFAULT_GUEST_KEY = "__guest__";

  var MODULES = [
    {
      key: "mod1",
      name: "Word Upgrade",
      kidName: "Word Magic Island",
      kidDesc: "Swap boring words for vivid ones!",
      short: "Words",
      badge: "W",
      icon: "✨",
      color: "#0b7285",
      soft: "#e3fafc"
    },
    {
      key: "mod2",
      name: "Sentence Stretcher",
      kidName: "Sentence Builder City",
      kidDesc: "Stretch short sentences with rich details!",
      short: "Stretcher",
      badge: "S",
      icon: "🧱",
      color: "#2b8a3e",
      soft: "#ebfbee"
    },
    {
      key: "mod3",
      name: "Structures & Starters",
      kidName: "Logic Bridge Bay",
      kidDesc: "Connect ideas with smart starters!",
      short: "Structures",
      badge: "L",
      icon: "🌉",
      color: "#c2255c",
      soft: "#fff0f6"
    },
    {
      key: "mod4",
      name: "Collocations & Phrases",
      kidName: "Phrase Lab Island",
      kidDesc: "Master natural English & beat Chinglish!",
      short: "Phrases",
      badge: "P",
      icon: "🧪",
      color: "#6741d9",
      soft: "#f3f0ff"
    },
    {
      key: "mod5",
      name: "Dialogue & Punctuation",
      kidName: "Punctuation Bubble House",
      kidDesc: "Put speech marks & commas in the right spot!",
      short: "Punctuation",
      badge: "!",
      icon: "💬",
      color: "#d9480f",
      soft: "#fff4e6"
    }
  ];

  var THEMES = [
    { key: "ALL",         label: "🎒 All HK Themes",          desc: "Browse top-mark vocabulary, sentence starters and phrases across all Hong Kong primary writing themes." },
    { key: "picnic",      label: "🏕️ Picnic & Outings",       desc: "An Unforgettable Day / School Picnic — weather, scenery, exciting activities and joyful memories." },
    { key: "accident",    label: "🚑 Accident & Mishaps",     desc: "An Accident / A Naughty Incident — sudden events, vivid verbs, panic feelings and lessons learnt." },
    { key: "helping",     label: "🤝 Helping Others",         desc: "Helping Others / A Good Deed — kind actions, gratitude expressions and heartwarming story endings." },
    { key: "festivals",   label: "🏮 Festivals",              desc: "Festivals & Celebrations — Lunar New Year, Mid-Autumn Festival, Christmas, food and lively scenes." },
    { key: "people_pets", label: "🐶 People & Pets",          desc: "My Favourite Person / Pet — appearance, personality, funny habits and warm moments together." },
    { key: "environment", label: "🌍 Environment",            desc: "Protecting the Environment — green habits, persuasive structures and practical advice." }
  ];

  var ER_TAGS = [
    { key: "ALL",             label: "🩺 All Chinglish Fixes",     desc: "Target the most common mark-losing mistakes in Hong Kong primary English tests and TSA." },
    { key: "always_very",     label: "📝 #AlwaysUsingVery",        desc: "Stop repeating 'very happy / very good / very scared' — pick exact, vivid words instead!" },
    { key: "always_i",        label: "🔁 #EverySentenceStartsWithI", desc: "Break the 'I... Then I...' habit with time starters, adverbs and smart clauses." },
    { key: "chinglish_traps", label: "🚫 #ChinglishTraps",         desc: "Fix classic traps like 'open the light', 'very like', 'Although... but...' and 'Because... so...'." },
    { key: "tense_mixup",     label: "⏰ #TenseMixUp",             desc: "Keep story tenses consistent and pick accurate Past Tense action verbs." },
    { key: "dialogue_punct",  label: "💬 #DialoguePunctuation",    desc: "Stop losing marks on speech marks, commas, full stops and capital letters in dialogues." }
  ];

  var GRADES = [
    { num: 0, label: "All" },
    { num: 1, label: "P1" },
    { num: 2, label: "P2" },
    { num: 3, label: "P3" },
    { num: 4, label: "P4" },
    { num: 5, label: "P5" },
    { num: 6, label: "P6" }
  ];

  /* Default speed is "clear" (0.80x) for crisp primary-school listening */
  var SPEEDS = [
    { key: "slow",    label: "🐢 Slow",    short: "0.7x", rate: 0.70 },
    { key: "clear",   label: "👌 Clear",   short: "0.8x", rate: 0.80 },
    { key: "natural", label: "🚀 Natural", short: "1.0x", rate: 1.00 }
  ];

  var POS_META = {
    noun: { label: "Noun",       cls: "pos-noun", emoji: "🔵" },
    verb: { label: "Vivid Verb", cls: "pos-verb", emoji: "🔴" },
    adj:  { label: "Adj / Adv",  cls: "pos-adj",  emoji: "🟠" },
    conn: { label: "Connector",  cls: "pos-conn", emoji: "🟣" },
    base: { label: "Details",    cls: "pos-base", emoji: "⚪" }
  };

  /* 20 Collectible English Writing Buddy Stickers (4 per unit) */
  var STICKERS = [
    { id: "stk-m1-1", theme: "mod1", themeName: "Word Magic Island",       name: "Dash Cheetah",       emoji: "🐆💨", bg: "#e3fafc", accent: "#0b7285", motto: "Don't just walk — dash, stroll or tiptoe!" },
    { id: "stk-m1-2", theme: "mod1", themeName: "Word Magic Island",       name: "Gleaming Owl",       emoji: "🦉✨", bg: "#e3fafc", accent: "#1098ad", motto: "Drop 'very' and pick a sparkling word!" },
    { id: "stk-m1-3", theme: "mod1", themeName: "Word Magic Island",       name: "Moonbeam Bunny",     emoji: "🐇🌙", bg: "#e3fafc", accent: "#0c8599", motto: "Over the moon beats 'very happy' every time!" },
    { id: "stk-m1-4", theme: "mod1", themeName: "Word Magic Island",       name: "Drama Fox",          emoji: "🦊🎭", bg: "#e3fafc", accent: "#0b7285", motto: "Show, don't tell — let readers feel the scene!" },

    { id: "stk-m2-1", theme: "mod2", themeName: "Sentence Builder City",   name: "Brick Dino",         emoji: "🦕🧱", bg: "#ebfbee", accent: "#2b8a3e", motto: "Stack Who, What, Where and When with care!" },
    { id: "stk-m2-2", theme: "mod2", themeName: "Sentence Builder City",   name: "Stretch Giraffe",    emoji: "🦒🌟", bg: "#ebfbee", accent: "#37b24d", motto: "Stretch a tiny sentence into a vivid picture!" },
    { id: "stk-m2-3", theme: "mod2", themeName: "Sentence Builder City",   name: "Sensory Cat",        emoji: "🐱👂", bg: "#ebfbee", accent: "#2f9e44", motto: "Add sights, sounds and smells to bring scenes alive!" },
    { id: "stk-m2-4", theme: "mod2", themeName: "Sentence Builder City",   name: "Adverb Bee",         emoji: "🐝🎨", bg: "#ebfbee", accent: "#2b8a3e", motto: "Anxiously, eagerly, gently — adverbs add magic!" },

    { id: "stk-m3-1", theme: "mod3", themeName: "Logic Bridge Bay",        name: "Bridge Dolphin",     emoji: "🐬🌉", bg: "#fff0f6", accent: "#c2255c", motto: "Join short choppy sentences smoothly!" },
    { id: "stk-m3-2", theme: "mod3", themeName: "Logic Bridge Bay",        name: "Starter Rocket",     emoji: "🚀⚡", bg: "#fff0f6", accent: "#d63384", motto: "All of a sudden — great starters hook readers!" },
    { id: "stk-m3-3", theme: "mod3", themeName: "Logic Bridge Bay",        name: "Balance Lion",       emoji: "🦁⚖️", bg: "#fff0f6", accent: "#a61e4d", motto: "Use 'Although' WITHOUT 'but' — clean and strong!" },
    { id: "stk-m3-4", theme: "mod3", themeName: "Logic Bridge Bay",        name: "Clause Swan",        emoji: "🦢💎", bg: "#fff0f6", accent: "#c2255c", motto: "Not only smart, but also super stylish!" },

    { id: "stk-m4-1", theme: "mod4", themeName: "Phrase Lab Island",       name: "Switch Panda",       emoji: "🐼💡", bg: "#f3f0ff", accent: "#6741d9", motto: "Turn on the light — never 'open' it!" },
    { id: "stk-m4-2", theme: "mod4", themeName: "Phrase Lab Island",       name: "Potion Frog",        emoji: "🐸🧪", bg: "#f3f0ff", accent: "#7048e8", motto: "Make a mistake, do homework — natural pairs win!" },
    { id: "stk-m4-3", theme: "mod4", themeName: "Phrase Lab Island",       name: "Compass Husky",      emoji: "🐺🧭", bg: "#f3f0ff", accent: "#5f3dc4", motto: "Look after, find out, never give up!" },
    { id: "stk-m4-4", theme: "mod4", themeName: "Phrase Lab Island",       name: "Star Unicorn",       emoji: "🦄🌈", bg: "#f3f0ff", accent: "#7950f2", motto: "Burst into laughter with natural English!" },

    { id: "stk-m5-1", theme: "mod5", themeName: "Punctuation Bubble House",name: "Speech Duck",        emoji: "🦆💬", bg: "#fff4e6", accent: "#d9480f", motto: "Speech marks hug the words — punctuation stays inside!" },
    { id: "stk-m5-2", theme: "mod5", themeName: "Punctuation Bubble House",name: "Comma Hedgehog",     emoji: "🦔📌", bg: "#fff4e6", accent: "#e8590c", motto: "Commas give your reader a clear breathing pause!" },
    { id: "stk-m5-3", theme: "mod5", themeName: "Punctuation Bubble House",name: "Apostrophe Turtle",  emoji: "🐢✨", bg: "#fff4e6", accent: "#f76707", motto: "Master it's vs its and Tom's bag with ease!" },
    { id: "stk-m5-4", theme: "mod5", themeName: "Punctuation Bubble House",name: "Suspense Raccoon",   emoji: "🦝🎩", bg: "#fff4e6", accent: "#d9480f", motto: "A well-placed '!' or '...' builds thrilling drama!" }
  ];

  /* =========================================================================
     2. DATA NORMALISATION & MODULAR DATABASE LOADER
     ========================================================================= */
  function getModuleMeta(key) {
    for (var i = 0; i < MODULES.length; i++) {
      if (MODULES[i].key === key) return MODULES[i];
    }
    return MODULES[0];
  }

  function findSticker(id) {
    for (var i = 0; i < STICKERS.length; i++) {
      if (STICKERS[i].id === id) return STICKERS[i];
    }
    return null;
  }

  function normalizeItem(raw, modKey) {
    var mKey = raw.module || modKey || "mod1";
    var mod = getModuleMeta(mKey);
    var it = Object.assign({}, raw, { module: mKey });
    it.grade = Number(it.grade) || 1;
    if (!Array.isArray(it.themes)) it.themes = [];
    if (!Array.isArray(it.erTags)) it.erTags = [];
    if (!Array.isArray(it.examples)) it.examples = [];
    if (!Array.isArray(it.quiz)) it.quiz = [];
    if (!it.icon) it.icon = mod.icon;
    if (!it.preview) it.preview = it.grammarType || it.essaySlot || "";
    if (!it.speakTitle) it.speakTitle = it.title || "";
    return it;
  }

  var DATA = {};
  var DB_META = {};

  function rebuildData() {
    var ext = window.ENG_WRITECRAFT_DATA || {};
    var demo = window.ENG_WRITECRAFT_DEMO || {};
    MODULES.forEach(function (m) {
      var src = [];
      var sourceLabel = "Not loaded";
      var external = false;
      if (Array.isArray(ext[m.key]) && ext[m.key].length) {
        src = ext[m.key];
        sourceLabel = "Full DB (data-" + m.key + ".js)";
        external = true;
      } else if (Array.isArray(demo[m.key]) && demo[m.key].length) {
        src = demo[m.key];
        sourceLabel = "MVP Demo (data-demo.js)";
        external = false;
      }
      DATA[m.key] = src.map(function (item) { return normalizeItem(item, m.key); });
      DB_META[m.key] = {
        count: DATA[m.key].length,
        sourceLabel: sourceLabel,
        external: external,
        fileName: "data-" + m.key + ".js"
      };
    });
  }

  rebuildData();

  function getAllItems() {
    var out = [];
    MODULES.forEach(function (m) {
      if (Array.isArray(DATA[m.key])) out = out.concat(DATA[m.key]);
    });
    return out;
  }

  function findItemById(id) {
    var all = getAllItems();
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === id) return all[i];
    }
    return null;
  }

  /* =========================================================================
     3. PERSISTENCE & PERSONALISED STUDENT NAME HELPERS
     ========================================================================= */
  function loadStore() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      currentPlayer: "",
      players: {},
      voicePrefs: { ukVoice: "", mode: "smart" }
    };
  }

  var store = loadStore();
  if (!store.players || typeof store.players !== "object") store.players = {};
  if (!store.voicePrefs || typeof store.voicePrefs !== "object") store.voicePrefs = { ukVoice: "", hkVoice: "", mode: "smart" };
  if (typeof store.voicePrefs.hkVoice !== "string") store.voicePrefs.hkVoice = "";
  if (!store.uiMode) store.uiMode = "kid";
  if (typeof store.kidGrade !== "number") store.kidGrade = 0;
  if (!store.speed) store.speed = "clear"; // Default 0.80x
  if (typeof store.autoRead !== "boolean") store.autoRead = true;
  if (typeof store.lockEnglishOnly !== "boolean") store.lockEnglishOnly = false;
  if (typeof store.parentMathLock !== "boolean") store.parentMathLock = true;
  if (typeof store.namePromptDismissed !== "boolean") store.namePromptDismissed = false;

  /* Cleanly migrate legacy "Writer" placeholder from Stage 1D so kids pick their own name */
  if (store.currentPlayer === "Writer") {
    if (store.players["Writer"] && !store.players[DEFAULT_GUEST_KEY]) {
      store.players[DEFAULT_GUEST_KEY] = store.players["Writer"];
      delete store.players["Writer"];
    }
    store.currentPlayer = "";
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {}
  }

  function applyEnglishLockClass() {
    if (document.body) {
      document.body.classList.toggle("zh-locked", Boolean(store.lockEnglishOnly));
    }
  }
  applyEnglishLockClass();

  /* =========================================================================
     4. CENTRAL APPLICATION STATE
     ========================================================================= */
  var state = {
    viewMode: "skill", // "skill" | "theme" | "er" | "quiz" | "stickers"
    moduleKey: "mod1",
    themeKey: "ALL",
    erKey: "ALL",
    grade: 0,
    search: "",
    selectedId: null,
    speed: store.speed || "clear",
    playerName: store.currentPlayer || "",
    playingBtnId: null,

    /* Toy & Card States */
    wordPickIdx: {},
    expandStepIdx: {},
    bridgeFlipped: {},
    collocPickIdx: {},
    punctVariantIdx: {},
    labUpgraded: {},
    builderPicked: {},
    punctSlots: {},
    punctActiveSlot: {},
    zhTipOpen: {},

    /* Quiz Arena State (Stage 2) */
    qz: {
      screen: "hub", // "hub" | "play" | "done"
      modeKey: "smart",
      modeName: "",
      customScope: "ALL",
      customGrade: 0,
      customCount: 8,
      questions: [],
      idx: 0,
      score: 0,
      combo: 0,
      maxCombo: 0,
      pointsEarned: 0,
      answered: false,
      pickedOpt: -1,
      wrongItems: [],
      rightItems: []
    },

    /* Vault & Directory */
    favFilter: "ALL",
    favFlipMode: false,
    favFlippedIds: {},
    sidebarOpen: true,
    hideCompleted: false,

    /* Kids Adventure Mode */
    uiMode: store.uiMode,
    kidGrade: store.kidGrade,
    autoRead: store.autoRead,
    lockEnglishOnly: store.lockEnglishOnly,
    kidScreen: "home", // "home" | "island" | "lesson" | "quiz" | "stickers"
    kidIsland: "mod1",
    kidLessonId: null,
    kidStep: 0,
    kidQuizIdx: 0,
    kidQuizWrongMsg: "",
    kidQuizJustWrongOpt: -1,
    kidShowMonster: {},
    kidReplayQ: {}
  };

  /* =========================================================================
     5. PLAYER PROFILES, PROGRESS, POINTS & 3-COLOUR MEMORY
     ========================================================================= */
  function isPlaceholderName(name) {
    var clean = String(name || "").trim();
    return !clean || clean === DEFAULT_GUEST_KEY || clean === "Writer";
  }

  function hasCustomName() {
    return !isPlaceholderName(state.playerName);
  }

  function getActivePlayerKey(name) {
    var raw = (name !== undefined && name !== null) ? name : state.playerName;
    var clean = String(raw || "").trim();
    return clean ? clean : DEFAULT_GUEST_KEY;
  }

  function getDisplayName() {
    return hasCustomName() ? String(state.playerName).trim() : "My Name";
  }

  function getFriendlyName() {
    return hasCustomName() ? String(state.playerName).trim() : "friend";
  }

  function getSavedPlayerNames() {
    return Object.keys(store.players || {}).filter(function (k) {
      return !isPlaceholderName(k);
    });
  }

  function ensurePlayerShape(p) {
    if (!p.answers) p.answers = {};
    if (!Array.isArray(p.favs)) p.favs = [];
    if (typeof p.points !== "number") p.points = 0;
    if (!p.mem) p.mem = {};
    if (typeof p.bestCombo !== "number") p.bestCombo = 0;
    if (typeof p.quizRounds !== "number") p.quizRounds = 0;
    if (typeof p.giftsUsed !== "number") p.giftsUsed = 0;
    if (!Array.isArray(p.stickers)) p.stickers = [];
    if (typeof p.buddy !== "string") p.buddy = "";
    return p;
  }

  function getPlayerRecord(name) {
    var key = getActivePlayerKey(name);
    if (!store.players[key]) store.players[key] = {};
    return ensurePlayerShape(store.players[key]);
  }

  /* Set or switch player name; seamlessly carries over guest progress on first name entry */
  function setPlayerName(newName, migrateCurrent) {
    var clean = String(newName || "").trim().slice(0, 16);
    if (!clean) return false;
    var prevKey = getActivePlayerKey(state.playerName);
    var shouldMigrate = Boolean(migrateCurrent) || (prevKey === DEFAULT_GUEST_KEY && !store.players[clean]);

    if (shouldMigrate && prevKey !== clean && store.players[prevKey]) {
      if (!store.players[clean]) {
        store.players[clean] = store.players[prevKey];
        delete store.players[prevKey];
      }
    }

    state.playerName = clean;
    store.currentPlayer = clean;
    store.namePromptDismissed = true;
    getPlayerRecord(clean);
    saveStore();
    return true;
  }

  function getItemStars(itemId) {
    var rec = getPlayerRecord(state.playerName);
    var itemAns = rec.answers[itemId] || {};
    return Object.keys(itemAns).filter(function (k) { return Boolean(itemAns[k]); }).length;
  }

  function isQuestionSolved(itemId, qIdx) {
    var rec = getPlayerRecord(state.playerName);
    return Boolean(rec.answers[itemId] && rec.answers[itemId][qIdx]);
  }

  function getItemStarMeta(it) {
    var totalQ = Math.max((it && it.quiz ? it.quiz.length : 0), 3);
    var stars = it ? getItemStars(it.id) : 0;
    var missing = Math.max(0, totalQ - stars);
    var done = stars >= totalQ;
    var partial = !done && stars >= 1;
    return { stars: stars, totalQ: totalQ, missing: missing, done: done, partial: partial };
  }

  function isItemCompleted(it) {
    return getItemStarMeta(it).done;
  }

  function recordMemoryResult(itemId, isCorrect) {
    var rec = getPlayerRecord(state.playerName);
    if (!rec.mem[itemId]) rec.mem[itemId] = { w: 0, r: 0, s: 0, t: 0 };
    var m = rec.mem[itemId];
    if (isCorrect) {
      m.r += 1;
      m.s += 1;
    } else {
      m.w += 1;
      m.s = 0;
    }
    m.t = Date.now();
    saveStore();
  }

  /* 2 = 🔴 Urgent, 1 = 🟡 Review, 0 = 🟢 Mastered */
  function getMemoryBucket(item) {
    var rec = getPlayerRecord(state.playerName);
    var m = rec.mem[item.id] || { w: 0, r: 0, s: 0, t: 0 };
    var stars = getItemStars(item.id);
    var daysAgo = m.t ? (Date.now() - m.t) / 86400000 : 99;
    if (m.w > 0 && m.s < 2) return 2;
    if (stars === 0 && m.r === 0) return 2;
    if (stars >= 3 && (m.s >= 2 || (m.r >= 1 && m.w === 0)) && daysAgo < 14) return 0;
    return 1;
  }

  function getMemoryWeight(item) {
    var rec = getPlayerRecord(state.playerName);
    var m = rec.mem[item.id] || { w: 0, r: 0, s: 0, t: 0 };
    var bucket = getMemoryBucket(item);
    var daysAgo = m.t ? Math.min(30, (Date.now() - m.t) / 86400000) : 10;
    return bucket * 100 + (m.w * 25) - (m.s * 12) + daysAgo + Math.random() * 15;
  }

  function getPendingGifts(rec) {
    var totalEarned = Math.floor((rec.points || 0) / POINTS_PER_GIFT);
    var remaining = STICKERS.length - (rec.stickers || []).length;
    return Math.max(0, Math.min(remaining, totalEarned - (rec.giftsUsed || 0)));
  }

  function addPoints(delta, reason) {
    var rec = getPlayerRecord(state.playerName);
    var beforeGifts = getPendingGifts(rec);
    rec.points = (rec.points || 0) + delta;
    saveStore();
    var afterGifts = getPendingGifts(rec);
    if (afterGifts > beforeGifts) {
      showToast("🎁 " + POINTS_PER_GIFT + " points reached! Open a Mystery Sticker Box in Stickers!");
    } else if (reason) {
      showToast(reason + " (+" + delta + " pts)");
    }
  }

  function markQuestionSolved(itemId, qIdx) {
    var rec = getPlayerRecord(state.playerName);
    if (!rec.answers[itemId]) rec.answers[itemId] = {};
    var wasSolved = Boolean(rec.answers[itemId][qIdx]);
    rec.answers[itemId][qIdx] = true;
    if (!wasSolved) {
      var item = findItemById(itemId);
      var totalQ = item && item.quiz ? item.quiz.length : 3;
      var nowStars = getItemStars(itemId);
      var bonus = 15;
      var msg = "⭐ Star earned!";
      if (nowStars >= totalQ) {
        bonus += 20;
        msg = "🎉 Lesson mastered!";
        launchConfetti(28);
      }
      recordMemoryResult(itemId, true);
      addPoints(bonus, msg);
    } else {
      saveStore();
    }
  }

  function isFav(itemId) {
    return getPlayerRecord(state.playerName).favs.indexOf(itemId) >= 0;
  }

  function toggleFav(itemId) {
    var rec = getPlayerRecord(state.playerName);
    var idx = rec.favs.indexOf(itemId);
    if (idx >= 0) {
      rec.favs.splice(idx, 1);
      showToast("Removed from My Writing Vault");
    } else {
      rec.favs.push(itemId);
      showToast("⭐ Saved to My Writing Vault!");
    }
    saveStore();
  }

  /* =========================================================================
     6. 4-TIER SMART NEXT-LEVEL RECOMMENDER
     ========================================================================= */
  function getKidItems(modKey) {
    var list = modKey ? (DATA[modKey] || []).slice() : getAllItems();
    if (state.kidGrade > 0) {
      list = list.filter(function (it) { return Number(it.grade) === state.kidGrade; });
    }
    return list;
  }

  function getSmartNextRecommendation(currentItem) {
    var allGradeItems = getKidItems(null);
    if (!allGradeItems.length) {
      return { kind: "empty", item: null, islandConquered: false, gradeCompleted: false };
    }

    if (!currentItem) {
      var partial = allGradeItems.find(function (it) { return getItemStarMeta(it).partial; });
      if (partial) return { kind: "home-partial", item: partial, islandConquered: false, gradeCompleted: false };
      var todo = allGradeItems.find(function (it) { return !isItemCompleted(it); });
      if (todo) return { kind: "home-next", item: todo, islandConquered: false, gradeCompleted: false };
      return { kind: "all-done", item: null, islandConquered: true, gradeCompleted: true };
    }

    var modList = getKidItems(currentItem.module);
    var curIdx = modList.findIndex(function (x) { return x.id === currentItem.id; });

    if (curIdx >= 0) {
      for (var i = curIdx + 1; i < modList.length; i++) {
        if (!isItemCompleted(modList[i])) {
          return { kind: "same-island", item: modList[i], islandConquered: false, gradeCompleted: false };
        }
      }
      for (var j = 0; j < curIdx; j++) {
        if (!isItemCompleted(modList[j])) {
          return { kind: "same-island-catchup", item: modList[j], islandConquered: false, gradeCompleted: false };
        }
      }
    }

    var curModIdx = Math.max(0, MODULES.findIndex(function (m) { return m.key === currentItem.module; }));
    for (var offset = 1; offset < MODULES.length; offset++) {
      var nextMod = MODULES[(curModIdx + offset) % MODULES.length];
      var nextList = getKidItems(nextMod.key);
      var partialOnIsland = nextList.find(function (it) { return getItemStarMeta(it).partial; });
      if (partialOnIsland) {
        return { kind: "next-island", item: partialOnIsland, islandConquered: true, gradeCompleted: false };
      }
      var todoOnIsland = nextList.find(function (it) { return !isItemCompleted(it); });
      if (todoOnIsland) {
        return { kind: "next-island", item: todoOnIsland, islandConquered: true, gradeCompleted: false };
      }
    }

    return { kind: "all-done", item: null, islandConquered: true, gradeCompleted: true };
  }

  function findNextKidLesson() {
    var rec = getSmartNextRecommendation(null);
    if (rec.item) return rec.item;
    var all = getKidItems(null);
    return all.length ? all[0] : null;
  }

  /* =========================================================================
     7. 100% PURE BRITISH ENGLISH (en-GB) CROSS-PLATFORM TTS ENGINE
     ========================================================================= */
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var S = window.speechSynthesis || null;
  window.__uttPool = window.__uttPool || [];
  var speechGen = 0;

  var NOVELTY_RE = /grandma|grandpa|reed|shelley|flo|eddy|sandy|rocko|bahh|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|bad news|good news|hysterical|ralph|fred|junior|kathy/i;
  var UK_NAME_RE = /\b(ryan|sonia|libby|maisie|daniel|arthur|martha|serena|kate|jamie|oliver|stephanie)\b|google uk english|united kingdom|british/i;
  var NON_UK_LANG_RE = /^en[-_](us|au|in|ie|za|nz|ca|sg)\b/i;

  function getVoicesList() {
    return S ? (S.getVoices() || []) : [];
  }

  function normLang(lang) {
    return String(lang || "").replace(/_/g, "-").toLowerCase();
  }

  function isUkVoice(v) {
    if (!v) return false;
    var l = normLang(v.lang);
    var n = String(v.name || "");
    if (NOVELTY_RE.test(n)) return false;
    if (/^en-gb\b/.test(l)) return true;
    if (NON_UK_LANG_RE.test(l)) return false;
    return UK_NAME_RE.test(n);
  }

  function scoreUkVoice(v) {
    var score = 0;
    var n = String(v.name || "");
    var u = String(v.voiceURI || "");
    var full = n + " " + u;
    var l = normLang(v.lang);

    if (/\bryan\b/i.test(n)) score += 220;
    else if (/\bsonia\b/i.test(n)) score += 205;
    else if (/\blibby\b/i.test(n)) score += 195;
    else if (/\bmaisie\b/i.test(n)) score += 185;
    else if (/\bdaniel\b/i.test(n)) score += 170;
    else if (/\barthur\b/i.test(n)) score += 165;
    else if (/\bmartha\b/i.test(n)) score += 160;
    else if (/\bserena\b/i.test(n)) score += 155;
    else if (/\bkate\b/i.test(n)) score += 150;
    else if (/\bjamie\b/i.test(n)) score += 145;
    else if (/\boliver\b/i.test(n)) score += 140;
    else if (/google uk english male/i.test(n)) score += 135;
    else if (/google uk english female/i.test(n)) score += 130;
    else if (/google uk english/i.test(n)) score += 125;

    if (/natural|online/i.test(full)) score += 18;
    if (/enhanced|premium/i.test(full)) score += 14;
    if (/^en-gb\b/.test(l)) score += 12;
    if (/siri/i.test(full)) score -= 18;
    if (v.localService) score += 5;

    return score;
  }

  var UKVoice = {
    list: function () {
      return getVoicesList().filter(isUkVoice).slice().sort(function (a, b) {
        return scoreUkVoice(b) - scoreUkVoice(a);
      });
    },
    pick: function () {
      var pool = this.list();
      if (!pool.length) return null;
      var pref = store.voicePrefs && store.voicePrefs.ukVoice;
      if (pref) {
        var hit = pool.find(function (v) { return v.name === pref; });
        if (hit) return hit;
      }
      return pool[0] || null;
    }
  };

  /* Hong Kong Cantonese (zh-HK / yue) Helper Voice — Strictly excludes Mandarin */
  var MANDARIN_RE = /^zh[-_](cn|tw|sg)|^cmn|mandarin|putonghua|ting-?ting|mei-?jia|xiaoxiao|yunxi|yunjian|xiaoyi|hsiaochen|hsiaoyu|yunjhe/i;
  var HK_NAME_RE = /sin-?ji|hiugaai|hiumaan|wanlung|aasing|cantonese|hong\s*kong|粵語|廣東話|善怡|曉佳|曉曼|雲龍/i;

  function isHkVoice(v) {
    if (!v) return false;
    var l = normLang(v.lang);
    var n = String(v.name || "");
    if (NOVELTY_RE.test(n)) return false;
    if (/^(zh-hk|yue)/.test(l)) return true;
    if (MANDARIN_RE.test(l) || MANDARIN_RE.test(n)) return false;
    return HK_NAME_RE.test(n);
  }

  function scoreHkVoice(v) {
    var score = 0;
    var n = String(v.name || "");
    var u = String(v.voiceURI || "");
    var full = n + " " + u;
    var l = normLang(v.lang);

    /* Desktop Edge HK Cantonese Natural Voices */
    if (/hiugaai|曉佳/i.test(n)) score += 220;
    else if (/hiumaan|曉曼/i.test(n)) score += 205;
    else if (/wanlung|雲龍/i.test(n)) score += 195;
    /* Apple iPadOS / macOS HK Cantonese Voices */
    else if (/sin-?ji|善怡/i.test(n)) score += 180;
    else if (/aasing|阿星/i.test(n)) score += 170;
    /* Chrome / Android Cantonese */
    else if (/google.*(粵語|cantonese|hong\s*kong)/i.test(n)) score += 155;

    if (/natural|online/i.test(full)) score += 18;
    if (/enhanced|premium/i.test(full)) score += 15;
    if (/^zh-hk/.test(l)) score += 12;
    else if (/^yue/.test(l)) score += 10;
    if (/siri/i.test(full)) score -= 18;
    if (v.localService) score += 5;

    return score;
  }

  var HKVoice = {
    list: function () {
      return getVoicesList().filter(isHkVoice).slice().sort(function (a, b) {
        return scoreHkVoice(b) - scoreHkVoice(a);
      });
    },
    pick: function () {
      var pool = this.list();
      if (!pool.length) return null;
      var pref = store.voicePrefs && store.voicePrefs.hkVoice;
      if (pref) {
        var hit = pool.find(function (v) { return v.name === pref; });
        if (hit) return hit;
      }
      return pool[0] || null;
    }
  };

  var PUNCT_SPOKEN_MAP = {
    "\"": "speech mark",
    "“": "opening speech mark",
    "”": "closing speech mark",
    ",": "comma",
    ".": "full stop",
    "?": "question mark",
    "!": "exclamation mark",
    "'": "apostrophe",
    ":": "colon",
    ";": "semicolon",
    "-": "hyphen",
    "...": "ellipsis"
  };

  function splitTextForSpeech(raw) {
    var trimmed = String(raw || "").trim();
    if (!trimmed) return [];
    if (PUNCT_SPOKEN_MAP[trimmed]) return [PUNCT_SPOKEN_MAP[trimmed]];

    var clean = trimmed
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0E}\u{FE0F}\u{200D}]/gu, "")
      .replace(/[①②③④⑤⑥⑦⑧⑨⑩]/g, "")
      .replace(/[→➜↔｜|·•]/g, ", ")
      .replace(/[✔✘★☆✅❌]/g, "")
      .replace(/\s+/g, " ")
      .replace(/,\s*,+/g, ", ")
      .replace(/^[,;:\s]+/, "")
      .trim();

    if (!clean) return [];
    if (clean.length <= 130) return [clean];

    var sentences = clean.match(/[^.!?]+[.!?]*/g) || [clean];
    var chunks = [];
    var buf = "";
    for (var i = 0; i < sentences.length; i++) {
      var seg = sentences[i].trim();
      if (!seg) continue;
      if ((buf + " " + seg).trim().length <= 130) {
        buf = (buf ? buf + " " : "") + seg;
      } else {
        if (buf) chunks.push(buf);
        buf = seg;
      }
    }
    if (buf) chunks.push(buf);
    return chunks;
  }

  function clearPlayingBtn() {
    if (state.playingBtnId) {
      var el = document.querySelector('[data-tts-id="' + state.playingBtnId + '"]');
      if (el) el.classList.remove("playing");
      state.playingBtnId = null;
    }
  }

  function stopSpeech() {
    speechGen++;
    if (S) {
      try { S.cancel(); } catch (e) {}
    }
    window.__uttPool.length = 0;
    clearPlayingBtn();
  }

  function getSpeedObj() {
    for (var i = 0; i < SPEEDS.length; i++) {
      if (SPEEDS[i].key === state.speed) return SPEEDS[i];
    }
    return SPEEDS[1];
  }

  function speakUK(rawText, btnId) {
    if (!S) {
      showToast("Your browser does not support speech synthesis.");
      return;
    }
    var wasSame = Boolean(btnId && state.playingBtnId === btnId);
    var wasBusy = Boolean(S.speaking || S.pending);
    stopSpeech();
    if (wasSame) return;

    var chunks = splitTextForSpeech(rawText);
    if (!chunks.length) return;

    var chosen = UKVoice.pick();
    var mode = (store.voicePrefs && store.voicePrefs.mode) || "smart";
    var rate = getSpeedObj().rate;
    var myGen = ++speechGen;

    if (btnId) {
      var btn = document.querySelector('[data-tts-id="' + btnId + '"]');
      if (btn) btn.classList.add("playing");
      state.playingBtnId = btnId;
    }

    function playIndex(idx) {
      if (myGen !== speechGen) return;
      if (idx >= chunks.length) {
        window.__uttPool.length = 0;
        clearPlayingBtn();
        return;
      }
      var u = new SpeechSynthesisUtterance(chunks[idx]);
      if (mode === "lang-only" || !chosen) {
        u.lang = "en-GB";
      } else {
        u.voice = chosen;
        u.lang = String(chosen.lang || "en-GB").replace(/_/g, "-");
      }
      u.rate = rate;
      u.pitch = 1.0;
      u.volume = 1.0;
      window.__uttPool.push(u);

      var done = false;
      var advance = function () {
        if (done || myGen !== speechGen) return;
        done = true;
        var pos = window.__uttPool.indexOf(u);
        if (pos >= 0) window.__uttPool.splice(pos, 1);
        playIndex(idx + 1);
      };

      u.onend = advance;
      u.onerror = function () {
        if (myGen !== speechGen) return;
        done = true;
        window.__uttPool.length = 0;
        clearPlayingBtn();
      };

      try {
        if (S.paused) S.resume();
        S.speak(u);
      } catch (e) {
        clearPlayingBtn();
      }
    }

    if (wasBusy) {
      setTimeout(function () { playIndex(0); }, 40);
    } else {
      playIndex(0);
    }
  }

  function splitCantoneseForSpeech(raw) {
    var clean = String(raw || "")
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0E}\u{FE0F}\u{200D}]/gu, "")
      .replace(/[①②③④⑤⑥⑦⑧⑨⑩✔✘★☆✅❌]/g, "")
      .replace(/[→➜↔｜|·•]/g, "，")
      .replace(/\s+/g, " ")
      .trim();

    if (!clean) return [];
    if (clean.length <= 75) return [clean];

    var parts = clean.match(/[^。！？；;.!?]+[。！？；;.!?]*/g) || [clean];
    var chunks = [];
    var buf = "";
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i].trim();
      if (!seg) continue;
      if ((buf + seg).length <= 75) {
        buf += seg;
      } else {
        if (buf) chunks.push(buf);
        buf = seg;
      }
    }
    if (buf) chunks.push(buf);
    return chunks;
  }

  function getCantoneseRate() {
    if (state.speed === "slow") return 0.85;
    if (state.speed === "natural") return 1.05;
    return 0.95; /* Clear default for HK Cantonese */
  }

  function speakCantonese(rawText, btnId) {
    if (!S) {
      showToast("你的瀏覽器不支援語音朗讀。");
      return;
    }
    var wasSame = Boolean(btnId && state.playingBtnId === btnId);
    var wasBusy = Boolean(S.speaking || S.pending);
    stopSpeech();
    if (wasSame) return;

    var chunks = splitCantoneseForSpeech(rawText);
    if (!chunks.length) return;

    var chosen = HKVoice.pick();
    var mode = (store.voicePrefs && store.voicePrefs.mode) || "smart";
    var rate = getCantoneseRate();
    var myGen = ++speechGen;

    if (btnId) {
      var btn = document.querySelector('[data-tts-id="' + btnId + '"]');
      if (btn) btn.classList.add("playing");
      state.playingBtnId = btnId;
    }

    function playIndex(idx) {
      if (myGen !== speechGen) return;
      if (idx >= chunks.length) {
        window.__uttPool.length = 0;
        clearPlayingBtn();
        return;
      }
      var u = new SpeechSynthesisUtterance(chunks[idx]);
      if (mode === "lang-only" || !chosen) {
        u.lang = "zh-HK";
      } else {
        u.voice = chosen;
        u.lang = String(chosen.lang || "zh-HK").replace(/_/g, "-");
      }
      u.rate = rate;
      u.pitch = 1.0;
      u.volume = 1.0;
      window.__uttPool.push(u);

      var done = false;
      var advance = function () {
        if (done || myGen !== speechGen) return;
        done = true;
        var pos = window.__uttPool.indexOf(u);
        if (pos >= 0) window.__uttPool.splice(pos, 1);
        playIndex(idx + 1);
      };

      u.onend = advance;
      u.onerror = function () {
        if (myGen !== speechGen) return;
        done = true;
        window.__uttPool.length = 0;
        clearPlayingBtn();
      };

      try {
        if (S.paused) S.resume();
        S.speak(u);
      } catch (e) {
        clearPlayingBtn();
      }
    }

    if (wasBusy) {
      setTimeout(function () { playIndex(0); }, 40);
    } else {
      playIndex(0);
    }
  }

  function autoSpeakKid(text, btnId) {
    if (state.uiMode !== "kid" || !state.autoRead || !text) return;
    speakUK(text, btnId || "kid-auto");
  }

  function updateVoiceStatusBtn() {
    var btn = document.getElementById("voiceStatusBtn");
    if (!btn) return;
    var uk = UKVoice.pick();
    if (uk) {
      btn.textContent = "🔊 UK ✓";
      btn.className = "tool-btn ok";
      btn.title = "Active UK Voice: " + uk.name + " (" + uk.lang + ")";
    } else if (getVoicesList().length > 0) {
      btn.textContent = "⚠️ Check UK Voice";
      btn.className = "tool-btn warn";
      btn.title = "No en-GB voice detected — tap to check settings";
    } else {
      btn.textContent = "🔊 Voice";
      btn.className = "tool-btn";
    }
  }

  if (S) {
    updateVoiceStatusBtn();
    try { S.addEventListener("voiceschanged", updateVoiceStatusBtn); } catch (e) { S.onvoiceschanged = updateVoiceStatusBtn; }
    setTimeout(updateVoiceStatusBtn, 400);
    setTimeout(updateVoiceStatusBtn, 1400);
  }

  /* =========================================================================
     8. UI & FORMATTING UTILITIES
     ========================================================================= */
  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2700);
  }

  function launchConfetti(count) {
    var colors = ["#0b7285", "#ffd43b", "#6741d9", "#2b8a3e", "#d9480f", "#c2255c"];
    var box = document.createElement("div");
    box.className = "confetti-layer";
    for (var i = 0; i < (count || 30); i++) {
      var piece = document.createElement("i");
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.45) + "s";
      piece.style.animationDuration = (1.3 + Math.random() * 0.8) + "s";
      box.appendChild(piece);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 2300);
  }

  function shuffleArr(list) {
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeRegExp(str) {
    return String(str || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function getGradeLabel(g) {
    var n = Number(g) || 0;
    if (n === 0) return "All Levels";
    return "P" + n;
  }

  function applyThemeForItem(item) {
    var modKey = item ? item.module : state.moduleKey;
    var mod = getModuleMeta(modKey);
    document.documentElement.style.setProperty("--theme", mod.color);
    document.documentElement.style.setProperty("--theme-soft", mod.soft);
  }

  function ttsMini(text, id, label) {
    var clean = String(text || "").trim();
    if (!clean) return "";
    return '<button type="button" class="tts-mini" data-tts-id="' + esc(id) + '" data-tts-text="' + esc(clean) + '" title="Listen in UK English">' + (label || "🔊") + "</button>";
  }

  function ttsCircle(text, id, label, small) {
    var clean = String(text || "").trim();
    if (!clean) return "";
    return '<button type="button" class="tts-circle ' + (small ? "sm" : "") + '" data-tts-id="' + esc(id) + '" data-tts-text="' + esc(clean) + '" title="Listen in UK English">' + (label || "🔊") + "</button>";
  }

  function ttsBtnSm(text, id, label) {
    var clean = String(text || "").trim();
    if (!clean) return "";
    return '<button type="button" class="btn-tts-sm" data-tts-id="' + esc(id) + '" data-tts-text="' + esc(clean) + '" title="Listen in UK English">' + (label || "🔊 Listen") + "</button>";
  }

  function ttsCantoneseMini(text, id, label) {
    var clean = String(text || "").trim();
    if (!clean) return "";
    return '<button type="button" class="tts-yue-btn" data-tts-id="' + esc(id) + '" data-tts-lang="zh-HK" data-tts-text="' + esc(clean) + '" title="用廣東話朗讀">' + (label || "🔊 廣東話") + "</button>";
  }

  function zhTipHtml(zhText, tipKey) {
    if (!zhText || state.lockEnglishOnly) return "";
    var isOpen = Boolean(state.zhTipOpen[tipKey]);
    return (
      '<div class="zh-tip-wrap">' +
        '<button type="button" class="zh-tip-btn" data-zhtip-key="' + esc(tipKey) + '">' +
          (isOpen ? "💡 收起中文小貼士 ▲" : "💡 中文小貼士 ▼") +
        "</button>" +
        (isOpen
          ? (
              '<div class="zh-tip-drawer">' +
                '<div class="zh-tip-drawer-head">' +
                  '<span>💡 廣東話小貼士</span>' +
                  ttsCantoneseMini(zhText, "zhtip-yue-" + tipKey, "🔊 廣東話") +
                "</div>" +
                '<div class="zh-tip-drawer-body">' + esc(zhText) + "</div>" +
              "</div>"
            )
          : "") +
      "</div>"
    );
  }

  function posClass(pos) {
    return (POS_META[pos] && POS_META[pos].cls) ? POS_META[pos].cls : "pos-base";
  }

  function renderPosLegend() {
    return (
      '<div class="pos-legend-row">' +
        '<span class="pos-badge pos-noun">🔵 Noun</span>' +
        '<span class="pos-badge pos-verb">🔴 Vivid Verb</span>' +
        '<span class="pos-badge pos-adj">🟠 Adj / Adv</span>' +
        '<span class="pos-badge pos-conn">🟣 Connector</span>' +
      "</div>"
    );
  }

  function highlightKeyword(sentence, item) {
    var raw = String(sentence || "");
    if (!raw) return "";

    if (item && item.module === "mod5") {
      var marks = (Array.isArray(item.highlightPunct) && item.highlightPunct.length)
        ? item.highlightPunct
        : ["\"", "!", "?", ",", ":", "..."];
      var escMarks = marks.map(function (mk) { return escapeRegExp(esc(mk)); })
        .sort(function (a, b) { return b.length - a.length; });
      var pre = new RegExp("(" + escMarks.join("|") + ")", "g");
      return esc(raw).replace(pre, '<span class="punct-mark-hl">$1</span>');
    }

    var targets = [];
    if (item && Array.isArray(item.highlightWords) && item.highlightWords.length) {
      targets = targets.concat(item.highlightWords);
    } else if (item && item.wordUpgrade && Array.isArray(item.wordUpgrade.options)) {
      item.wordUpgrade.options.forEach(function (o) { if (o.word) targets.push(o.word); });
    } else if (item && item.collocationLab && Array.isArray(item.collocationLab.options)) {
      item.collocationLab.options.forEach(function (o) { if (o.phrase) targets.push(o.phrase); });
    }

    var cleanTargets = targets
      .map(function (t) { return String(t || "").trim(); })
      .filter(Boolean)
      .sort(function (a, b) { return b.length - a.length; });

    if (!cleanTargets.length) return esc(raw);

    var patternParts = cleanTargets.map(function (t) {
      var e = escapeRegExp(esc(t));
      var lead = /^[A-Za-z0-9]/.test(t) ? "\\b" : "";
      var trail = /[A-Za-z0-9]$/.test(t) ? "\\b" : "";
      return lead + e + trail;
    });

    var regex = new RegExp("(" + patternParts.join("|") + ")", "gi");
    return esc(raw).replace(regex, '<span class="hl">$1</span>');
  }

  function normalizeChip(entry) {
    if (entry && typeof entry === "object") {
      return { text: String(entry.t || entry.text || ""), pos: entry.pos || "base" };
    }
    return { text: String(entry || ""), pos: "base" };
  }

  function getShuffledChips(item, q) {
    var ans = Array.isArray(q.answer) ? q.answer : [];
    var indexed = ans.map(function (entry, origIdx) {
      var c = normalizeChip(entry);
      return { text: c.text, pos: c.pos, origIdx: origIdx };
    });
    var seed = String(item.id || "x").split("").reduce(function (a, ch) { return a + ch.charCodeAt(0); }, 0);
    var arr = indexed.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = (seed + i * 7) % (i + 1);
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    if (arr.length > 1 && arr.every(function (c, idx) { return c.origIdx === idx; })) {
      var t0 = arr[0];
      arr[0] = arr[1];
      arr[1] = t0;
    }
    return arr;
  }

  function joinEnglishChips(texts) {
    var out = "";
    for (var i = 0; i < texts.length; i++) {
      var part = String(texts[i] || "").trim();
      if (!part) continue;
      if (!out) {
        out = part;
      } else if (/^[,.;:!?'"’”)]/.test(part)) {
        out += part;
      } else {
        out += " " + part;
      }
    }
    return out;
  }

  function renderOwlSVG() {
    return (
      '<svg viewBox="0 0 110 118" width="86" height="92" aria-hidden="true">' +
        '<polygon points="24,30 16,8 38,20" fill="#0b7285" stroke="#241e33" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<polygon points="86,30 94,8 72,20" fill="#0b7285" stroke="#241e33" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<ellipse cx="55" cy="60" rx="38" ry="40" fill="#15aabf" stroke="#241e33" stroke-width="3.5"/>' +
        '<ellipse cx="55" cy="74" rx="24" ry="22" fill="#e3fafc"/>' +
        '<circle cx="40" cy="48" r="14" fill="#fff" stroke="#241e33" stroke-width="3.2"/>' +
        '<circle cx="70" cy="48" r="14" fill="#fff" stroke="#241e33" stroke-width="3.2"/>' +
        '<line x1="54" y1="48" x2="56" y2="48" stroke="#241e33" stroke-width="3.5"/>' +
        '<circle cx="42" cy="48" r="5" fill="#241e33"/>' +
        '<circle cx="68" cy="48" r="5" fill="#241e33"/>' +
        '<circle cx="44" cy="46" r="1.8" fill="#fff"/>' +
        '<circle cx="70" cy="46" r="1.8" fill="#fff"/>' +
        '<polygon points="55,56 49,64 61,64" fill="#ffd84d" stroke="#241e33" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<rect x="24" y="82" width="62" height="28" rx="7" fill="#ffd84d" stroke="#241e33" stroke-width="3"/>' +
        '<text x="55" y="101" text-anchor="middle" fill="#241e33" font-size="12.5" font-weight="900" font-family="Nunito,sans-serif">QUIZ</text>' +
      "</svg>"
    );
  }

  function renderStickerSVG(stk, locked) {
    if (locked || !stk) {
      return (
        '<svg viewBox="0 0 110 110" class="stk-svg-box" aria-hidden="true">' +
          '<circle cx="55" cy="55" r="46" fill="#e9ecef" stroke="#868e96" stroke-width="3.5" stroke-dasharray="6 4"/>' +
          '<text x="55" y="68" text-anchor="middle" font-size="38" fill="#868e96">🔒</text>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 110 110" class="stk-svg-box" aria-hidden="true">' +
        '<circle cx="55" cy="55" r="48" fill="' + stk.bg + '" stroke="#241e33" stroke-width="3.5"/>' +
        '<circle cx="55" cy="55" r="40" fill="' + stk.accent + '" opacity="0.18"/>' +
        '<circle cx="24" cy="24" r="5" fill="#ffd84d" stroke="#241e33" stroke-width="1.8"/>' +
        '<circle cx="88" cy="28" r="4" fill="#fff" stroke="#241e33" stroke-width="1.5"/>' +
        '<text x="55" y="66" text-anchor="middle" font-size="34">' + stk.emoji + "</text>" +
      "</svg>"
    );
  }

  /* Export Core API onto window.EWF */
  Object.assign(EWF, {
    STORAGE_KEY: STORAGE_KEY,
    POINTS_PER_GIFT: POINTS_PER_GIFT,
    DEFAULT_GUEST_KEY: DEFAULT_GUEST_KEY,
    MODULES: MODULES,
    THEMES: THEMES,
    ER_TAGS: ER_TAGS,
    GRADES: GRADES,
    SPEEDS: SPEEDS,
    POS_META: POS_META,
    STICKERS: STICKERS,
    DATA: DATA,
    DB_META: DB_META,
    store: store,
    state: state,
    isIOS: isIOS,
    UKVoice: UKVoice,
    HKVoice: HKVoice,

    rebuildData: rebuildData,
    getAllItems: getAllItems,
    findItemById: findItemById,
    getModuleMeta: getModuleMeta,
    findSticker: findSticker,

    saveStore: saveStore,
    applyEnglishLockClass: applyEnglishLockClass,
    isPlaceholderName: isPlaceholderName,
    hasCustomName: hasCustomName,
    getActivePlayerKey: getActivePlayerKey,
    getDisplayName: getDisplayName,
    getFriendlyName: getFriendlyName,
    getSavedPlayerNames: getSavedPlayerNames,
    setPlayerName: setPlayerName,
    getPlayerRecord: getPlayerRecord,

    getItemStars: getItemStars,
    isQuestionSolved: isQuestionSolved,
    getItemStarMeta: getItemStarMeta,
    isItemCompleted: isItemCompleted,
    recordMemoryResult: recordMemoryResult,
    getMemoryBucket: getMemoryBucket,
    getMemoryWeight: getMemoryWeight,
    getPendingGifts: getPendingGifts,
    addPoints: addPoints,
    markQuestionSolved: markQuestionSolved,
    isFav: isFav,
    toggleFav: toggleFav,

    getKidItems: getKidItems,
    getSmartNextRecommendation: getSmartNextRecommendation,
    findNextKidLesson: findNextKidLesson,

    speakUK: speakUK,
    speakCantonese: speakCantonese,
    stopSpeech: stopSpeech,
    autoSpeakKid: autoSpeakKid,
    updateVoiceStatusBtn: updateVoiceStatusBtn,
    getSpeedObj: getSpeedObj,

    showToast: showToast,
    launchConfetti: launchConfetti,
    shuffleArr: shuffleArr,
    esc: esc,
    getGradeLabel: getGradeLabel,
    applyThemeForItem: applyThemeForItem,
    ttsMini: ttsMini,
    ttsCircle: ttsCircle,
    ttsBtnSm: ttsBtnSm,
    ttsCantoneseMini: ttsCantoneseMini,
    zhTipHtml: zhTipHtml,
    posClass: posClass,
    renderPosLegend: renderPosLegend,
    highlightKeyword: highlightKeyword,
    normalizeChip: normalizeChip,
    getShuffledChips: getShuffledChips,
    joinEnglishChips: joinEnglishChips,
    renderOwlSVG: renderOwlSVG,
    renderStickerSVG: renderStickerSVG
  });
})();
