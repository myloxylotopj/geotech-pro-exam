/**
 * formulas.js - 全科公式默写系统交互核心逻辑
 */

// Global State
let currentSubject = 'all';
let currentModule = 'all';
let currentMasteryFilter = 'all';
let searchQuery = '';
let isDictationMode = true; // Default to dictation mode (masked)
let revealedFormulaIds = new Set();
let formulaMastery = {}; // id -> 'mastered' | 'review' | 'unmemorized'
let activeCanvases = {}; // id -> { canvas, ctx, isDrawing, history }

// Quiz State
let quizQuestions = [];
let quizCurrentIndex = 0;
let quizScore = { mastered: 0, review: 0, unmemorized: 0 };

const SUBJECT_CONFIG = [
  { id: 'soil', title: '土力学', icon: '🏗️', color: 'indigo' }
];

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  loadMasteryState();
  initTheme();
  initSubjectTabs();
  initModuleFilter();
  renderFormulas();
  updateStatsDashboard();
  syncWithServer();
});

// KaTeX Safe Rendering Helper
function renderKaTeXSafe(rootEl) {
  const target = rootEl || document.body;
  if (typeof renderMathInElement === 'function') {
    try {
      renderMathInElement(target, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false,
        errorColor: '#ef4444'
      });
    } catch (e) {
      console.warn('KaTeX render error:', e);
    }
  }
}

// LocalStorage Persistence
function loadMasteryState() {
  try {
    const raw = localStorage.getItem('pro_formula_mastery_state');
    if (raw) {
      formulaMastery = JSON.parse(raw);
    }
  } catch (e) {
    formulaMastery = {};
  }
}

function saveMasteryState() {
  try {
    localStorage.setItem('pro_formula_mastery_state', JSON.stringify(formulaMastery));
  } catch (e) {
    console.error('Error saving formula mastery:', e);
  }
  updateStatsDashboard();
}

// Theme handling
function initTheme() {
  const isDark = localStorage.getItem('geotech_pro_theme') === 'dark' || 
    (!localStorage.getItem('geotech_pro_theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  if (isDark) {
    document.documentElement.classList.add('dark');
    document.getElementById('dark-icon').innerText = '☀️';
  } else {
    document.documentElement.classList.remove('dark');
    document.getElementById('dark-icon').innerText = '🌙';
  }
}

function toggleDarkMode() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('geotech_pro_theme', isDark ? 'dark' : 'light');
  document.getElementById('dark-icon').innerText = isDark ? '☀️' : '🌙';
  // Redraw any active canvases to update stroke colors if needed
  renderFormulas();
}

// Subject Tabs Init
function initSubjectTabs() {
  const container = document.getElementById('subject-tabs-container');
  if (!container) return;

  container.innerHTML = SUBJECT_CONFIG.map(s => {
    const count = s.id === 'all' 
      ? FORMULA_DATABASE.length 
      : FORMULA_DATABASE.filter(f => f.subjectId === s.id).length;
    
    const isActive = s.id === currentSubject;
    const activeClasses = isActive 
      ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-500/20' 
      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700';

    return `
      <button onclick="switchSubject('${s.id}')" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 ${activeClasses}">
        <span>${s.icon}</span>
        <span>${s.title}</span>
        <span class="text-[11px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}">${count}</span>
      </button>
    `;
  }).join('');
}

function switchSubject(subjId) {
  currentSubject = subjId;
  currentModule = 'all';
  initSubjectTabs();
  initModuleFilter();
  renderFormulas();
}

// Module Filter Dropdown
function initModuleFilter() {
  const select = document.getElementById('filter-module');
  if (!select) return;

  const relevantFormulas = currentSubject === 'all' 
    ? FORMULA_DATABASE 
    : FORMULA_DATABASE.filter(f => f.subjectId === currentSubject);

  const modulesMap = {};
  relevantFormulas.forEach(f => {
    if (f.moduleTitle && !modulesMap[f.moduleTitle]) {
      modulesMap[f.moduleTitle] = true;
    }
  });

  const moduleTitles = Object.keys(modulesMap);

  select.innerHTML = '<option value="all">📂 全部章节模块</option>' + 
    moduleTitles.map(t => `<option value="${t}">${t}</option>`).join('');
}

// Search and Filter Handling
function handleSearchInput() {
  searchQuery = (document.getElementById('filter-search').value || '').trim().toLowerCase();
  renderFormulas();
}

// Toggle Dictation Mode (Study vs Dictation)
function toggleDictationMode() {
  isDictationMode = !isDictationMode;
  const btnIcon = document.getElementById('dictate-mode-icon');
  const btnText = document.getElementById('dictate-mode-text');

  if (isDictationMode) {
    btnIcon.innerText = '🫥';
    btnText.innerText = '默写遮挡模式';
    revealedFormulaIds.clear();
  } else {
    btnIcon.innerText = '👀';
    btnText.innerText = '完整背诵模式';
    // Reveal all in study mode
    FORMULA_DATABASE.forEach(f => revealedFormulaIds.add(f.id));
  }
  renderFormulas();
}

// Reveal / Mask All
function revealAllFormulas(reveal) {
  if (reveal) {
    FORMULA_DATABASE.forEach(f => revealedFormulaIds.add(f.id));
  } else {
    revealedFormulaIds.clear();
  }
  renderFormulas();
}

// Toggle Single Formula Mask
function toggleReveal(id) {
  if (revealedFormulaIds.has(id)) {
    revealedFormulaIds.delete(id);
  } else {
    revealedFormulaIds.add(id);
  }
  
  const card = document.getElementById(`card-${id}`);
  if (card) {
    const mathContainer = card.querySelector('.formula-math-area');
    const maskOverlay = card.querySelector('.formula-mask-overlay');
    const isRevealed = revealedFormulaIds.has(id);

    if (isRevealed) {
      if (mathContainer) mathContainer.classList.add('formula-revealed');
      if (maskOverlay) maskOverlay.classList.add('hidden');
    } else {
      if (mathContainer) mathContainer.classList.remove('formula-revealed');
      if (maskOverlay) maskOverlay.classList.remove('hidden');
    }
  }
}

// Set Mastery
function setFormulaMastery(id, status, event) {
  if (event) event.stopPropagation();
  formulaMastery[id] = status;
  saveMasteryState();
  renderFormulas();
}

// Stats Dashboard Update
function updateStatsDashboard() {
  const total = FORMULA_DATABASE.length;
  let mastered = 0;
  let review = 0;

  FORMULA_DATABASE.forEach(f => {
    const s = formulaMastery[f.id];
    if (s === 'mastered') mastered++;
    else if (s === 'review') review++;
  });

  const unmemorized = total - mastered - review;
  const masteredPct = ((mastered / total) * 100).toFixed(1);
  const reviewPct = ((review / total) * 100).toFixed(1);

  document.getElementById('stat-total').innerText = total;
  if (document.getElementById('total-badge')) document.getElementById('total-badge').innerText = `${total}式`;
  document.getElementById('stat-mastered').innerText = mastered;
  document.getElementById('stat-review').innerText = review;
  document.getElementById('stat-unmemorized').innerText = unmemorized;

  document.getElementById('prog-mastered').style.width = `${masteredPct}%`;
  document.getElementById('prog-review').style.width = `${reviewPct}%`;
  document.getElementById('prog-percent').innerText = `熟练掌握率 ${masteredPct}% (${mastered}/${total})`;
}

// Filter formulas logic
function getFilteredFormulas() {
  const moduleVal = document.getElementById('filter-module')?.value || 'all';
  const masteryVal = document.getElementById('filter-mastery')?.value || 'all';

  return FORMULA_DATABASE.filter(f => {
    // Subject filter
    if (currentSubject !== 'all' && f.subjectId !== currentSubject) return false;

    // Module filter
    if (moduleVal !== 'all' && f.moduleTitle !== moduleVal) return false;

    // Mastery filter
    const status = formulaMastery[f.id] || 'unmemorized';
    if (masteryVal !== 'all' && status !== masteryVal) return false;

    // Search query
    if (searchQuery) {
      const matchName = f.name.toLowerCase().includes(searchQuery);
      const matchMath = f.math.toLowerCase().includes(searchQuery);
      const matchModule = f.moduleTitle.toLowerCase().includes(searchQuery);
      const matchTip = (f.tip || '').toLowerCase().includes(searchQuery);
      if (!matchName && !matchMath && !matchModule && !matchTip) return false;
    }

    return true;
  });
}

// Main Render Function
function renderFormulas() {
  const container = document.getElementById('formula-cards-container');
  const emptyState = document.getElementById('empty-state');
  if (!container) return;

  const list = getFilteredFormulas();

  if (list.length === 0) {
    container.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');

  container.innerHTML = list.map((f, idx) => {
    const isRevealed = !isDictationMode || revealedFormulaIds.has(f.id);
    const mastery = formulaMastery[f.id] || 'unmemorized';

    // Border highlights by mastery
    let borderClass = 'border-slate-200 dark:border-slate-700';
    if (mastery === 'mastered') borderClass = 'border-emerald-500/50 dark:border-emerald-600/50 shadow-emerald-500/5';
    else if (mastery === 'review') borderClass = 'border-amber-500/50 dark:border-amber-600/50 shadow-amber-500/5';

    // Stars display
    const starsHtml = '⭐'.repeat(f.stars || 3);

    return `
      <div id="card-${f.id}" class="print-card bg-white dark:bg-slate-800 rounded-2xl border ${borderClass} p-4 sm:p-5 shadow-sm transition hover:shadow-md flex flex-col justify-between">
        
        <!-- Header: Subject, Module & Mastery Rating -->
        <div class="flex items-start justify-between gap-2 mb-3">
          <div class="flex-1">
            <div class="flex items-center gap-1.5 flex-wrap mb-1">
              <span class="text-xs px-2 py-0.5 rounded-md font-semibold bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
                ${f.subjectIcon} ${f.subjectName}
              </span>
              <span class="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                ${f.moduleTitle}
              </span>
              <span class="text-[11px]" title="重要度">${starsHtml}</span>
            </div>
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>${idx + 1}. ${f.name}</span>
            </h3>
          </div>

          <!-- Mastery Fast Buttons (No Print) -->
          <div class="no-print flex items-center gap-1 shrink-0 bg-slate-100 dark:bg-slate-700/60 p-1 rounded-xl">
            <button onclick="setFormulaMastery('${f.id}', 'unmemorized', event)" class="p-1.5 rounded-lg text-xs transition ${mastery === 'unmemorized' ? 'bg-rose-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}" title="未默出 / 生疏 (🔴)">
              🔴
            </button>
            <button onclick="setFormulaMastery('${f.id}', 'review', event)" class="p-1.5 rounded-lg text-xs transition ${mastery === 'review' ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}" title="需巩固 / 模糊 (🟡)">
              🟡
            </button>
            <button onclick="setFormulaMastery('${f.id}', 'mastered', event)" class="p-1.5 rounded-lg text-xs transition ${mastery === 'mastered' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}" title="已熟练默写 (🟢)">
              🟢
            </button>
          </div>
        </div>

        <!-- Formula Display / Dictation Mask Area -->
        <div class="relative my-2 p-3 sm:p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-750 min-h-[90px] flex items-center justify-center cursor-pointer overflow-hidden transition-all" onclick="toggleReveal('${f.id}')">
          
          <!-- LaTeX Mathematical Formula Content -->
          <div class="formula-math-area w-full text-center text-sm sm:text-base font-serif overflow-x-auto py-1 ${isRevealed ? 'formula-revealed' : 'formula-mask'}">
            $$${f.math}$$
          </div>

          <!-- Dictation Mask Overlay -->
          <div class="formula-mask-overlay no-print absolute inset-0 flex flex-col items-center justify-center bg-slate-900/10 dark:bg-slate-950/40 backdrop-blur-[6px] hover:backdrop-blur-[4px] transition p-3 text-center ${isRevealed ? 'hidden' : ''}">
            <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/90 text-white text-xs font-semibold shadow-md pointer-events-none">
              <span>🔒</span>
              <span>点击揭晓标准公式</span>
            </div>
            <span class="text-[11px] text-slate-500 dark:text-slate-300 mt-1 pointer-events-none">请在脑海或手写板中默写后点击核对</span>
          </div>

        </div>

        <!-- Print-only Blank Dictation Box -->
        <div class="print-only print-blank-area">
          <div class="text-[9pt] text-gray-500">默写处：</div>
        </div>

        <!-- Scratchpad Canvas Area (Collapsible) -->
        <div id="scratchpad-box-${f.id}" class="no-print hidden mt-2 mb-2 p-3 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1">
              <span>✍️</span> 屏幕手写草稿区（支持平板手写笔与手指）
            </span>
            <div class="flex items-center gap-1.5">
              <button onclick="clearCanvas('${f.id}')" class="px-2 py-0.5 text-[11px] rounded bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200">清空</button>
              <button onclick="toggleScratchpad('${f.id}')" class="px-2 py-0.5 text-[11px] rounded bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200">收起</button>
            </div>
          </div>
          <canvas id="canvas-${f.id}" class="handwrite-canvas w-full h-32 bg-white dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800 shadow-inner" height="130"></canvas>
        </div>

        <!-- Card Footer: Tips & Scratchpad Toggle -->
        <div class="mt-2 pt-2 border-t border-slate-100 dark:border-slate-750 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <div class="flex items-center gap-2">
            <button onclick="toggleScratchpad('${f.id}')" class="no-print inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline font-medium">
              <span>✍️</span> 手写默写板
            </button>
            <button onclick="toggleTip('${f.id}')" class="inline-flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-200">
              <span>💡</span> 考点避坑
            </button>
          </div>
          <span class="text-[11px] opacity-75">${isRevealed ? '已翻开' : '遮盖中'}</span>
        </div>

        <!-- Collapsible Tip Drawer -->
        <div id="tip-${f.id}" class="hidden mt-2 p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200/50 dark:border-amber-800/50 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
          <span class="font-bold">⚠️ 避坑与考点提示：</span>${f.tip || '牢记符号含义与量纲单位，注意极值与适用边界。'}
        </div>

      </div>
    `;
  }).join('');

  // Render KaTeX in all cards
  renderKaTeXSafe(container);
}

// Toggle Tip
function toggleTip(id) {
  const el = document.getElementById(`tip-${id}`);
  if (el) el.classList.toggle('hidden');
}

// Scratchpad Canvas Logic
function toggleScratchpad(id) {
  const box = document.getElementById(`scratchpad-box-${id}`);
  if (!box) return;

  const isOpening = box.classList.contains('hidden');
  box.classList.toggle('hidden');

  if (isOpening) {
    setTimeout(() => {
      initCanvas(id);
    }, 50);
  }
}

function initCanvas(id) {
  const canvas = document.getElementById(`canvas-${id}`);
  if (!canvas) return;

  // Set physical resolution
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * (window.devicePixelRatio || 1);
  canvas.height = 130 * (window.devicePixelRatio || 1);
  const ctx = canvas.getContext('2d');
  ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);

  const isDark = document.documentElement.classList.contains('dark');
  ctx.strokeStyle = isDark ? '#60a5fa' : '#2563eb'; // blue stroke
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  let isDrawing = false;
  let lastX = 0;
  let lastY = 0;

  function getCoords(e) {
    const r = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - r.left,
      y: clientY - r.top
    };
  }

  function start(e) {
    e.preventDefault();
    isDrawing = true;
    const { x, y } = getCoords(e);
    lastX = x;
    lastY = y;
  }

  function move(e) {
    if (!isDrawing) return;
    e.preventDefault();
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.stroke();
    lastX = x;
    lastY = y;
  }

  function stop(e) {
    if (isDrawing) {
      e.preventDefault();
      isDrawing = false;
    }
  }

  canvas.onpointerdown = start;
  canvas.onpointermove = move;
  canvas.onpointerup = stop;
  canvas.onpointercancel = stop;

  activeCanvases[id] = { canvas, ctx };
}

function clearCanvas(id) {
  const item = activeCanvases[id];
  if (item && item.ctx) {
    item.ctx.clearRect(0, 0, item.canvas.width, item.canvas.height);
  }
}

// ==========================================
// RANDOM QUIZ MODAL LOGIC
// ==========================================
function openQuizModal() {
  const modal = document.getElementById('quiz-modal');
  if (!modal) return;

  // Filter pool by current subject or all
  const pool = currentSubject === 'all' 
    ? [...FORMULA_DATABASE] 
    : FORMULA_DATABASE.filter(f => f.subjectId === currentSubject);

  if (pool.length === 0) return;

  // Shuffle and pick 10
  quizQuestions = pool.sort(() => 0.5 - Math.random()).slice(0, 10);
  quizCurrentIndex = 0;
  quizScore = { mastered: 0, review: 0, unmemorized: 0 };

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  renderQuizCard();
}

function closeQuizModal() {
  const modal = document.getElementById('quiz-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function renderQuizCard() {
  const f = quizQuestions[quizCurrentIndex];
  if (!f) {
    renderQuizSummary();
    return;
  }

  document.getElementById('quiz-progress-text').innerText = `默写抽测 (${quizCurrentIndex + 1} / ${quizQuestions.length})`;

  const body = document.getElementById('quiz-body');
  const footer = document.getElementById('quiz-footer');

  body.innerHTML = `
    <div class="flex flex-col gap-4">
      <div>
        <div class="flex items-center gap-1.5 mb-1.5">
          <span class="text-xs px-2 py-0.5 rounded-md font-semibold bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
            ${f.subjectIcon} ${f.subjectName}
          </span>
          <span class="text-xs text-slate-500 dark:text-slate-400 font-medium">${f.moduleTitle}</span>
        </div>
        <h3 class="text-lg font-bold text-slate-900 dark:text-white">【${f.name}】</h3>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">请尝试在下方手写板或草稿纸默写，写完后点击“揭晓答案”进行比对：</p>
      </div>

      <!-- Quiz Handwrite Canvas -->
      <div class="bg-slate-100 dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-xs font-semibold text-slate-600 dark:text-slate-300">✍️ 手写默写板</span>
          <button onclick="clearCanvas('quiz')" class="px-2 py-0.5 text-xs rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">清空</button>
        </div>
        <canvas id="canvas-quiz" class="handwrite-canvas w-full h-36 bg-white dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800" height="144"></canvas>
      </div>

      <!-- Quiz Answer Reveal Area -->
      <div id="quiz-answer-area" class="hidden p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-center animate-fade-in">
        <div class="text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-2">标准参考公式：</div>
        <div class="text-base sm:text-lg font-serif text-slate-900 dark:text-white overflow-x-auto py-1">
          $$${f.math}$$
        </div>
        <div class="mt-2 text-xs text-amber-800 dark:text-amber-300 text-left bg-amber-100/60 dark:bg-amber-900/30 p-2 rounded">
          <span class="font-bold">💡 避坑点：</span>${f.tip || '牢记符号含义与量纲。'}
        </div>
      </div>
    </div>
  `;

  footer.innerHTML = `
    <button id="btn-quiz-reveal" onclick="revealQuizAnswer()" class="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition shadow">
      👁️ 揭晓答案对比
    </button>
    <div id="quiz-rating-buttons" class="hidden w-full grid grid-cols-3 gap-2">
      <button onclick="scoreQuizQuestion('unmemorized')" class="py-2 px-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-semibold text-xs transition">
        🔴 完全遗忘
      </button>
      <button onclick="scoreQuizQuestion('review')" class="py-2 px-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs transition">
        🟡 细节遗漏
      </button>
      <button onclick="scoreQuizQuestion('mastered')" class="py-2 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition">
        🟢 默写全对
      </button>
    </div>
  `;

  setTimeout(() => {
    initCanvas('quiz');
    renderKaTeXSafe(document.getElementById('quiz-body'));
  }, 50);
}

function revealQuizAnswer() {
  document.getElementById('quiz-answer-area')?.classList.remove('hidden');
  document.getElementById('btn-quiz-reveal')?.classList.add('hidden');
  document.getElementById('quiz-rating-buttons')?.classList.remove('hidden');
  renderKaTeXSafe(document.getElementById('quiz-answer-area'));
}

function scoreQuizQuestion(rating) {
  const f = quizQuestions[quizCurrentIndex];
  if (f) {
    formulaMastery[f.id] = rating;
    quizScore[rating] = (quizScore[rating] || 0) + 1;
    saveMasteryState();
  }

  quizCurrentIndex++;
  renderQuizCard();
}

function renderQuizSummary() {
  const body = document.getElementById('quiz-body');
  const footer = document.getElementById('quiz-footer');
  document.getElementById('quiz-progress-text').innerText = '🎉 默写抽测已完成！';

  const total = quizQuestions.length;
  const accuracy = ((quizScore.mastered / total) * 100).toFixed(0);

  body.innerHTML = `
    <div class="text-center py-6">
      <div class="text-5xl mb-3">🎯</div>
      <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-1">本次默写准确率：${accuracy}%</h3>
      <p class="text-xs text-slate-500 dark:text-slate-400 mb-6">抽测完成，对应公式状态已同步更新至您的复习看板</p>

      <div class="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-6">
        <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
          <div class="text-xs text-emerald-600 dark:text-emerald-400">默写全对</div>
          <div class="text-xl font-bold text-emerald-700 dark:text-emerald-300">${quizScore.mastered}</div>
        </div>
        <div class="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
          <div class="text-xs text-amber-600 dark:text-amber-400">细节遗漏</div>
          <div class="text-xl font-bold text-amber-700 dark:text-amber-300">${quizScore.review}</div>
        </div>
        <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
          <div class="text-xs text-rose-600 dark:text-rose-400">未默出</div>
          <div class="text-xl font-bold text-rose-700 dark:text-rose-300">${quizScore.unmemorized}</div>
        </div>
      </div>
    </div>
  `;

  footer.innerHTML = `
    <button onclick="openQuizModal()" class="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition">
      🔄 再抽一组 (10题)
    </button>
    <button onclick="closeQuizModal()" class="py-2.5 px-4 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm transition">
      完成退出
    </button>
  `;

  renderFormulas();
}

// Server Sync Integration (Sync formula mastery with server /api/sync)
async function syncWithServer() {
  try {
    const res = await fetch('/api/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        masteryMap: formulaMastery
      })
    });
    if (res.ok) {
      const result = await res.json();
      if (result && result.data && result.data.masteryMap) {
        // Merge server formulas mastery
        formulaMastery = { ...result.data.masteryMap, ...formulaMastery };
        saveMasteryState();
        renderFormulas();
      }
    }
  } catch (e) {
    // Local / offline fallback is completely silent and fine
  }
}
