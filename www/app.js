// ============================================================================
// Phonics Kai — основная логика приложения
// 5 режимов, SRS, последовательный курс, смешанный режим, офлайн-озвучка
// ============================================================================

const STORAGE_KEY = "phonics-kai-progress-v2";
const THEME_KEY = "phonics-kai-theme-v2";
const HARD_PHONICS_KEY = "phonics-kai-hard-v2";

// === Глобальная обработка ошибок (защита от белого экрана на Android) ===
// Перехватываем JavaScript-ошибки и показываем пользователю сообщение вместо-white screen
const originalOnError = window.onerror;
window.onerror = function(message, source, lineno, colno, err) {
  console.error("JS Error caught:", message, source, lineno, colno, err);
  try {
    const appContainer = document.querySelector(".app");
    if (appContainer) {
      appContainer.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: #f0f4f8; color: #1a1a2e; padding: 40px; text-align: center; z-index: 10000;">
          <h2>⚠️ Произошла ошибка</h2>
          <p style="margin: 20px 0;">${message || "Неизвестная ошибка"}</p>
          <p style="font-size: 0.875rem; color: var(--text-muted);">Файл: ${source || "unknown"}, строка: ${lineno || "unknown"}</p>
          <button onclick="window.location.reload()" style="margin-top: 30px; padding: 12px 24px; background: var(--primary); color: #fff; border: none; border-radius: 8px; font-weight: 600;">Вернуться на главную</button>
        </div>
      `;
    }
  } catch (e) {
    // Игнорируем ошибки при попытке показа ошибки
  }
  return true; // предотвращаем стандартное поведение браузера ( белый экран)
};

window.onunhandledrejection = function(event) {
  console.error("Unhandled Promise rejection:", event.reason);
  try {
    const appContainer = document.querySelector(".app");
    if (appContainer) {
      appContainer.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: #f0f4f8; color: #1a1a2e; padding: 40px; text-align: center; z-index: 10000;">
          <h2>⚠️ Ошибка приложения</h2>
          <p style="margin: 20px 0;">Ошибка в асинхронном коде</p>
          <p style="font-size: 0.875rem; color: var(--text-muted);">Детали: ${event.reason.message || event.reason || "unknown"}</p>
          <button onclick="window.location.reload()" style="margin-top: 30px; padding: 12px 24px; background: var(--primary); color: #fff; border: none; border-radius: 8px; font-weight: 600;">Вернуться на главную</button>
        </div>
      `;
    }
  } catch (e) {
    // Игнорируем ошибки при попытке показа ошибки
  }
};
// Конец защиты от белого экрана

const app = {
  // Состояние
  currentStage: null,
  currentPhonics: null,
  theme: "light",
  progress: {},
  hardPhonics: new Set(),
  voices: [],
  currentMode: null,
  currentSentenceIndex: 0,
  cardIndex: 0,

  // Игровое состояние
  hearScore: 0, hearTotal: 0, hearTarget: null, hearOptions: [], hearRound: 0,
  blendScore: 0, blendTotal: 0, blendTarget: "", blendPhonemes: [], blendIndex: 0,
  pairsScore: 0, pairsTotal: 0, pairsTarget: null,
  marathonScore: 0, marathonTotal: 0,
  cardsScore: 0, cardsTotal: 0,
  mixScore: 0, mixTotal: 0,

  // Инициализация
  init() {
    this.loadTheme();
    this.loadProgress();
    this.loadHardPhonics();
    this.bindThemeToggle();
    this.bindNav();
    this.bindModeTabs();
    this.renderStages();
    this.loadVoices();
    this.setupSpeech();
    this.bindInstallBanner();
  },

  // === Тема ===
  loadTheme() {
    const s = localStorage.getItem(THEME_KEY);
    const pd = window.matchMedia("(prefers-color-scheme: dark)").matches;
    this.theme = s || (pd ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", this.theme);
    const t = document.getElementById("themeToggle");
    if (t) t.textContent = this.theme === "dark" ? "☀️" : "🌙";
  },
  toggleTheme() {
    this.theme = this.theme === "light" ? "dark" : "light";
    localStorage.setItem(THEME_KEY, this.theme);
    document.documentElement.setAttribute("data-theme", this.theme);
    const t = document.getElementById("themeToggle");
    if (t) t.textContent = this.theme === "dark" ? "☀️" : "🌙";
  },
  bindThemeToggle() {
    const t = document.getElementById("themeToggle");
    if (t) t.addEventListener("click", () => this.toggleTheme());
  },

  // === Прогресс и сложные фониксы ===
  loadProgress() {
    try { this.progress = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
    catch { this.progress = {}; }
  },
  saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress)); }
    catch { }
  },
  loadHardPhonics() {
    try {
      const arr = JSON.parse(localStorage.getItem(HARD_PHONICS_KEY) || "[]");
      this.hardPhonics = new Set(arr);
    } catch { this.hardPhonics = new Set(); }
  },
  saveHardPhonics() {
    try { localStorage.setItem(HARD_PHONICS_KEY, JSON.stringify([...this.hardPhonics])); }
    catch { }
  },
  recordResult(pid, correct) {
    if (!this.progress[pid]) this.progress[pid] = { correct: 0, wrong: 0, lastCorrect: 0 };
    if (correct) {
      this.progress[pid].correct++;
      this.progress[pid].lastCorrect = Date.now();
      this.hardPhonics.delete(pid);
    } else {
      this.progress[pid].wrong++;
      this.hardPhonics.add(pid);
    }
    this.saveProgress();
    this.saveHardPhonics();
  },
  getWeight(pid) {
    const p = this.progress[pid];
    if (!p) return 1.0;
    const total = p.correct + p.wrong || 1;
    const accuracy = p.correct / total;
    const isHard = this.hardPhonics.has(pid) ? 2.0 : 1.0;
    return (1 - accuracy + 0.1) * isHard;
  },
  isStageUnlocked(stageId) {
    const stageNum = parseInt(stageId.replace("stage", ""), 10);
    if (stageNum <= 1) return true;
    const prevStage = `stage${stageNum - 1}`;
    const prev = PHONICS_DATA.find(s => s.id === prevStage);
    if (!prev) return false;
    // Stage unlocked if all phonics in previous stage have been seen/correct at least once
    const allPhonics = prev.phonics.map(p => p.id);
    return allPhonics.every(pid => this.progress[pid] && this.progress[pid].correct > 0);
  },
  unlockNextStage(currentStageId) {
    const stageNum = parseInt(currentStageId.replace("stage", ""), 10);
    const nextStage = `stage${stageNum + 1}`;
    const stage = PHONICS_DATA.find(s => s.id === nextStage);
    if (stage) stage.unlocked = true;
  },

  // === Навигация ===
  bindNav() {
    document.querySelectorAll(".nav-btn[data-section]").forEach(b =>
      b.addEventListener("click", () => this.switchSection(b.dataset.section)));
    document.querySelectorAll(".bottom-nav .nav-icon[data-section]").forEach(i =>
      i.addEventListener("click", () => this.switchSection(i.dataset.section)));
    document.getElementById("backToStages")?.addEventListener("click", () => {
      this.stopSpeech();
      this.switchSection("stages");
    });
  },
  switchSection(sec) {
    this.stopSpeech();
    document.querySelectorAll(".section, .phonics-view, .game-view").forEach(e => e.classList.remove("active"));
    document.querySelectorAll(".nav-btn[data-section], .bottom-nav .nav-icon[data-section]").forEach(e => e.classList.remove("active"));
    const t = document.getElementById("section" + sec.charAt(0).toUpperCase() + sec.slice(1));
    if (t) t.classList.add("active");
    const n = document.querySelector(`[data-section="${sec}"]`);
    if (n) n.classList.add("active");
  },

  // === Вкладки режимов ===
  bindModeTabs() {
    document.querySelectorAll(".mode-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".mode-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const mode = tab.dataset.mode;
        this.switchGameMode(mode);
      });
    });
  },
  switchGameMode(mode) {
    this.stopSpeech();
    this.currentMode = mode;
    document.querySelectorAll(".game-view").forEach(v => v.classList.remove("hidden"));
    document.querySelectorAll(".game-view").forEach(v => v.classList.add("hidden"));

    if (mode === "hear") { this.initHear(); }
    else if (mode === "blend") { this.initBlend(); }
    else if (mode === "pairs") { this.initPairs(); }
    else if (mode === "marathon") { this.initMarathon(); }
    else if (mode === "cards") { this.initCards(); }
    else if (mode === "mix") { this.initMix(); }
  },

  // === Рендер этапов ===
  renderStages() {
    const g = document.getElementById("stagesGrid");
    g.innerHTML = PHONICS_DATA.map(s => {
      const unlocked = this.isStageUnlocked(s.id);
      if (unlocked) s.unlocked = true;
      const icon = s.icon || "📖";
      const lockedCls = unlocked ? "" : "locked";
      const onClick = unlocked ? `onclick="app.openStage('${s.id}')"` : "";
      return `<div class="stage-card ${lockedCls}" ${onClick}>
        <span class="stage-icon">${icon}</span>
        <h3>${s.title}</h3>
        <p>${s.subtitle}</p>
        ${!unlocked ? '<div style="margin-top:8px;font-size:0.7rem;color:var(--danger)">Заблокировано</div>' : ""}
      </div>`;
    }).join("");
  },

  openStage(sid) {
    try {
      const s = PHONICS_DATA.find(x => x.id === sid);
      if (!s) return;
      this.currentStage = s;
      this.stopSpeech();
      this.switchSection("phonics");
      this.showPhonics(s.phonics[0].id);
    } catch (e) {
      console.error("Error opening stage:", e);
      this.switchSection("stages");
    }
  },

  showPhonics(pid) {
    if (!this.currentStage) return;
    const p = this.currentStage.phonics.find(x => x.id === pid);
    if (!p) return;
    this.currentPhonics = p;

    try {
      const el = document.getElementById("cardPhonics");
      if (el) el.textContent = p.sound.toUpperCase();

      const el2 = document.getElementById("cardIPA");
      if (el2) el2.textContent = p.ipa;

      const el3 = document.getElementById("cardHint");
      if (el3) el3.textContent = p.hint;

      const el4 = document.getElementById("cardArticulation");
      if (el4) el4.textContent = "Артикуляция: " + (p.articulation || "Артикуляция не описана");

      const examples = document.getElementById("cardExamples");
      if (examples) {
        examples.innerHTML = p.words.map(w => {
          const chars = w.word.split("");
          const highlighted = chars.map((ch, i) =>
            w.highlight.includes(i) ? `<span class="phonics-mark">${ch}</span>` : ch
          ).join("");
          return `<div class="word-example" onclick="app.speakWord('${w.word}', 1)">
            <span class="example-word">${highlighted}</span>
            <span class="example-ru">· ${w.ru}</span>
          </div>`;
        }).join("");
      }
    } catch (e) {
      console.error("Error showing phonics:", e);
      // Показываем базовую информацию даже при ошибке
      try { const el = document.getElementById("cardPhonics"); if (el) el.textContent = p ? p.sound.upperCase() : "—"; } catch(e) {}
    }

    const speakNormal = document.getElementById("cardSpeakNormal");
    const speakSlow = document.getElementById("cardSpeakSlow");
    const speakWord = document.getElementById("cardSpeakWord");
    if (speakNormal) speakNormal.onclick = () => this.speakPhoneme(p, 1);
    if (speakSlow) speakSlow.onclick = () => this.speakPhoneme(p, 0.5);
    if (speakWord) speakWord.onclick = () => this.speakWord(p.words[0].word, 1);
  },

  // === Озвучка (Web Speech API + Capacitor TTS) ===
  setupSpeech() {
    if (!window.speechSynthesis) return;
    this.voices = speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = () => { this.voices = speechSynthesis.getVoices(); };
  },
  loadVoices() {
    if (!window.speechSynthesis) return;
    this.voices = speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = () => { this.voices = speechSynthesis.getVoices(); };
  },
  getVoice(lang = "en-US") {
    return this.voices.find(v => v.lang.startsWith(lang))
      || this.voices.find(v => v.lang.startsWith("en"))
      || this.voices[0];
  },
  speak(text, rate = 1) {
    // Сначала пробуем Web Speech API
    if (window.speechSynthesis) {
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.voice = this.getVoice();
        u.rate = rate;
        u.lang = "en-US";
        speechSynthesis.speak(u);
        return;
      } catch (e) {
        console.error("Web Speech API error:", e);
      }
    }
    // Fallback: выводим текст на экран как запасной вариант
    const el = document.getElementById("hearPrompt");
    if (el) el.textContent = text || "Ошибка озвучки";
  },
  stopSpeech() {
    if (window.speechSynthesis) speechSynthesis.cancel();
  },
  speakPhoneme(p, rate = 1) {
    try {
      this.speak(p.sound, rate);
    } catch (e) {
      console.error("speakPhoneme error:", e);
      const el = document.getElementById("cardHint");
      if (el) el.textContent = "Ошибка озвучки";
    }
  },
  speakWord(word, rate = 1) {
    try {
      this.speak(word, rate);
    } catch (e) {
      console.error("speakWord error:", e);
      const el = document.getElementById("cardHint");
      if (el) el.textContent = "Ошибка озвучки";
    }
  },
  speakWordSlowly(word) {
    this.speak(word.split("").join(" "), 0.5);
  },

  // === Игровые режимы ===

  // --- Режим 2: Слух → Фоникс ---
  initHear() {
    this.hearScore = 0;
    this.hearTotal = 0;
    this.hearRound = 0;
    this.nextHearRound();
  },
  nextHearRound() {
    this.hearRound++;
    document.getElementById("hearScore").textContent = this.hearScore + "/" + this.hearTotal;
    if (this.hearRound > 10) {
      document.getElementById("hearPrompt").textContent = "Игра окончена! Счёт: " + this.hearScore + "/" + this.hearTotal;
      document.getElementById("hearOptions").innerHTML = "";
      document.getElementById("hearFeedback").textContent = "";
      document.getElementById("hearSpeak").style.display = "none";
      return;
    }
    document.getElementById("hearSpeak").style.display = "block";
    const all = getAllPhonics(true);
    if (all.length === 0) return;
    const weighted = all.sort((a, b) => this.getWeight(b.id) - this.getWeight(a.id));
    const target = weighted[Math.floor(Math.random() * Math.min(6, weighted.length))];
    const opts = [target];
    while (opts.length < 4) {
      const r = all[Math.floor(Math.random() * all.length)];
      if (!opts.find(o => o.id === r.id)) opts.push(r);
    }
    opts.sort(() => Math.random() - 0.5);
    this.hearTarget = target;
    this.hearOptions = opts;
    document.getElementById("hearPrompt").textContent = "Какой фоникс прозвучал?";
    document.getElementById("hearFeedback").textContent = "";
    document.getElementById("hearOptions").innerHTML = opts.map(o =>
      `<button class="option-btn" onclick="app.checkHear('${o.id}')">${o.sound}</button>`
    ).join("");
    this.speak(target.sound, 1);
    document.getElementById("hearSpeak").onclick = () => this.speak(target.sound, 1);
  },
  checkHear(id) {
    const correct = id === this.hearTarget.id;
    this.hearTotal++;
    if (correct) this.hearScore++;
    this.recordResult(this.hearTarget.id, correct);
    document.getElementById("hearFeedback").textContent = correct
      ? "✅ Верно!"
      : "❌ Неверно. Было: " + this.hearTarget.sound;
    document.querySelectorAll(".option-btn").forEach(b => {
      if (b.textContent === this.hearTarget.sound) b.classList.add("correct");
      else if (b.textContent === id) b.classList.add("wrong");
    });
    setTimeout(() => this.nextHearRound(), 1500);
  },

  // --- Режим 3: Конструктор слов (blending) ---
  initBlend() {
    this.blendScore = 0;
    this.blendTotal = 0;
    this.nextBlendRound();
  },
  nextBlendRound() {
    const words = getBlendWords(true);
    if (words.length === 0) {
      document.getElementById("blendWord").textContent = "Нет доступных слов";
      return;
    }
    const w = words[Math.floor(Math.random() * words.length)];
    this.blendTarget = w.word;
    this.blendPhonemes = w.word.split("");
    this.blendIndex = 0;
    document.getElementById("blendWord").textContent = "";
    document.getElementById("blendFeedback").textContent = "";
    document.getElementById("blendPhonemes").innerHTML = this.blendPhonemes.map((ch, i) =>
      `<span class="blending-phoneme" onclick="app.checkBlend('${ch}', this)">${ch}</span>`
    ).join("");
    this.speak(w.word, 0.8);
    setTimeout(() => this.speakWordSlowly(w.word), 800);
  },
  checkBlend(ch, el) {
    if (this.blendIndex >= this.blendPhonemes.length) return;
    const exp = this.blendPhonemes[this.blendIndex];
    if (ch === exp) {
      el.classList.add("done");
      this.blendIndex++;
      if (this.blendIndex === this.blendPhonemes.length) {
        this.blendTotal++;
        this.blendScore++;
        this.recordResult("blend", true);
        document.getElementById("blendFeedback").textContent = "✅ " + this.blendTarget;
        setTimeout(() => this.nextBlendRound(), 1500);
      }
    } else {
      el.classList.add("wrong");
      this.recordResult("blend", false);
      setTimeout(() => el.classList.remove("wrong"), 400);
    }
  },

  // --- Режим 4: Минимальные пары ---
  initPairs() {
    this.pairsScore = 0;
    this.pairsTotal = 0;
    this.nextPairsRound();
  },
  nextPairsRound() {
    document.getElementById("pairsScore").textContent = this.pairsScore + "/" + this.pairsTotal;
    const p = MINIMAL_PAIRS[Math.floor(Math.random() * MINIMAL_PAIRS.length)];
    const target = Math.random() < 0.5 ? p.a : p.b;
    this.pairsTarget = target;
    this.pairsPair = p;
    document.getElementById("pairsPrompt").textContent = "Какое слово прозвучало?";
    document.getElementById("pairsFeedback").textContent = "";
    document.getElementById("pairWordA").textContent = p.a + " (" + p.ruA + ")";
    document.getElementById("pairWordB").textContent = p.b + " (" + p.ruB + ")";
    document.getElementById("pairWordA").className = "pair-word";
    document.getElementById("pairWordB").className = "pair-word";
    document.getElementById("pairWordA").onclick = () => this.checkPairs(p.a);
    document.getElementById("pairWordB").onclick = () => this.checkPairs(p.b);
    document.getElementById("pairsSpeak").onclick = () => this.speak(target, 1);
    this.speak(target, 1);
  },
  checkPairs(word) {
    const correct = word === this.pairsTarget;
    this.pairsTotal++;
    if (correct) this.pairsScore++;
    document.getElementById("pairsScore").textContent = this.pairsScore + "/" + this.pairsTotal;
    document.getElementById("pairsFeedback").textContent = correct
      ? "✅ Верно!"
      : "❌ Неверно. Было: " + this.pairsTarget;
    document.getElementById("pairWordA").className = "pair-word " +
      (this.pairsPair.a === this.pairsTarget ? "correct" : this.pairsPair.a === word ? "wrong" : "");
    document.getElementById("pairWordB").className = "pair-word " +
      (this.pairsPair.b === this.pairsTarget ? "correct" : this.pairsPair.b === word ? "wrong" : "");
    setTimeout(() => this.nextPairsRound(), 1500);
  },

  // --- Режим 5: Марафон ошибок (SRS) ---
  initMarathon() {
    this.marathonScore = 0;
    this.marathonTotal = 0;
    this.updateMarathonStats();
    this.nextMarathonRound();
  },
  updateMarathonStats() {
    const hard = [...this.hardPhonics].length;
    const total = Object.keys(this.progress).length;
    document.getElementById("marathonStats").innerHTML =
      `<span class="stat-badge">Сложных: ${hard}</span><span class="stat-badge primary">Изучено: ${total}</span>`;
  },
  nextMarathonRound() {
    document.getElementById("marathonScore").textContent = this.marathonScore + "/" + this.marathonTotal;
    const hard = [...this.hardPhonics];
    const all = getAllPhonics(true);
    let target;
    if (hard.length > 0 && Math.random() < 0.7) {
      const pid = hard[Math.floor(Math.random() * hard.length)];
      const found = findPhonicsById(pid);
      target = found ? found.phonics : null;
    } else {
      target = all[Math.floor(Math.random() * all.length)];
    }
    if (!target) {
      document.getElementById("marathonPrompt").textContent = "Нет данных для тренировки";
      return;
    }
    this.marathonTarget = target;
    document.getElementById("marathonPrompt").textContent = "Какой фоникс прозвучал?";
    document.getElementById("marathonFeedback").textContent = "";
    const opts = [target];
    while (opts.length < 4) {
      const r = all[Math.floor(Math.random() * all.length)];
      if (!opts.find(o => o.id === r.id)) opts.push(r);
    }
    opts.sort(() => Math.random() - 0.5);
    document.getElementById("marathonOptions").innerHTML = opts.map(o =>
      `<button class="option-btn" onclick="app.checkMarathon('${o.id}')">${o.sound}</button>`
    ).join("");
    document.getElementById("marathonSpeak").onclick = () => this.speak(target.sound, 1);
    this.speak(target.sound, 1);
  },
  checkMarathon(id) {
    const correct = id === this.marathonTarget.id;
    this.marathonTotal++;
    if (correct) this.marathonScore++;
    this.recordResult(this.marathonTarget.id, correct);
    this.updateMarathonStats();
    document.getElementById("marathonFeedback").textContent = correct
      ? "✅ Верно!"
      : "❌ Неверно. Было: " + this.marathonTarget.sound;
    document.querySelectorAll("#marathonOptions .option-btn").forEach(b => {
      if (b.textContent === this.marathonTarget.sound) b.classList.add("correct");
      else if (b.textContent === id) b.classList.add("wrong");
    });
    setTimeout(() => this.nextMarathonRound(), 1500);
  },

  // --- Режим: Карточки ---
  initCards() {
    this.cardIndex = 0;
    this.allPhonicsForCards = getAllPhonics(true);
    this.showCard();
  },
  showCard() {
    if (!this.allPhonicsForCards || this.allPhonicsForCards.length === 0) {
      document.getElementById("cardsPhonics").textContent = "—";
      return;
    }
    const p = this.allPhonicsForCards[this.cardIndex % this.allPhonicsForCards.length];
    document.getElementById("cardsPhonics").textContent = p.sound.toUpperCase();
    document.getElementById("cardsIPA").textContent = p.ipa;
    document.getElementById("cardsHint").textContent = p.hint;
    document.getElementById("cardsArticulation").textContent = "Артикуляция: " + p.articulation;
    const examples = document.getElementById("cardsExamples");
    examples.innerHTML = p.words.map(w => {
      const chars = w.word.split("");
      const highlighted = chars.map((ch, i) =>
        w.highlight.includes(i) ? `<span class="phonics-mark">${ch}</span>` : ch
      ).join("");
      return `<div class="word-example" onclick="app.speakWord('${w.word}', 1)">
        <span class="example-word">${highlighted}</span>
        <span class="example-ru">· ${w.ru}</span>
      </div>`;
    }).join("");
    document.getElementById("cardsSpeakNormal").onclick = () => this.speakPhoneme(p, 1);
    document.getElementById("cardsSpeakSlow").onclick = () => this.speakPhoneme(p, 0.5);
    document.getElementById("cardsSpeakWord").onclick = () => this.speakWord(p.words[0].word, 1);
  },
  nextCard() {
    this.cardIndex++;
    this.showCard();
  },
  prevCard() {
    this.cardIndex = Math.max(0, this.cardIndex - 1);
    this.showCard();
  },
  markCardHard() {
    if (this.allPhonicsForCards && this.allPhonicsForCards.length > 0) {
      const p = this.allPhonicsForCards[this.cardIndex % this.allPhonicsForCards.length];
      this.hardPhonics.add(p.id);
      this.saveHardPhonics();
      this.updateMarathonStats();
      this.nextCard();
    }
  },

  // --- Режим: Смешанный ---
  initMix() {
    this.mixScore = 0;
    this.mixTotal = 0;
    this.nextMixRound();
  },
  nextMixRound() {
    document.getElementById("mixScore").textContent = this.mixScore + "/" + this.mixTotal;
    const maxStage = parseInt(document.getElementById("mixDifficulty").value, 10) || 7;
    let all = [];
    for (const stage of PHONICS_DATA) {
      const sn = parseInt(stage.id.replace("stage", ""), 10);
      if (sn <= maxStage && stage.unlocked) {
        for (const p of stage.phonics) all.push({ ...p, stageId: stage.id });
      }
    }
    if (all.length === 0) {
      document.getElementById("mixPrompt").textContent = "Нет доступных фониксов";
      return;
    }
    const hard = [...this.hardPhonics];
    let target;
    if (hard.length > 0 && Math.random() < 0.6) {
      const pid = hard[Math.floor(Math.random() * hard.length)];
      const found = findPhonicsById(pid);
      target = found ? found.phonics : all[Math.floor(Math.random() * all.length)];
    } else {
      target = all[Math.floor(Math.random() * all.length)];
    }
    this.mixTarget = target;
    document.getElementById("mixPrompt").textContent = "Какой фоникс прозвучал?";
    document.getElementById("mixFeedback").textContent = "";
    const opts = [target];
    while (opts.length < 4) {
      const r = all[Math.floor(Math.random() * all.length)];
      if (!opts.find(o => o.id === r.id)) opts.push(r);
    }
    opts.sort(() => Math.random() - 0.5);
    document.getElementById("mixOptions").innerHTML = opts.map(o =>
      `<button class="option-btn" onclick="app.checkMix('${o.id}')">${o.sound}</button>`
    ).join("");
    document.getElementById("mixSpeak").onclick = () => this.speak(target.sound, 1);
    this.speak(target.sound, 1);
  },
  checkMix(id) {
    const correct = id === this.mixTarget.id;
    this.mixTotal++;
    if (correct) this.mixScore++;
    this.recordResult(this.mixTarget.id, correct);
    document.getElementById("mixScore").textContent = this.mixScore + "/" + this.mixTotal;
    document.getElementById("mixFeedback").textContent = correct
      ? "✅ Верно!"
      : "❌ Неверно. Было: " + this.mixTarget.sound;
    document.querySelectorAll("#mixOptions .option-btn").forEach(b => {
      if (b.textContent === this.mixTarget.sound) b.classList.add("correct");
      else if (b.textContent === id) b.classList.add("wrong");
    });
    setTimeout(() => this.nextMixRound(), 1500);
  },

  // === Баннер установки PWA ===
  bindInstallBanner() {
    let deferredPrompt;
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      const b = document.getElementById("installBanner");
      if (b) b.classList.remove("hidden");
    });
    const btn = document.getElementById("installBtn");
    if (btn) {
      btn.addEventListener("click", async () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          await deferredPrompt.userChoice;
          document.getElementById("installBanner").classList.add("hidden");
          deferredPrompt = null;
        }
      });
    }
  },

  // === Запуск ===
  start() {
    this.init();
  }
};

document.addEventListener("DOMContentLoaded", () => app.start());