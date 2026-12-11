/**
 * Geotechnical Fundamentals Exam Review System
 * Tablet-Optimized Interactive Engine with Obsidian Spaced-Repetition Flashcards
 */

(function () {
  'use strict';

  // --- Obsidian Spaced Repetition Configuration ---
  const SRS_CONFIG = {
    defaultEase: 250,      // 250% = 2.5 ease factor
    minEase: 130,          // 130% floor
    easyBonus: 1.3,        // Multiplier for Easy rating
    matureInterval: 7      // Cards with interval >= 7 days are "已记忆完整" (Mastered)
  };

  // --- Safe HTML Escape Helper ---
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // --- State ---
  const state = {
    currentSubjectId: 'soil', // 'soil' (土力学与地基基础) | 'geology' (工程地质) | 'math' (高等数学) | 'rock' (岩石与岩体力学)
    lastModuleBySubject: { soil: 'm1', geology: 'g1', math: 'h1', rock: 'r1' },
    currentModuleId: 'm1',
    currentTab: 'macro', // 'macro' | 'detail' | 'compare' | 'flashcard' | 'traps' | 'matrix'
    clozeMode: false,
    masteryFilter: 'all', // 'all' | 'unmastered' | 'fuzzy' | 'mastered'
    theme: 'light', // 'light' | 'dark' | 'sepia'
    fontSize: 'md', // 'sm' | 'md' | 'lg'
    searchQuery: '',

    // Macro Cards Mode (Requirement 4) & Formula Handwriting Self-Test
    macroCardMode: 'flat', // 'flat' (① 正面全显模式) | 'flip' (② 翻转自测模式)
    macroFlippedMap: {},   // { [cardId]: boolean }
    formulaPenWidth: 2.2,
    formulaStrokesMap: {}, // { [cardId]: Array<Array<{x, y}>> }
    formulaDataUrlMap: {}, // { [cardId]: string }

    // Flashcard & SRS State
    flashcardSectionId: 'all', // 'all' (chapter aggregate) or specific sec-id
    flashcardAggMode: 'synced', // 'synced' (与版块相同) | 'independent' (从新开始/独立数据)
    flashcardOrder: 'order', // 'order' | 'shuffle'
    flashcardTypeFilter: 'all', // 'all' | 'concept' | 'formula' | 'trap'
    flashcardIndex: 0,
    flashcardFlipped: false,
    flashcardReturnPoint: null, // { moduleId, sectionId, cardId, cardIndex, sectionTitle }
    matrixMap: {},               // { [pointId]: 'green' | 'orange' | 'red' }
    matrixFilterStatus: 'all',   // 'all' | 'green' | 'orange' | 'red' | 'none'
    matrixFilterModule: 'all',   // 'all' | 'm1' | 'm2' | ...
    matrixSearch: '',

    // Wrong Questions (错题复习闪卡) Module State
    wrongQSubject: 'all',          // 'all' | '高等数学' | '材料力学' | '理论力学' | '法律法规' | '土力学与基础工程' | '岩石力学与岩石工程' | '工程地质' | '公共基础' | '专业基础'
    wrongQMasteryFilter: 'all',    // 'all' | 'unmastered' | 'mastered'
    wrongQViewMode: 'flashcard',    // 'flashcard' | 'list'
    wrongQCurrentIndex: 0,
    wrongQCardFlipped: false,
    wrongQSearchQuery: '',
    wrongQMasteredMap: (function() {
      try { return JSON.parse(localStorage.getItem('geotech_pro_wrong_q_mastered') || '{}'); }
      catch (e) { return {}; }
    })(),

    // Wrong Questions (错题复习闪卡) Module State
    wrongQSubject: 'all',          // 'all' | '高等数学' | '材料力学' | '理论力学' | '法律法规' | '土力学与基础工程' | '岩石力学与岩石工程' | '工程地质' | '公共基础' | '专业基础'
    wrongQMasteryFilter: 'all',    // 'all' | 'unmastered' | 'mastered'
    wrongQViewMode: 'flashcard',    // 'flashcard' | 'list'
    wrongQCurrentIndex: 0,
    wrongQCardFlipped: false,
    wrongQSearchQuery: '',
    wrongQMasteredMap: (function() {
      try { return JSON.parse(localStorage.getItem('geotech_pro_wrong_q_mastered') || '{}'); }
      catch (e) { return {}; }
    })(),

    // Spaced Repetition Study Session Queue (Requirements 1 & 2)
    deckSessions: {},               // Cached study sessions per deckKey
    studySession: {
      deckKey: '',
      queue: [],       // array of card IDs waiting to be completed in this session
      completed: [],   // array of card IDs graduated in this session
      againCount: 0,
      hardCount: 0,
      mediumCount: 0,
      easyCount: 0,
      totalInitial: 0,
      isFinished: false
    },

    // Storage maps
    masteryMap: {},          // for detail reading cards (red/yellow/green)
    srsSectionMap: {},       // SRS data for individual sections (and synced chapter aggregate)
    srsChapterAggMap: {},    // Independent SRS data for chapter aggregate (when mode is 'independent')

    // Multi-device & Cross-Internet Sync State (Zero-password, works anywhere)
    cloudChannel: 'geotech_2026',
    cloudClient: null,
    cloudStatus: 'disconnected', // 'connecting' | 'connected' | 'disconnected'
    deviceId: null,
    syncStatus: 'connecting', // 'connecting' | 'synced' | 'syncing' | 'offline'
    lastSyncTime: null,
    syncDebounceTimer: null
  };

  // --- Storage Keys ---
  const STORAGE_KEYS = {
    MASTERY: 'geotech_pro_mastery_v2',
    SRS_SECTION: 'geotech_pro_srs_section_v2',
    SRS_CHAPTER_AGG: 'geotech_pro_srs_chapter_agg_v2',
    SETTINGS: 'geotech_pro_settings_v2',
    LAST_POS: 'geotech_pro_last_pos_v2'
  };

  // --- Helpers for Date and Formatting ---
  function getTodayString() {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function addDaysToDateString(dateStr, days) {
    const d = new Date(dateStr + 'T00:00:00');
    d.setDate(d.getDate() + days);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function getDaysDifference(targetDateStr, baseDateStr) {
    const d1 = new Date(targetDateStr + 'T00:00:00');
    const d2 = new Date(baseDateStr + 'T00:00:00');
    const diffTime = d1 - d2;
    return Math.round(diffTime / (1000 * 60 * 60 * 24));
  }

  // --- Load and Save State ---
  function loadSavedState() {
    try {
      const savedMastery = localStorage.getItem(STORAGE_KEYS.MASTERY);
      if (savedMastery) state.masteryMap = JSON.parse(savedMastery);

      const savedMatrix = localStorage.getItem('geotech_pro_matrix_v2') || localStorage.getItem('geotech_pro_matrix_v1');
      if (savedMatrix) state.matrixMap = JSON.parse(savedMatrix);

      const savedSrsSec = localStorage.getItem(STORAGE_KEYS.SRS_SECTION);
      if (savedSrsSec) state.srsSectionMap = JSON.parse(savedSrsSec);

      const savedSrsAgg = localStorage.getItem(STORAGE_KEYS.SRS_CHAPTER_AGG);
      if (savedSrsAgg) state.srsChapterAggMap = JSON.parse(savedSrsAgg);

      const savedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        if (parsed.theme) state.theme = parsed.theme;
        if (parsed.fontSize) state.fontSize = parsed.fontSize;
        if (parsed.clozeMode !== undefined) state.clozeMode = parsed.clozeMode;
        if (parsed.flashcardOrder) state.flashcardOrder = parsed.flashcardOrder;
        if (parsed.flashcardAggMode) state.flashcardAggMode = parsed.flashcardAggMode;
      }

      try {
        const savedReturn = localStorage.getItem('geotech_pro_flashcard_return_v2');
        if (savedReturn) state.flashcardReturnPoint = JSON.parse(savedReturn);
      } catch (e) {}

      const savedPos = localStorage.getItem(STORAGE_KEYS.LAST_POS);
      if (savedPos) {
        const parsed = JSON.parse(savedPos);
        if (parsed.lastModuleBySubject && typeof parsed.lastModuleBySubject === 'object') {
          state.lastModuleBySubject = { ...state.lastModuleBySubject, ...parsed.lastModuleBySubject };
        }
        if (parsed.moduleId && EXAM_DATA.modules.some(m => m.id === parsed.moduleId)) {
          state.currentModuleId = parsed.moduleId;
          const modObj = EXAM_DATA.modules.find(m => m.id === parsed.moduleId);
          state.currentSubjectId = (modObj && modObj.subjectId) || (parsed.moduleId.startsWith('g') ? 'geology' : (parsed.moduleId.startsWith('h') ? 'math' : (parsed.moduleId.startsWith('r') ? 'rock' : 'soil')));
        } else if (parsed.subjectId && (parsed.subjectId === 'soil' || parsed.subjectId === 'geology' || parsed.subjectId === 'math' || parsed.subjectId === 'rock')) {
          state.currentSubjectId = parsed.subjectId;
          state.currentModuleId = state.lastModuleBySubject[parsed.subjectId] || (parsed.subjectId === 'geology' ? 'g1' : (parsed.subjectId === 'math' ? 'h1' : (parsed.subjectId === 'rock' ? 'r1' : 'm1')));
        }
        if (parsed.tab) state.currentTab = parsed.tab;
        if (parsed.flashcardSectionId) state.flashcardSectionId = parsed.flashcardSectionId;
      }

      // Load Cloud Sync Channel
      const savedChannel = localStorage.getItem('geotech_pro_cloud_channel');
      if (savedChannel) state.cloudChannel = savedChannel;

      // Ensure stable device ID
      let devId = localStorage.getItem('geotech_pro_device_id');
      if (!devId) {
        devId = 'dev_' + Math.random().toString(36).substring(2, 9);
        localStorage.setItem('geotech_pro_device_id', devId);
      }
      state.deviceId = devId;
    } catch (e) {
      console.error('Failed to load localStorage state:', e);
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify({
        theme: state.theme,
        fontSize: state.fontSize,
        clozeMode: state.clozeMode,
        flashcardOrder: state.flashcardOrder,
        flashcardAggMode: state.flashcardAggMode
      }));
    } catch (e) {}
  }

  function savePosition() {
    try {
      if (state.currentSubjectId && state.currentModuleId) {
        state.lastModuleBySubject[state.currentSubjectId] = state.currentModuleId;
      }
      localStorage.setItem(STORAGE_KEYS.LAST_POS, JSON.stringify({
        subjectId: state.currentSubjectId,
        lastModuleBySubject: state.lastModuleBySubject,
        moduleId: state.currentModuleId,
        tab: state.currentTab,
        flashcardSectionId: state.flashcardSectionId
      }));
    } catch (e) {}
  }

  function getTopicMastery(topicId) {
    const val = state.masteryMap[topicId];
    if (!val) return 'none';
    if (typeof val === 'object' && val.status) return val.status;
    return typeof val === 'string' ? val : 'none';
  }

  function saveMastery() {
    try {
      localStorage.setItem(STORAGE_KEYS.MASTERY, JSON.stringify(state.masteryMap));
      triggerDebouncedSync();
    } catch (e) {}
  }

  function saveSrsData() {
    try {
      localStorage.setItem(STORAGE_KEYS.SRS_SECTION, JSON.stringify(state.srsSectionMap));
      localStorage.setItem(STORAGE_KEYS.SRS_CHAPTER_AGG, JSON.stringify(state.srsChapterAggMap));
      triggerDebouncedSync();
    } catch (e) {}
  }

  // --- Obsidian Spaced Repetition Algorithm Helpers ---

  // Get active SRS map depending on section vs chapter aggregate mode (Requirement 5)
  function getActiveSrsMap() {
    if (state.flashcardSectionId === 'all' && state.flashcardAggMode === 'independent') {
      return state.srsChapterAggMap;
    }
    return state.srsSectionMap;
  }

  function getCardSrsRecord(cardId) {
    const srsMap = getActiveSrsMap();
    return srsMap[cardId] || null;
  }

  // Calculate upcoming intervals based on current card record
  function calculateNextIntervals(cardRecord) {
    const ease = cardRecord ? cardRecord.ease : SRS_CONFIG.defaultEase;
    const reps = cardRecord ? cardRecord.reps : 0;
    const interval = cardRecord ? cardRecord.interval : 0;

    // 0. Again (很困难 · 立即重练):
    const againInterval = 0;

    // 1. Hard (困难):
    const hardInterval = 1;

    // 2. Good (较难 / 正常):
    let goodInterval = 1;
    if (reps === 0) {
      goodInterval = 1;
    } else if (reps === 1) {
      goodInterval = 3;
    } else {
      goodInterval = Math.max(interval + 1, Math.round(interval * (ease / 100)));
    }

    // 3. Easy (简单):
    let easyInterval = 4;
    if (reps === 0) {
      easyInterval = 4;
    } else if (reps === 1) {
      easyInterval = 7;
    } else {
      easyInterval = Math.max(interval + 2, Math.round(interval * (ease / 100) * SRS_CONFIG.easyBonus));
    }

    return { againInterval, hardInterval, goodInterval, easyInterval };
  }

  // Apply rating to a card (Again, Hard, Medium/Good, Easy, or Reset)
  function rateCard(cardId, rating) {
    const srsMap = getActiveSrsMap();
    const todayStr = getTodayString();

    if (rating === 'reset') {
      delete srsMap[cardId];
      saveSrsData();
      return;
    }

    const currentRecord = srsMap[cardId] || {
      reps: 0,
      interval: 0,
      ease: SRS_CONFIG.defaultEase,
      dueDate: todayStr,
      state: 'new'
    };

    const { hardInterval, goodInterval, easyInterval } = calculateNextIntervals(currentRecord);
    let nextInterval = 0;
    let nextEase = currentRecord.ease;
    let nextReps = currentRecord.reps;

    if (rating === 'again') {
      nextInterval = 0;
      nextEase = Math.max(SRS_CONFIG.minEase, currentRecord.ease - 25);
      nextReps = 0; // reset streak
    } else if (rating === 'hard') {
      nextInterval = hardInterval;
      nextEase = Math.max(SRS_CONFIG.minEase, currentRecord.ease - 15);
      nextReps = 0; // reset streak
    } else if (rating === 'medium') {
      nextInterval = goodInterval;
      nextReps = currentRecord.reps + 1;
    } else if (rating === 'easy') {
      nextInterval = easyInterval;
      nextEase = currentRecord.ease + 20;
      nextReps = currentRecord.reps + 1;
    }

    const nextDueDate = addDaysToDateString(todayStr, nextInterval);
    // Requirement 7 Fix: Rating "easy" or interval >= 4 immediately qualifies as "已记忆完整"
    const isMastered = rating === 'easy' || nextInterval >= 4;

    srsMap[cardId] = {
      reps: nextReps,
      interval: nextInterval,
      ease: nextEase,
      dueDate: nextDueDate,
      lastReviewed: todayStr,
      lastRating: rating,
      state: isMastered ? 'mastered' : (rating === 'again' ? 'again' : 'learning'),
      updatedAt: Date.now()
    };

    saveSrsData();

    // Auto synchronize to state.matrixMap with timestamp
    if (!state.matrixMap) state.matrixMap = {};
    const nowTs = Date.now();
    if (rating === 'easy') {
      state.matrixMap[cardId] = { color: 'green', updatedAt: nowTs };
      saveMatrixData();
    } else if (rating === 'medium') {
      state.matrixMap[cardId] = { color: 'orange', updatedAt: nowTs };
      saveMatrixData();
    } else if (rating === 'hard' || rating === 'again') {
      state.matrixMap[cardId] = { color: 'red', updatedAt: nowTs };
      saveMatrixData();
    }
  }

  // Determine card memory status badge, 4-tier color classification, and calendar-date (00:00 midnight) review due status
  function getCardStatusInfo(cardId) {
    const record = getCardSrsRecord(cardId);
    const todayStr = getTodayString();
    const color = getPointColor(cardId); // 'green' | 'orange' | 'red' | 'none'

    // 1. Brand new / unstudied card
    if (color === 'none' && (!record || record.state === 'new' || !record.dueDate)) {
      return {
        badge: '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">⚪ 未学习 · 新卡片</span>',
        tier: 'new',
        isMastered: false,
        isLearning: false,
        isWeak: false,
        isNew: true,
        isDue: false,
        isDueForReview: false,
        isCompletedToday: false,
        daysDiff: 0,
        daysText: '首次学习',
        record
      };
    }

    // Calendar-date difference (crossing 00:00 midnight advances todayStr by 1 day)
    let daysDiff = 1;
    let isDueDateReached = false;
    if (record && record.dueDate) {
      daysDiff = getDaysDifference(record.dueDate, todayStr);
      isDueDateReached = (daysDiff <= 0);
    } else {
      // Fallback if evaluated via Matrix without an explicit SRS record
      const mEntry = state.matrixMap ? state.matrixMap[cardId] : null;
      if (mEntry && typeof mEntry === 'object' && mEntry.updatedAt) {
        const d = new Date(mEntry.updatedAt);
        const mDateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const mInterval = color === 'green' ? 4 : 1;
        const mDueDate = addDaysToDateString(mDateStr, mInterval);
        daysDiff = getDaysDifference(mDueDate, todayStr);
        isDueDateReached = (daysDiff <= 0);
      }
    }

    const isAgain = Boolean(record && record.lastRating === 'again');

    // A studied card is completed for today ONLY if it is not 'again' AND its calendar dueDate has NOT been reached yet (daysDiff > 0)
    const srsGraduated = Boolean(record && record.state !== 'new' && record.lastRating && record.lastRating !== 'again' && !isDueDateReached);
    const matrixGraduated = Boolean(!record && (color === 'green' || color === 'orange' || color === 'red') && !isDueDateReached);
    const isCompletedToday = srsGraduated || matrixGraduated;
    const isDueForReview = Boolean(!isCompletedToday && (isDueDateReached || isAgain));

    // 2. Green Tier: Mastered (Easy / Green)
    if (color === 'green') {
      const interval = (record && record.interval) ? record.interval : 4;
      return {
        badge: isDueForReview
          ? `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 ring-1 ring-amber-400">⏰ 本期待复习 · 🟢 原已掌握</span>`
          : `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">🟢 已掌握 · ${daysDiff > 0 ? daysDiff + '天后复习' : '间隔 ' + interval + ' 天'}</span>`,
        tier: 'mastered',
        isMastered: true,
        isLearning: false,
        isWeak: false,
        isNew: false,
        isDue: isDueForReview,
        isDueForReview,
        isCompletedToday,
        daysDiff,
        daysText: daysDiff > 0 ? `${daysDiff}天后复习` : '今日到期复习',
        record
      };
    }

    // 3. Orange Tier: Learning / Consolidating (Medium / Orange)
    if (color === 'orange') {
      return {
        badge: isDueForReview
          ? `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 ring-1 ring-amber-400">⏰ 本期待复习 · 🟠 原巩固中</span>`
          : `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">🟠 巩固中 · ${daysDiff > 0 ? daysDiff + '天后复习' : '学习中'}</span>`,
        tier: 'learning',
        isMastered: false,
        isLearning: true,
        isWeak: false,
        isNew: false,
        isDue: isDueForReview,
        isDueForReview,
        isCompletedToday,
        daysDiff,
        daysText: daysDiff > 0 ? `${daysDiff}天后复习` : '今日到期复习',
        record
      };
    }

    // 4. Red Tier: Weak / Hard / Again (Hard / Again / Red)
    return {
      badge: isAgain
        ? '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">⚫ 很困难 · 本轮重练</span>'
        : (isDueForReview
            ? '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 ring-1 ring-amber-400">⏰ 本期待复习 · 🔴 原需强化</span>'
            : `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">🔴 需强化 · ${daysDiff}天后复习</span>`),
      tier: 'weak',
      isMastered: false,
      isLearning: false,
      isWeak: true,
      isNew: false,
      isDue: isDueForReview,
      isDueForReview,
      isCompletedToday,
      daysDiff,
      daysText: isAgain ? '立即重练' : (daysDiff > 0 ? `${daysDiff}天后复习` : '今日到期复习'),
      record
    };
  }

  // --- Subject, Module and Deck Getters ---
  function getModuleSubjectId(mod) {
    if (!mod) return 'soil';
    if (mod.subjectId) return mod.subjectId;
    const idStr = String(mod.id);
    if (idStr.startsWith('g')) return 'geology';
    if (idStr.startsWith('h')) return 'math';
    if (idStr.startsWith('r')) return 'rock';
    return 'soil';
  }

  function getSubjectModules(subjectId) {
    const targetSubj = subjectId || state.currentSubjectId || 'soil';
    return EXAM_DATA.modules.filter(m => getModuleSubjectId(m) === targetSubj);
  }

  function getCurrentSubjectModules() {
    const list = getSubjectModules(state.currentSubjectId);
    return list.length > 0 ? list : EXAM_DATA.modules;
  }

  function getCurrentSubjectInfo() {
    const subjects = EXAM_DATA.subjects || [
      { id: 'soil', title: '土力学与地基基础', shortTitle: '土力学与基础', icon: '🏗️' },
      { id: 'geology', title: '工程地质', shortTitle: '工程地质', icon: '⛰️' },
      { id: 'math', title: '高等数学', shortTitle: '高等数学', icon: '📐' },
      { id: 'rock', title: '岩石与岩体力学', shortTitle: '岩体力学', icon: '🪨' }
    ];
    return subjects.find(s => s.id === state.currentSubjectId) || subjects[0];
  }

  function getCurrentModule() {
    const found = EXAM_DATA.modules.find(m => m.id === state.currentModuleId);
    if (found) {
      const subjId = getModuleSubjectId(found);
      if (state.currentSubjectId !== subjId) {
        state.currentSubjectId = subjId;
      }
      return found;
    }
    const subjMods = getCurrentSubjectModules();
    return subjMods[0] || EXAM_DATA.modules[0];
  }

  // Get active deck of flashcards based on section, type filter, and order
  function getActiveFlashcardsDeck() {
    const mod = getCurrentModule();
    let cards = [];

    if (state.flashcardSectionId === 'all') {
      // Chapter Aggregate: all flashcards in current chapter
      mod.sections.forEach(sec => {
        if (sec.flashcards && sec.flashcards.length > 0) {
          sec.flashcards.forEach(c => {
            cards.push({
              ...c,
              sectionId: sec.id,
              sectionTitle: sec.title,
              moduleId: mod.id
            });
          });
        }
      });
    } else {
      // Specific Section
      const sec = mod.sections.find(s => s.id === state.flashcardSectionId);
      if (sec && sec.flashcards) {
        sec.flashcards.forEach(c => {
          cards.push({
            ...c,
            sectionId: sec.id,
            sectionTitle: sec.title,
            moduleId: mod.id
          });
        });
      }
    }

    // Apply type filter (concept / formula / trap)
    if (state.flashcardTypeFilter !== 'all') {
      cards = cards.filter(c => c.type === state.flashcardTypeFilter);
    }

    // Apply playback order (Order vs Shuffle - Requirement 3)
    if (state.flashcardOrder === 'shuffle') {
      // Deterministic pseudorandom or shallow copy shuffle
      cards = [...cards];
      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
    }

    return cards;
  }

  // Compute deck statistics with 4 clean mutually-exclusive buckets (mastered + learning + due + newCards === total)
  // plus calendar-date dueReviewCount for cards whose review date has arrived after 00:00 midnight
  function getDeckStatistics(cardList) {
    const total = cardList.length;
    let mastered = 0;       // 🟢 已掌握 (简单 / Green)
    let learning = 0;       // 🟠 巩固中 (中等 / Orange)
    let due = 0;            // 🔴 需强化 (困难 / Red)
    let newCards = 0;       // ⚪ 未学习 (新卡 / Grey)
    let completedToday = 0; // 今日无需再练（尚未到期）
    let dueReviewCount = 0; // ⏰ 已学过但过了 00:00 到期需复习的卡片数
    let minDaysDiff = null;
    let nextDueDateStr = null;

    cardList.forEach(c => {
      const info = getCardStatusInfo(c.id);
      if (info.tier === 'mastered') mastered++;
      else if (info.tier === 'learning') learning++;
      else if (info.tier === 'weak') due++;
      else newCards++;

      if (info.isCompletedToday) {
        completedToday++;
        if (info.daysDiff > 0 && (minDaysDiff === null || info.daysDiff < minDaysDiff)) {
          minDaysDiff = info.daysDiff;
          nextDueDateStr = info.record ? info.record.dueDate : null;
        }
      } else if (info.isDueForReview) {
        dueReviewCount++;
      }
    });

    const studied = mastered + learning + due;
    const studiedPercent = total > 0 ? Math.round((studied / total) * 100) : 0;
    const masteredPercent = total > 0 ? Math.round((mastered / total) * 100) : 0;

    let nextReviewDateText = '明日 00:00 后';
    if (minDaysDiff !== null) {
      if (minDaysDiff === 1) {
        nextReviewDateText = `明日 00:00 后 (${nextDueDateStr || '1天后'})`;
      } else {
        nextReviewDateText = `${minDaysDiff} 天后 00:00 (${nextDueDateStr || ''})`;
      }
    }

    return {
      total,
      mastered,
      learning,
      due,
      newCards,
      studied,
      completedToday,
      dueReviewCount,
      nextReviewDateText,
      studiedPercent,
      masteredPercent
    };
  }

  // Holistic Module Mastery & Study Progress based on atomic knowledge points
  function getModuleStats(modId) {
    const mod = EXAM_DATA.modules.find(m => m.id === modId);
    if (!mod) return { total: 0, mastered: 0, fuzzy: 0, weak: 0, unstudied: 0, unmastered: 0, dueReviewCount: 0, studied: 0, studiedPercent: 0, masteredPercent: 0, progress: 0 };

    const allPoints = EXAM_DATA.atomicPoints || [];
    let modPoints = allPoints.filter(p => p.moduleId === modId);
    if (modPoints.length === 0 && mod.sections) {
      modPoints = mod.sections.flatMap(s => s.flashcards || []);
    }

    const total = modPoints.length;
    let mastered = 0;       // 🟢 Green
    let fuzzy = 0;          // 🟠 Orange
    let weak = 0;           // 🔴 Red
    let unstudied = 0;      // ⚪ None
    let dueReviewCount = 0; // ⏰ Due for review after 00:00

    modPoints.forEach(p => {
      const color = getPointColor(p.id);
      if (color === 'green') mastered++;
      else if (color === 'orange') fuzzy++;
      else if (color === 'red') weak++;
      else unstudied++;

      const info = getCardStatusInfo(p.id);
      if (info.isDueForReview) dueReviewCount++;
    });

    const studied = mastered + fuzzy + weak;
    const studiedPercent = total > 0 ? Math.round((studied / total) * 100) : 0;
    const masteredPercent = total > 0 ? Math.round((mastered / total) * 100) : 0;
    const progress = studiedPercent;

    return {
      total,
      mastered,
      fuzzy,
      weak,
      unstudied,
      unmastered: weak,
      dueReviewCount,
      studied,
      studiedPercent,
      masteredPercent,
      progress
    };
  }

  function getSubjectStats(subjectId) {
    let total = 0, mastered = 0, fuzzy = 0, weak = 0, unstudied = 0, dueReviewCount = 0;
    const mods = subjectId ? getSubjectModules(subjectId) : getCurrentSubjectModules();
    mods.forEach(m => {
      const s = getModuleStats(m.id);
      total += s.total;
      mastered += s.mastered;
      fuzzy += s.fuzzy;
      weak += s.weak;
      unstudied += s.unstudied;
      dueReviewCount += (s.dueReviewCount || 0);
    });
    const studied = mastered + fuzzy + weak;
    const studiedPercent = total > 0 ? Math.round((studied / total) * 100) : 0;
    const masteredPercent = total > 0 ? Math.round((mastered / total) * 100) : 0;
    return {
      total,
      mastered,
      fuzzy,
      weak,
      unstudied,
      unmastered: weak,
      dueReviewCount,
      studied,
      studiedPercent,
      masteredPercent,
      progress: studiedPercent
    };
  }

  function getOverallStats() {
    return getSubjectStats(state.currentSubjectId);
  }

  // --- Render Math (KaTeX) ---
  let katexRetryCount = 0;
  function renderKaTeXSafe() {
    if (typeof renderMathInElement === 'function') {
      try {
        renderMathInElement(document.body, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false,
          errorColor: '#ef4444'
        });
      } catch (err) {
        console.warn('KaTeX auto-render warning:', err);
      }
    } else if (katexRetryCount < 25) {
      katexRetryCount++;
      setTimeout(renderKaTeXSafe, 300);
    }
  }
  window.renderKaTeXSafe = renderKaTeXSafe;

  // --- Theme & Appearance ---
  function applyTheme() {
    const html = document.documentElement;
    html.classList.remove('dark', 'theme-sepia');
    if (state.theme === 'dark') {
      html.classList.add('dark');
    } else if (state.theme === 'sepia') {
      html.classList.add('theme-sepia');
    }

    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      if (state.theme === 'dark') {
        themeBtn.innerHTML = `🌙 <span class="hidden sm:inline text-xs">暗夜</span>`;
      } else if (state.theme === 'sepia') {
        themeBtn.innerHTML = `📜 <span class="hidden sm:inline text-xs">羊皮纸</span>`;
      } else {
        themeBtn.innerHTML = `☀️ <span class="hidden sm:inline text-xs">明亮</span>`;
      }
    }
  }

  function applyFontSize() {
    const content = document.getElementById('main-content');
    if (!content) return;
    content.classList.remove('text-size-sm', 'text-size-md', 'text-size-lg');
    content.classList.add(`text-size-${state.fontSize}`);
  }

  function updateHeader() {
    const mod = getCurrentModule();
    const subjInfo = getCurrentSubjectInfo();
    const stats = getModuleStats(mod.id);

    const titleEl = document.getElementById('current-chapter-title');
    if (titleEl) {
      titleEl.innerHTML = `<span class="inline-block px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] mr-1 font-bold shrink-0">${subjInfo.icon}${subjInfo.shortTitle}</span><span class="inline-block px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-mono text-xs mr-1.5 font-bold">${mod.num}</span>${mod.title}`;
    }

    const badgeEl = document.getElementById('chapter-weight-badge');
    if (badgeEl) badgeEl.innerText = mod.weight;

    // Update Top Subject Switcher Buttons & Badges
    ((EXAM_DATA.subjects || []).map(s => s.id)).forEach(sId => {
      const btn = document.getElementById(`top-subj-${sId}`);
      const badge = document.getElementById(`top-subj-badge-${sId}`);
      const sStats = getSubjectStats(sId);
      const sMods = getSubjectModules(sId);
      const isCurSubj = state.currentSubjectId === sId;
      if (btn) {
        if (isCurSubj) {
          btn.className = 'px-3 py-1 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-1.5 bg-indigo-600 text-white shadow-sm';
        } else {
          btn.className = 'px-3 py-1 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-1.5 bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300/70';
        }
      }
      if (badge) {
        badge.className = isCurSubj
          ? 'text-[10px] px-1.5 py-0.2 rounded-md bg-white/20 text-white font-mono'
          : 'text-[10px] px-1.5 py-0.2 rounded-md bg-slate-300/70 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-mono';
        badge.innerText = `${sMods.length}章 · ${sStats.studied}/${sStats.total}`;
      }
    });

    const greenBar = document.getElementById('header-progress-bar');
    const orangeBar = document.getElementById('header-progress-bar-orange');
    const redBar = document.getElementById('header-progress-bar-red');

    const greenW = stats.total > 0 ? ((stats.mastered / stats.total) * 100).toFixed(2) : 0;
    const orangeW = stats.total > 0 ? ((stats.fuzzy / stats.total) * 100).toFixed(2) : 0;
    const redW = stats.total > 0 ? ((stats.weak / stats.total) * 100).toFixed(2) : 0;

    if (greenBar && orangeBar && redBar) {
      greenBar.style.width = `${greenW}%`;
      orangeBar.style.width = `${orangeW}%`;
      redBar.style.width = `${redW}%`;
    } else if (greenBar) {
      greenBar.style.width = `${stats.studiedPercent}%`;
    }

    const progText = document.getElementById('header-progress-text');
    if (progText) {
      progText.innerHTML = `已学 <span class="text-indigo-600 dark:text-indigo-400 font-bold">${stats.studied}/${stats.total}</span> (${stats.studiedPercent}%) · 🟢${stats.mastered} 🟠${stats.fuzzy} 🔴${stats.weak}`;
    }

    const clozeBtn = document.getElementById('btn-toggle-cloze');
    if (clozeBtn) {
      if (state.clozeMode) {
        clozeBtn.classList.remove('bg-slate-100', 'text-slate-700', 'dark:bg-slate-800', 'dark:text-slate-300');
        clozeBtn.classList.add('bg-amber-500', 'text-white', 'shadow-md', 'shadow-amber-500/20');
        clozeBtn.innerHTML = `🙈 <span class="hidden sm:inline text-xs font-semibold">遮罩自测: 开</span>`;
      } else {
        clozeBtn.classList.remove('bg-amber-500', 'text-white', 'shadow-md', 'shadow-amber-500/20');
        clozeBtn.classList.add('bg-slate-100', 'text-slate-700', 'dark:bg-slate-800', 'dark:text-slate-300');
        clozeBtn.innerHTML = `👁️ <span class="hidden sm:inline text-xs">遮罩自测: 关</span>`;
      }
    }
  }

  function updateTabs() {
    const tabs = ['macro', 'detail', 'compare', 'flashcard', 'traps', 'matrix', 'wrong_questions'];
    tabs.forEach(t => {
      const btn = document.getElementById(`tab-btn-${t}`);
      if (!btn) return;
      if (t === state.currentTab) {
        btn.classList.add('active-tab');
        btn.classList.remove('inactive-tab');
      } else {
        btn.classList.remove('active-tab');
        btn.classList.add('inactive-tab');
      }
    });
  }

  // --- Views ---

  // 1. MACRO VIEW (Requirement 4: Dual Mode + 3D Flippable Cards)
  function renderMacroView(mod) {
    const { logic = '', coreFormulas = [], mindmapTree = [] } = mod.macroSummary || {};
    const isFlipMode = state.macroCardMode === 'flip';

    // Formulas: either flat display or 3D flippable card
    let formulasHtml = (coreFormulas || []).map((f, fIdx) => {
      const cardId = `macro-f-${mod.id}-${fIdx}`;
      const isFlipped = !!state.macroFlippedMap[cardId];

      if (!isFlipMode) {
        // Mode 1: Flat full display
        return `
          <div class="formula-card p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:border-indigo-400 transition-all flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>${f.name}</span>
                <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 font-bold">必背</span>
              </div>
              <div class="math-display text-sm font-mono text-slate-900 dark:text-slate-100 text-center py-2 overflow-x-auto">
                $$${f.math}$$
              </div>
            </div>
            <div class="text-[10px] text-slate-400 text-right mt-1 pt-1 border-t border-slate-100 dark:border-slate-800/60">① 正面全显</div>
          </div>
        `;
      } else {
        // Mode 2: 3D Flip Self-Testing Card with Handwriting Pad & Clear Button
        const hasHandwriting = !!(state.formulaStrokesMap && state.formulaStrokesMap[cardId] && state.formulaStrokesMap[cardId].length > 0);
        const snapshotUrl = (state.formulaDataUrlMap && state.formulaDataUrlMap[cardId]) || '';
        return `
          <div class="macro-flip-scene">
            <div id="${cardId}" class="macro-flip-inner formula-flip-inner ${isFlipped ? 'is-flipped' : ''}">
              <!-- Front Face: Title + Handwriting Canvas + Clear & Flip Controls -->
              <div class="macro-flip-face p-3.5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-200 dark:border-indigo-900 shadow-sm hover:border-indigo-400 flex flex-col justify-between transition-colors">
                <!-- Top Header: Formula Name + Undo & Clear Buttons -->
                <div class="flex items-center justify-between gap-1.5 mb-1.5">
                  <span class="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100 truncate" title="${escapeHtml(f.name)}">
                    <span class="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse shrink-0"></span>
                    <span class="truncate">${f.name}</span>
                  </span>
                  <div class="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onclick="event.stopPropagation(); window.undoCardHandwriting('${cardId}')"
                      class="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-[11px] font-bold transition-all active:scale-95"
                      title="撤销上一笔"
                    >
                      ↩️ 撤销
                    </button>
                    <button
                      type="button"
                      onclick="event.stopPropagation(); window.clearCardHandwriting('${cardId}')"
                      class="px-2 py-0.5 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900/70 text-rose-600 dark:text-rose-300 border border-rose-200/70 dark:border-rose-800/70 text-[11px] font-bold flex items-center gap-0.5 transition-all active:scale-95"
                      title="清空手写公式"
                    >
                      <span>🗑️</span> 清空
                    </button>
                  </div>
                </div>

                <!-- Center: Interactive Handwriting Canvas -->
                <div class="handwriting-pad-wrapper border border-slate-200/90 dark:border-slate-700/80 my-0.5">
                  <div
                    id="hint-${cardId}"
                    class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-slate-400/80 dark:text-slate-500 select-none transition-opacity duration-200 ${hasHandwriting ? 'opacity-0' : 'opacity-100'}"
                  >
                    <span class="text-xs font-bold">✍️ 请在此处手写默写公式</span>
                    <span class="text-[10px] mt-0.5">支持鼠标 / 触屏手指 / 手写笔书写</span>
                  </div>
                  <canvas
                    id="canvas-${cardId}"
                    data-card-id="${cardId}"
                    class="handwriting-canvas"
                  ></canvas>
                </div>

                <!-- Bottom Action Bar: Click to Flip -->
                <button
                  type="button"
                  onclick="event.stopPropagation(); window.toggleMacroCard('${cardId}')"
                  class="w-full mt-1.5 pt-1.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-bold cursor-pointer transition-colors"
                >
                  <span>🎴 写完点击翻转核对答案</span>
                  <span class="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/70 text-[11px]">翻转 🔄</span>
                </button>
              </div>

              <!-- Back Face: Standard LaTeX Formula + User Handwriting Snapshot -->
              <div class="macro-flip-face macro-flip-back p-3.5 rounded-2xl bg-indigo-50/95 dark:bg-slate-800 border-2 border-indigo-400 shadow-md flex flex-col justify-between">
                <div class="space-y-1.5 overflow-y-auto">
                  <div class="flex items-center justify-between text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                    <span class="font-bold truncate">${f.name}</span>
                    <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-200/80 dark:bg-indigo-900 text-indigo-900 dark:text-indigo-200 font-bold shrink-0">标准公式答案</span>
                  </div>

                  <div class="p-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-indigo-200/60 dark:border-slate-700 math-display text-xs sm:text-sm font-mono text-slate-900 dark:text-slate-100 text-center overflow-x-auto">
                    $$${f.math}$$
                  </div>

                  <div class="rounded-xl bg-white/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700/70 px-2.5 py-1.5">
                    <div class="text-[10px] font-bold text-slate-400 mb-0.5 flex items-center justify-between">
                      <span>✍️ 您的手写默写记录：</span>
                    </div>
                    <div id="preview-box-${cardId}" class="h-14 flex items-center justify-center overflow-hidden">
                      ${snapshotUrl
                        ? `<img id="preview-img-${cardId}" src="${snapshotUrl}" alt="手写记录" class="max-h-14 object-contain" />`
                        : `<span id="preview-empty-${cardId}" class="text-[11px] text-slate-400 italic">（正面未手写）</span>`
                      }
                    </div>
                  </div>
                </div>

                <div class="flex items-center justify-between text-[11px] font-bold pt-1.5 border-t border-indigo-200/80 dark:border-slate-700 gap-2">
                  <button
                    type="button"
                    onclick="event.stopPropagation(); window.clearAndFlipBack('${cardId}')"
                    class="px-2.5 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 transition-all"
                  >
                    🗑️ 清空并重默
                  </button>
                  <button
                    type="button"
                    onclick="event.stopPropagation(); window.toggleMacroCard('${cardId}')"
                    class="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-all ml-auto"
                  >
                    ↩️ 翻回正面
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      }
    }).join('');

    // Mindmap: either flat display or 3D flippable card
    let mindmapHtml = (mindmapTree || []).map((node, idx) => {
      const cardId = `macro-m-${mod.id}-${idx}`;
      const isFlipped = !!state.macroFlippedMap[cardId];

      if (!isFlipMode) {
        // Mode 1: Flat full display
        return `
          <div class="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <div class="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-xs shrink-0 shadow-sm shadow-indigo-600/30">
              ${idx + 1}
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="text-sm font-bold text-slate-900 dark:text-white">${node.title}</h4>
              <p class="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">${node.desc}</p>
            </div>
          </div>
        `;
      } else {
        // Mode 2: 3D Flip Self-Testing Card
        return `
          <div class="macro-flip-scene min-h-[105px]" onclick="window.toggleMacroCard('${cardId}')">
            <div id="${cardId}" class="macro-flip-inner ${isFlipped ? 'is-flipped' : ''}">
              <!-- Front Face: Index + Title + Prompt -->
              <div class="macro-flip-face p-3.5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-indigo-400 shadow-sm flex items-center justify-between gap-3 transition-colors">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg bg-indigo-600 text-white font-black flex items-center justify-center text-xs shrink-0">
                    ${idx + 1}
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-slate-900 dark:text-white">${node.title}</h4>
                    <p class="text-[11px] text-slate-400 mt-0.5">💡 点击翻转查看考点拆解与复习细节</p>
                  </div>
                </div>
                <span class="text-indigo-600 text-sm shrink-0">🔄</span>
              </div>
              <!-- Back Face: Detailed Description -->
              <div class="macro-flip-face macro-flip-back p-3.5 rounded-2xl bg-indigo-50/90 dark:bg-slate-800 border-2 border-indigo-400 shadow-md flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between mb-1">
                    <span class="text-xs font-bold text-indigo-950 dark:text-indigo-200">${idx + 1}. ${node.title}</span>
                    <span class="text-[10px] text-indigo-600 font-bold">脉络细节</span>
                  </div>
                  <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">${node.desc}</p>
                </div>
                <div class="text-[10px] text-indigo-500 font-semibold text-right pt-1 border-t border-indigo-200 dark:border-slate-700">
                  ↩️ 点击翻回
                </div>
              </div>
            </div>
          </div>
        `;
      }
    }).join('');

    let trapsHtml = mod.traps.map(trap => `
      <div class="p-3 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-900 dark:text-rose-200 leading-relaxed flex items-start gap-2">
        <span class="text-rose-600 dark:text-rose-400 text-sm shrink-0">⚠️</span>
        <span>${trap}</span>
      </div>
    `).join('');

    return `
      <div class="space-y-6">
        <!-- Chapter Banner -->
        <div class="relative overflow-hidden p-5 rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-blue-800 text-white shadow-lg shadow-indigo-700/15">
          <div class="absolute -right-6 -bottom-6 opacity-10 text-9xl font-mono select-none pointer-events-none">${mod.num}</div>
          <div class="flex items-center gap-2 mb-2">
            <span class="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-[11px] font-semibold tracking-wide uppercase">先总体 · 宏观知识架构</span>
            <span class="text-xs text-indigo-200 font-medium">${mod.weight}</span>
          </div>
          <h2 class="text-xl sm:text-2xl font-black tracking-tight mb-2">${mod.title}</h2>
          <p class="text-sm text-indigo-100/90 leading-relaxed max-w-3xl">${mod.tagline}</p>
          <div class="mt-4 pt-3.5 border-t border-white/15 text-xs text-indigo-100 flex items-start gap-2">
            <span class="font-bold shrink-0 text-amber-300">💡 复习逻辑：</span>
            <span class="leading-relaxed">${logic}</span>
          </div>
        </div>

        <!-- Mode Switcher Bar (Requirement 4) -->
        <div class="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <span class="text-base">🎴</span>
            <div>
              <div class="text-xs font-black text-slate-800 dark:text-slate-100">宏观脉络卡片呈现模式</div>
              <div class="text-[11px] text-slate-400">导图与公式卡片支持双模式呈现及 3D 翻转</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
            <button onclick="window.setMacroCardMode('flat')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${!isFlipMode ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600'}">
              📄 ① 正面全显模式
            </button>
            <button onclick="window.setMacroCardMode('flip')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${isFlipMode ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600'}">
              🎴 ② 翻转自测模式
            </button>
          </div>
        </div>

        <!-- Mindmap Section -->
        <div class="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div class="flex items-center justify-between mb-3.5">
            <h3 class="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span class="text-indigo-600 text-lg">🗺️</span> 章节知识树全景导图
            </h3>
            <span class="text-xs text-slate-400">${isFlipMode ? '点击卡片翻面' : '循序递进 · 骨架先固'}</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${mindmapHtml}
          </div>
        </div>

        <!-- Formulas Section -->
        <div class="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <h3 class="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span class="text-indigo-600 text-lg">📐</span> 本章必背考点公式看板
            </h3>
            ${isFlipMode ? `
              <div class="flex items-center gap-2 flex-wrap">
                <div class="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>笔迹：</span>
                  <button type="button" onclick="window.setFormulaPenWidth(2.2)" class="px-2 py-0.5 rounded font-bold ${state.formulaPenWidth === 2.2 ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">细</button>
                  <button type="button" onclick="window.setFormulaPenWidth(3.5)" class="px-2 py-0.5 rounded font-bold ${state.formulaPenWidth === 3.5 ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">中</button>
                  <button type="button" onclick="window.setFormulaPenWidth(5)" class="px-2 py-0.5 rounded font-bold ${state.formulaPenWidth === 5 ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">粗</button>
                </div>
                <button type="button" onclick="window.clearAllFormulaHandwriting()" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 border border-rose-200/70 dark:border-rose-800/70 text-[11px] font-bold flex items-center gap-1 transition-all active:scale-95">
                  <span>🗑️</span> 清空全部手写
                </button>
              </div>
            ` : `<span class="text-xs text-slate-400">考前必刷</span>`}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            ${formulasHtml}
          </div>
        </div>

        <!-- Traps Section -->
        <div class="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span class="text-rose-500 text-lg">🚨</span> 命题陷阱与易错雷区
            </h3>
            <span class="text-xs text-slate-400">避坑指南</span>
          </div>
          <div class="space-y-2">
            ${trapsHtml}
          </div>
        </div>

        <!-- Bottom Jump CTA -->
        <div class="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-between">
          <span class="text-xs text-slate-600 dark:text-slate-300">宏观脉络建立完毕？进入细节拆解卡片深入学习</span>
          <button onclick="window.switchTab('detail')" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 flex items-center gap-1.5 transition-all">
            开始细节卡片精读 <span>👉</span>
          </button>
        </div>
      </div>
    `;
  }

  // 2. DETAIL VIEW (with Two-Way Flashcard Navigation & Sticky/Floating Banners)
  function renderDetailView(mod) {
    let sectionsHtml = '';

    // Always have a valid return point (Requirement 2 Fix: Banner is ALWAYS visible)
    const activeSec = mod.sections.find(s => s.id === state.flashcardSectionId) || mod.sections[0];
    const returnInfo = state.flashcardReturnPoint || {
      moduleId: mod.id,
      sectionId: state.flashcardSectionId || (activeSec ? activeSec.id : ''),
      cardIndex: state.flashcardIndex || 0,
      sectionTitle: activeSec ? activeSec.title : mod.title
    };

    // 1. Top Sticky Return Banner (Sticky right under subheader)
    const returnBannerHtml = `
      <div class="sticky top-14 z-20 p-3 sm:p-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-blue-700 text-white shadow-lg shadow-indigo-950/20 border-2 border-indigo-400/50 backdrop-blur-md flex items-center justify-between gap-3 animate-fade-in mb-3">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-xl shrink-0 p-1.5 rounded-xl bg-white/20">🎴</span>
          <div class="min-w-0">
            <div class="text-xs sm:text-sm font-black flex items-center gap-1.5">
              <span>考点细节精读中</span>
              <span class="text-[10px] px-1.5 py-0.2 rounded bg-white/25 font-bold uppercase tracking-wider">双向联动</span>
            </div>
            <div class="text-[11px] text-indigo-100/90 font-medium truncate mt-0.5">
              对应闪卡：<strong>${returnInfo.sectionTitle}</strong> · 随时一键返回
            </div>
          </div>
        </div>
        <button onclick="window.jumpBackToFlashcard()" class="px-3.5 py-2 rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 font-black text-xs shadow-md flex items-center gap-1.5 transition-all active:scale-95 shrink-0 border border-indigo-100">
          <span>↩️</span>
          <span>返回闪卡复习</span>
        </button>
      </div>
    `;

    // 2. Fixed Floating Action Pill (Bottom-right floating pill, never missed even when scrolling)
    const floatingReturnPillHtml = `
      <div id="sticky-flashcard-pill" class="fixed bottom-6 right-4 sm:right-6 z-40 flex items-center gap-2 shadow-2xl rounded-full bg-gradient-to-r from-indigo-600 via-indigo-700 to-blue-700 text-white border-2 border-white/60 backdrop-blur-lg px-4 py-2.5 cursor-pointer hover:scale-105 active:scale-95 transition-all shadow-indigo-950/40" onclick="window.jumpBackToFlashcard()" title="随时点击返回闪卡复习">
        <span class="text-lg">🎴</span>
        <span class="text-xs font-black">返回闪卡复习</span>
        <span class="text-xs text-indigo-200">↩️</span>
      </div>
    `;

    mod.sections.forEach(sec => {
      let filteredTopics = sec.topics;
      if (state.masteryFilter !== 'all') {
        filteredTopics = sec.topics.filter(t => {
          const st = getTopicMastery(t.id);
          return st === state.masteryFilter;
        });
      }

      if (state.searchQuery.trim()) {
        const q = state.searchQuery.toLowerCase();
        filteredTopics = filteredTopics.filter(t =>
          t.title.toLowerCase().includes(q) || t.contentHtml.toLowerCase().includes(q)
        );
      }

      if (filteredTopics.length === 0 && (state.masteryFilter !== 'all' || state.searchQuery.trim())) {
        return;
      }

      let topicsHtml = filteredTopics.map(top => {
        const status = getTopicMastery(top.id);
        let statusClass = 'border-slate-200 dark:border-slate-800';
        let statusBadge = '';
        if (status === 'mastered') {
          statusClass = 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/15 dark:bg-emerald-950/10';
          statusBadge = '<span class="text-[10px] px-1.5 py-0.5 rounded font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300">🟢 已熟记</span>';
        } else if (status === 'fuzzy') {
          statusClass = 'border-amber-300 dark:border-amber-800 bg-amber-50/15 dark:bg-amber-950/10';
          statusBadge = '<span class="text-[10px] px-1.5 py-0.5 rounded font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300">🟡 模糊</span>';
        } else if (status === 'unmastered') {
          statusClass = 'border-rose-300 dark:border-rose-800 bg-rose-50/15 dark:bg-rose-950/10';
          statusBadge = '<span class="text-[10px] px-1.5 py-0.5 rounded font-bold bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300">🔴 生疏</span>';
        }

        let starBadge = '';
        if (top.importance === 3) starBadge = '<span class="text-[10px] px-2 py-0.5 rounded font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">★★★ 必考核心</span>';
        else if (top.importance === 2) starBadge = '<span class="text-[10px] px-2 py-0.5 rounded font-medium bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">★★ 重要考点</span>';
        else starBadge = '<span class="text-[10px] px-2 py-0.5 rounded text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400">★ 基础了解</span>';

        return `
          <div class="topic-card rounded-2xl bg-white dark:bg-slate-900 border ${statusClass} p-4 sm:p-5 shadow-sm transition-all" id="topic-box-${top.id}">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b border-slate-100 dark:border-slate-800/80">
              <div class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full ${status === 'mastered' ? 'bg-emerald-500' : (status === 'fuzzy' ? 'bg-amber-500' : 'bg-indigo-600')}"></span>
                <h4 class="text-base font-bold text-slate-900 dark:text-white">${top.title}</h4>
              </div>
              <div class="flex items-center gap-1.5">
                ${statusBadge}
                ${starBadge}
              </div>
            </div>
            <div class="topic-content prose prose-slate dark:prose-invert max-w-none text-sm leading-relaxed ${state.clozeMode ? 'cloze-active' : ''}">
              ${top.contentHtml}
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between flex-wrap gap-2">
              <div class="text-[11px] text-slate-400">掌握标记：</div>
              <div class="flex items-center gap-1.5">
                <button onclick="window.markTopic('${top.id}', 'unmastered')" class="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${status === 'unmastered' ? 'bg-rose-600 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-rose-100'}">🔴 生疏</button>
                <button onclick="window.markTopic('${top.id}', 'fuzzy')" class="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${status === 'fuzzy' ? 'bg-amber-500 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-amber-100'}">🟡 模糊</button>
                <button onclick="window.markTopic('${top.id}', 'mastered')" class="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${status === 'mastered' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-100'}">🟢 熟记</button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      if (topicsHtml) {
        sectionsHtml += `
          <div class="section-group space-y-3 pt-2" id="detail-section-${sec.id}">
            <div class="flex items-center justify-between gap-2 sticky top-14 z-10 py-2.5 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800">
              <div class="flex items-center gap-2 min-w-0">
                <span class="w-3 h-3 rounded-md bg-indigo-600 shrink-0"></span>
                <h3 class="text-base font-black text-slate-900 dark:text-white tracking-tight truncate">${sec.title}</h3>
                <span class="text-xs text-slate-400 font-mono shrink-0">(${filteredTopics.length} 考点)</span>
              </div>
              <button onclick="window.jumpToFlashcardFromSection('${sec.id}')" class="px-3 py-1 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold flex items-center gap-1 transition-all shadow-xs shrink-0" title="进入该版块闪卡记忆">
                <span>🎴</span> 刷本节闪卡
              </button>
            </div>
            <div class="space-y-3.5">
              ${topicsHtml}
            </div>
          </div>
        `;
      }
    });

    if (!sectionsHtml) {
      sectionsHtml = `
        <div class="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div class="text-4xl mb-3">🔍</div>
          <div class="text-base font-bold text-slate-800 dark:text-slate-200">没有找到符合条件的考点</div>
          <button onclick="window.setMasteryFilter('all')" class="mt-4 px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold">查看所有考点</button>
        </div>
      `;
    }

    return `
      <div class="space-y-4 relative">
        ${returnBannerHtml}

        <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-1.5 overflow-x-auto">
            <span class="text-xs font-bold text-slate-500 shrink-0">筛选：</span>
            <button onclick="window.setMasteryFilter('all')" class="px-2.5 py-1 rounded-lg text-xs font-semibold ${state.masteryFilter === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">全部</button>
            <button onclick="window.setMasteryFilter('unmastered')" class="px-2.5 py-1 rounded-lg text-xs font-semibold ${state.masteryFilter === 'unmastered' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">只看生疏 🔴</button>
            <button onclick="window.setMasteryFilter('fuzzy')" class="px-2.5 py-1 rounded-lg text-xs font-semibold ${state.masteryFilter === 'fuzzy' ? 'bg-amber-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">只看模糊 🟡</button>
            <button onclick="window.setMasteryFilter('mastered')" class="px-2.5 py-1 rounded-lg text-xs font-semibold ${state.masteryFilter === 'mastered' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">已熟记 🟢</button>
          </div>
          <div class="flex items-center gap-2 grow sm:grow-0">
            <div class="relative w-full sm:w-56">
              <input type="text" value="${escapeHtml(state.searchQuery)}" placeholder="搜索考点、公式..." oninput="window.handleSearch(this.value)" class="w-full text-xs pl-7 pr-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-200">
              <span class="absolute left-2.5 top-1.5 text-xs text-slate-400">🔍</span>
            </div>
            <button onclick="window.toggleClozeMode()" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${state.clozeMode ? 'bg-amber-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}">
              ${state.clozeMode ? '🙈 遮罩中' : '👁️ 遮罩填空'}
            </button>
          </div>
        </div>
        ${state.clozeMode ? `
          <div class="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between">
            <span class="flex items-center gap-1.5">
              <span>🙈</span> <strong>【遮罩背诵模式已开启】</strong> 点击任意被遮住的区域即可揭晓答案！
            </span>
            <button onclick="window.toggleClozeMode()" class="text-[11px] underline font-bold shrink-0">关闭遮罩</button>
          </div>
        ` : ''}
        <div class="space-y-6">
          ${sectionsHtml}
        </div>

        ${floatingReturnPillHtml}
      </div>
    `;
  }

  // 3. COMPARE VIEW
  function renderCompareView(mod) {
    const curSubj = state.currentSubjectId || 'soil';
    const subjectComparisons = EXAM_DATA.comparisons.filter(c => {
      const cSubj = c.subjectId || (String(c.module).startsWith('g') ? 'geology' : (String(c.module).startsWith('h') ? 'math' : (String(c.module).startsWith('r') ? 'rock' : 'soil')));
      return cSubj === curSubj;
    });
    const comparisons = subjectComparisons.filter(c => c.module === mod.id);
    const otherComparisons = subjectComparisons.filter(c => c.module !== mod.id);

    function buildTableHtml(cmp) {
      let headHtml = cmp.headers.map(h => `<th class="px-3.5 py-3 text-left font-bold text-xs uppercase tracking-wider text-indigo-900 dark:text-indigo-200">${h}</th>`).join('');
      let rowsHtml = cmp.rows.map((row, rIdx) => {
        const bg = rIdx % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/70 dark:bg-slate-800/40';
        const cellsHtml = row.map((c, cIdx) => {
          const font = cIdx === 0 ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300';
          return `<td class="px-3.5 py-2.5 text-xs ${font}">${c}</td>`;
        }).join('');
        return `<tr class="${bg}">${cellsHtml}</tr>`;
      }).join('');

      return `
        <div class="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span class="text-indigo-600">⚖️</span> ${cmp.title}
            </h4>
            <span class="text-xs px-2 py-0.5 rounded font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">${cmp.badge}</span>
          </div>
          <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table class="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
              <thead class="bg-indigo-50/60 dark:bg-slate-800/80">
                <tr>${headHtml}</tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800/60">
                ${rowsHtml}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    return `
      <div class="space-y-6">
        <div class="p-4 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/60 flex items-start gap-3">
          <span class="text-2xl">📊</span>
          <div>
            <h3 class="text-sm font-bold text-indigo-950 dark:text-indigo-200">横向对比矩阵 · 破解易混考点</h3>
            <p class="text-xs text-indigo-800/80 dark:text-indigo-300/80 mt-0.5 leading-relaxed">
              考试中最常考、最容易混淆的往往是结构相似的指标。通过横向对比表格可以形成清晰的鉴别图谱。
            </p>
          </div>
        </div>
        <div class="space-y-4">
          <h3 class="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-indigo-600"></span> 本模块核心对比矩阵 (${comparisons.length})
          </h3>
          ${comparisons.map(buildTableHtml).join('') || '<div class="p-6 text-center text-xs text-slate-400 bg-white dark:bg-slate-900 rounded-xl">本模块对比矩阵已整理至下方综合表中</div>'}
        </div>
        <div class="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h3 class="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-slate-400"></span> 跨模块其他重要对比表 (${otherComparisons.length})
          </h3>
          ${otherComparisons.map(buildTableHtml).join('')}
        </div>
      </div>
    `;
  }

  // 4. FLASHCARD & OBSIDIAN SPACED REPETITION ENGINE (Persistent per deckKey)
  function getCachedDeckSession(deckKey) {
    if (state.deckSessions && state.deckSessions[deckKey]) {
      return state.deckSessions[deckKey];
    }
    try {
      const raw = localStorage.getItem('geotech_pro_session_' + deckKey);
      if (raw) {
        const s = JSON.parse(raw);
        if (s && Array.isArray(s.queue)) {
          if (!state.deckSessions) state.deckSessions = {};
          state.deckSessions[deckKey] = s;
          return s;
        }
      }
    } catch (e) {}
    return null;
  }

  function saveDeckSession(deckKey, session) {
    if (!state.deckSessions) state.deckSessions = {};
    state.deckSessions[deckKey] = session;
    state.studySession = session;
    try {
      localStorage.setItem('geotech_pro_session_' + deckKey, JSON.stringify(session));
    } catch (e) {}
  }

  function ensureStudySession(activeDeck) {
    const currentKey = `${state.currentModuleId}_${state.flashcardSectionId}_${state.flashcardAggMode}_${state.flashcardTypeFilter}_${state.flashcardOrder}`;
    const todayStr = getTodayString();
    const cached = getCachedDeckSession(currentKey);

    // 1. If user explicitly clicked "再刷一遍本版块" (manualRestart === true) on TODAY's date and is mid-drill:
    if (cached && cached.manualRestart && cached.sessionDate === todayStr && !cached.isFinished && Array.isArray(cached.queue) && cached.queue.length > 0) {
      const activeIds = new Set(activeDeck.map(c => c.id));
      const validQueue = cached.queue.filter(id => activeIds.has(id));
      if (validQueue.length > 0) {
        cached.queue = validQueue;
        state.studySession = cached;
        return;
      }
    }

    // 2. Reconcile with real-time card status (calendar-date 00:00 due status + multi-device sync)
    const dueReviewQueue = [];
    const newStudyQueue = [];
    const alreadyCompleted = [];
    let easyCnt = 0, medCnt = 0, hardCnt = 0, againCnt = 0;

    activeDeck.forEach(c => {
      const info = getCardStatusInfo(c.id);
      if (info.isCompletedToday) {
        alreadyCompleted.push(c.id);
        if (info.tier === 'mastered') easyCnt++;
        else if (info.tier === 'learning') medCnt++;
        else if (info.tier === 'weak') hardCnt++;
      } else if (info.isDueForReview) {
        dueReviewQueue.push(c.id);
        if (info.record && info.record.lastRating === 'again') againCnt++;
      } else {
        newStudyQueue.push(c.id);
      }
    });

    // Prioritize cards whose scheduled review date has arrived (after 00:00 midnight) first, then new cards
    const needingStudy = [...dueReviewQueue, ...newStudyQueue];

    // If all cards in this deck are completed for today (no due reviews and no unstudied cards), mark session finished!
    if (needingStudy.length === 0 && activeDeck.length > 0) {
      const session = {
        deckKey: currentKey,
        sessionDate: todayStr,
        queue: [],
        completed: alreadyCompleted,
        dueReviewCount: 0,
        newStudyCount: 0,
        againCount: cached ? (cached.againCount || againCnt) : againCnt,
        hardCount: Math.max(cached ? (cached.hardCount || 0) : 0, hardCnt),
        mediumCount: Math.max(cached ? (cached.mediumCount || 0) : 0, medCnt),
        easyCount: Math.max(cached ? (cached.easyCount || 0) : 0, easyCnt),
        totalInitial: activeDeck.length,
        isFinished: true,
        manualRestart: false,
        updatedAt: Date.now()
      };
      saveDeckSession(currentKey, session);
      return;
    }

    // Preserve in-session queue order (such as re-queued 'again' cards) if within the same calendar date
    let finalQueue = needingStudy;
    if (cached && cached.sessionDate === todayStr && !cached.isFinished && Array.isArray(cached.queue) && cached.queue.length > 0) {
      const needSet = new Set(needingStudy);
      const preserved = cached.queue.filter(id => needSet.has(id));
      const preservedSet = new Set(preserved);
      const missing = needingStudy.filter(id => !preservedSet.has(id));
      finalQueue = [...preserved, ...missing];
    }

    const session = {
      deckKey: currentKey,
      sessionDate: todayStr,
      queue: finalQueue,
      completed: alreadyCompleted,
      dueReviewCount: dueReviewQueue.length,
      newStudyCount: newStudyQueue.length,
      againCount: cached ? (cached.againCount || againCnt) : againCnt,
      hardCount: Math.max(cached ? (cached.hardCount || 0) : 0, hardCnt),
      mediumCount: Math.max(cached ? (cached.mediumCount || 0) : 0, medCnt),
      easyCount: Math.max(cached ? (cached.easyCount || 0) : 0, easyCnt),
      totalInitial: activeDeck.length,
      isFinished: false,
      manualRestart: false,
      updatedAt: Date.now()
    };

    saveDeckSession(currentKey, session);
  }

  function renderFlashcardsView(mod) {
    const activeDeck = getActiveFlashcardsDeck();
    const stats = getDeckStatistics(activeDeck);
    ensureStudySession(activeDeck);

    // Compute per-section status tags for dropdown selector
    const allChapterCards = mod.sections.flatMap(s => s.flashcards || []);
    const allChapterStats = getDeckStatistics(allChapterCards);
    const allStatusSuffix = allChapterStats.dueReviewCount > 0
      ? ` · ⏰本期待复习(${allChapterStats.dueReviewCount}张)`
      : (allChapterStats.newCards === 0 && allChapterStats.total > 0 ? ' · ✅本期已学完' : '');

    let sectionOptions = `<option value="all" ${state.flashcardSectionId === 'all' ? 'selected' : ''}>📚 【总汇集】本章全部闪卡 (${allChapterCards.length}张${allStatusSuffix})</option>`;
    mod.sections.forEach(sec => {
      const secCards = sec.flashcards || [];
      const secStats = getDeckStatistics(secCards);
      const secSuffix = secStats.dueReviewCount > 0
        ? ` · ⏰本期待复习(${secStats.dueReviewCount}张)`
        : (secStats.newCards === 0 && secStats.total > 0 ? ' · ✅本期已学完' : '');
      sectionOptions += `<option value="${sec.id}" ${state.flashcardSectionId === sec.id ? 'selected' : ''}>${sec.title} (${secCards.length}张${secSuffix})</option>`;
    });

    // Check if deck is empty
    if (activeDeck.length === 0) {
      return `
        <div class="max-w-2xl mx-auto space-y-4">
          <div class="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex items-center gap-2 grow">
              <span class="text-xs font-bold text-slate-500 shrink-0">当前版块：</span>
              <select onchange="window.setFlashcardSection(this.value)" class="w-full text-xs font-bold p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-none focus:ring-2 focus:ring-indigo-500">
                ${sectionOptions}
              </select>
            </div>
          </div>
          <div class="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div class="text-4xl mb-2">🃏</div>
            <div class="text-base font-bold text-slate-800 dark:text-slate-100">该筛选条件下暂无卡片</div>
            <div class="text-xs text-slate-400 mt-1">请尝试切换版块或将类型切换为“全部”</div>
          </div>
        </div>
      `;
    }

    // Top Selector & Control Panel
    const topControlPanelHtml = `
      <!-- Section Deck Selector and Mode Controls -->
      <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <!-- Section Selector Row -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div class="flex items-center gap-2 grow">
            <span class="text-xs font-bold text-slate-700 dark:text-slate-300 shrink-0">🗂️ 复习版块：</span>
            <select onchange="window.setFlashcardSection(this.value)" class="w-full text-xs font-bold p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-none focus:ring-2 focus:ring-indigo-500">
              ${sectionOptions}
            </select>
          </div>

          <!-- Order / Shuffle Toggle (Requirement 3) -->
          <div class="flex items-center gap-1.5 shrink-0 self-end sm:self-auto">
            <span class="text-[11px] text-slate-400">播放：</span>
            <button onclick="window.setFlashcardOrder('order')" class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${state.flashcardOrder === 'order' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">
              🔢 顺序 (Order)
            </button>
            <button onclick="window.setFlashcardOrder('shuffle')" class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${state.flashcardOrder === 'shuffle' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">
              🔀 随机 (Shuffle)
            </button>
          </div>
        </div>

        <!-- Chapter Aggregate Dual Mode Switch (Requirement 5) -->
        ${state.flashcardSectionId === 'all' ? `
          <div class="p-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-1.5 text-indigo-950 dark:text-indigo-200 font-bold">
              <span>🔄</span>
              <span>总汇集记忆数据模式：</span>
            </div>
            <div class="flex items-center gap-1.5">
              <button onclick="window.setFlashcardAggMode('synced')" class="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${state.flashcardAggMode === 'synced' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'}">
                【1】与版块相同 (同步)
              </button>
              <button onclick="window.setFlashcardAggMode('independent')" class="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${state.flashcardAggMode === 'independent' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'}">
                【2】从新开始 (独立数据)
              </button>
            </div>
          </div>
        ` : ''}

        <!-- Tag Filters (Requirement 1: 知识树全景导图、必备公式、易错雷区) -->
        <div class="flex items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-slate-800/80 overflow-x-auto">
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="text-[11px] font-bold text-slate-400">分类：</span>
            <button onclick="window.setFlashcardTypeFilter('all')" class="px-2 py-0.5 rounded-md text-[11px] font-semibold ${state.flashcardTypeFilter === 'all' ? 'bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">全部</button>
            <button onclick="window.setFlashcardTypeFilter('concept')" class="px-2 py-0.5 rounded-md text-[11px] font-semibold ${state.flashcardTypeFilter === 'concept' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">🧠 知识导图</button>
            <button onclick="window.setFlashcardTypeFilter('formula')" class="px-2 py-0.5 rounded-md text-[11px] font-semibold ${state.flashcardTypeFilter === 'formula' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">📐 必备公式</button>
            <button onclick="window.setFlashcardTypeFilter('trap')" class="px-2 py-0.5 rounded-md text-[11px] font-semibold ${state.flashcardTypeFilter === 'trap' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">⚠️ 易错雷区</button>
          </div>
          <div class="text-[11px] ${stats.dueReviewCount > 0 ? 'text-amber-600 dark:text-amber-400 font-bold' : 'text-slate-400'} font-mono">
            ${state.studySession.isFinished
              ? '✅ 本期卡片已全部学完'
              : (stats.dueReviewCount > 0
                  ? `⏰ 本期待复习卡片: ${stats.dueReviewCount} 张${stats.newCards > 0 ? ` (+新卡 ${stats.newCards} 张)` : ''}`
                  : `队列剩余: ${state.studySession.queue.length} 张`)}
          </div>
        </div>
      </div>
    `;

    // Shared Progress Bar Card (shown both during study and upon completion)
    const greenBarW = stats.total > 0 ? ((stats.mastered / stats.total) * 100).toFixed(2) : 0;
    const orangeBarW = stats.total > 0 ? ((stats.learning / stats.total) * 100).toFixed(2) : 0;
    const redBarW = stats.total > 0 ? ((stats.due / stats.total) * 100).toFixed(2) : 0;

    const progressBarCardHtml = `
      <div class="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <span class="flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
            <span>📊</span>
            <span>${state.flashcardSectionId === 'all' ? (state.flashcardAggMode === 'independent' ? '本章独立总汇集学习进度' : '本章总汇集学习进度') : '本版块学习进度表'}</span>
          </span>
          <div class="flex items-center gap-3 font-mono">
            ${stats.dueReviewCount > 0 ? `
              <span class="text-amber-600 dark:text-amber-400 font-bold">
                ⏰ 待复习: ${stats.dueReviewCount} 张
              </span>
            ` : ''}
            <span class="text-indigo-600 dark:text-indigo-400">
              已学: ${stats.studied} / ${stats.total} (${stats.studiedPercent}%)
            </span>
            <span class="text-emerald-600 dark:text-emerald-400">
              熟练: ${stats.mastered} (${stats.masteredPercent}%)
            </span>
          </div>
        </div>

        <!-- Multi-segmented Progress Bar (Green + Orange + Red on Grey Track) -->
        <div class="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 flex overflow-hidden shadow-inner">
          <div class="bg-emerald-500 h-full transition-all duration-300" style="width: ${greenBarW}%" title="🟢 已掌握(简单): ${stats.mastered}张"></div>
          <div class="bg-amber-500 h-full transition-all duration-300" style="width: ${orangeBarW}%" title="🟠 巩固中(中等): ${stats.learning}张"></div>
          <div class="bg-rose-500 h-full transition-all duration-300" style="width: ${redBarW}%" title="🔴 需强化(困难): ${stats.due}张"></div>
        </div>

        <!-- Legend below bar: 100% matched to bar segments! -->
        <div class="flex flex-wrap items-center justify-between gap-y-1 text-[11px] text-slate-600 dark:text-slate-400 pt-0.5">
          <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>已掌握(简单): <strong>${stats.mastered}</strong></span>
          <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>巩固中(中等): <strong>${stats.learning}</strong></span>
          <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>需强化(困难): <strong>${stats.due}</strong></span>
          <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700 inline-block"></span>未学习(新卡): <strong>${stats.newCards}</strong></span>
        </div>
      </div>
    `;

    // Requirement 1: Check if all cards in the current study session are graduated for today
    if (state.studySession.isFinished || (state.studySession.queue.length === 0 && state.studySession.completed.length > 0)) {
      return `
        <div class="max-w-2xl mx-auto space-y-4">
          ${topControlPanelHtml}
          ${progressBarCardHtml}

          <!-- Completion Celebration Card (Requirement 1) -->
          <div class="p-8 sm:p-10 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 animate-fade-in">
            <div class="text-6xl animate-bounce">🎉</div>
            <div class="space-y-1">
              <h3 class="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">本期卡片已全部学完！</h3>
              <p class="text-sm text-slate-500 dark:text-slate-400">太棒了！本版块共 ${stats.total} 张卡片今日已全部完成学习并同步至云端。</p>
            </div>

            <!-- Deck Mastery Breakdown Grid -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto text-center">
              <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                <div class="text-2xl font-black text-slate-900 dark:text-white font-mono">${stats.studied} / ${stats.total}</div>
                <div class="text-xs text-slate-500 mt-0.5">已学完卡片</div>
              </div>
              <div class="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                <div class="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">${stats.mastered}</div>
                <div class="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5">🟢 已掌握(简单)</div>
              </div>
              <div class="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
                <div class="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono">${stats.learning}</div>
                <div class="text-xs text-amber-700 dark:text-amber-300 mt-0.5">🟠 巩固中(中等)</div>
              </div>
              <div class="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
                <div class="text-2xl font-black text-rose-600 dark:text-rose-400 font-mono">${stats.due}</div>
                <div class="text-xs text-rose-700 dark:text-rose-300 mt-0.5">🔴 需强化(困难)</div>
              </div>
            </div>

            <!-- Next Calendar-Date Review Schedule Info -->
            <div class="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/70 max-w-lg mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left">
              <div class="flex items-center gap-2 text-xs font-bold text-amber-950 dark:text-amber-200">
                <span class="text-base">⏰</span>
                <span>下次记忆重复时间（按自然日 00:00 计）：</span>
              </div>
              <span class="text-xs font-black font-mono text-amber-700 dark:text-amber-300">${stats.nextReviewDateText} → 自动转为【本期待复习卡片】</span>
            </div>

            <!-- Current Deck Mastery Stats -->
            <div class="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-900/60 max-w-lg mx-auto flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold text-indigo-950 dark:text-indigo-200">本版块学习完成率：</span>
              <span class="text-sm font-black font-mono text-indigo-600 dark:text-indigo-400">已学 ${stats.studied}/${stats.total} (${stats.studiedPercent}%) · 熟练 ${stats.masteredPercent}%</span>
            </div>

            <!-- Action Buttons -->
            <div class="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button onclick="window.restartStudySession()" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 flex items-center gap-1.5 transition-all">
                <span>🔄</span> 再刷一遍本版块
              </button>
              <button onclick="window.goToNextSection()" class="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-100 font-bold text-xs flex items-center gap-1.5 transition-all">
                <span>👉</span> ${state.flashcardSectionId === 'all' ? '前往下一章节' : '前往下一版块'}
              </button>
              ${state.flashcardSectionId !== 'all' ? `
                <button onclick="window.setFlashcardSection('all')" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition-all">
                  <span>📚</span> 挑战全章总汇集
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    }

    // Determine current card from the session queue
    const currentCardId = state.studySession.queue[0];
    const currentCard = activeDeck.find(c => c.id === currentCardId) || activeDeck[state.flashcardIndex] || activeDeck[0];
    const statusInfo = getCardStatusInfo(currentCard.id);
    const nextIntervals = calculateNextIntervals(statusInfo.record);

    // Requirement (3): When calendar date passes 00:00 and cards reach their dueDate,
    // display the prominent "⏰ 本期待复习卡片" status banner (replacing "本期卡片已全部学完")
    const dueReviewBannerHtml = stats.dueReviewCount > 0 ? `
      <div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-rose-500/15 dark:from-amber-950/60 dark:via-orange-950/40 dark:to-rose-950/60 border-2 border-amber-400/80 dark:border-amber-700 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
        <div class="flex items-start sm:items-center gap-3">
          <div class="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-2xl shadow-sm shrink-0">⏰</div>
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h3 class="text-base sm:text-lg font-black text-amber-950 dark:text-amber-100 tracking-tight">本期待复习卡片</h3>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500 text-white">已过 00:00 · 今日到期 ${stats.dueReviewCount} 张</span>
              ${stats.newCards > 0 ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200">另含新卡 ${stats.newCards} 张</span>` : ''}
            </div>
            <p class="text-xs text-amber-800 dark:text-amber-300/90 mt-0.5">
              记忆重复日期已到（以自然日 0:00 为准），原“本期卡片已全部学完”已自动切换为本期待复习卡片！
            </p>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0 self-end sm:self-auto">
          <span class="px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs font-black font-mono shadow-xs">
            待复习剩余: ${stats.dueReviewCount} 张
          </span>
        </div>
      </div>
    ` : '';

    return `
      <div class="max-w-2xl mx-auto space-y-4">
        ${topControlPanelHtml}
        ${progressBarCardHtml}
        ${dueReviewBannerHtml}

        <!-- The 3D Flashcard Component -->
        <div class="flashcard-scene" onclick="window.flipFlashcard()">
          <div class="flashcard-inner ${state.flashcardFlipped ? 'is-flipped' : ''} shadow-xl shadow-indigo-950/5">
            <!-- Front Face -->
            <div class="flashcard-face flashcard-front p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      ${currentCard.typeLabel}
                    </span>
                    ${statusInfo.badge}
                  </div>
                  <span class="text-xs ${statusInfo.isDueForReview ? 'text-amber-600 dark:text-amber-400 font-bold' : 'text-slate-400'} font-mono">
                    ${statusInfo.isDueForReview ? `待复习剩 ${stats.dueReviewCount} 张` : `待练剩 ${state.studySession.queue.length} 张`}
                  </span>
                </div>

                <div class="text-xs font-semibold text-slate-400 mb-2">${currentCard.sectionTitle || ''}</div>
                <h3 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                  ${currentCard.q}
                </h3>
              </div>

              <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <button onclick="event.stopPropagation(); window.jumpToDetailFromFlashcard('${currentCard.sectionId || ''}', '${currentCard.id}')" class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-bold flex items-center gap-1 transition-all" title="查看对应章节循序细节">
                  <span>📖</span> 考点细节
                </button>
                <span class="text-indigo-600 font-semibold flex items-center gap-1">点击翻面 <span>🔄</span></span>
              </div>
            </div>

            <!-- Back Face -->
            <div class="flashcard-face flashcard-back p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <div class="flex items-center gap-1.5">
                    <span class="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      核心答案 (A)
                    </span>
                    ${statusInfo.badge}
                  </div>
                  <span class="text-xs text-slate-400 font-mono">当前间隔: ${statusInfo.record ? statusInfo.record.interval : 0}天</span>
                </div>

                <div class="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed space-y-2 whitespace-pre-line font-normal">
                  ${currentCard.a}
                </div>

                ${currentCard.trap ? `
                  <div class="mt-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-1.5">
                    <span class="text-rose-600 shrink-0">🚨</span>
                    <span><strong>易错雷区：</strong>${currentCard.trap}</span>
                  </div>
                ` : ''}
              </div>

              <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <button onclick="event.stopPropagation(); window.jumpToDetailFromFlashcard('${currentCard.sectionId || ''}', '${currentCard.id}')" class="px-2.5 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-900/80 text-indigo-800 dark:text-indigo-200 font-bold flex items-center gap-1 transition-all" title="查看对应章节详细知识点">
                  <span>📖</span> 查看此考点【循序细节】
                </button>
                <span class="text-indigo-600 font-semibold">请在下方评级</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Obsidian Spaced Repetition 4-Grade Rating Buttons (Requirement 2: 很困难/困难/较难/简单 + 重新记忆) -->
        <div class="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2.5">
          <div class="text-[11px] font-bold text-slate-400 text-center">
            Obsidian Spaced Repetition 记忆调度 · 选择下次调取周期：
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <!-- 0. 很困难 (Again · 立即重练 - Requirement 2) -->
            <button onclick="window.rateCardSRS('${currentCard.id}', 'again')" class="p-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white hover:bg-black font-bold text-xs flex flex-col items-center justify-center transition-all shadow-sm">
              <span class="text-sm">⚫ 很困难</span>
              <span class="text-[10px] text-amber-300 font-mono mt-0.5">⚡ 立即重练</span>
            </button>

            <!-- 1. 困难 (Hard · 1天后) -->
            <button onclick="window.rateCardSRS('${currentCard.id}', 'hard')" class="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200 hover:bg-rose-100 font-bold text-xs flex flex-col items-center justify-center transition-all shadow-xs">
              <span class="text-sm">🔴 困难</span>
              <span class="text-[10px] text-rose-600 dark:text-rose-300 font-mono mt-0.5">${nextIntervals.hardInterval} 天后复习</span>
            </button>

            <!-- 2. 较难 (Medium / Good · 3天后) -->
            <button onclick="window.rateCardSRS('${currentCard.id}', 'medium')" class="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-200 hover:bg-amber-100 font-bold text-xs flex flex-col items-center justify-center transition-all shadow-xs">
              <span class="text-sm">🟡 较难</span>
              <span class="text-[10px] text-amber-600 dark:text-amber-300 font-mono mt-0.5">${nextIntervals.goodInterval} 天后复习</span>
            </button>

            <!-- 3. 简单 (Easy · 4天后 / 完整记忆 - Requirement 7 Fix) -->
            <button onclick="window.rateCardSRS('${currentCard.id}', 'easy')" class="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 font-bold text-xs flex flex-col items-center justify-center transition-all shadow-xs">
              <span class="text-sm">🟢 简单</span>
              <span class="text-[10px] text-emerald-600 dark:text-emerald-300 font-mono mt-0.5">${nextIntervals.easyInterval} 天后 (熟记)</span>
            </button>
          </div>

          <!-- Reset & Jump & Nav (Requirement 2) -->
          <div class="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-2">
              <button onclick="window.rateCardSRS('${currentCard.id}', 'reset')" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center gap-1 transition-colors" title="清除此卡记忆历史，重新开始">
                <span>🔄</span> 重新记忆
              </button>
              <button onclick="window.jumpToDetailFromFlashcard('${currentCard.sectionId || ''}', '${currentCard.id}')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 flex items-center gap-1 transition-colors" title="跳转至循序细节对应章节">
                <span>📖</span> 对应细节章节 <span>👉</span>
              </button>
            </div>

            <!-- Quick Prev / Next -->
            <div class="flex items-center gap-2">
              <button onclick="window.prevFlashcard()" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200">
                ⬅️ 上一张
              </button>
              <button onclick="window.nextFlashcard()" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 shadow-sm">
                下一张 ➡️
              </button>
            </div>
          </div>
        </div>

        <!-- Bottom Handwriting Scratchpad for Flashcard Practice -->
        <div class="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="text-base">✍️</span>
              <div>
                <h4 class="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  <span>随手演算 · 公式默写草稿区</span>
                  <span class="px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 text-[10px] font-bold">翻面不消失 · 上下比对</span>
                </h4>
              </div>
            </div>

            <div class="flex items-center gap-1.5 flex-wrap">
              <div class="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 mr-1">
                <span>笔迹：</span>
                <button type="button" onclick="window.setFormulaPenWidth(2.2)" class="px-2 py-0.5 rounded font-bold ${state.formulaPenWidth === 2.2 ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">细</button>
                <button type="button" onclick="window.setFormulaPenWidth(3.5)" class="px-2 py-0.5 rounded font-bold ${state.formulaPenWidth === 3.5 ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">中</button>
                <button type="button" onclick="window.setFormulaPenWidth(5)" class="px-2 py-0.5 rounded font-bold ${state.formulaPenWidth === 5 ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">粗</button>
              </div>
              <button
                type="button"
                onclick="window.undoCardHandwriting('fc-pad-${currentCard.id}')"
                class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold transition-all active:scale-95"
                title="撤销上一笔"
              >
                ↩️ 撤销
              </button>
              <button
                type="button"
                onclick="window.clearCardHandwriting('fc-pad-${currentCard.id}')"
                class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900/70 text-rose-600 dark:text-rose-300 border border-rose-200/70 dark:border-rose-800/70 text-xs font-bold flex items-center gap-1 transition-all active:scale-95"
                title="清空当前手写草稿"
              >
                <span>🗑️</span> 清空
              </button>
            </div>
          </div>

          <div class="handwriting-pad-wrapper border border-slate-200/90 dark:border-slate-700/80">
            <div
              id="hint-fc-pad-${currentCard.id}"
              class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-slate-400/80 dark:text-slate-500 select-none transition-opacity duration-200 ${(state.formulaStrokesMap && state.formulaStrokesMap['fc-pad-' + currentCard.id] && state.formulaStrokesMap['fc-pad-' + currentCard.id].length > 0) ? 'opacity-0' : 'opacity-100'}"
            >
              <span class="text-xs font-bold">✍️ 在此手写默写公式、画三相草图或随手演算</span>
              <span class="text-[10px] mt-0.5">写完后点击上方闪卡翻面，即可直接上下对照标准答案</span>
            </div>
            <canvas
              id="canvas-fc-pad-${currentCard.id}"
              data-card-id="fc-pad-${currentCard.id}"
              class="handwriting-canvas"
              style="height: 180px;"
            ></canvas>
          </div>
        </div>

      </div>
    `;
  }

  // 5. TRAPS HUB VIEW
  function renderTrapsView(mod) {
    const subjMods = getCurrentSubjectModules();
    const subjInfo = getCurrentSubjectInfo();
    let allTrapsHtml = subjMods.map(m => {
      const isCur = m.id === mod.id;
      let trapItems = m.traps.map(t => `
        <div class="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-rose-200/80 dark:border-rose-900/40 text-xs leading-relaxed text-slate-800 dark:text-slate-200 flex items-start gap-2.5 shadow-sm">
          <span class="text-rose-500 text-base shrink-0">⚠️</span>
          <div class="flex-1 leading-relaxed">${t}</div>
        </div>
      `).join('');

      return `
        <div class="p-4 sm:p-5 rounded-2xl ${isCur ? 'bg-rose-50/40 dark:bg-rose-950/20 border-2 border-rose-300 dark:border-rose-800' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'} shadow-sm space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-mono text-xs">${m.num}</span>
              ${m.title}
            </h4>
            ${isCur ? '<span class="text-xs font-bold text-rose-600 bg-rose-100 dark:bg-rose-900/60 px-2 py-0.5 rounded-full">当前章节</span>' : ''}
          </div>
          <div class="space-y-2.5">
            ${trapItems}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="space-y-6">
        <div class="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 flex items-start gap-3">
          <span class="text-2xl">🚨</span>
          <div>
            <h3 class="text-sm font-bold text-rose-950 dark:text-rose-200">${subjInfo.icon} ${subjInfo.title} · 全真考试高频避坑题眼汇总</h3>
            <p class="text-xs text-rose-800/80 dark:text-rose-300/80 mt-0.5 leading-relaxed">
              历年真题中导致考生大面积失分的“反直觉结论”、“规范硬性规定”、“正负号陷阱”集中汇集在此。
            </p>
          </div>
        </div>
        <div class="space-y-4">
          ${allTrapsHtml}
        </div>
      </div>
    `;
  }

  // --- Main Render Dispatcher ---
  function renderApp() {
    const mod = getCurrentModule();
    updateHeader();
    updateTabs();
    updateWrongQBadge();
    updateWrongQBadge();
    applyTheme();

    const container = document.getElementById('main-content');
    if (!container) return;

    let contentHtml = '';
    if (state.currentTab === 'macro') contentHtml = renderMacroView(mod);
    else if (state.currentTab === 'detail') contentHtml = renderDetailView(mod);
    else if (state.currentTab === 'compare') contentHtml = renderCompareView(mod);
    else if (state.currentTab === 'flashcard') contentHtml = renderFlashcardsView(mod);
    else if (state.currentTab === 'traps') contentHtml = renderTrapsView(mod);
    else if (state.currentTab === 'matrix') contentHtml = renderMatrixView(mod);
    else if (state.currentTab === 'wrong_questions') contentHtml = renderWrongQuestionsView();
    else if (state.currentTab === 'wrong_questions') contentHtml = renderWrongQuestionsView();

    container.innerHTML = contentHtml;
    applyFontSize();
    renderKaTeXSafe();
    if ((state.currentTab === 'macro' && state.macroCardMode === 'flip') || state.currentTab === 'flashcard') {
      if (typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(initAllFormulaCanvases);
      } else {
        initAllFormulaCanvases();
      }
    }
    renderSidebar();
    savePosition();
  }

  function renderSidebar() {
    const sidebarEl = document.getElementById('sidebar-module-list');
    if (!sidebarEl) return;

    const subjMods = getCurrentSubjectModules();
    const subjInfo = getCurrentSubjectInfo();
    const soilStats = getSubjectStats('soil');
    const geoStats = getSubjectStats('geology');
    const mathStats = getSubjectStats('math');
    const rockStats = getSubjectStats('rock');

    const subjectSwitcherHtml = `
      <div class="mb-3 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 grid grid-cols-1 gap-1">
        ${(EXAM_DATA.subjects || []).map(s => {
          const st = getSubjectStats(s.id);
          return `<button onclick="window.selectSubject('${s.id}')" class="p-2 rounded-lg text-xs font-extrabold transition-all flex items-center justify-between ${state.currentSubjectId === s.id ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:bg-white/60'}">
            <span class="truncate">${s.icon || '📘'} ${s.title}</span>
            <span class="text-[10px] font-mono opacity-85">${st.studied}/${st.total}</span>
          </button>`;
        }).join('')}
      </div>

      <div class="mb-3 space-y-1.5">
        <button onclick="window.switchTab('wrong_questions'); window.closeSidebar();" class="w-full p-2.5 rounded-xl bg-gradient-to-r from-rose-500/10 via-rose-500/5 to-indigo-500/10 hover:from-rose-500/20 hover:to-indigo-500/20 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 flex items-center justify-between font-bold text-xs shadow-xs transition-all">
          <div class="flex items-center gap-2">
            <span class="text-base">❌</span>
            <div class="text-left">
              <div class="font-extrabold flex items-center gap-1.5">错题消灭营 <span class="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span></div>
              <div class="text-[10px] text-slate-400 font-normal">真题原卷配图 · 逐题精析闪卡</div>
            </div>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-rose-500 text-white font-mono text-[10px] font-bold">${getWrongQuestionsList().length}题</span>
        </button>
        <a href="formulas.html" class="w-full p-2.5 rounded-xl bg-gradient-to-r from-purple-500/10 to-indigo-500/10 hover:from-purple-500/20 hover:to-indigo-500/20 border border-purple-200 dark:border-purple-900/60 text-purple-700 dark:text-purple-300 flex items-center justify-between font-bold text-xs shadow-xs transition-all">
          <div class="flex items-center gap-2">
            <span class="text-base">📝</span>
            <div class="text-left">
              <div class="font-extrabold">全科公式默写宝典</div>
              <div class="text-[10px] text-slate-400 font-normal">统一默写 · 挖空自测 · A4打印</div>
            </div>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-purple-600 text-white font-mono text-[10px] font-bold">全科</span>
        </a>
      </div>
    `;

    let listHtml = subjMods.map(m => {
      const stats = getModuleStats(m.id);
      const isCur = m.id === state.currentModuleId;
      const gW = stats.total > 0 ? ((stats.mastered / stats.total) * 100).toFixed(1) : 0;
      const oW = stats.total > 0 ? ((stats.fuzzy / stats.total) * 100).toFixed(1) : 0;
      const rW = stats.total > 0 ? ((stats.weak / stats.total) * 100).toFixed(1) : 0;

      return `
        <button onclick="window.selectModule('${m.id}')" class="w-full text-left p-3 rounded-xl transition-all flex items-center justify-between ${isCur ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'}">
          <div class="flex items-center gap-2.5 min-w-0 flex-1 pr-2">
            <span class="w-6 h-6 rounded-md font-mono text-xs flex items-center justify-center shrink-0 ${isCur ? 'bg-white text-indigo-700 font-black' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}">${m.num}</span>
            <div class="truncate text-xs leading-snug flex-1">
              <div class="flex items-center justify-between gap-1">
                <span class="truncate font-semibold">${m.title}</span>
                ${stats.dueReviewCount > 0 ? `<span class="px-1.5 py-0.2 rounded bg-amber-500 text-white text-[9px] font-bold shrink-0">⏰待复习 ${stats.dueReviewCount}</span>` : ''}
              </div>
              <div class="text-[10px] ${isCur ? 'text-indigo-100' : 'text-slate-400'} font-normal mt-0.5 flex items-center justify-between">
                <span>已学 ${stats.studied}/${stats.total} (${stats.studiedPercent}%)</span>
                <span class="font-mono">🟢${stats.mastered} 🟠${stats.fuzzy} 🔴${stats.weak}</span>
              </div>
              <div class="w-full h-1 rounded-full ${isCur ? 'bg-indigo-900/50' : 'bg-slate-200 dark:bg-slate-700'} flex overflow-hidden mt-1">
                <div class="bg-emerald-400 h-full" style="width: ${gW}%"></div>
                <div class="bg-amber-400 h-full" style="width: ${oW}%"></div>
                <div class="bg-rose-400 h-full" style="width: ${rW}%"></div>
              </div>
            </div>
          </div>
          <span class="text-xs shrink-0 ${isCur ? 'text-white' : 'text-slate-400'}">›</span>
        </button>
      `;
    }).join('');

    const overall = getOverallStats();
    const ogW = overall.total > 0 ? ((overall.mastered / overall.total) * 100).toFixed(1) : 0;
    const ooW = overall.total > 0 ? ((overall.fuzzy / overall.total) * 100).toFixed(1) : 0;
    const orW = overall.total > 0 ? ((overall.weak / overall.total) * 100).toFixed(1) : 0;

    sidebarEl.innerHTML = `
      ${subjectSwitcherHtml}
      <div class="space-y-1 mb-4">
        ${listHtml}
      </div>
      <div class="pt-4 border-t border-slate-200 dark:border-slate-800 px-1">
        <div class="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5">
          <span>${subjInfo.shortTitle}总进度</span>
          <span class="text-indigo-600 dark:text-indigo-400 font-mono">已学 ${overall.studied}/${overall.total} (${overall.studiedPercent}%)</span>
        </div>
        <div class="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 flex overflow-hidden shadow-inner">
          <div class="h-full bg-emerald-500 transition-all duration-300" style="width: ${ogW}%"></div>
          <div class="h-full bg-amber-500 transition-all duration-300" style="width: ${ooW}%"></div>
          <div class="h-full bg-rose-500 transition-all duration-300" style="width: ${orW}%"></div>
        </div>
        <div class="flex justify-between text-[10px] text-slate-500 dark:text-slate-400 mt-2 font-medium">
          <span class="text-emerald-600 dark:text-emerald-400">🟢掌握:${overall.mastered}</span>
          <span class="text-amber-600 dark:text-amber-400">🟠巩固:${overall.fuzzy}</span>
          <span class="text-rose-600 dark:text-rose-400">🔴强化:${overall.weak}</span>
          <span class="text-slate-400">⚪未学:${overall.unstudied}</span>
        </div>
      </div>
    `;
  }

  // --- Global Window Handlers ---
  window.switchTab = function (tab) {
    state.currentTab = tab;
    state.flashcardFlipped = false;
    renderApp();
    if (typeof window.scrollTo === 'function') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.selectSubject = function (subjectId) {
    const validSubjs = (EXAM_DATA.subjects || []).map(s => s.id); if (validSubjs.length && !validSubjs.includes(subjectId)) return;
    if (state.currentSubjectId && state.currentModuleId) {
      state.lastModuleBySubject[state.currentSubjectId] = state.currentModuleId;
    }
    state.currentSubjectId = subjectId;
    const subjMods = getSubjectModules(subjectId);
    const rememberedModId = state.lastModuleBySubject[subjectId];
    if (rememberedModId && subjMods.some(m => m.id === rememberedModId)) {
      state.currentModuleId = rememberedModId;
    } else if (subjMods.length > 0) {
      state.currentModuleId = subjMods[0].id;
    }
    state.flashcardSectionId = 'all';
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;
    state.matrixFilterModule = 'all';
    renderApp();
    if (typeof window.scrollTo === 'function') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.selectModule = function (modId) {
    const modObj = EXAM_DATA.modules.find(m => m.id === modId);
    if (modObj) {
      state.currentSubjectId = getModuleSubjectId(modObj);
      state.lastModuleBySubject[state.currentSubjectId] = modId;
    }
    state.currentModuleId = modId;
    state.flashcardSectionId = 'all'; // reset to chapter aggregate by default
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;
    window.closeSidebar();
    renderApp();
    if (typeof window.scrollTo === 'function') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.markTopic = function (topicId, status) {
    const cur = getTopicMastery(topicId);
    if (cur === status) {
      delete state.masteryMap[topicId];
    } else {
      state.masteryMap[topicId] = {
        status: status,
        updatedAt: Date.now()
      };
    }
    saveMastery();
    renderApp();
  };

  window.setMasteryFilter = function (filter) {
    state.masteryFilter = filter;
    renderApp();
  };

  window.toggleClozeMode = function () {
    state.clozeMode = !state.clozeMode;
    saveSettings();
    updateHeader();
    const container = document.getElementById('main-content');
    if (container) {
      const topicContents = container.querySelectorAll('.topic-content');
      topicContents.forEach(el => {
        if (state.clozeMode) el.classList.add('cloze-active');
        else el.classList.remove('cloze-active');
      });
    }
    if (state.currentTab === 'detail') renderApp();
  };

  window.toggleTheme = function () {
    if (state.theme === 'light') state.theme = 'dark';
    else if (state.theme === 'dark') state.theme = 'sepia';
    else state.theme = 'light';
    saveSettings();
    applyTheme();
  };

  window.setFontSize = function (size) {
    state.fontSize = size;
    saveSettings();
    applyFontSize();
  };

  window.handleSearch = function (val) {
    state.searchQuery = val;
    renderApp();
  };

  // --- Macro View & Formula Handwriting Self-Test Handlers ---
  function getFormulaStrokeColor() {
    return state.theme === 'dark' ? '#38bdf8' : '#1e293b';
  }

  function updateFormulaBackPreview(cardId) {
    const box = document.getElementById(`preview-box-${cardId}`);
    if (!box) return;
    const url = state.formulaDataUrlMap && state.formulaDataUrlMap[cardId];
    if (url) {
      box.innerHTML = `<img src="${url}" alt="手写记录" class="max-h-14 object-contain" />`;
    } else {
      box.innerHTML = `<span class="text-[11px] text-slate-400 italic">（正面未手写）</span>`;
    }
  }

  function redrawFormulaCanvas(canvas, cardId) {
    if (!canvas || typeof canvas.getContext !== 'function') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = typeof canvas.getBoundingClientRect === 'function'
      ? canvas.getBoundingClientRect()
      : { width: 280, height: 136 };
    const w = rect.width || 280;
    const h = rect.height || 136;

    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const strokes = (state.formulaStrokesMap && state.formulaStrokesMap[cardId]) || [];
    const strokeColor = getFormulaStrokeColor();
    ctx.strokeStyle = strokeColor;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const stroke of strokes) {
      if (!stroke || stroke.length === 0) continue;
      const lineW = stroke.width || state.formulaPenWidth || 2.2;
      ctx.lineWidth = lineW;
      ctx.beginPath();
      if (stroke.length === 1) {
        ctx.arc(stroke[0].x, stroke[0].y, lineW / 2, 0, Math.PI * 2);
        ctx.fillStyle = strokeColor;
        ctx.fill();
        continue;
      }
      ctx.moveTo(stroke[0].x, stroke[0].y);
      for (let i = 1; i < stroke.length - 1; i++) {
        const midX = (stroke[i].x + stroke[i + 1].x) / 2;
        const midY = (stroke[i].y + stroke[i + 1].y) / 2;
        ctx.quadraticCurveTo(stroke[i].x, stroke[i].y, midX, midY);
      }
      const last = stroke[stroke.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }
    ctx.restore();

    if (!state.formulaDataUrlMap) state.formulaDataUrlMap = {};
    if (strokes.length > 0 && typeof canvas.toDataURL === 'function') {
      try {
        state.formulaDataUrlMap[cardId] = canvas.toDataURL('image/png');
      } catch (e) {}
    } else {
      delete state.formulaDataUrlMap[cardId];
    }
    updateFormulaBackPreview(cardId);
  }

  function initAllFormulaCanvases() {
    if (typeof document.querySelectorAll !== 'function') return;
    const canvases = document.querySelectorAll('.handwriting-canvas');
    canvases.forEach(canvas => {
      if (canvas.__formulaBound) {
        const cId = canvas.getAttribute('data-card-id');
        redrawFormulaCanvas(canvas, cId);
        return;
      }
      canvas.__formulaBound = true;
      const cardId = canvas.getAttribute('data-card-id');
      redrawFormulaCanvas(canvas, cardId);

      let isDrawing = false;
      let currentStroke = null;

      function getPos(e) {
        const rect = canvas.getBoundingClientRect();
        return {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        };
      }

      canvas.addEventListener('pointerdown', function (e) {
        e.stopPropagation();
        e.preventDefault();
        if (canvas.setPointerCapture) {
          try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        }
        isDrawing = true;
        window.__isDrawingFormula = true;
        const pt = getPos(e);
        currentStroke = [pt];
        currentStroke.width = state.formulaPenWidth || 2.2;

        if (!state.formulaStrokesMap) state.formulaStrokesMap = {};
        if (!state.formulaStrokesMap[cardId]) state.formulaStrokesMap[cardId] = [];
        state.formulaStrokesMap[cardId].push(currentStroke);

        const hintEl = document.getElementById(`hint-${cardId}`);
        if (hintEl) {
          hintEl.classList.remove('opacity-100');
          hintEl.classList.add('opacity-0');
        }

        redrawFormulaCanvas(canvas, cardId);
      });

      canvas.addEventListener('pointermove', function (e) {
        if (!isDrawing || !currentStroke) return;
        e.stopPropagation();
        e.preventDefault();
        const pt = getPos(e);
        currentStroke.push(pt);
        redrawFormulaCanvas(canvas, cardId);
      });

      function finishStroke(e) {
        if (!isDrawing) return;
        e.stopPropagation();
        isDrawing = false;
        window.__isDrawingFormula = false;
        currentStroke = null;
        redrawFormulaCanvas(canvas, cardId);
      }

      canvas.addEventListener('pointerup', finishStroke);
      canvas.addEventListener('pointercancel', finishStroke);
    });
  }

  window.setMacroCardMode = function (mode) {
    state.macroCardMode = mode;
    state.macroFlippedMap = {};
    renderApp();
  };

  window.toggleMacroCard = function (cardId) {
    const canvas = document.getElementById(`canvas-${cardId}`);
    if (canvas) {
      redrawFormulaCanvas(canvas, cardId);
    }
    state.macroFlippedMap[cardId] = !state.macroFlippedMap[cardId];
    const el = document.getElementById(cardId);
    if (el) {
      el.classList.toggle('is-flipped', !!state.macroFlippedMap[cardId]);
    }
  };

  window.clearCardHandwriting = function (cardId) {
    if (state.formulaStrokesMap) state.formulaStrokesMap[cardId] = [];
    if (state.formulaDataUrlMap) delete state.formulaDataUrlMap[cardId];
    const canvas = document.getElementById(`canvas-${cardId}`);
    if (canvas) {
      redrawFormulaCanvas(canvas, cardId);
    }
    const hintEl = document.getElementById(`hint-${cardId}`);
    if (hintEl) {
      hintEl.classList.remove('opacity-0');
      hintEl.classList.add('opacity-100');
    }
  };

  window.undoCardHandwriting = function (cardId) {
    const strokes = state.formulaStrokesMap && state.formulaStrokesMap[cardId];
    if (!strokes || strokes.length === 0) return;
    strokes.pop();
    const canvas = document.getElementById(`canvas-${cardId}`);
    if (canvas) {
      redrawFormulaCanvas(canvas, cardId);
    }
    if (strokes.length === 0) {
      const hintEl = document.getElementById(`hint-${cardId}`);
      if (hintEl) {
        hintEl.classList.remove('opacity-0');
        hintEl.classList.add('opacity-100');
      }
    }
  };

  window.clearAndFlipBack = function (cardId) {
    window.clearCardHandwriting(cardId);
    state.macroFlippedMap[cardId] = false;
    const el = document.getElementById(cardId);
    if (el) el.classList.remove('is-flipped');
  };

  window.clearAllFormulaHandwriting = function () {
    state.formulaStrokesMap = {};
    state.formulaDataUrlMap = {};
    renderApp();
    showGlobalToast('🗑️ 已清空本章全部公式手写记录', 'success');
  };

  window.setFormulaPenWidth = function (w) {
    state.formulaPenWidth = w;
    renderApp();
  };

  // --- Global Toast Notification Helper ---
  function showGlobalToast(msg, type = 'success') {
    let toast = document.getElementById('global-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'global-toast';
      toast.className = 'fixed top-16 left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-300';
      document.body.appendChild(toast);
    }

    let bg = 'bg-emerald-600 text-white shadow-emerald-600/30';
    if (type === 'warning') bg = 'bg-amber-600 text-white shadow-amber-600/30';
    if (type === 'error') bg = 'bg-rose-600 text-white shadow-rose-600/30';

    toast.innerHTML = `
      <div class="px-4 py-2.5 rounded-2xl ${bg} text-xs font-bold shadow-xl flex items-center gap-2 animate-bounce">
        <span>${msg}</span>
      </div>
    `;
    toast.classList.remove('hidden', 'opacity-0');
    toast.classList.add('opacity-100');

    setTimeout(() => {
      toast.classList.add('opacity-0');
      setTimeout(() => toast.classList.add('hidden'), 300);
    }, 3500);
  }

  // --- Requirement 1: Upload Local Device Progress (Push) ---
  window.uploadDeviceProgress = async function (fromModal = false) {
    const iconEl = document.getElementById('upload-progress-icon');
    if (iconEl) iconEl.classList.add('animate-bounce');

    // 1. Push to Server first so we merge with server's authoritative state
    try {
      await pushServerSync(true);
    } catch (e) {}

    // 2. Ensure Cloud MQTT connection & push merged state to Cloud MQTT
    if (!state.cloudClient || state.cloudStatus !== 'connected') {
      initCloudMqtt();
    }
    pushCloudSync(false);

    const d = new Date();
    const timeStr = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
    state.lastSyncTime = timeStr;

    renderApp();
    showGlobalToast(`✅ 本设备最新复习进度已成功上传并合并至云端！(${timeStr})`, 'success');

    setTimeout(() => {
      if (iconEl) iconEl.classList.remove('animate-bounce');
      updateSyncUI('synced', '全网已同步');
    }, 1200);
  };

  // --- Requirement 2: Sync / Pull Latest Progress From All Devices (Pull) ---
  window.syncLatestCloudProgress = async function (fromModal = false) {
    const iconEl = document.getElementById('sync-latest-icon');
    if (iconEl) iconEl.classList.add('animate-spin');

    // 1. Fetch from Server and force immediate UI render
    try {
      await fetchServerSync(true);
    } catch (e) {}

    // 2. Pull from Cloud MQTT
    if (state.cloudClient && state.cloudStatus === 'connected') {
      const topic = 'geotech_exam/sync/' + state.cloudChannel;
      state.cloudClient.unsubscribe(topic);
      state.cloudClient.subscribe(topic, { qos: 1 });
    } else {
      initCloudMqtt();
    }

    const d = new Date();
    const timeStr = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
    state.lastSyncTime = timeStr;

    renderApp();

    showGlobalToast(`✅ 已成功从云端拉取并同步所有设备最新进度！(${timeStr})`, 'success');

    setTimeout(() => {
      if (iconEl) iconEl.classList.remove('animate-spin');
      updateSyncUI('synced', '全网已同步');
    }, 1200);
  };

  // Backwards compatibility alias
  window.manualFullSync = function () {
    window.uploadDeviceProgress();
    window.syncLatestCloudProgress();
  };

  // --- Requirement 2: Two-Way Jump Between Flashcards and Detail Topics ---
  window.jumpToDetailFromFlashcard = function (sectionId, cardId) {
    const mod = getCurrentModule();
    const sec = mod.sections.find(s => s.id === sectionId) || mod.sections[0];
    
    state.flashcardReturnPoint = {
      moduleId: mod.id,
      sectionId: state.flashcardSectionId,
      cardId: cardId,
      cardIndex: state.flashcardIndex,
      sectionTitle: sec ? sec.title : ''
    };

    try {
      localStorage.setItem('geotech_pro_flashcard_return_v2', JSON.stringify(state.flashcardReturnPoint));
    } catch (e) {}

    state.currentTab = 'detail';
    renderApp();

    setTimeout(() => {
      if (sectionId) {
        const targetSec = document.getElementById('detail-section-' + sectionId);
        if (targetSec) {
          targetSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          targetSec.classList.add('ring-2', 'ring-indigo-500', 'ring-offset-2');
          setTimeout(() => targetSec.classList.remove('ring-2', 'ring-indigo-500', 'ring-offset-2'), 2500);
        }
      }
    }, 120);
  };

  window.jumpBackToFlashcard = function () {
    if (state.flashcardReturnPoint) {
      if (state.flashcardReturnPoint.moduleId && state.flashcardReturnPoint.moduleId !== state.currentModuleId) {
        state.currentModuleId = state.flashcardReturnPoint.moduleId;
      }
      if (state.flashcardReturnPoint.sectionId) {
        state.flashcardSectionId = state.flashcardReturnPoint.sectionId;
      }
      if (typeof state.flashcardReturnPoint.cardIndex === 'number') {
        state.flashcardIndex = state.flashcardReturnPoint.cardIndex;
      }
    }
    state.currentTab = 'flashcard';
    state.flashcardFlipped = false;
    renderApp();
    if (typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  window.jumpToFlashcardFromSection = function (secId) {
    state.flashcardSectionId = secId;
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;
    state.currentTab = 'flashcard';
    renderApp();
    if (typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // --- Flashcard SRS Window Handlers ---
  window.setFlashcardSection = function (secId) {
    state.flashcardSectionId = secId;
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;
    savePosition();
    renderApp();
  };

  window.setFlashcardAggMode = function (mode) {
    state.flashcardAggMode = mode;
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;
    saveSettings();
    renderApp();
  };

  window.setFlashcardOrder = function (order) {
    state.flashcardOrder = order;
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;
    state.studySession.deckKey = ''; // reset session
    saveSettings();
    renderApp();
  };

  window.setFlashcardTypeFilter = function (type) {
    state.flashcardTypeFilter = type;
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;
    renderApp();
  };

  window.restartStudySession = function () {
    const activeDeck = getActiveFlashcardsDeck();
    const currentKey = `${state.currentModuleId}_${state.flashcardSectionId}_${state.flashcardAggMode}_${state.flashcardTypeFilter}_${state.flashcardOrder}`;
    const session = {
      deckKey: currentKey,
      sessionDate: getTodayString(),
      queue: activeDeck.map(c => c.id),
      completed: [],
      againCount: 0,
      hardCount: 0,
      mediumCount: 0,
      easyCount: 0,
      totalInitial: activeDeck.length,
      isFinished: false,
      manualRestart: true,
      updatedAt: Date.now()
    };
    saveDeckSession(currentKey, session);
    state.flashcardFlipped = false;
    state.flashcardIndex = 0;
    renderApp();
    triggerDebouncedSync();
  };

  window.goToNextSection = function () {
    const mod = getCurrentModule();
    const subjMods = getCurrentSubjectModules();
    if (state.flashcardSectionId === 'all') {
      // Advance to next chapter within active subject!
      const modIdx = subjMods.findIndex(m => m.id === state.currentModuleId);
      const nextMod = subjMods[(modIdx + 1) % subjMods.length];
      state.currentModuleId = nextMod.id;
      state.flashcardSectionId = 'all';
    } else {
      const idx = mod.sections.findIndex(s => s.id === state.flashcardSectionId);
      if (idx >= 0 && idx < mod.sections.length - 1) {
        state.flashcardSectionId = mod.sections[idx + 1].id;
      } else {
        state.flashcardSectionId = 'all';
      }
    }
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;
    renderApp();
  };

  // Requirement 2: SRS Rating with "很困难" (Again) Immediate Re-queue
  window.rateCardSRS = function (cardId, rating) {
    rateCard(cardId, rating);

    // Update study session queue
    if (state.studySession.queue.length > 0 && state.studySession.queue[0] === cardId) {
      if (rating === 'again') {
        // "很困难" (Again): Keep in queue until rated hard or higher
        state.studySession.againCount++;
        const cId = state.studySession.queue.shift();
        if (state.studySession.queue.length <= 2) {
          state.studySession.queue.push(cId);
        } else {
          state.studySession.queue.splice(2, 0, cId); // Re-insert 2 cards later
        }
      } else if (rating === 'hard') {
        state.studySession.hardCount++;
        state.studySession.completed.push(state.studySession.queue.shift());
      } else if (rating === 'medium') {
        state.studySession.mediumCount++;
        state.studySession.completed.push(state.studySession.queue.shift());
      } else if (rating === 'easy') {
        state.studySession.easyCount++;
        state.studySession.completed.push(state.studySession.queue.shift());
      } else if (rating === 'reset') {
        // Reset: stays in queue or moves to next
        const cId = state.studySession.queue.shift();
        state.studySession.queue.push(cId);
      }

      if (state.studySession.queue.length === 0) {
        state.studySession.isFinished = true;
        state.studySession.manualRestart = false;
        // Immediate sync upon completing a deck so other devices see completion right away!
        setTimeout(() => {
          pushServerSync(false);
          pushCloudSync(false);
        }, 50);
      }
      state.studySession.updatedAt = Date.now();
      saveDeckSession(state.studySession.deckKey, state.studySession);
    } else {
      // In case user navigated away, just move index
      window.nextFlashcard();
      return;
    }

    state.flashcardFlipped = false;
    renderApp();
  };

  window.flipFlashcard = function () {
    state.flashcardFlipped = !state.flashcardFlipped;
    const cardEl = document.querySelector('.flashcard-inner');
    if (cardEl) {
      if (state.flashcardFlipped) cardEl.classList.add('is-flipped');
      else cardEl.classList.remove('is-flipped');
    }
  };

  window.nextFlashcard = function () {
    const activeDeck = getActiveFlashcardsDeck();
    if (activeDeck.length === 0) return;
    if (state.studySession.queue.length > 1) {
      // Rotate queue
      const first = state.studySession.queue.shift();
      state.studySession.queue.push(first);
    } else {
      state.flashcardIndex = (state.flashcardIndex + 1) % activeDeck.length;
    }
    state.flashcardFlipped = false;
    renderApp();
  };

  window.prevFlashcard = function () {
    const activeDeck = getActiveFlashcardsDeck();
    if (activeDeck.length === 0) return;
    if (state.studySession.queue.length > 1) {
      // Rotate queue backwards
      const last = state.studySession.queue.pop();
      state.studySession.queue.unshift(last);
    } else {
      state.flashcardIndex = (state.flashcardIndex - 1 + activeDeck.length) % activeDeck.length;
    }
    state.flashcardFlipped = false;
    renderApp();
  };

  window.toggleSidebar = function () {
    const drawer = document.getElementById('sidebar-drawer');
    const overlay = document.getElementById('sidebar-overlay');
    if (drawer && overlay) {
      drawer.classList.toggle('-translate-x-full');
      overlay.classList.toggle('hidden');
    }
  };

  window.closeSidebar = function () {
    const drawer = document.getElementById('sidebar-drawer');
    const overlay = document.getElementById('sidebar-overlay');
    if (drawer && overlay) {
      drawer.classList.add('-translate-x-full');
      overlay.classList.add('hidden');
    }
  };

  // Cloze tap handler for revealed answers
  document.addEventListener('click', function (e) {
    const target = e.target.closest('.cloze-target');
    if (target && state.clozeMode) {
      target.classList.toggle('revealed');
    }
  });

  // Touch Swipe for Flashcards on Tablet (ignore touches inside handwriting pad)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartedOnPad = false;
  document.addEventListener('touchstart', function (e) {
    if (state.currentTab === 'flashcard') {
      if (e.target && typeof e.target.closest === 'function' && e.target.closest('.handwriting-pad-wrapper, .handwriting-canvas')) {
        touchStartedOnPad = true;
        return;
      }
      touchStartedOnPad = false;
      const touch = e.changedTouches[0];
      touchStartX = touch.screenX;
      touchStartY = touch.screenY;
    }
  }, { passive: true });

  document.addEventListener('touchend', function (e) {
    if (state.currentTab === 'flashcard') {
      if (touchStartedOnPad || (e.target && typeof e.target.closest === 'function' && e.target.closest('.handwriting-pad-wrapper, .handwriting-canvas'))) {
        touchStartedOnPad = false;
        return;
      }
      const touch = e.changedTouches[0];
      const diffX = touch.screenX - touchStartX;
      const diffY = touch.screenY - touchStartY;
      if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY) * 1.5) {
        if (diffX < 0) window.nextFlashcard();
        else window.prevFlashcard();
      }
    }
  }, { passive: true });

  // Keyboard Shortcuts for Tablet Keyboard / PC (1: Again, 2: Hard, 3: Medium, 4: Easy)
  document.addEventListener('keydown', function (e) {
    if (state.currentTab === 'flashcard') {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        window.flipFlashcard();
      } else if (e.code === 'ArrowRight' || e.code === 'KeyN') {
        window.nextFlashcard();
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyP') {
        window.prevFlashcard();
      } else if (e.code === 'Digit1') {
        const cId = state.studySession.queue[0];
        if (cId) window.rateCardSRS(cId, 'again');
      } else if (e.code === 'Digit2') {
        const cId = state.studySession.queue[0];
        if (cId) window.rateCardSRS(cId, 'hard');
      } else if (e.code === 'Digit3') {
        const cId = state.studySession.queue[0];
        if (cId) window.rateCardSRS(cId, 'medium');
      } else if (e.code === 'Digit4') {
        const cId = state.studySession.queue[0];
        if (cId) window.rateCardSRS(cId, 'easy');
      }
    }
  });

  // =========================================================================
  // 6. MULTI-DEVICE & CROSS-INTERNET CLOUD AUTO-SYNC ENGINE
  // =========================================================================

  function mergeSrsMaps(mapA = {}, mapB = {}) {
    const merged = { ...mapA };
    for (const [cardId, recordB] of Object.entries(mapB || {})) {
      const recordA = merged[cardId];
      if (!recordA) {
        merged[cardId] = recordB;
      } else {
        const timeA = recordA.updatedAt || (recordA.lastReviewed ? new Date(recordA.lastReviewed).getTime() : 0);
        const timeB = recordB.updatedAt || (recordB.lastReviewed ? new Date(recordB.lastReviewed).getTime() : 0);
        if (timeB > timeA) {
          merged[cardId] = recordB;
        } else if (timeB === timeA) {
          merged[cardId] = (recordB.reps || 0) >= (recordA.reps || 0) ? recordB : recordA;
        }
      }
    }
    return merged;
  }

  function mergeMasteryMaps(mapA = {}, mapB = {}) {
    const merged = { ...mapA };
    for (const [id, valB] of Object.entries(mapB || {})) {
      const valA = merged[id];
      if (!valA) {
        merged[id] = valB;
      } else {
        const timeA = (typeof valA === 'object' && valA.updatedAt) ? valA.updatedAt : 0;
        const timeB = (typeof valB === 'object' && valB.updatedAt) ? valB.updatedAt : 0;
        if (timeB >= timeA) {
          merged[id] = valB;
        }
      }
    }
    return merged;
  }

  function updateSyncUI(status, label) {
    state.syncStatus = status;
    const iconEl = document.getElementById('sync-icon');
    const textEl = document.getElementById('sync-status-text');
    const cloudDotEl = document.getElementById('cloud-status-dot');
    const cloudBadgeEl = document.getElementById('cloud-status-badge');
    const timeEl = document.getElementById('sync-last-time');

    if (timeEl && state.lastSyncTime) {
      timeEl.innerText = `上次同步：${state.lastSyncTime}`;
    }

    if (status === 'synced') {
      if (iconEl) iconEl.innerText = '🟢';
      if (textEl) textEl.innerText = label || '全网已同步';
      if (cloudDotEl) cloudDotEl.className = 'w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse';
      if (cloudBadgeEl) {
        cloudBadgeEl.className = 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
        cloudBadgeEl.innerText = `云端实时连接 (${state.cloudChannel})`;
      }
    } else if (status === 'syncing') {
      if (iconEl) iconEl.innerText = '🔄';
      if (textEl) textEl.innerText = label || '正在同步...';
      if (cloudBadgeEl) {
        cloudBadgeEl.className = 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300';
        cloudBadgeEl.innerText = '正在上传/同步';
      }
    } else if (status === 'offline') {
      if (iconEl) iconEl.innerText = '📱';
      if (textEl) textEl.innerText = label || '本地离线';
      if (cloudDotEl) cloudDotEl.className = 'w-2.5 h-2.5 rounded-full bg-amber-400';
      if (cloudBadgeEl) {
        cloudBadgeEl.className = 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
        cloudBadgeEl.innerText = '云端重连中';
      }
    }
  }

  function showSyncModalMessage(msg, type = 'info') {
    const el = document.getElementById('sync-modal-message');
    if (!el) return;
    el.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-rose-50', 'text-rose-800', 'bg-amber-50', 'text-amber-800');
    if (type === 'success') {
      el.classList.add('bg-emerald-50', 'text-emerald-800', 'dark:bg-emerald-950/50', 'dark:text-emerald-300');
    } else if (type === 'warning' || type === 'error') {
      el.classList.add('bg-rose-50', 'text-rose-800', 'dark:bg-rose-950/50', 'dark:text-rose-300');
    } else {
      el.classList.add('bg-amber-50', 'text-amber-800', 'dark:bg-amber-950/50', 'dark:text-amber-300');
    }
    el.innerText = msg;
    setTimeout(() => {
      el.classList.add('hidden');
    }, 4500);
  }

  // --- 1. Cross-Internet Cloud MQTT Sync (Works on ANY 4G/5G/Wi-Fi without password) ---
  function initCloudMqtt() {
    if (typeof Paho === 'undefined' || !Paho.Client) {
      console.warn('Paho MQTT library not available');
      return;
    }
    const brokerHost = 'broker.emqx.io';
    const brokerPort = 8084;
    const path = '/mqtt';
    const clientId = 'geotech_' + (state.deviceId || 'dev') + '_' + Math.random().toString(36).substring(2, 6);

    try {
      if (state.cloudClient) {
        try { state.cloudClient.disconnect(); } catch (e) {}
      }

      state.cloudClient = new Paho.Client(brokerHost, brokerPort, path, clientId);

      state.cloudClient.onConnectionLost = function (resp) {
        console.warn('Cloud MQTT disconnected:', resp.errorMessage);
        state.cloudStatus = 'disconnected';
        updateSyncUI('offline', '云端重连中');
        setTimeout(initCloudMqtt, 5000);
      };

      state.cloudClient.onMessageArrived = function (msg) {
        try {
          const payload = JSON.parse(msg.payloadString);
          // Merge incoming cloud update from any device safely using progressive timestamps

          console.log('Incoming cloud update from device:', payload.deviceId);

          state.srsSectionMap = mergeSrsMaps(state.srsSectionMap, payload.srsSectionMap);
          state.srsChapterAggMap = mergeSrsMaps(state.srsChapterAggMap, payload.srsChapterAggMap);
          state.masteryMap = mergeMasteryMaps(state.masteryMap, payload.masteryMap);
          if (payload.matrixMap) state.matrixMap = mergeMasteryMaps(state.matrixMap, payload.matrixMap);
          if (payload.deckSessions) {
            state.deckSessions = mergeDeckSessionsClient(state.deckSessions, payload.deckSessions);
            for (const [k, sess] of Object.entries(state.deckSessions)) {
              try { localStorage.setItem('geotech_pro_session_' + k, JSON.stringify(sess)); } catch (e) {}
            }
          }
          localStorage.setItem('geotech_pro_matrix_v2', JSON.stringify(state.matrixMap));

          localStorage.setItem(STORAGE_KEYS.SRS_SECTION, JSON.stringify(state.srsSectionMap));
          localStorage.setItem(STORAGE_KEYS.SRS_CHAPTER_AGG, JSON.stringify(state.srsChapterAggMap));
          localStorage.setItem(STORAGE_KEYS.MASTERY, JSON.stringify(state.masteryMap));
          localStorage.setItem('geotech_pro_matrix_v2', JSON.stringify(state.matrixMap));

          // Also backup to local server if reachable
          pushServerSync(false);

          const d = new Date();
          state.lastSyncTime = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
          updateSyncUI('synced', '全网已同步');
          renderApp();
        } catch (e) {
          console.error('Failed to parse incoming cloud sync message:', e);
        }
      };

      state.cloudClient.connect({
        useSSL: true,
        timeout: 6,
        keepAliveInterval: 45,
        cleanSession: true,
        onSuccess: function () {
          console.log('Connected to cross-internet cloud MQTT broker!');
          state.cloudStatus = 'connected';
          const topic = 'geotech_exam/sync/' + state.cloudChannel;
          state.cloudClient.subscribe(topic, { qos: 1 });
          updateSyncUI('synced', '全网已同步');
        },
        onFailure: function (err) {
          console.warn('Cloud MQTT connect failed:', err);
          state.cloudStatus = 'disconnected';
          updateSyncUI('offline', '云端离线');
          setTimeout(initCloudMqtt, 6000);
        }
      });
    } catch (err) {
      console.error('initCloudMqtt error:', err);
    }
  }

  function pushCloudSync(isManual = false) {
    if (!state.cloudClient || state.cloudStatus !== 'connected') {
      if (isManual) showSyncModalMessage('⚠️ 云端正在重新连接，请稍候...', 'warning');
      initCloudMqtt();
      return;
    }

    try {
      const topic = 'geotech_exam/sync/' + state.cloudChannel;
      const payload = {
        deviceId: state.deviceId,
        timestamp: Date.now(),
        srsSectionMap: state.srsSectionMap,
        srsChapterAggMap: state.srsChapterAggMap,
        masteryMap: state.masteryMap,
        matrixMap: state.matrixMap,
        deckSessions: state.deckSessions
      };

      const message = new Paho.Message(JSON.stringify(payload));
      message.destinationName = topic;
      message.qos = 1;
      message.retained = true; // Retain true ensures newly opened devices get this latest state instantly!
      state.cloudClient.send(message);

      const d = new Date();
      state.lastSyncTime = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
      updateSyncUI('synced', '全网已同步');
      if (isManual) {
        showSyncModalMessage('✅ 记忆进度已推送到公网云端频道【' + state.cloudChannel + '】！', 'success');
      }
    } catch (e) {
      console.error('pushCloudSync error:', e);
      if (isManual) showSyncModalMessage('❌ 云端同步出错: ' + e.message, 'error');
    }
  }

  function pullCloudSync(isManual = false) {
    if (state.cloudClient && state.cloudStatus === 'connected') {
      const topic = 'geotech_exam/sync/' + state.cloudChannel;
      state.cloudClient.unsubscribe(topic);
      state.cloudClient.subscribe(topic, { qos: 1 });
      if (isManual) showSyncModalMessage('🔄 正在从云端拉取最新记忆进度...', 'info');
    } else {
      initCloudMqtt();
      if (isManual) showSyncModalMessage('🔄 正在连接云端...', 'info');
    }
  }

  window.saveSyncChannel = function () {
    const input = document.getElementById('sync-channel-input');
    if (!input) return;
    const val = input.value.trim();
    if (!val) {
      showSyncModalMessage('⚠️ 同步代号不能为空', 'warning');
      return;
    }
    state.cloudChannel = val;
    localStorage.setItem('geotech_pro_cloud_channel', val);
    showSyncModalMessage('✅ 同步代号已切换为: ' + val + '，正在重新连接云端...', 'success');
    initCloudMqtt();
  };

  window.generateRandomChannel = function () {
    const rand = 'geo_' + Math.floor(100000 + Math.random() * 900000);
    const input = document.getElementById('sync-channel-input');
    if (input) input.value = rand;
  };

  window.pushCloudSync = function (isManual = true) {
    pushCloudSync(isManual);
  };

  window.pullCloudSync = function (isManual = true) {
    pullCloudSync(isManual);
  };

  function mergeDeckSessionsClient(mapA = {}, mapB = {}) {
    const merged = { ...(mapA || {}) };
    for (const [key, inSess] of Object.entries(mapB || {})) {
      if (!inSess || typeof inSess !== 'object') continue;
      const baseSess = merged[key];
      if (!baseSess) {
        merged[key] = inSess;
      } else {
        const timeA = baseSess.updatedAt || 0;
        const timeB = inSess.updatedAt || 0;
        if (timeB > timeA) {
          merged[key] = inSess;
        } else if (timeB === timeA) {
          const compB = Array.isArray(inSess.completed) ? inSess.completed.length : 0;
          const compA = Array.isArray(baseSess.completed) ? baseSess.completed.length : 0;
          if (compB >= compA) merged[key] = inSess;
        }
      }
    }
    return merged;
  }

  function applyIncomingSyncData(data, forceRender = false) {
    if (!data) return false;
    const prevSrsJson = JSON.stringify(state.srsSectionMap || {});
    const prevMatrixJson = JSON.stringify(state.matrixMap || {});
    const prevServerTime = state.lastServerUpdated || '';
    const incomingTime = data.lastUpdated || '';

    state.srsSectionMap = mergeSrsMaps(state.srsSectionMap, data.srsSectionMap);
    state.srsChapterAggMap = mergeSrsMaps(state.srsChapterAggMap, data.srsChapterAggMap);
    state.masteryMap = mergeMasteryMaps(state.masteryMap, data.masteryMap);
    if (data.matrixMap) {
      state.matrixMap = mergeMasteryMaps(state.matrixMap, data.matrixMap);
    }
    if (data.deckSessions) {
      state.deckSessions = mergeDeckSessionsClient(state.deckSessions, data.deckSessions);
      for (const [k, sess] of Object.entries(state.deckSessions)) {
        try { localStorage.setItem('geotech_pro_session_' + k, JSON.stringify(sess)); } catch (e) {}
      }
    }

    const newSrsJson = JSON.stringify(state.srsSectionMap || {});
    const newMatrixJson = JSON.stringify(state.matrixMap || {});

    try {
      localStorage.setItem(STORAGE_KEYS.SRS_SECTION, newSrsJson);
      localStorage.setItem(STORAGE_KEYS.SRS_CHAPTER_AGG, JSON.stringify(state.srsChapterAggMap));
      localStorage.setItem(STORAGE_KEYS.MASTERY, JSON.stringify(state.masteryMap));
      localStorage.setItem('geotech_pro_matrix_v2', newMatrixJson);
    } catch (e) {}

    if (incomingTime) {
      state.lastServerUpdated = incomingTime;
    }

    const hasChanged = forceRender || !prevServerTime || (incomingTime && incomingTime !== prevServerTime) || (newSrsJson !== prevSrsJson) || (newMatrixJson !== prevMatrixJson);
    if (hasChanged) {
      renderApp();
    }
    return hasChanged;
  }

  // --- 2. Local / Tunnel Server Real-Time Sync ---
  async function fetchServerSync(isManual = false) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      const res = await fetch('/api/sync?t=' + Date.now(), {
        cache: 'no-store',
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          applyIncomingSyncData(json.data, isManual);

          const lanBadge = document.getElementById('lan-status-badge');
          if (lanBadge) {
            lanBadge.className = 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
            lanBadge.innerText = '云端/服务端实时同步';
          }
          if (isManual) {
            showSyncModalMessage('✅ 已从服务器拉取并合并所有设备最新进度！', 'success');
          }
          return true;
        }
      } else {
        // Fallback for static hosts (e.g. GitHub Pages) where /api/sync returns 404
        try {
          const staticRes = await fetch('./user_sync_data.json?t=' + Date.now());
          if (staticRes.ok) {
            const staticData = await staticRes.json();
            if (staticData) {
              applyIncomingSyncData(staticData, isManual);
              return true;
            }
          }
        } catch (_) {}
      }
    } catch (e) {
      // Fallback for static hosts when fetch('/api/sync') throws (network error)
      try {
        const staticRes = await fetch('./user_sync_data.json?t=' + Date.now());
        if (staticRes.ok) {
          const staticData = await staticRes.json();
          if (staticData) {
            applyIncomingSyncData(staticData, isManual);
            return true;
          }
        }
      } catch (_) {}
      const lanBadge = document.getElementById('lan-status-badge');
      if (lanBadge) {
        lanBadge.className = 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300';
        lanBadge.innerText = '公网MQTT直连模式';
      }
    }
    return false;
  }

  async function pushServerSync(isManual = false) {
    try {
      const payload = {
        masteryMap: state.masteryMap,
        matrixMap: state.matrixMap,
        srsSectionMap: state.srsSectionMap,
        srsChapterAggMap: state.srsChapterAggMap,
        deckSessions: state.deckSessions,
        clientTime: new Date().toISOString()
      };

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      const res = await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          applyIncomingSyncData(json.data, isManual);
        }
        const lanBadge = document.getElementById('lan-status-badge');
        if (lanBadge) {
          lanBadge.className = 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
          lanBadge.innerText = '云端/服务端实时同步';
        }
        return true;
      }
    } catch (e) {}
    return false;
  }

  function triggerDebouncedSync() {
    if (state.syncDebounceTimer) clearTimeout(state.syncDebounceTimer);
    state.syncDebounceTimer = setTimeout(() => {
      pushServerSync(false);
      pushCloudSync(false);
    }, 300);
  }

  // --- 3. Modal Controls & JSON File Backup ---
  window.openSyncModal = function () {
    const overlay = document.getElementById('sync-modal-overlay');
    if (overlay) overlay.classList.remove('hidden');

    const input = document.getElementById('sync-channel-input');
    if (input) input.value = state.cloudChannel;

    pullCloudSync(false);
    fetchServerSync(false);
  };

  window.closeSyncModal = function () {
    const overlay = document.getElementById('sync-modal-overlay');
    if (overlay) overlay.classList.add('hidden');
  };

  window.exportMemoryBackup = function () {
    const backupData = {
      app: 'GeotechnicalExamReview',
      version: 2,
      exportDate: new Date().toISOString(),
      channel: state.cloudChannel,
      matrixMap: state.matrixMap,
      masteryMap: state.masteryMap,
      srsSectionMap: state.srsSectionMap,
      srsChapterAggMap: state.srsChapterAggMap
    };
    const jsonStr = JSON.stringify(backupData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `geotech_memory_${getTodayString()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showSyncModalMessage('✅ 备份文件已生成并下载！', 'success');
  };

  window.importMemoryBackup = function (e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (evt) {
      try {
        const imported = JSON.parse(evt.target.result);
        if (!imported || (!imported.srsSectionMap && !imported.masteryMap)) {
          throw new Error('无效的备份数据格式');
        }
        state.srsSectionMap = mergeSrsMaps(state.srsSectionMap, imported.srsSectionMap);
        state.srsChapterAggMap = mergeSrsMaps(state.srsChapterAggMap, imported.srsChapterAggMap);
        state.masteryMap = mergeMasteryMaps(state.masteryMap, imported.masteryMap);
        if (imported.matrixMap) state.matrixMap = { ...(state.matrixMap || {}), ...(imported.matrixMap || {}) };

        localStorage.setItem(STORAGE_KEYS.SRS_SECTION, JSON.stringify(state.srsSectionMap));
        localStorage.setItem(STORAGE_KEYS.SRS_CHAPTER_AGG, JSON.stringify(state.srsChapterAggMap));
        localStorage.setItem(STORAGE_KEYS.MASTERY, JSON.stringify(state.masteryMap));

        renderApp();
        showSyncModalMessage('✅ 备份导入成功，已与现有记忆合并！', 'success');
        pushCloudSync(false);
        pushServerSync(false);
      } catch (err) {
        showSyncModalMessage('❌ 导入失败：' + err.message, 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };


  // =========================================================================
  // 7. KNOWLEDGE POINT MASTERY MATRIX DASHBOARD (知识点掌握度全貌看板)
  // =========================================================================

  function saveMatrixData() {
    try {
      localStorage.setItem('geotech_pro_matrix_v2', JSON.stringify(state.matrixMap));
      triggerDebouncedSync();
    } catch (e) {}
  }

  function getPointColor(pointId) {
    const mEntry = state.matrixMap ? state.matrixMap[pointId] : null;
    const mColor = (typeof mEntry === 'object' && mEntry !== null) ? mEntry.color : (typeof mEntry === 'string' ? mEntry : null);
    const mTime = (typeof mEntry === 'object' && mEntry !== null) ? (mEntry.updatedAt || 0) : 0;

    const srs = getCardSrsRecord(pointId);
    const srsTime = srs ? (srs.updatedAt || 0) : 0;

    // If SRS record is newer than or equal to matrix entry, derive color from SRS record
    if (srs && srs.state !== 'new' && srsTime >= mTime) {
      if (srs.lastRating === 'easy' || srs.interval >= 4 || srs.state === 'mastered') return 'green';
      if (srs.lastRating === 'medium') return 'orange';
      if (srs.lastRating === 'hard' || srs.lastRating === 'again') return 'red';
    }

    if (mColor === 'green' || mColor === 'orange' || mColor === 'red') {
      return mColor;
    }

    if (srs && srs.state !== 'new') {
      if (srs.lastRating === 'easy' || srs.interval >= 4 || srs.state === 'mastered') return 'green';
      if (srs.lastRating === 'medium') return 'orange';
      if (srs.lastRating === 'hard' || srs.lastRating === 'again') return 'red';
    }
    return 'none';
  }

  function renderMatrixView(mod) {
    const curSubj = state.currentSubjectId || 'soil';
    const subjInfo = getCurrentSubjectInfo();
    const subjMods = getCurrentSubjectModules();
    const rawPoints = EXAM_DATA.atomicPoints || [];
    const allPoints = state.matrixFilterModule === 'all_subjects'
      ? rawPoints
      : rawPoints.filter(p => (p.subjectId || (String(p.moduleId).startsWith('g') ? 'geology' : (String(p.moduleId).startsWith('h') ? 'math' : (String(p.moduleId).startsWith('r') ? 'rock' : 'soil')))) === curSubj);
    const total = allPoints.length;

    let greenCount = 0;
    let orangeCount = 0;
    let redCount = 0;
    let noneCount = 0;

    allPoints.forEach(p => {
      const color = getPointColor(p.id);
      if (color === 'green') greenCount++;
      else if (color === 'orange') orangeCount++;
      else if (color === 'red') redCount++;
      else noneCount++;
    });

    const evaluatedCount = greenCount + orangeCount + redCount;
    const greenPercent = total > 0 ? Math.round((greenCount / total) * 100) : 0;
    const orangePercent = total > 0 ? Math.round((orangeCount / total) * 100) : 0;
    const redPercent = total > 0 ? Math.round((redCount / total) * 100) : 0;

    // Filter points based on user's active filter and search
    let filtered = allPoints;
    if (state.matrixFilterModule !== 'all' && state.matrixFilterModule !== 'all_subjects') {
      filtered = filtered.filter(p => p.moduleId === state.matrixFilterModule);
    }
    if (state.matrixFilterStatus !== 'all') {
      filtered = filtered.filter(p => getPointColor(p.id) === state.matrixFilterStatus);
    }
    if (state.matrixSearch.trim()) {
      const q = state.matrixSearch.toLowerCase();
      filtered = filtered.filter(p =>
        p.shortName.toLowerCase().includes(q) ||
        p.fullTitle.toLowerCase().includes(q) ||
        p.sectionTitle.toLowerCase().includes(q)
      );
    }

    // Render dense tiles
    const tilesHtml = filtered.map(p => {
      const color = getPointColor(p.id);
      let colorClass = 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200/90 dark:border-slate-700/80';
      let statusDot = '⚪';

      if (color === 'green') {
        colorClass = 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-xs shadow-emerald-600/30 font-black';
        statusDot = '🟢';
      } else if (color === 'orange') {
        colorClass = 'bg-amber-500 hover:bg-amber-600 text-white shadow-xs shadow-amber-600/30 font-black';
        statusDot = '🟠';
      } else if (color === 'red') {
        colorClass = 'bg-rose-500 hover:bg-rose-600 text-white shadow-xs shadow-rose-600/30 font-black';
        statusDot = '🔴';
      }

      return `
        <div
          class="aspect-square rounded-xl sm:rounded-2xl p-1 sm:p-1.5 flex flex-col justify-between items-center text-center transition-all cursor-pointer select-none active:scale-95 hover:scale-105 hover:shadow-md ${colorClass} group relative"
          onclick="window.openMatrixPicker('${p.id}')"
          ontouchstart="window.handleTileTouchStart(event, '${p.id}')"
          ontouchend="window.handleTileTouchEnd(event, '${p.id}')"
          ontouchmove="window.handleTileTouchCancel()"
          oncontextmenu="event.preventDefault(); window.openMatrixPicker('${p.id}');"
          title="${p.shortName} (${p.fullTitle})"
          id="matrix-tile-${p.id}"
        >
          <div class="text-[8px] sm:text-[9px] opacity-75 font-mono truncate w-full flex items-center justify-between px-0.5 leading-none">
            <span>${p.moduleNum}</span>
            <span>${p.type === 'formula' ? '式' : (p.type === 'trap' ? '雷' : '点')}</span>
          </div>
          <div class="line-clamp-3 text-[10px] sm:text-[11px] font-bold leading-snug my-auto px-1 text-center break-words" style="word-break: break-all;">
            ${p.shortName}
          </div>
          <div class="text-[8px] sm:text-[9px] opacity-90 flex items-center justify-center leading-none">
            <span>${statusDot}</span>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="space-y-5">
        <!-- Top Banner -->
        <div class="relative overflow-hidden p-5 rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-800 to-slate-900 text-white shadow-xl shadow-indigo-950/20">
          <div class="flex items-center gap-2 mb-2">
            <span class="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-[11px] font-bold uppercase tracking-wider">${subjInfo.icon} ${subjInfo.title} · 自评色块看板</span>
            <span class="text-xs text-indigo-200 font-medium">共 ${total} 个独立原子考点</span>
          </div>
          <h2 class="text-xl sm:text-2xl font-black tracking-tight mb-1.5">🎯 ${subjInfo.title} · 知识点掌握度全貌</h2>
          <p class="text-xs sm:text-sm text-indigo-100/90 leading-relaxed max-w-3xl">
            每一个密集排列的小正方形代表一个唯一的考点（公式名、参数名、概念名）。长按或点击任意小方块即可呼出自评菜单，自由标注掌握度！
          </p>

          <!-- 3-Color Progress Bar -->
          <div class="mt-4 pt-3 border-t border-white/15 space-y-2">
            <div class="flex items-center justify-between text-xs font-bold">
              <span>全貌掌握度：<span class="text-emerald-400 font-mono font-black text-sm">${greenPercent}%</span> 熟记</span>
              <span class="text-indigo-200 text-[11px]">已评估 ${evaluatedCount} / ${total} 点</span>
            </div>
            <div class="w-full h-3 rounded-full bg-black/40 overflow-hidden flex shadow-inner">
              <div class="bg-emerald-500 h-full transition-all duration-300" style="width: ${greenPercent}%" title="熟练掌握 (绿): ${greenCount}点"></div>
              <div class="bg-amber-400 h-full transition-all duration-300" style="width: ${orangePercent}%" title="模糊需练 (橙): ${orangeCount}点"></div>
              <div class="bg-rose-500 h-full transition-all duration-300" style="width: ${redPercent}%" title="生疏薄弱 (红): ${redCount}点"></div>
            </div>
          </div>
        </div>

        <!-- 4-Stat Cards Row -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div onclick="window.setMatrixFilterStatus('green')" class="p-3 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/30 border-2 ${state.matrixFilterStatus === 'green' ? 'border-emerald-500 ring-2 ring-emerald-300' : 'border-emerald-200 dark:border-emerald-900'} cursor-pointer hover:bg-emerald-100/70 transition-all text-center shadow-xs">
            <div class="text-xl font-black font-mono text-emerald-700 dark:text-emerald-300">${greenCount} <span class="text-xs font-normal">(${greenPercent}%)</span></div>
            <div class="text-xs font-bold text-emerald-800 dark:text-emerald-200 mt-0.5">🟢 熟练掌握 (绿色)</div>
          </div>
          <div onclick="window.setMatrixFilterStatus('orange')" class="p-3 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border-2 ${state.matrixFilterStatus === 'orange' ? 'border-amber-500 ring-2 ring-amber-300' : 'border-amber-200 dark:border-amber-900'} cursor-pointer hover:bg-amber-100/70 transition-all text-center shadow-xs">
            <div class="text-xl font-black font-mono text-amber-700 dark:text-amber-300">${orangeCount} <span class="text-xs font-normal">(${orangePercent}%)</span></div>
            <div class="text-xs font-bold text-amber-800 dark:text-amber-200 mt-0.5">🟠 模糊需练 (橙色)</div>
          </div>
          <div onclick="window.setMatrixFilterStatus('red')" class="p-3 rounded-2xl bg-rose-50/80 dark:bg-rose-950/30 border-2 ${state.matrixFilterStatus === 'red' ? 'border-rose-500 ring-2 ring-rose-300' : 'border-rose-200 dark:border-rose-900'} cursor-pointer hover:bg-rose-100/70 transition-all text-center shadow-xs">
            <div class="text-xl font-black font-mono text-rose-700 dark:text-rose-300">${redCount} <span class="text-xs font-normal">(${redPercent}%)</span></div>
            <div class="text-xs font-bold text-rose-800 dark:text-rose-200 mt-0.5">🔴 生疏薄弱 (红色)</div>
          </div>
          <div onclick="window.setMatrixFilterStatus('none')" class="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border-2 ${state.matrixFilterStatus === 'none' ? 'border-indigo-500 ring-2 ring-indigo-300' : 'border-slate-200 dark:border-slate-700'} cursor-pointer hover:bg-slate-200/70 transition-all text-center shadow-xs">
            <div class="text-xl font-black font-mono text-slate-700 dark:text-slate-300">${noneCount}</div>
            <div class="text-xs font-bold text-slate-600 dark:text-slate-300 mt-0.5">⚪ 尚未评估</div>
          </div>
        </div>

        <!-- Filter and Search Row -->
        <div class="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
          <!-- Chapter Filter Dropdown -->
          <div class="flex items-center gap-2 grow">
            <span class="text-xs font-bold text-slate-500 shrink-0">章节筛选：</span>
            <select onchange="window.setMatrixFilterModule(this.value)" class="w-full md:w-64 text-xs font-bold p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-none focus:ring-2 focus:ring-indigo-500">
              <option value="all" ${state.matrixFilterModule === 'all' ? 'selected' : ''}>📚 本学科全部考点 (${subjMods.reduce((acc, m) => acc + getModuleStats(m.id).total, 0)}点)</option>
              ${subjMods.map(m => `
                <option value="${m.id}" ${state.matrixFilterModule === m.id ? 'selected' : ''}>
                  ${m.num}. ${m.title}
                </option>
              `).join('')}
              <option value="all_subjects" ${state.matrixFilterModule === 'all_subjects' ? 'selected' : ''}>🌐 跨学科全库总览 (${rawPoints.length}点)</option>
            </select>
          </div>

          <!-- Color Status Filter Pills -->
          <div class="flex items-center gap-1.5 overflow-x-auto">
            <button onclick="window.setMatrixFilterStatus('all')" class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${state.matrixFilterStatus === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">全部</button>
            <button onclick="window.setMatrixFilterStatus('green')" class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${state.matrixFilterStatus === 'green' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">🟢 熟记</button>
            <button onclick="window.setMatrixFilterStatus('orange')" class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${state.matrixFilterStatus === 'orange' ? 'bg-amber-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">🟠 模糊</button>
            <button onclick="window.setMatrixFilterStatus('red')" class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${state.matrixFilterStatus === 'red' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">🔴 生疏</button>
          </div>

          <!-- Search Input -->
          <div class="relative w-full md:w-52">
            <input type="text" value="${escapeHtml(state.matrixSearch)}" placeholder="搜索公式、参数、概念..." oninput="window.handleMatrixSearch(this.value)" class="w-full text-xs pl-7 pr-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-200">
            <span class="absolute left-2.5 top-1.5 text-xs text-slate-400">🔍</span>
          </div>
        </div>

        <!-- The Dense Grid of Knowledge Point Squares -->
        <div class="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3.5">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
              <h3 class="text-sm font-black text-slate-900 dark:text-white">原子知识点紧密排列 (${filtered.length} 点)</h3>
            </div>
            <span class="text-[11px] text-slate-400">💡 密集排列 · 点击或长按色块自评</span>
          </div>

          <div class="grid grid-cols-4 xs:grid-cols-5 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-1.5 sm:gap-2">
            ${tilesHtml}
          </div>
        </div>
      </div>
    `;
  }

  // --- Matrix Interactive Handlers (Touch Long-Press, Click & Color Select) ---
  let tileTouchTimer = null;

  window.handleTileTouchStart = function (e, pointId) {
    if (tileTouchTimer) clearTimeout(tileTouchTimer);
    tileTouchTimer = setTimeout(() => {
      window.openMatrixPicker(pointId);
      tileTouchTimer = null;
    }, 320); // 320ms for comfortable tablet long-press
  };

  window.handleTileTouchEnd = function (e, pointId) {
    if (tileTouchTimer) {
      clearTimeout(tileTouchTimer);
      tileTouchTimer = null;
      window.openMatrixPicker(pointId);
    }
  };

  window.handleTileTouchCancel = function () {
    if (tileTouchTimer) {
      clearTimeout(tileTouchTimer);
      tileTouchTimer = null;
    }
  };

  window.openMatrixPicker = function (pointId) {
    const allPoints = EXAM_DATA.atomicPoints || [];
    const p = allPoints.find(pt => pt.id === pointId);
    if (!p) return;

    const curColor = getPointColor(pointId);
    const overlay = document.getElementById('matrix-picker-overlay');
    const box = document.getElementById('matrix-picker-box');
    if (!overlay || !box) return;

    box.innerHTML = `
      <div class="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-slate-800">
        <div class="flex items-center gap-2 min-w-0">
          <span class="text-xl shrink-0">🎯</span>
          <div class="min-w-0">
            <h4 class="text-base font-black text-slate-900 dark:text-white truncate">${p.shortName}</h4>
            <div class="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold truncate">${p.moduleNum} · ${p.sectionTitle}</div>
          </div>
        </div>
        <button onclick="window.closeMatrixPicker()" class="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center justify-center text-sm font-bold shrink-0">✕</button>
      </div>

      <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-xs text-slate-700 dark:text-slate-300 leading-relaxed max-h-32 overflow-y-auto">
        ${p.fullTitle}
      </div>

      <div class="space-y-2">
        <div class="text-[11px] font-bold text-slate-400">设置该考点掌握度评价：</div>
        <div class="grid grid-cols-3 gap-2">
          <!-- 🟢 熟练掌握 -->
          <button onclick="window.setMatrixTileColor('${p.id}', 'green')" class="p-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex flex-col items-center gap-1 shadow-md shadow-emerald-600/20 transition-all active:scale-95 ${curColor === 'green' ? 'ring-4 ring-emerald-300 dark:ring-emerald-800' : ''}">
            <span class="text-xl">🟢</span>
            <span>熟练掌握</span>
          </button>

          <!-- 🟠 模糊需练 -->
          <button onclick="window.setMatrixTileColor('${p.id}', 'orange')" class="p-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex flex-col items-center gap-1 shadow-md shadow-amber-600/20 transition-all active:scale-95 ${curColor === 'orange' ? 'ring-4 ring-amber-300 dark:ring-amber-800' : ''}">
            <span class="text-xl">🟠</span>
            <span>模糊需练</span>
          </button>

          <!-- 🔴 生疏薄弱 -->
          <button onclick="window.setMatrixTileColor('${p.id}', 'red')" class="p-3 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs flex flex-col items-center gap-1 shadow-md shadow-rose-600/20 transition-all active:scale-95 ${curColor === 'red' ? 'ring-4 ring-rose-300 dark:ring-rose-800' : ''}">
            <span class="text-xl">🔴</span>
            <span>生疏薄弱</span>
          </button>
        </div>
      </div>

      <div class="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
        <button onclick="window.setMatrixTileColor('${p.id}', null)" class="text-slate-400 hover:text-slate-600 text-[11px]">
          ⚪ 清空评价
        </button>
        <div class="flex items-center gap-2">
          <button onclick="window.closeMatrixPicker(); window.jumpToFlashcardDirect('${p.id}')" class="px-2.5 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold text-[11px] hover:bg-indigo-100 flex items-center gap-1">
            <span>🎴</span> 刷此卡片
          </button>
          <button onclick="window.closeMatrixPicker(); window.jumpToDetailFromFlashcard('${p.sectionId}', '${p.id}')" class="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-[11px] hover:bg-slate-200 flex items-center gap-1">
            <span>📖</span> 考点细节
          </button>
        </div>
      </div>
    `;

    overlay.classList.remove('hidden');
    renderKaTeXSafe();
  };

  window.closeMatrixPicker = function () {
    const overlay = document.getElementById('matrix-picker-overlay');
    if (overlay) overlay.classList.add('hidden');
  };

  window.setMatrixTileColor = function (pointId, color) {
    const nowTs = Date.now();
    const todayStr = getTodayString();
    const srsMap = getActiveSrsMap();
    if (color) {
      state.matrixMap[pointId] = { color, updatedAt: nowTs };
      const existing = srsMap[pointId] || {
        reps: 0,
        interval: 1,
        ease: SRS_CONFIG.defaultEase,
        state: 'learning'
      };
      if (color === 'green') {
        existing.state = 'mastered';
        existing.interval = Math.max(existing.interval || 1, 4);
        existing.lastRating = 'easy';
        existing.lastReviewed = todayStr;
        existing.dueDate = addDaysToDateString(todayStr, existing.interval);
      } else if (color === 'orange') {
        existing.state = 'learning';
        existing.interval = 1;
        existing.lastRating = 'medium';
        existing.lastReviewed = todayStr;
        existing.dueDate = addDaysToDateString(todayStr, 1);
      } else if (color === 'red') {
        existing.state = 'learning';
        existing.interval = 1;
        existing.lastRating = 'hard';
        existing.lastReviewed = todayStr;
        existing.dueDate = addDaysToDateString(todayStr, 1);
      }
      existing.updatedAt = nowTs;
      srsMap[pointId] = existing;
      saveSrsData();
    } else {
      delete state.matrixMap[pointId];
      delete srsMap[pointId];
      saveSrsData();
    }
    saveMatrixData();
    window.closeMatrixPicker();
    renderApp();
    triggerDebouncedSync();
  };

  window.setMatrixFilterStatus = function (status) {
    state.matrixFilterStatus = status;
    renderApp();
  };

  window.setMatrixFilterModule = function (modId) {
    state.matrixFilterModule = modId;
    renderApp();
  };

  window.handleMatrixSearch = function (q) {
    state.matrixSearch = q;
    renderApp();
  };

  window.jumpToFlashcardDirect = function (cardId) {
    const allPoints = EXAM_DATA.atomicPoints || [];
    const p = allPoints.find(pt => pt.id === cardId);
    if (!p) return;

    state.currentSubjectId = p.subjectId || (String(p.moduleId).startsWith('g') ? 'geology' : 'soil');
    state.currentModuleId = p.moduleId;
    state.lastModuleBySubject[state.currentSubjectId] = p.moduleId;
    state.flashcardSectionId = p.sectionId;
    state.flashcardIndex = 0;
    state.currentTab = 'flashcard';
    renderApp();
    if (typeof window.scrollTo === 'function') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Expose state and core helpers for diagnostics & testing
  window._appState = state;
  window.getActiveFlashcardsDeck = getActiveFlashcardsDeck;
  window.ensureStudySession = ensureStudySession;
  window.getDeckStatistics = getDeckStatistics;
  window.getCardStatusInfo = getCardStatusInfo;


  // Initialization
  
  // =========================================================================
  // --- WRONG QUESTIONS REVIEW (错题复习闪卡板块) ---
  // =========================================================================

  function getWrongQuestionsList() {
    return (typeof window.WRONG_QUESTIONS_DATA !== 'undefined' && Array.isArray(window.WRONG_QUESTIONS_DATA))
      ? window.WRONG_QUESTIONS_DATA
      : [];
  }

  function updateWrongQBadge() {
    const badge = document.getElementById('wrong-q-badge-count');
    if (!badge) return;
    const all = getWrongQuestionsList();
    let unmastered = 0;
    all.forEach(q => {
      if (!state.wrongQMasteredMap[q.id]) unmastered++;
    });
    badge.textContent = unmastered;
    if (unmastered === 0 && all.length > 0) {
      badge.textContent = '🎉全克';
      badge.className = 'px-1.5 py-0.2 rounded-full bg-emerald-200 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 text-[10px] font-mono font-bold';
    }
  }

  function getFilteredWrongQuestions() {
    let list = getWrongQuestionsList();

    // Subject Filter
    if (state.wrongQSubject !== 'all') {
      if (state.wrongQSubject === '公共基础' || state.wrongQSubject === '专业基础') {
        list = list.filter(q => q.subjectType === state.wrongQSubject);
      } else {
        list = list.filter(q => q.subject === state.wrongQSubject);
      }
    }

    // Mastery Filter
    if (state.wrongQMasteryFilter === 'mastered') {
      list = list.filter(q => !!state.wrongQMasteredMap[q.id]);
    } else if (state.wrongQMasteryFilter === 'unmastered') {
      list = list.filter(q => !state.wrongQMasteredMap[q.id]);
    }

    // Search Query
    if (state.wrongQSearchQuery && state.wrongQSearchQuery.trim()) {
      const qLower = state.wrongQSearchQuery.trim().toLowerCase();
      list = list.filter(q => {
        return (q.id && q.id.toLowerCase().includes(qLower)) ||
               (q.stem && q.stem.toLowerCase().includes(qLower)) ||
               (q.subject && q.subject.toLowerCase().includes(qLower)) ||
               (q.chapter && q.chapter.toLowerCase().includes(qLower)) ||
               (q.userNote && q.userNote.toLowerCase().includes(qLower)) ||
               (q.analysis && q.analysis.toLowerCase().includes(qLower));
      });
    }

    return list;
  }

  window.setWrongQSubject = function (subj) {
    state.wrongQSubject = subj;
    state.wrongQCurrentIndex = 0;
    state.wrongQCardFlipped = false;
    renderApp();
  };

  window.setWrongQMasteryFilter = function (f) {
    state.wrongQMasteryFilter = f;
    state.wrongQCurrentIndex = 0;
    state.wrongQCardFlipped = false;
    renderApp();
  };

  window.setWrongQViewMode = function (m) {
    state.wrongQViewMode = m;
    state.wrongQCardFlipped = false;
    renderApp();
  };

  window.flipWrongQCard = function () {
    state.wrongQCardFlipped = !state.wrongQCardFlipped;
    const cardEl = document.getElementById('wrong-q-card-inner');
    if (cardEl) {
      if (state.wrongQCardFlipped) {
        cardEl.classList.add('is-flipped');
      } else {
        cardEl.classList.remove('is-flipped');
      }
      renderKaTeXSafe();
    } else {
      renderApp();
    }
  };

  window.prevWrongQCard = function () {
    const list = getFilteredWrongQuestions();
    if (list.length === 0) return;
    state.wrongQCurrentIndex = (state.wrongQCurrentIndex - 1 + list.length) % list.length;
    state.wrongQCardFlipped = false;
    renderApp();
  };

  window.nextWrongQCard = function () {
    const list = getFilteredWrongQuestions();
    if (list.length === 0) return;
    state.wrongQCurrentIndex = (state.wrongQCurrentIndex + 1) % list.length;
    state.wrongQCardFlipped = false;
    renderApp();
  };

  window.shuffleWrongQCard = function () {
    const list = getFilteredWrongQuestions();
    if (list.length <= 1) return;
    let nextIdx = Math.floor(Math.random() * list.length);
    if (nextIdx === state.wrongQCurrentIndex) {
      nextIdx = (nextIdx + 1) % list.length;
    }
    state.wrongQCurrentIndex = nextIdx;
    state.wrongQCardFlipped = false;
    renderApp();
  };

  window.jumpWrongQCard = function (val) {
    const list = getFilteredWrongQuestions();
    const num = parseInt(val, 10);
    if (isNaN(num) || num < 1 || num > list.length) return;
    state.wrongQCurrentIndex = num - 1;
    state.wrongQCardFlipped = false;
    renderApp();
  };

  window.toggleWrongQMastery = function (qid, e) {
    if (e && e.stopPropagation) e.stopPropagation();
    state.wrongQMasteredMap[qid] = !state.wrongQMasteredMap[qid];
    try {
      localStorage.setItem('geotech_pro_wrong_q_mastered', JSON.stringify(state.wrongQMasteredMap));
    } catch (err) {}
    
    updateWrongQBadge();
    
    // Global toast
    if (state.wrongQMasteredMap[qid]) {
      showGlobalToast(`🟢 题目 【${qid}】 标记为已攻克！`, 'success');
      // If in flashcard mode, auto step to next card smoothly after 300ms
      if (state.wrongQViewMode === 'flashcard') {
        setTimeout(() => {
          window.nextWrongQCard();
        }, 300);
        return;
      }
    } else {
      showGlobalToast(`🔴 题目 【${qid}】 移回待攻克题库`, 'info');
    }
    renderApp();
  };

  window.resetWrongQMastery = function () {
    if (confirm('确定要重置所有错题攻克记录吗？这将把 198 道题目全部恢复为待攻克状态。')) {
      state.wrongQMasteredMap = {};
      try {
        localStorage.removeItem('geotech_pro_wrong_q_mastered');
      } catch (err) {}
      state.wrongQCurrentIndex = 0;
      updateWrongQBadge();
      showGlobalToast('已重置所有错题攻克状态', 'info');
      renderApp();
    }
  };

  window.handleWrongQSearch = function (val) {
    state.wrongQSearchQuery = val;
    state.wrongQCurrentIndex = 0;
    renderApp();
  };

  window.previewWrongQImage = function (src) {
    let modal = document.getElementById('wrong-q-img-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'wrong-q-img-modal';
      modal.className = 'fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity';
      modal.onclick = function () { modal.classList.add('hidden'); };
      modal.innerHTML = `
        <div class="relative max-w-4xl max-h-[92vh] flex flex-col items-center">
          <img id="wrong-q-modal-img" src="" class="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl bg-white" />
          <button class="mt-3 px-4 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-all">
            ✕ 点击任意处关闭预览
          </button>
        </div>
      `;
      document.body.appendChild(modal);
    }
    const imgEl = document.getElementById('wrong-q-modal-img');
    if (imgEl) imgEl.src = src;
    modal.classList.remove('hidden');
  };

  // Keyboard shortcut for wrong questions flashcards
  document.addEventListener('keydown', function (e) {
    if (state.currentTab !== 'wrong_questions' || state.wrongQViewMode !== 'flashcard') return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      window.prevWrongQCard();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      window.nextWrongQCard();
    } else if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      window.flipWrongQCard();
    } else if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      const list = getFilteredWrongQuestions();
      if (list[state.wrongQCurrentIndex]) {
        window.toggleWrongQMastery(list[state.wrongQCurrentIndex].id);
      }
    }
  });

  // Render Wrong Questions View
  function renderWrongQuestionsView() {
    const allQuestions = getWrongQuestionsList();
    const totalCount = allQuestions.length;

    // Calculate overall stats
    let totalMastered = 0;
    allQuestions.forEach(q => {
      if (state.wrongQMasteredMap[q.id]) totalMastered++;
    });
    const totalUnmastered = totalCount - totalMastered;
    const masterRate = totalCount > 0 ? Math.round((totalMastered / totalCount) * 100) : 0;

    // Subject breakdown counts
    const subjects = [
      { name: '全部学科', id: 'all', count: totalCount },
      { name: '公共基础', id: '公共基础', count: allQuestions.filter(q => q.subjectType === '公共基础').length },
      { name: '专业基础', id: '专业基础', count: allQuestions.filter(q => q.subjectType === '专业基础').length },
      { name: '高等数学', id: '高等数学', count: allQuestions.filter(q => q.subject === '高等数学').length },
      { name: '材料力学', id: '材料力学', count: allQuestions.filter(q => q.subject === '材料力学').length },
      { name: '理论力学', id: '理论力学', count: allQuestions.filter(q => q.subject === '理论力学').length },
      { name: '法律法规', id: '法律法规', count: allQuestions.filter(q => q.subject === '法律法规').length },
      { name: '土力学与基础工程', id: '土力学与基础工程', count: allQuestions.filter(q => q.subject === '土力学与基础工程').length },
      { name: '岩石力学与岩石工程', id: '岩石力学与岩石工程', count: allQuestions.filter(q => q.subject === '岩石力学与岩石工程').length },
      { name: '工程地质', id: '工程地质', count: allQuestions.filter(q => q.subject === '工程地质').length },
    ];

    const filteredList = getFilteredWrongQuestions();
    const filteredCount = filteredList.length;

    // Ensure safe current index
    if (state.wrongQCurrentIndex >= filteredCount) {
      state.wrongQCurrentIndex = Math.max(0, filteredCount - 1);
    }

    return `
      <div class="space-y-4">
        <!-- 1. Header Banner & Mastery Dashboard -->
        <div class="rounded-2xl bg-gradient-to-br from-rose-900/10 via-rose-500/10 to-indigo-900/10 dark:from-rose-950/40 dark:via-slate-900 dark:to-indigo-950/40 border border-rose-200/80 dark:border-rose-900/60 p-4 sm:p-5 shadow-sm">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xl sm:text-2xl">❌</span>
                <h1 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  错题复习 · 强化消灭闪卡
                  <span class="text-xs px-2 py-0.5 rounded-full bg-rose-500 text-white font-mono font-bold">专业错题闪卡</span>
                </h1>
              </div>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
                根据你上传的错题标高与真题解析原卷逐题精准提取 · 含完整受力图/几何图 · 附个人易错笔记 · 强化冲刺攻克
              </p>
            </div>
            <!-- Quick Reset Button -->
            <div class="flex items-center gap-2 shrink-0">
              <button onclick="window.resetWrongQMastery()" class="text-xs px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 font-semibold transition-all">
                🔄 重置攻克状态
              </button>
            </div>
          </div>

          <!-- Progress Counters & Bar -->
          <div class="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            <div class="bg-white/80 dark:bg-slate-900/80 rounded-xl p-2.5 border border-slate-200 dark:border-slate-800 shadow-xs">
              <div class="text-[11px] font-bold text-slate-400">总收录错题</div>
              <div class="text-lg font-extrabold text-slate-800 dark:text-slate-100 font-mono">${totalCount} <span class="text-xs font-normal text-slate-400">道</span></div>
            </div>
            <div class="bg-white/80 dark:bg-slate-900/80 rounded-xl p-2.5 border border-slate-200 dark:border-slate-800 shadow-xs">
              <div class="text-[11px] font-bold text-rose-500">🔴 待攻克错题</div>
              <div class="text-lg font-extrabold text-rose-600 dark:text-rose-400 font-mono">${totalUnmastered} <span class="text-xs font-normal text-slate-400">道</span></div>
            </div>
            <div class="bg-white/80 dark:bg-slate-900/80 rounded-xl p-2.5 border border-slate-200 dark:border-slate-800 shadow-xs">
              <div class="text-[11px] font-bold text-emerald-500">🟢 已攻克掌握</div>
              <div class="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">${totalMastered} <span class="text-xs font-normal text-slate-400">道</span></div>
            </div>
            <div class="bg-white/80 dark:bg-slate-900/80 rounded-xl p-2.5 border border-slate-200 dark:border-slate-800 shadow-xs">
              <div class="text-[11px] font-bold text-indigo-500">📈 消灭进度率</div>
              <div class="text-lg font-extrabold text-indigo-600 dark:text-indigo-400 font-mono">${masterRate}%</div>
            </div>
          </div>

          <!-- Elimination Progress Strip -->
          <div class="mt-3 w-full bg-slate-200 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden flex">
            <div class="bg-emerald-500 h-full transition-all duration-300" style="width: ${masterRate}%"></div>
            <div class="bg-rose-500 h-full transition-all duration-300" style="width: ${100 - masterRate}%"></div>
          </div>
        </div>

        <!-- 2. Filter Bar: Subject Filter & Mastery Filter & Search -->
        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-3 sm:p-4 space-y-3 shadow-xs">
          <!-- Subject Switcher Pills -->
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <span class="text-xs font-bold text-slate-400 shrink-0 mr-1">学科筛选：</span>
            ${subjects.map(s => `
              <button onclick="window.setWrongQSubject('${s.id}')"
                class="px-2.5 py-1 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1 ${
                  state.wrongQSubject === s.id
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                }">
                <span>${s.name}</span>
                <span class="text-[10px] font-mono px-1 rounded-md ${state.wrongQSubject === s.id ? 'bg-white/20' : 'bg-slate-200/80 dark:bg-slate-700'}">${s.count}</span>
              </button>
            `).join('')}
          </div>

          <!-- Secondary Filter: Mastery Status + Search + View Mode Switch -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <!-- Mastery Filter -->
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-bold text-slate-400 shrink-0">状态：</span>
              <button onclick="window.setWrongQMasteryFilter('all')" class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${state.wrongQMasteryFilter === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}">
                全部 (${totalCount})
              </button>
              <button onclick="window.setWrongQMasteryFilter('unmastered')" class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${state.wrongQMasteryFilter === 'unmastered' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400'}">
                🔴 待攻克 (${totalUnmastered})
              </button>
              <button onclick="window.setWrongQMasteryFilter('mastered')" class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${state.wrongQMasteryFilter === 'mastered' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400'}">
                🟢 已攻克 (${totalMastered})
              </button>
            </div>

            <!-- Search and View Mode -->
            <div class="flex items-center gap-2">
              <div class="relative flex-1 sm:w-48">
                <input
                  type="text"
                  placeholder="搜索题号/年份/考点/笔记..."
                  value="${escapeHtml(state.wrongQSearchQuery)}"
                  oninput="window.handleWrongQSearch(this.value)"
                  class="w-full pl-7 pr-2.5 py-1 rounded-xl text-xs bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 outline-none text-slate-800 dark:text-slate-200 transition-all"
                />
                <span class="absolute left-2 top-1.5 text-xs text-slate-400">🔍</span>
              </div>

              <!-- View Switcher -->
              <div class="flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl p-0.5 text-xs font-bold shrink-0">
                <button onclick="window.setWrongQViewMode('flashcard')" class="px-2.5 py-1 rounded-lg transition-all ${state.wrongQViewMode === 'flashcard' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs' : 'text-slate-500 dark:text-slate-400'}">
                  ⚡ 闪卡模式
                </button>
                <button onclick="window.setWrongQViewMode('list')" class="px-2.5 py-1 rounded-lg transition-all ${state.wrongQViewMode === 'list' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs' : 'text-slate-500 dark:text-slate-400'}">
                  📜 列表模式
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. MAIN CONTENT: Flashcard Mode vs List Mode -->
        ${filteredCount === 0
          ? `
            <div class="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div class="text-4xl mb-3">🎉</div>
              <h3 class="text-base font-bold text-slate-800 dark:text-slate-200">当前筛选条件下暂无错题</h3>
              <p class="text-xs text-slate-400 mt-1">太棒了！所有相关题目均已攻克，或未检索到匹配项。</p>
              <button onclick="window.setWrongQMasteryFilter('all'); window.setWrongQSubject('all');" class="mt-4 px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-all">
                显示全部错题
              </button>
            </div>
          `
          : state.wrongQViewMode === 'flashcard'
            ? renderWrongQFlashcardMode(filteredList)
            : renderWrongQListMode(filteredList)
        }
      </div>
    `;
  }

  function renderWrongQFlashcardMode(list) {
    const total = list.length;
    const curIdx = state.wrongQCurrentIndex;
    const q = list[curIdx] || list[0];
    const isMastered = !!state.wrongQMasteredMap[q.id];
    const isFlipped = state.wrongQCardFlipped;

    return `
      <div class="space-y-3">
        <!-- Flashcard Controller Bar -->
        <div class="flex items-center justify-between gap-2 px-1">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
              第 <span class="text-indigo-600 dark:text-indigo-400 font-extrabold text-base">${curIdx + 1}</span> / ${total} 题
            </span>
            <span class="text-slate-300 dark:text-slate-700">|</span>
            <span class="text-xs font-bold text-slate-600 dark:text-slate-300">
              ${escapeHtml(q.subject)}
            </span>
            <span class="text-[11px] text-slate-400">
              · ${escapeHtml(q.chapter || '综合')}
            </span>
          </div>

          <div class="flex items-center gap-1.5 shrink-0">
            <button onclick="window.shuffleWrongQCard()" class="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold flex items-center gap-1 transition-all" title="随机抽取一道错题">
              <span>🔀</span> <span class="hidden sm:inline">随机抽题</span>
            </button>
          </div>
        </div>

        <!-- RESPONSIVE AUTO-EXPANDING FLASHCARD (Zero Overflow, Natural Flow) -->
        <div class="w-full">
          <div class="rounded-2xl transition-all duration-300 shadow-md ${
            isFlipped
              ? 'bg-gradient-to-b from-indigo-50/50 via-white to-white dark:from-slate-900/90 dark:to-slate-900 border-2 border-indigo-400/80 dark:border-indigo-600/80'
              : isMastered
                ? 'bg-white dark:bg-slate-900 border-2 border-emerald-400/80 dark:border-emerald-600/80'
                : 'bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-slate-300'
          }">

            ${!isFlipped ? `
              <!-- ========================================== -->
              <!-- CARD FRONT: Authentic Exam Question Snippet -->
              <!-- ========================================== -->
              <div class="p-4 sm:p-6 space-y-4">
                <!-- Top Badge Info Row -->
                <div class="flex items-center justify-between gap-2 flex-wrap pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-mono font-extrabold shadow-xs">
                      【${escapeHtml(q.id)}】
                    </span>
                    <span class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold">
                      ${escapeHtml(q.subject)}
                    </span>
                    <span class="px-2 py-0.5 rounded-md text-[11px] font-bold ${
                      q.subjectType === '专业基础'
                        ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300'
                        : 'bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300'
                    }">
                      ${escapeHtml(q.subjectType)}
                    </span>
                    <span class="text-xs text-slate-400 font-medium">
                      ${escapeHtml(q.chapter || '')}
                    </span>
                  </div>

                  <!-- Mastery Status Button -->
                  <div class="flex items-center gap-2">
                    <button onclick="window.toggleWrongQMastery('${q.id}', event)" class="px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs ${
                      isMastered
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                        : 'bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/60'
                    }">
                      <span>${isMastered ? '🟢 已攻克' : '🔴 待攻克'}</span>
                    </button>
                  </div>
                </div>

                <!-- Primary Question Presentation -->
                ${q.image ? `
                  <!-- High-Resolution Authentic Question Image Snippet -->
                  <div class="my-2 text-center">
                    <div class="inline-block p-1 sm:p-2 bg-white dark:bg-slate-950 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs max-w-full">
                      <img
                        src="${escapeHtml(q.image)}"
                        alt="真题原卷排版"
                        class="max-w-full max-h-[65vh] sm:max-h-[520px] w-auto mx-auto object-contain rounded-lg cursor-zoom-in hover:opacity-95 transition-all"
                        onclick="window.previewWrongQImage('${escapeHtml(q.image)}')"
                      />
                      <div class="text-[11px] text-slate-400 py-1 flex items-center justify-center gap-1 select-none">
                        <span>🔍</span> <span>原卷真题原版原样（点击图片可全屏放大查看）</span>
                      </div>
                    </div>
                  </div>

                  <!-- Collapsible OCR text for accessibility & copy -->
                  <details class="text-xs text-slate-500 dark:text-slate-400 pt-1">
                    <summary class="cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 select-none py-1">
                      📝 点击展开可复制题干纯文本
                    </summary>
                    <div class="mt-2 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/60 leading-relaxed whitespace-pre-line font-mono text-xs text-slate-700 dark:text-slate-300">
                      ${escapeHtml(q.stem || '暂无文字题干')}
                    </div>
                  </details>
                ` : `
                  <!-- Pure Text Question Stem -->
                  <div class="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 leading-relaxed whitespace-pre-line py-2">
                    ${escapeHtml(q.stem || '暂无文字题干')}
                  </div>
                `}

                <!-- User Note Reminder on Front (if user wrote note) -->
                ${q.userNote ? `
                  <div class="flex items-center gap-2 p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200 text-xs">
                    <span class="text-base shrink-0">💡</span>
                    <div class="flex-1 min-w-0">
                      <span class="font-extrabold">你为此题写有针对性错题笔记</span>
                      <span class="text-amber-700 dark:text-amber-300 text-[11px] ml-1">（点击下方翻转卡片即可查看详细心得与推导）</span>
                    </div>
                  </div>
                ` : ''}

                <!-- Big Interactive Flip Button -->
                <div class="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    onclick="window.flipWrongQCard()"
                    class="w-full sm:w-auto flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-extrabold text-sm shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
                    <span>🔄</span>
                    <span>翻转卡片 · 查看【标准答案 & 详细解析】</span>
                  </button>
                  <div class="text-[11px] font-mono text-slate-400 text-center sm:text-right shrink-0">
                    快捷键: [空格] 翻转 · [←/→] 切换题号 · [M] 攻克
                  </div>
                </div>
              </div>
            ` : `
              <!-- ========================================== -->
              <!-- CARD BACK: Answer + User Notes + Solution -->
              <!-- ========================================== -->
              <div class="p-4 sm:p-6 space-y-4">
                <!-- Top Info Bar with Quick Flip Back -->
                <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div class="flex items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-mono font-extrabold">
                      【${escapeHtml(q.id)}】
                    </span>
                    <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${escapeHtml(q.subject)}</span>
                  </div>

                  <button onclick="window.flipWrongQCard()" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-extrabold transition-all flex items-center gap-1 shadow-xs active:scale-95">
                    <span>↩️</span> <span>翻回正面题干</span>
                  </button>
                </div>

                <!-- Correct Answer Banner -->
                <div class="flex items-center justify-between gap-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3.5 rounded-xl shadow-xs">
                  <div class="flex items-center gap-2.5">
                    <span class="text-xs font-black text-emerald-800 dark:text-emerald-300 shrink-0">【正确答案】:</span>
                    <span class="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono px-3.5 py-0.5 rounded-lg bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 shadow-xs">
                      ${escapeHtml(q.answer || '详见解析')}
                    </span>
                    <span class="text-xs text-emerald-700 dark:text-emerald-300 hidden sm:inline">
                      （官方真题标准考核答案）
                    </span>
                  </div>

                  <div class="text-xs font-bold text-slate-400">
                    ${isMastered ? '🟢 已列为攻克' : '🔴 仍在待攻克池'}
                  </div>
                </div>

                <!-- My Error Note (High Priority Student Insight with KaTeX) -->
                ${q.userNote ? `
                  <div class="p-4 rounded-xl bg-gradient-to-r from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30 border-l-4 border-amber-500 text-amber-900 dark:text-amber-100 space-y-1.5 shadow-xs">
                    <div class="text-xs font-black flex items-center gap-1.5 text-amber-800 dark:text-amber-200">
                      <span>📝</span> <span>我的错题标记与核心心得：</span>
                    </div>
                    <div class="text-xs sm:text-sm font-semibold leading-relaxed pt-0.5">
                      ${escapeHtml(q.userNote)}
                    </div>
                  </div>
                ` : ''}

                <!-- Authentic Answer & Derivation Section -->
                <div class="space-y-2 pt-1">
                  <div class="text-xs font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>🔬</span> <span>考点深度剖析与官方解题推导：</span>
                  </div>

                  <!-- Authentic Solution Snippet Image (if available) -->
                  ${q.analysisImage ? `
                    <div class="my-2 text-center">
                      <div class="inline-block p-1 sm:p-2 bg-white dark:bg-slate-950 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs max-w-full">
                        <img
                          src="${escapeHtml(q.analysisImage)}"
                          alt="官方原版解题解析与推导"
                          class="max-w-full max-h-[60vh] sm:max-h-[460px] w-auto mx-auto object-contain rounded-lg cursor-zoom-in hover:opacity-95 transition-all"
                          onclick="window.previewWrongQImage('${escapeHtml(q.analysisImage)}')"
                        />
                        <div class="text-[11px] text-slate-400 py-1 flex items-center justify-center gap-1 select-none">
                          <span>🔍</span> <span>官方原版解析推导图（含受力推演与完整公式，点击可放大）</span>
                        </div>
                      </div>
                    </div>
                  ` : ''}

                  <!-- Clean Text Analysis -->
                  ${q.analysis ? `
                    <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                      ${escapeHtml(q.analysis)}
                    </div>
                  ` : ''}
                </div>

                <!-- Mastery Action Controller -->
                <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div class="text-xs font-bold text-slate-400">
                    错题攻克进度更新：
                  </div>
                  <div class="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      onclick="window.toggleWrongQMastery('${q.id}')"
                      class="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95 ${
                        isMastered
                          ? 'bg-rose-100 hover:bg-rose-200 dark:bg-rose-950 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20'
                      }">
                      <span>${isMastered ? '🔴 标记为未掌握 (移回错题本)' : '🟢 彻底攻克！(标记已掌握)'}</span>
                    </button>
                    <button
                      onclick="window.nextWrongQCard()"
                      class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-md shadow-indigo-600/20 flex items-center gap-1 transition-all active:scale-95">
                      <span>下一题</span> <span>▶</span>
                    </button>
                  </div>
                </div>
              </div>
            `}

          </div>
        </div>

        <!-- Navigation Buttons Controls (Previous / Flip / Next) -->
        <div class="flex items-center justify-between gap-2 pt-2">
          <button onclick="window.prevWrongQCard()" class="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-extrabold transition-all flex items-center gap-1.5 shadow-xs active:scale-95">
            <span>◀</span> <span>上一题</span>
          </button>

          <button onclick="window.flipWrongQCard()" class="px-5 py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/80 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold transition-all flex items-center gap-1.5 shadow-xs active:scale-95">
            <span>🔄</span> <span>${isFlipped ? '翻回正面题干' : '翻转查看答案与解析'}</span>
          </button>

          <button onclick="window.nextWrongQCard()" class="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-extrabold transition-all flex items-center gap-1.5 shadow-xs active:scale-95">
            <span>下一题</span> <span>▶</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderWrongQListMode(list) {
    return `
      <div class="space-y-3">
        <div class="flex items-center justify-between text-xs text-slate-400 px-1">
          <div>共匹配 <span class="font-bold text-slate-700 dark:text-slate-200 font-mono">${list.length}</span> 道错题</div>
          <div>点击“查看答案与解析”可展开原卷推导与心得</div>
        </div>

        <div class="space-y-3">
          ${list.map((q, idx) => {
            const isMastered = !!state.wrongQMasteredMap[q.id];
            return `
              <div class="bg-white dark:bg-slate-900 rounded-2xl border ${
                isMastered ? 'border-emerald-300 dark:border-emerald-900/60' : 'border-slate-200 dark:border-slate-800'
              } p-4 sm:p-5 shadow-xs space-y-3 transition-all">
                <!-- Header of each question -->
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="font-mono text-xs font-bold text-slate-400">#${idx + 1}</span>
                    <span class="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white text-xs font-mono font-extrabold">
                      【${escapeHtml(q.id)}】
                    </span>
                    <span class="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold">
                      ${escapeHtml(q.subject)} · ${escapeHtml(q.chapter || '综合')}
                    </span>
                    <span class="px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      q.subjectType === '专业基础'
                        ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                        : 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                    }">
                      ${escapeHtml(q.subjectType)}
                    </span>
                  </div>

                  <!-- Mastery Button -->
                  <button onclick="window.toggleWrongQMastery('${q.id}', event)" class="px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    isMastered
                      ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                      : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                  }">
                    <span>${isMastered ? '✅ 已攻克' : '⭕ 待攻克'}</span>
                  </button>
                </div>

                <!-- Question Image (Authentic exam snippet) -->
                ${q.image ? `
                  <div class="my-2">
                    <img
                      src="${escapeHtml(q.image)}"
                      alt="题目原卷配图"
                      class="max-w-full max-h-72 object-contain rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 cursor-zoom-in"
                      onclick="window.previewWrongQImage('${escapeHtml(q.image)}')"
                    />
                  </div>
                ` : `
                  <div class="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed whitespace-pre-line">
                    ${escapeHtml(q.stem || '暂无文字题干')}
                  </div>
                `}

                <!-- User Note (if present) -->
                ${q.userNote ? `
                  <div class="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 text-amber-900 dark:text-amber-100 text-xs space-y-0.5">
                    <span class="font-extrabold text-amber-800 dark:text-amber-200">📝 我的错题心得：</span>
                    <div class="font-medium pt-0.5 leading-relaxed">${escapeHtml(q.userNote)}</div>
                  </div>
                ` : ''}

                <!-- Expandable Details: Answer + Analysis -->
                <details class="group pt-2 border-t border-slate-100 dark:border-slate-800/80">
                  <summary class="cursor-pointer text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1 select-none">
                    <span>💡 查看参考答案与深度解析</span>
                    <span class="group-open:rotate-180 transition-transform text-[10px]">▼</span>
                  </summary>

                  <div class="mt-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 space-y-3 text-xs">
                    <div class="flex items-center gap-2">
                      <span class="font-black text-emerald-700 dark:text-emerald-400">【正确答案】:</span>
                      <span class="font-mono text-base font-black text-emerald-600 dark:text-emerald-400 px-3 py-0.5 bg-white dark:bg-slate-900 rounded-lg border border-emerald-300 dark:border-emerald-700">
                        ${escapeHtml(q.answer || '详见解析')}
                      </span>
                    </div>

                    ${q.analysisImage ? `
                      <div class="my-2">
                        <img
                          src="${escapeHtml(q.analysisImage)}"
                          alt="解析推导原图"
                          class="max-w-full max-h-64 object-contain rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-zoom-in"
                          onclick="window.previewWrongQImage('${escapeHtml(q.analysisImage)}')"
                        />
                      </div>
                    ` : ''}

                    ${q.analysis ? `
                      <div class="space-y-1 pt-1">
                        <div class="font-bold text-slate-800 dark:text-slate-200">【详细考点分析与推导】:</div>
                        <div class="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                          ${escapeHtml(q.analysis)}
                        </div>
                      </div>
                    ` : ''}
                  </div>
                </details>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }


  document.addEventListener('DOMContentLoaded', function () {
    loadSavedState();
    applyTheme();
    renderApp();

    // 1. Initialize Cross-Internet Cloud Auto-Sync (MQTT over WSS)
    initCloudMqtt();

    // 2. Immediately fetch latest progress from server and auto-poll for multi-device changes
    fetchServerSync(true);

    // Auto-pull when user switches back to this device/tab
    window.addEventListener('focus', function () {
      fetchServerSync(false);
    });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        fetchServerSync(false);
      }
    });
    // Quiet background sync & 00:00 midnight calendar-date rollover check every 4 seconds
    let lastCheckedDateStr = getTodayString();
    setInterval(function () {
      if (window.__isDrawingFormula) return;
      const nowDateStr = getTodayString();
      if (nowDateStr !== lastCheckedDateStr) {
        lastCheckedDateStr = nowDateStr;
        state.deckSessions = {};
        renderApp();
        showGlobalToast('⏰ 已过 00:00 进入新的一天，到期卡片已自动加入【本期待复习卡片】！', 'warning');
      }
      fetchServerSync(false);
    }, 4000);

    window.addEventListener('resize', function () {
      if ((state.currentTab === 'macro' && state.macroCardMode === 'flip') || state.currentTab === 'flashcard') {
        initAllFormulaCanvases();
      }
    });

    ['macro', 'detail', 'compare', 'flashcard', 'traps', 'matrix', 'wrong_questions'].forEach(t => {
      const btn = document.getElementById(`tab-btn-${t}`);
      if (btn) btn.onclick = () => window.switchTab(t);
    });

    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) themeBtn.onclick = window.toggleTheme;

    const clozeBtn = document.getElementById('btn-toggle-cloze');
    if (clozeBtn) clozeBtn.onclick = window.toggleClozeMode;

    const menuBtn = document.getElementById('btn-menu-drawer');
    if (menuBtn) menuBtn.onclick = window.toggleSidebar;

    const overlay = document.getElementById('sidebar-overlay');
    if (overlay) overlay.onclick = window.closeSidebar;

    const syncOverlay = document.getElementById('sync-modal-overlay');
    if (syncOverlay) {
      syncOverlay.onclick = function (e) {
        if (e.target === syncOverlay) window.closeSyncModal();
      };
    }
  });

})();
