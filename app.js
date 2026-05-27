// ── Progress persistence ──
const STORAGE_KEY = 'ciberseg_v2';

function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}
function saveProgress(p) { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); }

let progress = loadProgress();

function getModuleProgress(moduleId) {
  return progress[moduleId] || { lessons: {}, quizScore: null, quizTotal: null, done: false };
}

// ── State ──
let currentModule = null;
let currentLesson = null;
let quizState    = {};
let activeTab    = 'tab-modules';

// ── Screen navigation ──
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

// ── Tabs ──
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.dataset.tab;
    activeTab = tabId;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(tabId).classList.add('active');
  });
});

// ── Home ──
function renderHome() {
  const totalLessons = MODULES.reduce((a, m) => a + m.lessons.length, 0);
  let doneLessons = 0;
  MODULES.forEach(m => {
    const mp = getModuleProgress(m.id);
    doneLessons += Object.keys(mp.lessons).length;
  });
  const pct = totalLessons > 0 ? Math.round(doneLessons / totalLessons * 100) : 0;
  document.getElementById('overall-bar').style.width = pct + '%';
  document.getElementById('overall-pct').textContent = pct + '%';

  const grid = document.getElementById('modules-grid');
  grid.innerHTML = '';
  MODULES.forEach(mod => {
    const mp = getModuleProgress(mod.id);
    const doneLess = Object.keys(mp.lessons).length;
    const total = mod.lessons.length;
    const pctMod = total > 0 ? Math.round(doneLess / total * 100) : 0;
    const isDone = mp.done;
    const isIP   = doneLess > 0 && !isDone;
    const badge  = isDone ? '<span class="card-badge done">✓ Completado</span>'
                 : isIP   ? '<span class="card-badge in-progress">En progreso</span>'
                          : '<span class="card-badge">Sin empezar</span>';
    const card = document.createElement('div');
    card.className = 'module-card' + (isDone ? ' completed' : '');
    card.innerHTML = `
      <div class="card-top">
        <div class="card-icon">${mod.icon}</div>
        <div class="card-info"><h3>${mod.title}</h3><p>${mod.desc}</p></div>
        ${badge}
      </div>
      <div class="card-progress">
        <div class="prog-label">${doneLess} de ${total} lecciones completadas</div>
        <div class="mini-bar-wrap"><div class="mini-bar" style="width:${pctMod}%"></div></div>
      </div>`;
    card.addEventListener('click', () => openModule(mod.id));
    grid.appendChild(card);
  });

  // Restore active tab
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  const activeTabBtn = document.querySelector(`[data-tab="${activeTab}"]`);
  if (activeTabBtn) activeTabBtn.classList.add('active');
  const activeTabEl = document.getElementById(activeTab);
  if (activeTabEl) activeTabEl.classList.add('active');

  showScreen('screen-home');
}

// ── Module ──
function openModule(moduleId) {
  const mod = MODULES.find(m => m.id === moduleId);
  if (!mod) return;
  currentModule = mod;
  document.getElementById('module-title').textContent = mod.icon + ' ' + mod.title;
  renderLessonsList(mod);
  showScreen('screen-module');
}

function renderLessonsList(mod) {
  const mp = getModuleProgress(mod.id);
  const list = document.getElementById('lessons-list');
  list.innerHTML = '';
  mod.lessons.forEach((lesson, i) => {
    const isDone = !!mp.lessons[lesson.id];
    const item = document.createElement('div');
    item.className = 'lesson-item' + (isDone ? ' done' : '');
    item.innerHTML = `
      <div class="lesson-num">${i + 1}</div>
      <div class="lesson-title">${lesson.title}</div>
      <div class="lesson-check">✓</div>`;
    item.addEventListener('click', () => openLesson(mod.id, lesson.id));
    list.appendChild(item);
  });

  const allDone = mod.lessons.every(l => !!mp.lessons[l.id]);
  const quizBtn = document.getElementById('btn-start-quiz');
  quizBtn.disabled = !allDone;
  quizBtn.title = allDone ? '' : 'Completa todas las lecciones primero';
  quizBtn.textContent = mp.quizScore !== null
    ? `Repetir quiz (${mp.quizScore}/${mp.quizTotal})`
    : 'Hacer el quiz del módulo';
}

// ── Lesson ──
function openLesson(moduleId, lessonId) {
  const mod    = MODULES.find(m => m.id === moduleId);
  const lesson = mod.lessons.find(l => l.id === lessonId);
  if (!mod || !lesson) return;
  currentLesson = lesson;
  document.getElementById('lesson-title').textContent = lesson.title;
  document.getElementById('lesson-body').innerHTML = lesson.html;
  showScreen('screen-lesson');
}

document.getElementById('btn-lesson-done').addEventListener('click', () => {
  const mp = getModuleProgress(currentModule.id);
  mp.lessons[currentLesson.id] = true;
  progress[currentModule.id] = mp;
  saveProgress(progress);
  openModule(currentModule.id);
});

// ── Quiz ──
function startQuiz(moduleId) {
  const mod = MODULES.find(m => m.id === moduleId);
  quizState = { moduleId, questions: mod.quiz, current: 0, score: 0, answered: false };
  renderQuestion();
  showScreen('screen-quiz');
}

function renderQuestion() {
  const { questions, current } = quizState;
  const q = questions[current];
  document.getElementById('quiz-module-title').textContent =
    MODULES.find(m => m.id === quizState.moduleId).title;
  document.getElementById('quiz-progress-label').textContent =
    `Pregunta ${current + 1} de ${questions.length}`;
  document.getElementById('quiz-progress-bar').style.width =
    ((current + 1) / questions.length * 100) + '%';

  const block = document.getElementById('question-block');
  block.innerHTML = `
    <h3>${q.q}</h3>
    <div class="options-list" id="options-list"></div>
    <div class="feedback-msg" id="feedback-msg" style="display:none"></div>
    <button class="btn-next" id="btn-next">Siguiente →</button>`;

  const optList = document.getElementById('options-list');
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => selectAnswer(i));
    optList.appendChild(btn);
  });
  document.getElementById('btn-next').addEventListener('click', nextQuestion);
  quizState.answered = false;
}

function selectAnswer(index) {
  if (quizState.answered) return;
  quizState.answered = true;
  const q = quizState.questions[quizState.current];
  const isCorrect = index === q.correct;
  if (isCorrect) quizState.score++;

  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('correct');
    else if (i === index && !isCorrect) btn.classList.add('wrong');
  });

  const fb = document.getElementById('feedback-msg');
  fb.style.display = 'block';
  fb.className = 'feedback-msg ' + (isCorrect ? 'ok' : 'fail');
  fb.textContent = (isCorrect ? '✓ ¡Correcto! ' : '✗ Incorrecto. ') + q.explanation;
  document.getElementById('btn-next').style.display = 'inline-block';
}

function nextQuestion() {
  quizState.current++;
  if (quizState.current >= quizState.questions.length) showResults();
  else renderQuestion();
}

function showResults() {
  const { score, questions, moduleId } = quizState;
  const total = questions.length;
  const mp = getModuleProgress(moduleId);
  mp.quizScore = score; mp.quizTotal = total;
  if (score >= Math.ceil(total * 0.6)) mp.done = true;
  progress[moduleId] = mp;
  saveProgress(progress);

  const pct = Math.round(score / total * 100);
  const [icon, cls, msg] = pct >= 80
    ? ['🏆', 'great', '¡Excelente! Dominas este módulo.']
    : pct >= 60
    ? ['👍', 'ok', 'Bien. Repasa los puntos fallados para afianzarlos.']
    : ['📚', 'low', 'Necesitas repasar. Vuelve a las lecciones e inténtalo de nuevo.'];

  document.getElementById('results-icon').textContent = icon;
  document.getElementById('results-score').textContent = score + '/' + total;
  document.getElementById('results-score').className = 'results-score ' + cls;
  document.getElementById('results-msg').textContent = msg;
  showScreen('screen-results');
}

// ── Back buttons (course) ──
document.getElementById('btn-back-module').addEventListener('click', renderHome);
document.getElementById('btn-back-lesson').addEventListener('click', () => openModule(currentModule.id));
document.getElementById('btn-back-quiz').addEventListener('click', () => openModule(currentModule.id));
document.getElementById('btn-start-quiz').addEventListener('click', () => startQuiz(currentModule.id));
document.getElementById('btn-results-retry').addEventListener('click', () => startQuiz(currentModule.id));
document.getElementById('btn-results-home').addEventListener('click', () => { activeTab = 'tab-modules'; renderHome(); });

// ── Game launchers ──
document.getElementById('game-card-phishing').addEventListener('click', () => {
  startPhishingGame();
});
document.getElementById('game-card-password').addEventListener('click', () => {
  showScreen('screen-game-password');
  initPasswordGame();
});
document.getElementById('game-card-permissions').addEventListener('click', () => {
  startPermissionsGame();
});

// ── Back buttons (games) ──
function goBackToGames() { activeTab = 'tab-games'; renderHome(); }

document.getElementById('btn-back-phishing').addEventListener('click', goBackToGames);
document.getElementById('btn-back-password').addEventListener('click', goBackToGames);
document.getElementById('btn-back-permissions').addEventListener('click', goBackToGames);

document.getElementById('btn-ph-retry').addEventListener('click', () => startPhishingGame());
document.getElementById('btn-ph-home').addEventListener('click', goBackToGames);

document.getElementById('btn-perm-retry').addEventListener('click', () => startPermissionsGame());
document.getElementById('btn-perm-home').addEventListener('click', goBackToGames);

// ── Init ──
renderHome();
