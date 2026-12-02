(() => {
  const GAMES = window.THAI_GAMES_DATA || [];
  const ART = window.GAME_SVG_ART || {};
  const SFX = window.GameSFX;
  const THAI_KEYS = ["ก", "ข", "ค", "ง"];
  const MECHANIC_LABELS = {
    balloons: "🎈 บอลลูนเลือกคำ",
    baskets: "🧺 แยกตะกร้า",
    memory: "🃏 จับคู่ไพ่ 3 มิติ",
    escape: "🚪 ไขประตูหนีห้อง",
    quizshow: "🎤 เกมโชว์แข่งเวลา",
    timeline: "⏳ ไทม์ไลน์เส้นเวลา"
  };

  const state = {
    mode: "solo", // "solo" | "teams"
    filterGroup: "all",
    filterGrade: "all",
    activeGame: null,
    items: [],
    qIndex: 0,
    scores: [0, 0],
    turn: 0,
    streak: 0,
    maxStreak: 0,
    correctCount: 0,
    totalCount: 0,
    timeLeft: 0,
    maxTime: 30,
    timerId: null,
    locked: false,
    // Game-specific state
    hearts: 3,
    doorMistake: false,
    lifelines: { fifty: true, plusTime: true },
    binChips: {},
    memoryCards: [],
    flippedIdx: [],
    matchedPairs: 0,
    memoryBusy: false
  };

  const el = {
    fx: document.getElementById("fx"),
    scrHome: document.getElementById("scrHome"),
    scrIntro: document.getElementById("scrIntro"),
    scrStage: document.getElementById("scrStage"),
    scrEnd: document.getElementById("scrEnd"),

    homeSoundBtn: document.getElementById("homeSoundBtn"),
    stageSoundBtn: document.getElementById("stageSoundBtn"),
    modeSoloBtn: document.getElementById("modeSoloBtn"),
    modeTeamsBtn: document.getElementById("modeTeamsBtn"),
    groupFilters: document.getElementById("groupFilters"),
    gradeFilters: document.getElementById("gradeFilters"),
    filterCount: document.getElementById("filterCount"),
    gameGrid: document.getElementById("gameGrid"),

    introArt: document.getElementById("introArt"),
    introGrade: document.getElementById("introGrade"),
    introTitle: document.getElementById("introTitle"),
    introSub: document.getElementById("introSub"),
    introMid: document.getElementById("introMid"),
    introEnd: document.getElementById("introEnd"),
    introRules: document.getElementById("introRules"),
    introModeSoloBtn: document.getElementById("introModeSoloBtn"),
    introModeTeamsBtn: document.getElementById("introModeTeamsBtn"),
    introPlayBtn: document.getElementById("introPlayBtn"),
    introBackBtn: document.getElementById("introBackBtn"),

    stageBackBtn: document.getElementById("stageBackBtn"),
    stageGrade: document.getElementById("stageGrade"),
    stageTitle: document.getElementById("stageTitle"),
    stageProgress: document.getElementById("stageProgress"),
    scoreHud: document.getElementById("scoreHud"),
    timerBar: document.getElementById("timerBar"),
    timerText: document.getElementById("timerText"),
    turnBanner: document.getElementById("turnBanner"),
    stageBody: document.getElementById("stageBody"),
    feedbackBar: document.getElementById("feedbackBar"),
    feedbackMsg: document.getElementById("feedbackMsg"),
    nextBtn: document.getElementById("nextBtn"),

    endTrophy: document.getElementById("endTrophy"),
    endStars: document.getElementById("endStars"),
    endHeadline: document.getElementById("endHeadline"),
    endSub: document.getElementById("endSub"),
    endScoreboard: document.getElementById("endScoreboard"),
    endStats: document.getElementById("endStats"),
    endReplayBtn: document.getElementById("endReplayBtn"),
    endHomeBtn: document.getElementById("endHomeBtn")
  };

  // === Helpers ===
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showScreen(target) {
    [el.scrHome, el.scrIntro, el.scrStage, el.scrEnd].forEach((scr) => {
      scr.classList.toggle("on", scr === target);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function clearTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function syncModeButtons() {
    const isSolo = state.mode === "solo";
    [el.modeSoloBtn, el.introModeSoloBtn].forEach((b) => b.classList.toggle("active", isSolo));
    [el.modeTeamsBtn, el.introModeTeamsBtn].forEach((b) => b.classList.toggle("active", !isSolo));
  }

  function syncSoundButtons() {
    const on = SFX.isEnabled();
    const label = on ? "🔔 เสียงเชียร์: เปิด" : "🔕 เสียงเชียร์: ปิด";
    [el.homeSoundBtn, el.stageSoundBtn].forEach((btn) => {
      btn.textContent = label;
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  function spawnScorePop(targetEl, text) {
    const rect = targetEl
      ? targetEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0 };
    const pop = document.createElement("div");
    pop.className = "pop";
    pop.textContent = text;
    pop.style.left = `${rect.left + rect.width / 2}px`;
    pop.style.top = `${Math.max(70, rect.top)}px`;
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 980);
  }

  function addScore(points, anchorEl) {
    const teamIdx = state.mode === "teams" ? state.turn : 0;
    state.scores[teamIdx] += points;
    renderScoreHud();
    spawnScorePop(anchorEl, `+${points}`);
  }

  function advanceTurn() {
    if (state.mode === "teams") {
      state.turn = state.turn === 0 ? 1 : 0;
    }
  }

  function updateTurnBanner() {
    if (state.mode !== "teams") {
      el.turnBanner.classList.add("hidden");
      return;
    }
    el.turnBanner.classList.remove("hidden", "turn-0", "turn-1");
    el.turnBanner.classList.add(`turn-${state.turn}`);
    el.turnBanner.textContent = state.turn === 0 ? "🔴 ตาของ ทีมแดง" : "🔵 ตาของ ทีมฟ้า";
  }

  function renderScoreHud() {
    if (state.mode === "solo") {
      el.scoreHud.innerHTML = `
        <div class="score-pill">⭐ คะแนน: <span>${state.scores[0]}</span></div>
        ${state.streak >= 2 ? `<div class="combo-pill">🔥 คอมโบ ${state.streak}</div>` : ""}
      `;
    } else {
      el.scoreHud.innerHTML = `
        <div class="score-pill team-red ${state.turn === 0 ? "active-turn" : ""}">🔴 ทีมแดง: ${state.scores[0]}</div>
        <div class="score-pill team-blue ${state.turn === 1 ? "active-turn" : ""}">🔵 ทีมฟ้า: ${state.scores[1]}</div>
        ${state.streak >= 2 ? `<div class="combo-pill">🔥 คอมโบ ${state.streak}</div>` : ""}
      `;
    }
  }

  function updateTimerUI() {
    const pct = state.maxTime > 0 ? Math.max(0, Math.min(100, (state.timeLeft / state.maxTime) * 100)) : 0;
    el.timerBar.style.width = `${pct}%`;
    el.timerBar.classList.toggle("low", state.timeLeft <= 7);
    el.timerText.textContent = `⏱ ${state.timeLeft} วินาที`;
  }

  function startTimer(seconds, onTimeout) {
    clearTimer();
    state.maxTime = seconds;
    state.timeLeft = seconds;
    updateTimerUI();
    state.timerId = setInterval(() => {
      state.timeLeft -= 1;
      updateTimerUI();
      if (state.timeLeft > 0 && state.timeLeft <= 5) {
        SFX.tick();
      }
      if (state.timeLeft <= 0) {
        clearTimer();
        onTimeout();
      }
    }, 1000);
  }

  function showFeedback(isOk, htmlText, nextLabel = "ไปต่อ ➜") {
    el.feedbackBar.classList.remove("hidden", "ok", "no");
    el.feedbackBar.classList.add(isOk ? "ok" : "no");
    el.feedbackMsg.innerHTML = htmlText;
    el.nextBtn.textContent = nextLabel;
  }

  function hideFeedback() {
    el.feedbackBar.classList.add("hidden");
  }

  // === Confetti Canvas ===
  const confetti = { particles: [], rafId: null };

  function resizeCanvas() {
    el.fx.width = window.innerWidth;
    el.fx.height = window.innerHeight;
  }

  function burstConfetti(targetEl, count = 42) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = targetEl
      ? targetEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ["#ffd23f", "#ff5d8f", "#1fcf96", "#38bdf8", "#ff8a3d", "#ffffff"];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 3 + Math.random() * 6.5;
      confetti.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: 6 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.25,
        life: 62 + Math.floor(Math.random() * 25)
      });
    }
    if (!confetti.rafId) tickConfetti();
  }

  function tickConfetti() {
    const ctx = el.fx.getContext("2d");
    ctx.clearRect(0, 0, el.fx.width, el.fx.height);
    confetti.particles = confetti.particles.filter((p) => p.life > 0);
    confetti.particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.rot += p.vr;
      p.life -= 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.min(1, p.life / 20);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    });
    if (confetti.particles.length > 0) {
      confetti.rafId = requestAnimationFrame(tickConfetti);
    } else {
      confetti.rafId = null;
      ctx.clearRect(0, 0, el.fx.width, el.fx.height);
    }
  }

  // === Home & Intro ===
  function syncFilterButtons() {
    if (el.groupFilters) {
      el.groupFilters.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.group === state.filterGroup);
      });
    }
    if (el.gradeFilters) {
      el.gradeFilters.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.grade === state.filterGrade);
      });
    }
  }

  function renderHome() {
    const filtered = GAMES.filter((g) => {
      const okGroup = state.filterGroup === "all" || g.group === state.filterGroup;
      const okGrade = state.filterGrade === "all" || g.grade === state.filterGrade;
      return okGroup && okGrade;
    });

    if (el.filterCount) {
      el.filterCount.textContent = `แสดง ${filtered.length} เกม`;
    }

    el.gameGrid.innerHTML = filtered.map((g) => {
      const cover = ART[g.coverSvg] || "";
      const isLit = g.strand === "วรรณคดี";
      const strandText = isLit ? "📖 วรรณคดี" : "📘 หลักภาษา";
      const mechanicText = MECHANIC_LABELS[g.type] || "🎮 เกม";
      return `
        <button type="button" class="game-card" data-game-id="${g.id}">
          <div class="gcard-cover accent-${g.accent}">
            <span class="gcard-grade">${g.grade}</span>
            <span class="gcard-strand ${isLit ? "strand-lit" : ""}">${strandText}</span>
            ${cover}
          </div>
          <div class="gcard-body">
            <span class="gcard-meta-row">${mechanicText}</span>
            <h2>${g.title}</h2>
            <p>${g.subtitle}</p>
            <span class="gcard-cta">
              <span>เข้าสู่ด่านเกม</span>
              <span>▶</span>
            </span>
          </div>
        </button>
      `;
    }).join("");

    el.gameGrid.querySelectorAll(".game-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        SFX.unlock();
        SFX.click();
        const found = GAMES.find((g) => g.id === btn.dataset.gameId);
        if (found) openIntro(found);
      });
    });
  }

  function openIntro(game) {
    state.activeGame = game;
    el.introArt.innerHTML = ART[game.coverSvg] || "";
    el.introGrade.textContent = game.grade;
    el.introTitle.textContent = game.title;
    el.introSub.textContent = game.subtitle;
    el.introMid.textContent = game.indicators.mid;
    el.introEnd.textContent = game.indicators.end;
    el.introRules.innerHTML = game.rules.map((r) => `<li>${r}</li>`).join("");
    syncModeButtons();
    showScreen(el.scrIntro);
  }

  // === Start / End Game ===
  function startGame(game) {
    clearTimer();
    state.activeGame = game;
    state.qIndex = 0;
    state.scores = [0, 0];
    state.turn = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.correctCount = 0;
    state.locked = false;
    state.hearts = 3;
    state.doorMistake = false;
    state.lifelines = { fifty: true, plusTime: true };
    state.binChips = {};
    state.flippedIdx = [];
    state.matchedPairs = 0;
    state.memoryBusy = false;

    if (game.type === "memory") {
      state.totalCount = game.pairs.length;
      const cards = [];
      const tagA = (game.pairLabels && game.pairLabels[0]) || "คำที่ 1";
      const tagB = (game.pairLabels && game.pairLabels[1]) || "คู่ที่ตรงกัน";
      game.pairs.forEach((p) => {
        cards.push({ pairId: p.id, kind: "common", tag: tagA, text: p.common, explain: p.explain, matched: false });
        cards.push({ pairId: p.id, kind: "royal", tag: tagB, text: p.royal, explain: p.explain, matched: false });
      });
      state.memoryCards = shuffle(cards);
    } else if (game.type === "escape") {
      state.items = game.doors.slice();
      state.totalCount = state.items.length;
    } else if (game.type === "quizshow") {
      state.items = shuffle(game.questions);
      state.totalCount = state.items.length;
    } else {
      state.items = shuffle(game.items);
      state.totalCount = state.items.length;
    }

    el.stageGrade.textContent = game.grade;
    el.stageTitle.textContent = game.title;
    el.nextBtn.classList.remove("hidden");
    hideFeedback();
    showScreen(el.scrStage);
    renderScoreHud();
    updateTurnBanner();

    if (game.type === "memory") {
      renderMemoryStage();
      startTimer(game.totalTime, () => {
        SFX.wrong();
        finishGame(true);
      });
    } else {
      renderQuestionStep();
    }
  }

  function renderQuestionStep() {
    const game = state.activeGame;
    state.locked = false;
    state.doorMistake = false;
    hideFeedback();
    renderScoreHud();
    updateTurnBanner();

    el.stageProgress.textContent =
      game.type === "escape"
        ? `ประตู ${state.qIndex + 1} / ${state.totalCount}`
        : `ข้อ ${state.qIndex + 1} / ${state.totalCount}`;

    if (game.type === "balloons") renderBalloons();
    else if (game.type === "baskets") renderBaskets();
    else if (game.type === "escape") renderEscape();
    else if (game.type === "quizshow") renderQuizShow();
    else if (game.type === "timeline") renderTimeline();

    startTimer(game.timePerQ, handleStepTimeout);
  }

  function handleStepTimeout() {
    if (state.locked) return;
    state.locked = true;
    state.streak = 0;
    SFX.wrong();

    const game = state.activeGame;
    const item = state.items[state.qIndex];

    if (game.type === "balloons") {
      el.stageBody.querySelectorAll(".bal").forEach((b, idx) => {
        b.disabled = true;
        if (idx === item.answer) b.classList.add("ok");
      });
      showFeedback(false, `⏰ หมดเวลาแล้ว! คำที่ถูกต้องคือ <strong>${item.choices[item.answer]}</strong> — ${item.explain}`);
    } else if (game.type === "baskets") {
      el.stageBody.querySelectorAll(".bin").forEach((b) => {
        b.disabled = true;
        if (b.dataset.bin === item.bin) b.classList.add("ok");
      });
      showFeedback(false, `⏰ หมดเวลา! ${item.explain}`);
    } else if (game.type === "escape") {
      state.hearts = Math.max(0, state.hearts - 1);
      el.stageBody.querySelectorAll(".opt").forEach((b, idx) => {
        b.disabled = true;
        if (idx === item.answer) b.classList.add("ok");
      });
      if (state.hearts <= 0) {
        showFeedback(false, `⏰ หมดเวลาและหัวใจหมดแล้ว! เฉลย: ${item.explain}`, "ดูสรุปผล ➜");
      } else {
        showFeedback(false, `⏰ หมดเวลา! เสียหัวใจ 1 ดวง — เฉลย: ${item.explain}`);
      }
    } else if (game.type === "quizshow") {
      el.stageBody.querySelectorAll(".tile").forEach((b, idx) => {
        b.disabled = true;
        if (idx === item.answer) b.classList.add("ok");
      });
      showFeedback(false, `⏰ หมดเวลา! เฉลย: <strong>${THAI_KEYS[item.answer]}. ${item.choices[item.answer]}</strong> — ${item.explain}`);
    } else if (game.type === "timeline") {
      el.stageBody.querySelectorAll(".era-bin").forEach((b) => {
        b.disabled = true;
        if (b.dataset.era === item.era) b.classList.add("ok");
      });
      showFeedback(false, `⏰ หมดเวลา! ${item.explain}`);
    }

    renderScoreHud();
  }

  function goNextStep() {
    SFX.click();
    if (state.activeGame.type === "escape" && state.hearts <= 0) {
      finishGame(false);
      return;
    }
    state.qIndex += 1;
    if (state.qIndex >= state.totalCount) {
      finishGame(false);
      return;
    }
    advanceTurn();
    renderQuestionStep();
  }

  function finishGame(timedOut) {
    clearTimer();
    const game = state.activeGame;
    el.endTrophy.innerHTML = ART.trophy || "🏆";

    const accuracy = state.totalCount > 0 ? Math.round((state.correctCount / state.totalCount) * 100) : 0;
    let stars = "★☆☆";
    let headline = "เก่งมาก พยายามต่อไปนะ!";
    if (accuracy >= 80 || (game.type === "memory" && state.matchedPairs === game.pairs.length)) {
      stars = "★★★";
      headline = "สุดยอดแชมป์ภาษาไทย!";
    } else if (accuracy >= 50) {
      stars = "★★☆";
      headline = "เยี่ยมมาก! อีกนิดเดียวก็เต็มร้อย";
    }

    if (game.type === "escape" && state.hearts <= 0) {
      stars = "★☆☆";
      headline = "หัวใจหมดก่อนออกห้อง! ลองแก้มือใหม่นะ";
    } else if (timedOut && game.type === "memory") {
      headline = "หมดเวลาแล้ว! มาดูผลคะแนนกัน";
    }

    if (state.mode === "teams") {
      if (state.scores[0] > state.scores[1]) headline = "🔴 ทีมแดง เป็นฝ่ายชนะ!";
      else if (state.scores[1] > state.scores[0]) headline = "🔵 ทีมฟ้า เป็นฝ่ายชนะ!";
      else headline = "🤝 เสมอกันอย่างสุดมันส์!";
    }

    el.endStars.textContent = stars;
    el.endHeadline.textContent = headline;
    el.endSub.textContent = `${game.grade} • ${game.title}`;

    if (state.mode === "solo") {
      el.endScoreboard.innerHTML = `
        <div class="end-score-box winner">
          <span>คะแนนรวมของคุณ</span>
          <strong>${state.scores[0]} คะแนน</strong>
        </div>
      `;
    } else {
      const redWin = state.scores[0] >= state.scores[1];
      const blueWin = state.scores[1] >= state.scores[0];
      el.endScoreboard.innerHTML = `
        <div class="end-score-box ${redWin ? "winner" : ""}">
          <span>🔴 ทีมแดง</span>
          <strong>${state.scores[0]}</strong>
        </div>
        <div class="end-score-box ${blueWin ? "winner" : ""}">
          <span>🔵 ทีมฟ้า</span>
          <strong>${state.scores[1]}</strong>
        </div>
      `;
    }

    const doneLabel = game.type === "memory"
      ? `จับคู่สำเร็จ ${state.matchedPairs} / ${game.pairs.length} คู่`
      : `ตอบถูก ${state.correctCount} / ${state.totalCount} ข้อ (${accuracy}%)`;

    el.endStats.innerHTML = `
      <span class="stat-chip">✅ ${doneLabel}</span>
      <span class="stat-chip">🔥 คอมโบสูงสุด ${state.maxStreak} ครั้ง</span>
    `;

    showScreen(el.scrEnd);
    if (stars.startsWith("★★")) {
      SFX.victory();
      burstConfetti(el.endTrophy, 70);
    }
  }

  // === GAME 1: BALLOONS ===
  function renderBalloons() {
    const item = state.items[state.qIndex];
    const visualBlock = item.svg
      ? (ART[item.svg] || "")
      : `<div class="clue-badge-box"><span>${item.clueLabel || "โจทย์คำ"}</span><strong>${item.clue || ""}</strong></div>`;
    el.stageBody.innerHTML = `
      <div class="g1-wrap">
        <div class="art-frame">
          ${visualBlock}
          <p class="art-prompt">${item.prompt}</p>
        </div>
        <div class="balloons">
          ${item.choices
            .map(
              (word, idx) => `
              <div class="bal-wrap">
                <button type="button" class="bal b${idx}" data-idx="${idx}">${word}</button>
                <div class="bal-string" aria-hidden="true"></div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    `;

    el.stageBody.querySelectorAll(".bal").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.locked) return;
        state.locked = true;
        clearTimer();

        const pick = Number(btn.dataset.idx);
        const isRight = pick === item.answer;

        el.stageBody.querySelectorAll(".bal").forEach((b, idx) => {
          b.disabled = true;
          if (idx === item.answer) b.classList.add("ok");
        });

        if (isRight) {
          state.correctCount += 1;
          state.streak += 1;
          state.maxStreak = Math.max(state.maxStreak, state.streak);
          SFX.correct();
          addScore(10, btn);
          burstConfetti(btn, 40);
          showFeedback(true, `🎉 ${item.explain}`);
        } else {
          state.streak = 0;
          btn.classList.add("no", "shake");
          SFX.wrong();
          renderScoreHud();
          showFeedback(false, `💡 ยังไม่ถูกนะ คำที่ถูกต้องคือ <strong>${item.choices[item.answer]}</strong> — ${item.explain}`);
        }
      });
    });
  }

  // === GAME 2: BASKETS ===
  function renderBaskets() {
    const game = state.activeGame;
    const item = state.items[state.qIndex];

    el.stageBody.innerHTML = `
      <div class="g2-wrap">
        <div class="word-stage-card">
          <span class="word-stage-label">คลิกเลือกตะกร้าที่ตรงกับคำนี้</span>
          <span class="word-stage-text">${item.word}</span>
        </div>
        <div class="bins ${game.bins.length === 3 ? "bins-3" : ""}">
          ${game.bins
            .map((bin) => {
              const chips = (state.binChips[bin.id] || []).map((w) => `<span class="chip">${w}</span>`).join("");
              return `
                <button type="button" class="bin ${bin.color}" data-bin="${bin.id}">
                  <div class="bin-rim">
                    <strong>${bin.label}</strong>
                    <span>${bin.sub}</span>
                  </div>
                  <div class="bin-chips">${chips}</div>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    el.stageBody.querySelectorAll(".bin").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.locked) return;
        state.locked = true;
        clearTimer();

        const pickBin = btn.dataset.bin;
        const isRight = pickBin === item.bin;

        el.stageBody.querySelectorAll(".bin").forEach((b) => {
          b.disabled = true;
          if (b.dataset.bin === item.bin) b.classList.add("ok");
        });

        if (!state.binChips[item.bin]) state.binChips[item.bin] = [];
        state.binChips[item.bin].push(item.word);
        const targetChipsEl = el.stageBody.querySelector(`.bin[data-bin="${item.bin}"] .bin-chips`);
        if (targetChipsEl) {
          targetChipsEl.insertAdjacentHTML("beforeend", `<span class="chip">${item.word}</span>`);
        }

        if (isRight) {
          state.correctCount += 1;
          state.streak += 1;
          state.maxStreak = Math.max(state.maxStreak, state.streak);
          const bonus = state.streak >= 3 ? 5 : 0;
          if (bonus > 0) SFX.streak();
          else SFX.correct();
          addScore(10 + bonus, btn);
          burstConfetti(btn, 36);
          showFeedback(
            true,
            `🎉 ${item.explain}${bonus ? ` <strong>(โบนัสคอมโบ +${bonus}!)</strong>` : ""}`
          );
        } else {
          state.streak = 0;
          btn.classList.add("shake");
          SFX.wrong();
          renderScoreHud();
          showFeedback(false, `💡 ตะกร้าที่ถูกอยู่ในกรอบสีทอง — ${item.explain}`);
        }
      });
    });
  }

  // === GAME 3: MEMORY ===
  function renderMemoryStage() {
    const game = state.activeGame;
    el.stageProgress.textContent = `จับคู่ได้ ${state.matchedPairs} / ${game.pairs.length} คู่`;

    el.stageBody.innerHTML = `
      <div class="mem">
        ${state.memoryCards
          .map(
            (card, idx) => `
            <button type="button" class="mem-card ${card.matched ? "matched" : ""}" data-idx="${idx}" ${card.matched ? "disabled" : ""}>
              <div class="mem-inner">
                <div class="mem-face mem-back">
                  <span class="mem-back-icon">${game.cardIcon || "👑"}</span>
                  <small>เปิดไพ่</small>
                </div>
                <div class="mem-face mem-front">
                  <span class="mem-tag ${card.kind}">${card.tag}</span>
                  <span class="mem-word">${card.text}</span>
                </div>
              </div>
            </button>
          `
          )
          .join("")}
      </div>
    `;

    el.stageBody.querySelectorAll(".mem-card").forEach((btn) => {
      btn.addEventListener("click", () => handleMemoryPick(Number(btn.dataset.idx), btn));
    });
  }

  function handleMemoryPick(idx, btn) {
    if (state.memoryBusy) return;
    const card = state.memoryCards[idx];
    if (!card || card.matched || state.flippedIdx.includes(idx)) return;

    SFX.flip();
    btn.classList.add("flipped");
    state.flippedIdx.push(idx);

    if (state.flippedIdx.length < 2) return;

    state.memoryBusy = true;
    const [firstIdx, secondIdx] = state.flippedIdx;
    const firstCard = state.memoryCards[firstIdx];
    const secondCard = state.memoryCards[secondIdx];
    const firstEl = el.stageBody.querySelector(`.mem-card[data-idx="${firstIdx}"]`);
    const secondEl = el.stageBody.querySelector(`.mem-card[data-idx="${secondIdx}"]`);

    if (firstCard.pairId === secondCard.pairId) {
      firstCard.matched = true;
      secondCard.matched = true;
      state.matchedPairs += 1;
      state.correctCount += 1;
      state.streak += 1;
      state.maxStreak = Math.max(state.maxStreak, state.streak);

      firstEl.classList.add("matched");
      secondEl.classList.add("matched");
      firstEl.disabled = true;
      secondEl.disabled = true;

      SFX.correct();
      addScore(10, secondEl);
      burstConfetti(secondEl, 34);

      el.stageProgress.textContent = `จับคู่ได้ ${state.matchedPairs} / ${state.activeGame.pairs.length} คู่`;
      el.feedbackBar.classList.remove("hidden", "ok", "no");
      el.feedbackBar.classList.add("ok");
      el.feedbackMsg.innerHTML = `👑 จับคู่สำเร็จ! ${firstCard.explain}`;
      el.nextBtn.classList.add("hidden");

      state.flippedIdx = [];
      state.memoryBusy = false;

      if (state.matchedPairs >= state.activeGame.pairs.length) {
        clearTimer();
        setTimeout(() => {
          el.nextBtn.classList.remove("hidden");
          finishGame(false);
        }, 700);
      }
    } else {
      state.streak = 0;
      SFX.wrong();
      renderScoreHud();
      el.feedbackBar.classList.remove("hidden", "ok", "no");
      el.feedbackBar.classList.add("no");
      el.feedbackMsg.textContent = "ยังไม่ตรงคู่ ลองจำตำแหน่งไพ่ไว้ให้ดีนะ!";
      el.nextBtn.classList.add("hidden");

      setTimeout(() => {
        firstEl.classList.remove("flipped");
        secondEl.classList.remove("flipped");
        state.flippedIdx = [];
        state.memoryBusy = false;
        advanceTurn();
        renderScoreHud();
        updateTurnBanner();
      }, 850);
    }
  }

  // === GAME 4: ESCAPE ROOM ===
  function renderHeartsText() {
    return "❤".repeat(state.hearts) + "♡".repeat(Math.max(0, 3 - state.hearts));
  }

  function renderEscape() {
    const door = state.items[state.qIndex];
    el.stageBody.innerHTML = `
      <div class="esc">
        <div class="door-panel">
          <div id="doorSvgWrap" class="door-svg-wrap">${ART.door_locked || ""}</div>
          <div id="heartsDisplay" class="hearts-row" aria-label="หัวใจคงเหลือ">${renderHeartsText()}</div>
          <p id="doorRewardNote" class="door-reward-note">รางวัลประตูนี้: 20 คะแนน</p>
        </div>
        <div>
          <h3 class="esc-title">🔑 ${door.title}</h3>
          <p class="esc-prompt">${door.prompt}</p>
          ${door.verse ? `<blockquote class="esc-verse">${door.verse}</blockquote>` : ""}
          <div class="keys">
            ${door.choices
              .map(
                (choice, idx) => `
                <button type="button" class="opt" data-idx="${idx}">
                  <span class="opt-badge">${THAI_KEYS[idx]}</span>
                  <span>${choice}</span>
                </button>
              `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    el.stageBody.querySelectorAll(".opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.locked) return;
        const pick = Number(btn.dataset.idx);

        if (pick === door.answer) {
          state.locked = true;
          clearTimer();
          state.correctCount += 1;
          state.streak += 1;
          state.maxStreak = Math.max(state.maxStreak, state.streak);

          el.stageBody.querySelectorAll(".opt").forEach((b) => (b.disabled = true));
          btn.classList.add("ok");
          const doorSvgWrap = document.getElementById("doorSvgWrap");
          if (doorSvgWrap) doorSvgWrap.innerHTML = ART.door_unlocked || "";

          const pts = state.doorMistake ? 10 : 20;
          SFX.unlockDoor();
          addScore(pts, btn);
          burstConfetti(doorSvgWrap || btn, 46);
          const nextLbl = state.qIndex + 1 >= state.totalCount ? "ดูสรุปผล ➜" : "ไปประตูถัดไป ➜";
          showFeedback(true, `🔓 ไขกุญแจสำเร็จ! ${door.explain}`, nextLbl);
        } else {
          state.streak = 0;
          state.doorMistake = true;
          state.hearts = Math.max(0, state.hearts - 1);
          btn.disabled = true;
          btn.classList.add("no", "shake");
          SFX.wrong();

          const heartsEl = document.getElementById("heartsDisplay");
          if (heartsEl) heartsEl.textContent = renderHeartsText();
          const rewardEl = document.getElementById("doorRewardNote");
          if (rewardEl) rewardEl.textContent = "รางวัลประตูนี้: 10 คะแนน (หลังตอบผิด)";

          if (state.hearts <= 0) {
            state.locked = true;
            clearTimer();
            el.stageBody.querySelectorAll(".opt").forEach((b, idx) => {
              b.disabled = true;
              if (idx === door.answer) b.classList.add("ok");
            });
            showFeedback(false, `💔 หัวใจหมดแล้ว! เฉลย: ${door.explain}`, "ดูสรุปผล ➜");
          } else {
            advanceTurn();
            renderScoreHud();
            updateTurnBanner();
          }
        }
      });
    });
  }

  // === GAME 5: QUIZ SHOW ===
  function renderQuizShow() {
    const q = state.items[state.qIndex];
    el.stageBody.innerHTML = `
      <div class="sbox">
        <div class="lifelines">
          <button type="button" id="lifeFiftyBtn" class="life-btn" ${state.lifelines.fifty ? "" : "disabled"}>
            ✂ ตัดตัวเลือก 50:50
          </button>
          <button type="button" id="lifeTimeBtn" class="life-btn" ${state.lifelines.plusTime ? "" : "disabled"}>
            ⏰ เพิ่มเวลา +15 วิ
          </button>
        </div>
        <p class="sbox-q">${q.prompt}</p>
      </div>
      <div class="tiles">
        ${q.choices
          .map(
            (choice, idx) => `
            <button type="button" class="tile t${idx}" data-idx="${idx}">
              <span class="tile-letter">${THAI_KEYS[idx]}</span>
              <span>${choice}</span>
            </button>
          `
          )
          .join("")}
      </div>
    `;

    const fiftyBtn = document.getElementById("lifeFiftyBtn");
    const timeBtn = document.getElementById("lifeTimeBtn");

    if (fiftyBtn) {
      fiftyBtn.addEventListener("click", () => {
        if (state.locked || !state.lifelines.fifty) return;
        state.lifelines.fifty = false;
        fiftyBtn.disabled = true;
        SFX.lifeline();

        const wrongIndices = shuffle([0, 1, 2, 3].filter((i) => i !== q.answer)).slice(0, 2);
        wrongIndices.forEach((idx) => {
          const tile = el.stageBody.querySelector(`.tile[data-idx="${idx}"]`);
          if (tile) {
            tile.disabled = true;
            tile.classList.add("eliminated");
          }
        });
      });
    }

    if (timeBtn) {
      timeBtn.addEventListener("click", () => {
        if (state.locked || !state.lifelines.plusTime) return;
        state.lifelines.plusTime = false;
        timeBtn.disabled = true;
        SFX.lifeline();
        state.timeLeft += 15;
        state.maxTime = Math.max(state.maxTime, state.timeLeft);
        updateTimerUI();
      });
    }

    el.stageBody.querySelectorAll(".tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.locked) return;
        state.locked = true;
        clearTimer();

        if (fiftyBtn) fiftyBtn.disabled = true;
        if (timeBtn) timeBtn.disabled = true;

        const pick = Number(btn.dataset.idx);
        const isRight = pick === q.answer;

        el.stageBody.querySelectorAll(".tile").forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.answer) b.classList.add("ok");
        });

        if (isRight) {
          state.correctCount += 1;
          state.streak += 1;
          state.maxStreak = Math.max(state.maxStreak, state.streak);

          const speedBonus = Math.ceil(state.timeLeft / 4);
          const mult = state.streak >= 3 ? 2 : 1;
          const totalPts = (10 + speedBonus) * mult;

          if (mult > 1) SFX.streak();
          else SFX.correct();

          addScore(totalPts, btn);
          burstConfetti(btn, 44);
          showFeedback(
            true,
            `🎉 ถูกต้อง! (+10 พื้นฐาน +${speedBonus} ความเร็ว${mult > 1 ? " ×2 คอมโบ!" : ""}) — ${q.explain}`
          );
        } else {
          state.streak = 0;
          btn.classList.add("no", "shake");
          SFX.wrong();
          renderScoreHud();
          showFeedback(false, `💡 เฉลย: <strong>${THAI_KEYS[q.answer]}. ${q.choices[q.answer]}</strong> — ${q.explain}`);
        }
      });
    });
  }

  // === GAME 6: TIMELINE ===
  function renderTimeline() {
    const game = state.activeGame;
    const item = state.items[state.qIndex];

    el.stageBody.innerHTML = `
      <div class="g6-wrap">
        <div class="lit-card">
          <small>วางวรรณคดีเรื่องนี้ลงในยุคสมัยใด?</small>
          <strong>${item.title}</strong>
        </div>
        <div class="tl">
          ${game.eras
            .map((era) => {
              const chips = (state.binChips[era.id] || []).map((t) => `<span class="chip">${t}</span>`).join("");
              return `
                <button type="button" class="era-bin ${era.color}" data-era="${era.id}">
                  <strong>${era.name}</strong>
                  <small>${era.years}</small>
                  <div class="bin-chips">${chips}</div>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    el.stageBody.querySelectorAll(".era-bin").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.locked) return;
        state.locked = true;
        clearTimer();

        const pickEra = btn.dataset.era;
        const isRight = pickEra === item.era;

        el.stageBody.querySelectorAll(".era-bin").forEach((b) => {
          b.disabled = true;
          if (b.dataset.era === item.era) b.classList.add("ok");
        });

        if (!state.binChips[item.era]) state.binChips[item.era] = [];
        state.binChips[item.era].push(item.title);
        const targetChips = el.stageBody.querySelector(`.era-bin[data-era="${item.era}"] .bin-chips`);
        if (targetChips) {
          targetChips.insertAdjacentHTML("beforeend", `<span class="chip">${item.title}</span>`);
        }

        if (isRight) {
          state.correctCount += 1;
          state.streak += 1;
          state.maxStreak = Math.max(state.maxStreak, state.streak);
          const bonus = state.streak >= 3 ? 5 : 0;
          if (bonus > 0) SFX.streak();
          else SFX.correct();
          addScore(10 + bonus, btn);
          burstConfetti(btn, 40);
          showFeedback(
            true,
            `🎉 สุดยอด! ${item.explain}${bonus ? ` <strong>(โบนัสคอมโบ +${bonus}!)</strong>` : ""}`
          );
        } else {
          state.streak = 0;
          btn.classList.add("shake");
          SFX.wrong();
          renderScoreHud();
          showFeedback(false, `💡 ยุคที่ถูกต้องอยู่ในกรอบสีทอง — ${item.explain}`);
        }
      });
    });
  }

  // === Event Binding ===
  function bindEvents() {
    if (el.groupFilters) {
      el.groupFilters.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          SFX.click();
          state.filterGroup = btn.dataset.group;
          state.filterGrade = "all";
          syncFilterButtons();
          renderHome();
        });
      });
    }

    if (el.gradeFilters) {
      el.gradeFilters.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          SFX.click();
          state.filterGrade = btn.dataset.grade;
          state.filterGroup = "all";
          syncFilterButtons();
          renderHome();
        });
      });
    }

    [el.modeSoloBtn, el.modeTeamsBtn, el.introModeSoloBtn, el.introModeTeamsBtn].forEach((btn) => {
      btn.addEventListener("click", () => {
        SFX.unlock();
        SFX.click();
        state.mode = btn.dataset.mode;
        syncModeButtons();
      });
    });

    [el.homeSoundBtn, el.stageSoundBtn].forEach((btn) => {
      btn.addEventListener("click", () => {
        SFX.setEnabled(!SFX.isEnabled());
        if (SFX.isEnabled()) SFX.click();
        syncSoundButtons();
      });
    });

    el.introPlayBtn.addEventListener("click", () => {
      SFX.unlock();
      SFX.click();
      if (state.activeGame) startGame(state.activeGame);
    });

    el.introBackBtn.addEventListener("click", () => {
      SFX.click();
      showScreen(el.scrHome);
    });

    el.stageBackBtn.addEventListener("click", () => {
      SFX.click();
      clearTimer();
      el.nextBtn.classList.remove("hidden");
      showScreen(el.scrHome);
    });

    el.nextBtn.addEventListener("click", goNextStep);

    el.endReplayBtn.addEventListener("click", () => {
      SFX.click();
      el.nextBtn.classList.remove("hidden");
      if (state.activeGame) startGame(state.activeGame);
    });

    el.endHomeBtn.addEventListener("click", () => {
      SFX.click();
      el.nextBtn.classList.remove("hidden");
      showScreen(el.scrHome);
    });

    document.addEventListener("keydown", (e) => {
      if (
        (e.key === "Enter" || e.key === " ") &&
        el.scrStage.classList.contains("on") &&
        !el.feedbackBar.classList.contains("hidden") &&
        !el.nextBtn.classList.contains("hidden") &&
        document.activeElement === document.body
      ) {
        e.preventDefault();
        goNextStep();
      }
    });

    window.addEventListener("resize", resizeCanvas);
  }

  // === Init ===
  resizeCanvas();
  syncSoundButtons();
  syncModeButtons();
  renderHome();
  bindEvents();
})();
