(() => {
  const DATA = window.LIT_DATA;
  const STORAGE_KEY = "benjawan_lit_m1m3_v2";

  const defaultProgress = {
    studentName: "นักเรียนคนเก่ง",
    studentGrade: "ม.1",
    avatar: "🦉",
    soundEnabled: true,
    stars: 0,
    quizBest: 0,
    matchCleared: 0,
    timelineCleared: [],
    detectiveCleared: 0,
    learnedVocabIds: []
  };

  let progress = loadProgress();

  const viewState = {
    route: "home", // home | lessons | detail | games | certificate
    lessonsGrade: "all",
    lessonsSearch: "",
    detailTopicId: null,
    erawanStep: 0,
    routeRegionIdx: 0,
    gameGrade: "all",
    activeGame: null, // null | quiz | vocab | timeline | detective
    slides: { open: false, topicId: null, index: 0, fontScale: 100, showAnswer: false },
    video: { topicId: null, sceneIdx: 0, playing: false, voiceOn: true }
  };

  const gameState = {
    quiz: null,
    vocab: null,
    timeline: null,
    detective: null
  };

  let audioCtx = null;
  let videoTimer = null;

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("benjawan_lit_m1m3_v1");
      if (!raw) return { ...defaultProgress };
      const parsed = JSON.parse(raw);
      return {
        ...defaultProgress,
        ...parsed,
        timelineCleared: Array.isArray(parsed.timelineCleared) ? parsed.timelineCleared : [],
        learnedVocabIds: Array.isArray(parsed.learnedVocabIds) ? parsed.learnedVocabIds : []
      };
    } catch {
      return { ...defaultProgress };
    }
  }

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    syncHeader();
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function gradeLabel(g) {
    if (g === "m1") return "ม.1";
    if (g === "m2") return "ม.2";
    if (g === "m3") return "ม.3";
    return "ม.1–ม.3";
  }

  function playTone(freq, duration = 0.12, type = "sine", delay = 0) {
    if (!progress.soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      const start = audioCtx.currentTime + delay;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    } catch {
      // Ignore audio errors
    }
  }

  function sfxClick() { playTone(540, 0.06, "triangle"); }
  function sfxGood() {
    playTone(523.25, 0.1, "sine", 0);
    playTone(659.25, 0.12, "sine", 0.07);
    playTone(783.99, 0.16, "sine", 0.14);
  }
  function sfxBad() {
    playTone(260, 0.14, "sawtooth", 0);
    playTone(195, 0.18, "sawtooth", 0.1);
  }
  function sfxCelebrate() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => playTone(f, 0.18, "triangle", idx * 0.08));
    spawnConfetti();
  }

  function spawnConfetti() {
    const icons = ["⭐", "✨", "🎉", "🌸", "🏆", "💫"];
    for (let i = 0; i < 18; i++) {
      const el = document.createElement("span");
      el.className = "confetti-piece";
      el.textContent = icons[i % icons.length];
      el.style.left = `${10 + Math.random() * 80}vw`;
      el.style.top = `${10 + Math.random() * 45}vh`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1250);
    }
  }

  function speakThai(text, onEnd) {
    if (!("speechSynthesis" in window)) {
      if (onEnd) onEnd();
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "th-TH";
      utter.rate = 0.96;
      const voices = window.speechSynthesis.getVoices();
      const thVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("th"));
      if (thVoice) utter.voice = thVoice;
      if (onEnd) utter.onend = onEnd;
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      if (onEnd) onEnd();
      return false;
    }
  }

  function stopSpeech() {
    try {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }

  // ===== Animated Story Video Theater Engine =====
  function buildVideoScenes(topic) {
    const scenes = [
      {
        title: `บทนำ: ${topic.title}`,
        text: `${topic.title} ประพันธ์โดย ${topic.author} — ${topic.background}`
      },
      ...topic.storySteps.map((step, i) => ({
        title: `ลำดับเหตุการณ์ที่ ${i + 1}`,
        text: step.replace(/^\d+\.\s*/, "")
      })),
      {
        title: "ข้อคิดและคุณค่าสำคัญ",
        text: `${topic.keyQuotes[0] ? `วรรคเด่น: “${topic.keyQuotes[0].quote}” — ` : ""}${topic.values.moral}`
      }
    ];
    return scenes;
  }

  function stopVideoPlayback() {
    viewState.video.playing = false;
    if (videoTimer) {
      clearTimeout(videoTimer);
      videoTimer = null;
    }
    stopSpeech();
  }

  function playCurrentVideoScene() {
    if (videoTimer) {
      clearTimeout(videoTimer);
      videoTimer = null;
    }
    const topic = DATA.TOPICS.find((t) => t.id === viewState.video.topicId);
    if (!topic || !viewState.video.playing) return;
    const scenes = buildVideoScenes(topic);
    const cur = scenes[viewState.video.sceneIdx];

    const advance = () => {
      if (!viewState.video.playing || viewState.route !== "detail") return;
      if (viewState.video.sceneIdx + 1 < scenes.length) {
        viewState.video.sceneIdx += 1;
        updateVideoDomOnly(topic, scenes);
        playCurrentVideoScene();
      } else {
        viewState.video.playing = false;
        updateVideoDomOnly(topic, scenes);
      }
    };

    if (viewState.video.voiceOn && "speechSynthesis" in window) {
      let advanced = false;
      const safeAdvance = () => {
        if (advanced) return;
        advanced = true;
        advance();
      };
      speakThai(`${cur.title}. ${cur.text}`, () => {
        videoTimer = setTimeout(safeAdvance, 900);
      });
      videoTimer = setTimeout(safeAdvance, 14000);
    } else {
      videoTimer = setTimeout(advance, 5500);
    }
  }

  function updateVideoDomOnly(topic, scenes) {
    const screen = document.getElementById("videoScreen");
    const badge = document.getElementById("videoSceneBadge");
    const titleEl = document.getElementById("videoSubTitle");
    const textEl = document.getElementById("videoSubText");
    const progEl = document.getElementById("videoProgFill");
    const playBtn = document.getElementById("videoPlayBtn");
    if (!screen || !badge || !titleEl || !textEl || !progEl || !playBtn) return;

    const idx = viewState.video.sceneIdx;
    const cur = scenes[idx];
    screen.classList.toggle("playing", viewState.video.playing);
    badge.textContent = `🎬 ฉากที่ ${idx + 1} / ${scenes.length}`;
    titleEl.textContent = cur.title;
    textEl.textContent = cur.text;
    progEl.style.width = `${Math.round(((idx + 1) / scenes.length) * 100)}%`;
    playBtn.textContent = viewState.video.playing ? "⏸️ หยุดชั่วคราว" : "▶️ เล่นวิดีโอสรุป";
  }

  function getRankTitle(stars) {
    if (stars >= 60) return "ปราชญ์วรรณคดีไทย 👑";
    if (stars >= 35) return "จอมยุทธ์อักษร ⚔️";
    if (stars >= 15) return "ยุวชนวรรณคดี 📚";
    return "นักอ่านฝึกหัด 🌱";
  }

  function syncHeader() {
    document.getElementById("headerStars").textContent = progress.stars;
    document.getElementById("headerAvatar").textContent = progress.avatar;
    document.getElementById("headerStudentName").textContent = progress.studentName;
    document.getElementById("soundBtn").innerHTML = progress.soundEnabled ? "🔊 <span>เสียง</span>" : "🔇 <span>ปิดเสียง</span>";

    const routeForNav = viewState.route === "detail" ? "lessons" : viewState.route;
    document.querySelectorAll("[data-route]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.route === routeForNav);
    });
  }

  function navigate(route, opts = {}) {
    sfxClick();
    stopVideoPlayback();
    viewState.route = route;
    if (opts.lessonsGrade) viewState.lessonsGrade = opts.lessonsGrade;
    if (opts.gameGrade) viewState.gameGrade = opts.gameGrade;
    if (opts.detailTopicId) {
      viewState.detailTopicId = opts.detailTopicId;
      viewState.erawanStep = 0;
      viewState.routeRegionIdx = 0;
      viewState.video.topicId = opts.detailTopicId;
      viewState.video.sceneIdx = 0;
      viewState.video.playing = Boolean(opts.autoPlayVideo);
    }
    if (opts.activeGame !== undefined) viewState.activeGame = opts.activeGame;
    syncHeader();
    render();

    if (route === "detail" && opts.autoPlayVideo) {
      setTimeout(() => {
        const theater = document.getElementById("videoTheater");
        if (theater) theater.scrollIntoView({ behavior: "smooth", block: "center" });
        playCurrentVideoScene();
      }, 180);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // ===== Artwork Lightbox Modal =====
  function openArtModal(src, title, caption) {
    sfxClick();
    document.getElementById("artModalImg").src = src;
    document.getElementById("artModalTitle").textContent = title || "ภาพประกอบวรรณคดี";
    document.getElementById("artModalCaption").textContent = caption || "";
    document.getElementById("artModal").classList.remove("hidden");
  }

  function closeArtModal() {
    document.getElementById("artModal").classList.add("hidden");
  }

  // ===== Classroom Interactive Slide Presenter =====
  function openSlides(topicId) {
    sfxClick();
    stopVideoPlayback();
    viewState.slides = { open: true, topicId, index: 0, fontScale: 100, showAnswer: false };
    renderSlideModal();
  }

  function buildTopicSlides(t) {
    return [
      {
        tag: `สไลด์ 1/5 • ข้อมูลพื้นฐาน (${gradeLabel(t.grade)})`,
        title: `${t.icon} ${t.title}`,
        html: `
          <div class="slide-cover-grid">
            <div class="slide-cover-art">
              <img src="${escapeHtml(t.artwork)}" alt="${escapeHtml(t.title)}" />
            </div>
            <div>
              <p style="font-size:1.05em; color:#475569; margin:0 0 10px;">${escapeHtml(t.subtitle)}</p>
              <div class="box-card" style="padding:12px; box-shadow:none; background:#f8fafc; margin-bottom:8px;">
                <strong style="color:#1e527c;">✍️ ผู้แต่ง:</strong> ${escapeHtml(t.author)}<br/>
                <strong style="color:#1e527c;">⏳ สมัย:</strong> ${escapeHtml(t.era)}<br/>
                <strong style="color:#1e527c;">📜 คำประพันธ์:</strong> ${escapeHtml(t.verseForm)}
              </div>
              <div class="box-card" style="padding:12px; box-shadow:none; background:#fffbeb; border-color:#f59e0b; font-size:0.94em;">
                <strong>ความเป็นมา:</strong> ${escapeHtml(t.background)}
              </div>
            </div>
          </div>
        `
      },
      {
        tag: `สไลด์ 2/5 • ลำดับเนื้อเรื่องสำคัญ`,
        title: `🧭 แผนผังเรื่อง: ${t.title}`,
        html: `
          <p style="margin:0 0 12px;">${escapeHtml(t.summary)}</p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:10px;">
            ${t.storySteps
              .map(
                (s, i) => `
              <div style="background:#f8fafc; border:1.5px solid #cbd5e1; border-left:5px solid #1e527c; border-radius:12px; padding:10px 12px;">
                <strong>ขั้นที่ ${i + 1}:</strong> ${escapeHtml(s.replace(/^\d+\.\s*/, ""))}
              </div>`
              )
              .join("")}
          </div>
        `
      },
      {
        tag: `สไลด์ 3/5 • ตัวละครและบทเด่น`,
        title: `👥 ตัวละคร & วรรคทองชวนจำ`,
        html: `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; margin-bottom:14px;">
            ${t.characters
              .map(
                (c) => `
              <div style="background:#f0f9ff; border:1.5px solid #93c5fd; border-radius:14px; padding:10px 12px;">
                <strong style="color:#143857;">${escapeHtml(c.name)}</strong> (${escapeHtml(c.role)})
                <div style="font-size:0.9em; color:#334155; margin-top:4px;">${escapeHtml(c.trait)}</div>
              </div>`
              )
              .join("")}
          </div>
          ${t.keyQuotes
            .slice(0, 2)
            .map(
              (q) => `
            <div class="quote-card" style="margin-bottom:8px;">
              <div class="quote-text">“${escapeHtml(q.quote)}”</div>
              <div style="font-size:0.92em;"><strong>ถอดความ:</strong> ${escapeHtml(q.meaning)}</div>
            </div>`
            )
            .join("")}
        `
      },
      {
        tag: `สไลด์ 4/5 • ประเมินคุณค่า & ออกสอบบ่อย`,
        title: `💎 คุณค่า 4 ด้าน และจุดเน้นเตรียมสอบ`,
        html: `
          <div class="values-grid" style="margin-bottom:12px;">
            <div class="val-card val-content"><strong>ด้านเนื้อหา</strong>${escapeHtml(t.values.content)}</div>
            <div class="val-card val-literary"><strong>ด้านวรรณศิลป์</strong>${escapeHtml(t.values.literary)}</div>
            <div class="val-card val-social"><strong>ด้านสังคม</strong>${escapeHtml(t.values.social)}</div>
            <div class="val-card val-moral"><strong>ข้อคิดประยุกต์ใช้</strong>${escapeHtml(t.values.moral)}</div>
          </div>
          <div style="background:#fef3c7; border:2px solid #d97706; border-radius:14px; padding:12px 14px;">
            <strong>⭐ จุดเน้นออกสอบบ่อย:</strong>
            <ul style="margin:6px 0 0; padding-left:20px;">
              ${t.examTips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("")}
            </ul>
          </div>
        `
      },
      {
        tag: `สไลด์ 5/5 • คำศัพท์ & คำถามชวนคิดหน้าชั้นเรียน`,
        title: `📖 คลังคำศัพท์ & คำถามอภิปราย`,
        html: `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:8px; margin-bottom:16px;">
            ${t.vocab
              .slice(0, 6)
              .map(
                (v) => `
              <div style="background:#fffbeb; border:1.5px solid #fcd34d; border-radius:12px; padding:8px 11px;">
                <strong style="color:#78350f;">${escapeHtml(v.word)}</strong>: ${escapeHtml(v.meaning)}
              </div>`
              )
              .join("")}
          </div>
          <div style="background:#eff6ff; border:2px solid #1d4ed8; border-radius:16px; padding:14px 16px;">
            <div style="font-family:'Mali',sans-serif; font-weight:700; color:#1e3a8a; margin-bottom:8px;">
              💬 คำถามชวนคิด: ${escapeHtml(t.discussionQ.q)}
            </div>
            <button type="button" class="cta-btn btn-primary" id="smToggleAnsBtn" style="padding:7px 14px; font-size:0.86rem;">
              ${viewState.slides.showAnswer ? "🙈 ซ่อนแนวคำตอบ" : "👁️ เปิดแนวคำตอบสำหรับครู"}
            </button>
            ${
              viewState.slides.showAnswer
                ? `<div style="margin-top:10px; background:#ffffff; border-radius:12px; padding:10px 12px; border:1.5px solid #93c5fd;"><strong>แนวคำตอบ:</strong> ${escapeHtml(t.discussionQ.a)}</div>`
                : ""
            }
          </div>
        `
      }
    ];
  }

  function renderSlideModal() {
    const modal = document.getElementById("slideModal");
    if (!viewState.slides.open) {
      modal.classList.add("hidden");
      return;
    }
    modal.classList.remove("hidden");
    const topic = DATA.TOPICS.find((t) => t.id === viewState.slides.topicId) || DATA.TOPICS[0];
    const slides = buildTopicSlides(topic);
    const cur = slides[viewState.slides.index];
    document.getElementById("smTopicTitle").textContent = `${topic.icon} สไลด์สอน: ${topic.title} (${gradeLabel(topic.grade)})`;
    document.getElementById("smCounter").textContent = `${viewState.slides.index + 1} / ${slides.length}`;

    const canvas = document.getElementById("smCanvas");
    canvas.style.fontSize = `${viewState.slides.fontScale}%`;
    canvas.innerHTML = `
      <div>
        <span class="slide-header-tag">${escapeHtml(cur.tag)}</span>
        <h2 style="margin:10px 0 12px; color:#143857; font-size:1.6em;">${escapeHtml(cur.title)}</h2>
        <div>${cur.html}</div>
      </div>
      <div class="slide-footer-bar">
        <span>ห้องเรียนครูเบ็ญจวรรณ • อาณาจักรวรรณคดีไทย ม.1–ม.3</span>
        <div class="slide-dots">
          ${slides.map((_, i) => `<span class="slide-dot ${i === viewState.slides.index ? "active" : ""}"></span>`).join("")}
        </div>
      </div>
    `;
  }

  function stepSlides(delta) {
    if (!viewState.slides.open) return;
    sfxClick();
    viewState.slides.index = (viewState.slides.index + delta + 5) % 5;
    viewState.slides.showAnswer = false;
    renderSlideModal();
  }

  function closeSlides() {
    viewState.slides.open = false;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    renderSlideModal();
  }

  // ===== Render Views =====
  function render() {
    const main = document.getElementById("appMain");
    if (viewState.route === "home") main.innerHTML = renderHomeView();
    else if (viewState.route === "lessons") main.innerHTML = renderLessonsView();
    else if (viewState.route === "detail") main.innerHTML = renderDetailView();
    else if (viewState.route === "games") main.innerHTML = renderGamesView();
    else if (viewState.route === "certificate") main.innerHTML = renderCertificateView();
  }

  function renderHomeView() {
    const gradeCardsHtml = DATA.GRADES.map((g) => {
      const gradeTopics = DATA.TOPICS.filter((t) => t.grade === g.id);
      return `
        <article class="grade-card ${g.accentClass}">
          <div class="grade-card-head">
            <div class="grade-head-icon">${g.icon}</div>
            <div>
              <div style="font-size:0.78rem; font-weight:700; opacity:0.9;">${escapeHtml(g.label)} • ครบ ${gradeTopics.length} เรื่อง</div>
              <h3 style="margin:0; font-size:1.18rem;">${escapeHtml(g.title)}</h3>
            </div>
          </div>
          <div class="grade-card-body">
            <p style="margin:0; font-size:0.88rem; color:#475569;">${escapeHtml(g.subtitle)}</p>
            <div class="toc-list">
              ${gradeTopics
                .map(
                  (t, idx) => `
                <button type="button" class="toc-item-btn" data-open-detail="${escapeHtml(t.id)}">
                  <span>${idx + 1}. ${t.icon} ${escapeHtml(t.title)}</span>
                  <span style="color:#64748b;">→</span>
                </button>`
                )
                .join("")}
            </div>
            <div class="grade-card-actions">
              <button type="button" class="cta-btn btn-soft" data-go-lessons="${escapeHtml(g.id)}">📚 ดูทั้งหมด</button>
              <button type="button" class="cta-btn btn-primary" data-quick-quiz="${escapeHtml(g.id)}">🎯 ควิซ ${escapeHtml(g.label)}</button>
            </div>
          </div>
        </article>`;
    }).join("");

    return `
      <section class="hero-showcase">
        <div>
          <span class="hero-badge">✨ สื่อการสอนต้นฉบับ • ภาพประกอบ + วิดีโอสรุป + 4 เกม</span>
          <h2 class="hero-title">อาณาจักรวรรณคดีไทย ม.1–ม.3</h2>
          <p class="hero-desc">
            คลังบทเรียนวรรณคดีไทยฉบับเจาะลึกครบทั้ง 19 เรื่อง พร้อมภาพประกอบ 16:9 สวยงามทุกเรื่อง โรงภาพยนตร์วิดีโอสรุปเรื่องพร้อมเสียงบรรยายไทย สไลด์สอนขึ้นจอ และเกมฝึกทักษะ 4 ด่าน
          </p>
          <div class="hero-stats">
            <span class="stat-chip">🎨 20 ภาพประกอบต้นฉบับ 16:9</span>
            <span class="stat-chip">🎬 19 วิดีโอสรุป + เสียงพากย์</span>
            <span class="stat-chip">📝 57 ข้อสอบ &amp; 66 คำศัพท์</span>
            <span class="stat-chip">🎮 4 เกม + เกียรติบัตร</span>
          </div>
          <div class="hero-actions">
            <button type="button" class="cta-btn btn-primary" id="heroLessonsBtn">📚 เข้าคลังบทเรียน 19 เรื่อง</button>
            <button type="button" class="cta-btn btn-secondary" id="heroGamesBtn">🎮 เข้าโซนเกมวรรณคดี</button>
          </div>
        </div>

        <div class="hero-art-card">
          <div class="hero-artwork-frame" id="heroArtBtn" title="คลิกเพื่อชมภาพขนาดใหญ่">
            <img src="${escapeHtml(DATA.HERO_ART)}" alt="ภาพประกอบอาณาจักรวรรณคดีไทย ม.1–ม.3" />
            <span class="art-zoom-badge">🔍 ชมภาพขนาดใหญ่</span>
          </div>
          <div class="hero-art-title">สารบัญวรรณคดีไทย ม.1–ม.3</div>
          <div class="hero-art-pills">
            <button type="button" class="hero-grade-mini" data-go-lessons="m1">
              <strong>ม.1</strong><span>8 เรื่อง</span>
            </button>
            <button type="button" class="hero-grade-mini" data-go-lessons="m2">
              <strong>ม.2</strong><span>6 เรื่อง</span>
            </button>
            <button type="button" class="hero-grade-mini" data-go-lessons="m3">
              <strong>ม.3</strong><span>5 เรื่อง</span>
            </button>
          </div>
        </div>
      </section>

      <div class="section-heading">
        <h2><span>🧭</span> สารบัญบทเรียนแยกตามระดับชั้น (คลิกชื่อเรื่องเพื่ออ่านเจาะลึก &amp; ดูวิดีโอ)</h2>
      </div>
      <section class="grades-grid">
        ${gradeCardsHtml}
      </section>

      <div class="section-heading">
        <h2><span>🎮</span> ทางลัดเข้า 4 เกมวรรณคดีหรรษา</h2>
        <button type="button" class="pill-btn" data-route-jump="games">ดูโซนเกมทั้งหมด →</button>
      </div>
      ${renderGameCardsGrid()}
    `;
  }

  function renderGameCardsGrid() {
    const games = [
      { id: "quiz", emoji: "⚔️", bg: "bg-q", title: "1. ศึกชิงจ้าววรรณคดี", desc: "ตอบคำถาม 4 ตัวเลือกจากคลัง 57 ข้อ ครบทั้ง 19 เรื่อง พร้อม Combo และคำอธิบายเฉลย", meta: `สถิติสูงสุด: ${progress.quizBest}/10` },
      { id: "vocab", emoji: "🃏", bg: "bg-v", title: "2. จับคู่ศัพทานุกรม & แฟลชการ์ด", desc: "ทายความหมายคำศัพท์วรรณคดี 66 คำ พร้อมเสียงอ่านภาษาไทยและโหมดการ์ดทบทวน", meta: `พิชิตแล้ว: ${progress.matchCleared} รอบ` },
      { id: "timeline", emoji: "🧭", bg: "bg-t", title: "3. เรียงร้อยลำดับเหตุการณ์", desc: "เรียงลำดับเหตุการณ์และเส้นทางเดินเรือ 8 ภารกิจสำคัญจากวรรณคดี ม.1–ม.3", meta: `สำเร็จ: ${progress.timelineCleared.length}/${DATA.TIMELINE_MISSIONS.length} ภารกิจ` },
      { id: "detective", emoji: "🔎", bg: "bg-d", title: "4. นักสืบวรรณคดี", desc: "ไขคดี 20 เรื่องดังจากเบาะแส 3 ขั้น ยิ่งทายถูกไวโดยไม่ใช้คำใบ้ ยิ่งได้ดาวมาก!", meta: `ไขคดีแล้ว: ${progress.detectiveCleared} คดี` }
    ];

    return `
      <section class="games-grid">
        ${games
          .map(
            (g) => `
          <article class="game-hub-card">
            <div class="game-emoji ${g.bg}">${g.emoji}</div>
            <h3>${g.title}</h3>
            <p>${g.desc}</p>
            <div class="game-meta-row"><span>${g.meta}</span></div>
            <button type="button" class="cta-btn btn-navy" data-launch-game="${g.id}">เริ่มเล่นเลย ▶</button>
          </article>`
          )
          .join("")}
      </section>
    `;
  }

  function renderLessonsView() {
    const gFilter = viewState.lessonsGrade;
    const q = viewState.lessonsSearch.trim().toLowerCase();

    const topics = DATA.TOPICS.filter((t) => {
      if (gFilter !== "all" && t.grade !== gFilter) return false;
      if (q) {
        const hay = `${t.title} ${t.subtitle} ${t.author} ${t.summary} ${t.verseForm} ${t.vocab.map((v) => v.word).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return `
      <div class="section-heading" style="margin-top:4px;">
        <h2><span>📚</span> คลังบทเรียน ภาพประกอบ &amp; วิดีโอสรุป วรรณคดี ม.1–ม.3 (19 เรื่อง)</h2>
      </div>

      <div class="filter-bar">
        <div class="filter-pills">
          ${[
            { id: "all", label: "ทั้งหมด (19 เรื่อง)" },
            { id: "m1", label: "ม.1 (8 เรื่อง)" },
            { id: "m2", label: "ม.2 (6 เรื่อง)" },
            { id: "m3", label: "ม.3 (5 เรื่อง)" }
          ]
            .map((f) => `<button type="button" class="filter-pill ${gFilter === f.id ? "active" : ""}" data-lessons-grade="${f.id}">${f.label}</button>`)
            .join("")}
        </div>
        <input
          type="search"
          id="lessonsSearchInput"
          class="search-input"
          placeholder="ค้นหาชื่อเรื่อง, ผู้แต่ง, คำประพันธ์, คำศัพท์..."
          value="${escapeHtml(viewState.lessonsSearch)}"
        />
      </div>

      <section class="topics-grid">
        ${
          topics.length
            ? topics
                .map(
                  (t) => `
              <article class="topic-card">
                <div class="topic-art-box" data-open-detail="${escapeHtml(t.id)}">
                  <img src="${escapeHtml(t.artwork)}" alt="${escapeHtml(t.title)}" />
                  <div class="topic-art-overlay">
                    <span class="topic-banner-badge">วรรณคดี ${gradeLabel(t.grade)}</span>
                    <span style="font-family:'Mali',sans-serif; font-size:0.78rem; font-weight:700; background:rgba(15,23,42,0.8); padding:2px 9px; border-radius:999px;">🎬 มีวิดีโอสรุป</span>
                  </div>
                </div>
                <div class="topic-banner banner-${escapeHtml(t.grade)}" data-open-detail="${escapeHtml(t.id)}">
                  <div class="topic-emblem">${t.icon}</div>
                  <div class="topic-banner-text">
                    <h3>${escapeHtml(t.title)}</h3>
                  </div>
                </div>
                <div class="topic-body">
                  <div class="topic-chips">
                    <span class="meta-chip">✍️ ${escapeHtml(t.author.split("(")[0].trim())}</span>
                    <span class="meta-chip">📜 ${escapeHtml(t.verseForm.split("(")[0].trim())}</span>
                  </div>
                  <p class="topic-summary">${escapeHtml(t.summary)}</p>
                  <div class="topic-highlight-box">
                    <strong>⭐ จุดเด่น:</strong> ${escapeHtml(t.examTips[0])}
                  </div>
                  <div class="topic-actions">
                    <button type="button" class="cta-btn btn-mint" data-open-detail="${escapeHtml(t.id)}">📖 อ่านเจาะลึก</button>
                    <button type="button" class="cta-btn btn-primary" data-play-video-topic="${escapeHtml(t.id)}">🎬 วิดีโอสรุป</button>
                    <button type="button" class="cta-btn btn-soft" data-open-slides="${escapeHtml(t.id)}">🖥️ สอนขึ้นจอ</button>
                    <button type="button" class="cta-btn btn-secondary" data-topic-quiz="${escapeHtml(t.id)}">🎯 ติวข้อสอบ</button>
                  </div>
                </div>
              </article>`
                )
                .join("")
            : `<div class="box-card" style="grid-column:1/-1; text-align:center;">ไม่พบเรื่องที่ตรงกับคำค้นหา "${escapeHtml(viewState.lessonsSearch)}"</div>`
        }
      </section>
    `;
  }

  function renderVideoTheater(topic) {
    const scenes = buildVideoScenes(topic);
    if (viewState.video.topicId !== topic.id) {
      viewState.video.topicId = topic.id;
      viewState.video.sceneIdx = 0;
    }
    const idx = Math.min(viewState.video.sceneIdx, scenes.length - 1);
    const cur = scenes[idx];
    const pct = Math.round(((idx + 1) / scenes.length) * 100);
    const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(topic.videoQuery)}`;

    return `
      <section class="video-theater-card" id="videoTheater">
        <div class="video-theater-head">
          <div>
            <h3 style="margin:0; font-size:1.22rem; color:#fde047;">🎬 โรงภาพยนตร์วรรณคดี: วิดีโอสรุปเรื่องพร้อมเสียงบรรยายไทย</h3>
            <div style="font-size:0.88rem; color:#cbd5e1;">ชมภาพประกอบเคลื่อนไหวทีละฉากพร้อมเสียงพากย์ภาษาไทย หรือเปิดดูคลิปสอนเพิ่มเติมบน YouTube</div>
          </div>
          <a href="${escapeHtml(ytUrl)}" target="_blank" rel="noopener noreferrer" class="yt-link-btn">
            ▶️ ดูวิดีโอเสริมบน YouTube
          </a>
        </div>

        <div class="video-screen ${viewState.video.playing ? "playing" : ""}" id="videoScreen">
          <img src="${escapeHtml(topic.artwork)}" alt="${escapeHtml(topic.title)}" class="video-kenburns" />
          <span class="video-scene-badge" id="videoSceneBadge">🎬 ฉากที่ ${idx + 1} / ${scenes.length}</span>
          <div class="video-subtitle-bar">
            <div class="video-subtitle-title" id="videoSubTitle">${escapeHtml(cur.title)}</div>
            <div class="video-subtitle-text" id="videoSubText">${escapeHtml(cur.text)}</div>
          </div>
        </div>

        <div class="video-progress">
          <div class="video-progress-fill" id="videoProgFill" style="width:${pct}%"></div>
        </div>

        <div class="video-controls">
          <div class="video-btn-row">
            <button type="button" class="v-ctrl-btn v-ctrl-play" id="videoPlayBtn">
              ${viewState.video.playing ? "⏸️ หยุดชั่วคราว" : "▶️ เล่นวิดีโอสรุป"}
            </button>
            <button type="button" class="v-ctrl-btn" id="videoPrevBtn">◀ ฉากก่อนหน้า</button>
            <button type="button" class="v-ctrl-btn" id="videoNextBtn">ฉากถัดไป ▶</button>
            <button type="button" class="v-ctrl-btn" id="videoRestartBtn">🔄 เริ่มฉาก 1</button>
          </div>
          <button type="button" class="v-ctrl-btn" id="videoVoiceBtn">
            ${viewState.video.voiceOn ? "🔊 เสียงพากย์: เปิด" : "🔇 เสียงพากย์: ปิด"}
          </button>
        </div>
      </section>
    `;
  }

  function renderDetailView() {
    const idx = DATA.TOPICS.findIndex((t) => t.id === viewState.detailTopicId);
    const topic = idx >= 0 ? DATA.TOPICS[idx] : DATA.TOPICS[0];
    const prevTopic = DATA.TOPICS[(idx - 1 + DATA.TOPICS.length) % DATA.TOPICS.length];
    const nextTopic = DATA.TOPICS[(idx + 1) % DATA.TOPICS.length];

    const routeWidget = topic.routeRegions
      ? `
        <div class="route-explorer">
          <h4 style="margin:0 0 8px; color:#4c1d95;">⛵ สำรวจเส้นทางเดินเรือนิราศภูเขาทอง (4 จังหวัด • 21 จุดสำคัญ)</h4>
          <div class="filter-pills">
            ${topic.routeRegions
              .map(
                (r, i) => `<button type="button" class="filter-pill ${viewState.routeRegionIdx === i ? "active" : ""}" data-route-region="${i}">${escapeHtml(r.province)}</button>`
              )
              .join("")}
          </div>
          <div class="route-stops-grid">
            ${topic.routeRegions[viewState.routeRegionIdx].stops.map((st) => `<div class="route-stop-pill">${escapeHtml(st)}</div>`).join("")}
          </div>
        </div>`
      : "";

    const erawanWidget = topic.erawanStats
      ? `
        <div class="erawan-explorer">
          <h4 style="margin:0 0 6px; color:#9d174d;">🐘 สำรวจความมหัศจรรย์ทวีคูณเจ็ดของช้างเอราวัณ (คลิกทีละขั้น)</h4>
          <div class="erawan-steps">
            ${topic.erawanStats
              .map(
                (st, i) => `
              <button type="button" class="erawan-step-btn ${viewState.erawanStep === i ? "active" : ""}" data-erawan-step="${i}">
                <div style="font-size:1.3rem;">${st.icon}</div>
                <div style="font-weight:700; font-size:0.84rem;">${escapeHtml(st.step)}</div>
                <div style="font-size:0.8rem;">${escapeHtml(st.count)}</div>
              </button>`
              )
              .join("")}
          </div>
          <div class="erawan-detail-box">
            <strong>${escapeHtml(topic.erawanStats[viewState.erawanStep].step)}:</strong>
            ${escapeHtml(topic.erawanStats[viewState.erawanStep].count)} (เลขไทย: ${escapeHtml(topic.erawanStats[viewState.erawanStep].thaiNum)}) — ${escapeHtml(topic.erawanStats[viewState.erawanStep].formula)}
          </div>
        </div>`
      : "";

    return `
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:16px;">
        <button type="button" class="cta-btn btn-soft" id="backToLessonsBtn">← กลับคลังบทเรียน</button>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="cta-btn btn-secondary" data-open-slides="${escapeHtml(topic.id)}">🖥️ เปิดสไลด์สอนขึ้นจอ (5 หน้า)</button>
          <button type="button" class="cta-btn btn-primary" data-topic-quiz="${escapeHtml(topic.id)}">🎯 ติวข้อสอบเรื่องนี้</button>
        </div>
      </div>

      <section class="study-hero banner-${escapeHtml(topic.grade)}">
        <div class="study-hero-top">
          <div class="study-emblem">${topic.icon}</div>
          <div>
            <span class="topic-banner-badge">วรรณคดี ${gradeLabel(topic.grade)}</span>
            <h2 style="margin:6px 0 4px; font-size:1.75rem;">${escapeHtml(topic.title)}</h2>
            <p style="margin:0; opacity:0.95;">${escapeHtml(topic.subtitle)}</p>
          </div>
        </div>
        <div class="study-meta-grid">
          <div class="study-meta-card"><span>ผู้แต่ง</span><strong>${escapeHtml(topic.author)}</strong></div>
          <div class="study-meta-card"><span>ยุคสมัย</span><strong>${escapeHtml(topic.era)}</strong></div>
          <div class="study-meta-card"><span>คำประพันธ์</span><strong>${escapeHtml(topic.verseForm)}</strong></div>
          <div class="study-meta-card"><span>โครงสร้างฉันทลักษณ์</span><strong>${escapeHtml(topic.verseStructure)}</strong></div>
        </div>

        <div class="study-art-banner" data-open-art-topic="${escapeHtml(topic.id)}" title="คลิกเพื่อชมภาพขนาดใหญ่">
          <img src="${escapeHtml(topic.artwork)}" alt="${escapeHtml(topic.title)}" />
          <div class="study-art-caption">
            <span>🎨 ${escapeHtml(topic.artworkCaption)}</span>
            <span style="background:rgba(255,255,255,0.2); padding:3px 10px; border-radius:999px; font-weight:700;">🔍 ชมภาพใหญ่</span>
          </div>
        </div>
      </section>

      ${renderVideoTheater(topic)}

      <section class="study-section">
        <h3>📝 1. ความเป็นมาและเรื่องย่อ</h3>
        <p style="margin:0 0 10px;"><strong>ความเป็นมา:</strong> ${escapeHtml(topic.background)}</p>
        <p style="margin:0;"><strong>เนื้อเรื่องโดยสรุป:</strong> ${escapeHtml(topic.summary)}</p>
      </section>

      <section class="study-section">
        <h3>🧭 2. แผนผังลำดับเหตุการณ์ / องค์ประกอบสำคัญ</h3>
        <div class="mindmap-timeline">
          ${topic.storySteps
            .map(
              (s, i) => `
            <div class="mindmap-node">
              <span class="mindmap-num">${i + 1}</span>
              <div>${escapeHtml(s.replace(/^\d+\.\s*/, ""))}</div>
            </div>`
            )
            .join("")}
        </div>
        ${routeWidget}
        ${erawanWidget}
      </section>

      <section class="study-section">
        <h3>👥 3. ตัวละคร / บุคคลสำคัญ</h3>
        <div class="char-grid">
          ${topic.characters
            .map(
              (c) => `
            <div class="char-card">
              <strong>${escapeHtml(c.name)}</strong>
              <div class="char-role">${escapeHtml(c.role)}</div>
              <div style="font-size:0.92rem; color:#334155;">${escapeHtml(c.trait)}</div>
            </div>`
            )
            .join("")}
        </div>
      </section>

      <section class="study-section">
        <h3>✨ 4. บทเด่น / ภาษิตสำคัญพร้อมถอดความ</h3>
        <div class="quotes-stack">
          ${topic.keyQuotes
            .map(
              (q) => `
            <div class="quote-card">
              <div class="quote-text">“${escapeHtml(q.quote)}”</div>
              <div><strong>ความหมาย / การวิเคราะห์:</strong> ${escapeHtml(q.meaning)}</div>
            </div>`
            )
            .join("")}
        </div>
      </section>

      <section class="study-section">
        <h3>💎 5. ประเมินคุณค่า 4 ด้าน และจุดเน้นออกสอบ</h3>
        <div class="values-grid" style="margin-bottom:14px;">
          <div class="val-card val-content"><strong>📘 คุณค่าด้านเนื้อหา</strong>${escapeHtml(topic.values.content)}</div>
          <div class="val-card val-literary"><strong>🎨 คุณค่าด้านวรรณศิลป์</strong>${escapeHtml(topic.values.literary)}</div>
          <div class="val-card val-social"><strong>🏛️ คุณค่าด้านสังคมและประวัติศาสตร์</strong>${escapeHtml(topic.values.social)}</div>
          <div class="val-card val-moral"><strong>🌱 ข้อคิดประยุกต์ใช้</strong>${escapeHtml(topic.values.moral)}</div>
        </div>
        <div style="background:#fef3c7; border:2px solid #f59e0b; border-radius:16px; padding:14px 16px;">
          <strong style="color:#78350f;">🎯 สาระสำคัญที่ออกสอบบ่อย:</strong>
          <ul style="margin:6px 0 0; padding-left:20px;">
            ${topic.examTips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("")}
          </ul>
        </div>
      </section>

      <section class="study-section">
        <h3>📖 6. ศัพทานุกรมประจำเรื่อง (กด 🔊 เพื่อฟังเสียงอ่าน)</h3>
        <div class="vocab-grid">
          ${topic.vocab
            .map(
              (v) => `
            <div class="vocab-chip-card">
              <div>
                <strong style="display:block; font-family:'Mali',sans-serif; color:#78350f;">${escapeHtml(v.word)}</strong>
                <span style="font-size:0.9rem;">${escapeHtml(v.meaning)}</span>
              </div>
              <button type="button" class="vocab-speak-btn" data-speak-text="${escapeHtml(v.word)} หมายถึง ${escapeHtml(v.meaning)}" title="ฟังเสียงอ่าน">🔊</button>
            </div>`
            )
            .join("")}
        </div>
      </section>

      <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px;">
        <button type="button" class="cta-btn btn-soft" data-open-detail="${escapeHtml(prevTopic.id)}">◀ เรื่องก่อนหน้า: ${escapeHtml(prevTopic.title)}</button>
        <button type="button" class="cta-btn btn-navy" data-open-detail="${escapeHtml(nextTopic.id)}">เรื่องถัดไป: ${escapeHtml(nextTopic.title)} ▶</button>
      </div>
    `;
  }

  // ===== Games =====
  function renderGamesView() {
    if (!viewState.activeGame) {
      return `
        <div class="section-heading" style="margin-top:4px;">
          <h2><span>🎮</span> โซนเกมวรรณคดีไทย ม.1–ม.3 (4 เกมสุดสนุก)</h2>
        </div>

        <div class="box-card" style="margin-bottom:20px;">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
            <div>
              <strong style="font-family:'Mali',sans-serif; font-size:1.05rem; color:#153c5c;">เลือกระดับชั้นที่ต้องการท้าทาย:</strong>
              <div style="font-size:0.88rem; color:#475569;">เล่นจบแต่ละด่านรับ ⭐ ดาวสะสมเพื่อปลดล็อกตำแหน่งบนเกียรติบัตร</div>
            </div>
            <div class="filter-pills">
              ${[
                { id: "all", label: "รวม ม.1–ม.3" },
                { id: "m1", label: "เฉพาะ ม.1" },
                { id: "m2", label: "เฉพาะ ม.2" },
                { id: "m3", label: "เฉพาะ ม.3" }
              ]
                .map((g) => `<button type="button" class="filter-pill ${viewState.gameGrade === g.id ? "active" : ""}" data-game-grade="${g.id}">${g.label}</button>`)
                .join("")}
            </div>
          </div>
        </div>

        ${renderGameCardsGrid()}
      `;
    }

    if (viewState.activeGame === "quiz") return renderQuizGame();
    if (viewState.activeGame === "vocab") return renderVocabGame();
    if (viewState.activeGame === "timeline") return renderTimelineGame();
    if (viewState.activeGame === "detective") return renderDetectiveGame();
    return "";
  }

  function startQuiz(grade = viewState.gameGrade, topicId = null) {
    stopVideoPlayback();
    let pool = DATA.QUIZ_QUESTIONS.filter((q) => (grade === "all" || q.grade === grade) && (!topicId || q.topicId === topicId));
    if (pool.length < 6 && topicId) {
      const extra = DATA.QUIZ_QUESTIONS.filter((q) => q.topicId !== topicId && (grade === "all" || q.grade === grade));
      pool = [...pool, ...shuffle(extra)];
    }
    const questions = shuffle(pool).slice(0, Math.min(10, pool.length));
    gameState.quiz = { grade, topicId, questions, index: 0, score: 0, combo: 0, maxCombo: 0, selected: null, finished: false };
    viewState.route = "games";
    viewState.activeGame = "quiz";
    syncHeader();
    render();
  }

  function renderQuizGame() {
    const st = gameState.quiz;
    if (!st) { startQuiz(viewState.gameGrade); return ""; }

    if (st.finished) {
      const total = st.questions.length;
      const pct = Math.round((st.score / total) * 100);
      return `
        <div class="game-shell box-card" style="text-align:center;">
          <div style="font-size:3rem;">🏆</div>
          <h2 style="color:#153c5c; margin:6px 0;">จบการประลอง ศึกชิงจ้าววรรณคดี!</h2>
          <p style="font-size:1.15rem; margin:6px 0;">ทำได้ <strong>${st.score} / ${total} ข้อ</strong> (${pct}%) • Combo สูงสุด ${st.maxCombo} 🔥</p>
          <p style="color:#b45309; font-weight:700;">ได้รับ +${st.earnedStars} ⭐ ดาวสะสม</p>
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:18px;">
            <button type="button" class="cta-btn btn-primary" id="quizRetryBtn">🔄 เล่นอีกครั้ง</button>
            <button type="button" class="cta-btn btn-soft" id="backToGamesBtn">← กลับหน้าโซนเกม</button>
            <button type="button" class="cta-btn btn-secondary" data-route-jump="certificate">🏆 ดูเกียรติบัตร</button>
          </div>
        </div>`;
    }

    const q = st.questions[st.index];
    const pct = Math.round(((st.index + (st.selected !== null ? 1 : 0)) / st.questions.length) * 100);

    return `
      <div class="game-shell">
        <div class="game-topbar">
          <button type="button" class="cta-btn btn-soft" id="backToGamesBtn">← ออกจากเกม</button>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <span class="pill-btn">ระดับ: ${gradeLabel(st.grade)}</span>
            <span class="pill-btn">ข้อที่ ${st.index + 1}/${st.questions.length}</span>
            <span class="pill-btn stars-pill">คะแนน: ${st.score} ${st.combo >= 2 ? `• 🔥 x${st.combo}` : ""}</span>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="box-card">
          <span class="grade-pill tag-${escapeHtml(q.grade)}" style="display:inline-block;">${gradeLabel(q.grade)}</span>
          <div class="quiz-question-text">${escapeHtml(q.q)}</div>
          <div class="choices-grid">
            ${q.choices
              .map((c, idx) => {
                let cls = "choice-btn";
                if (st.selected !== null) {
                  if (idx === q.answer) cls += " correct";
                  else if (idx === st.selected) cls += " wrong";
                }
                return `<button type="button" class="${cls}" data-quiz-choice="${idx}" ${st.selected !== null ? "disabled" : ""}>${["ก", "ข", "ค", "ง"][idx]}. ${escapeHtml(c)}</button>`;
              })
              .join("")}
          </div>
          ${
            st.selected !== null
              ? `<div class="feedback-banner ${st.selected === q.answer ? "ok" : "bad"}">
                  <div style="font-family:'Mali',sans-serif; font-weight:700; margin-bottom:4px;">${st.selected === q.answer ? "✅ ถูกต้อง เก่งมาก!" : "❌ ยังไม่ถูกต้องนะคะ"}</div>
                  <div>${escapeHtml(q.explain)}</div>
                  <div style="margin-top:12px;"><button type="button" class="cta-btn btn-navy" id="quizNextBtn">${st.index + 1 < st.questions.length ? "ข้อถัดไป →" : "ดูผลคะแนน 🏆"}</button></div>
                </div>`
              : ""
          }
        </div>
      </div>`;
  }

  function startVocab(grade = viewState.gameGrade, mode = "match") {
    stopVideoPlayback();
    const pool = DATA.VOCAB_LIST.filter((v) => grade === "all" || v.grade === grade);
    const pairs = shuffle(pool).slice(0, 6);
    gameState.vocab = {
      grade,
      mode,
      pairs,
      leftItems: shuffle(pairs.map((p) => ({ id: p.id, text: p.word, topic: p.topic }))),
      rightItems: shuffle(pairs.map((p) => ({ id: p.id, text: p.meaning }))),
      selectedLeft: null,
      matchedIds: [],
      wrongPair: null,
      mistakes: 0,
      startTime: Date.now(),
      finished: false,
      flashCards: shuffle(pool),
      flashIndex: 0,
      flipped: false
    };
    viewState.route = "games";
    viewState.activeGame = "vocab";
    syncHeader();
    render();
  }

  function renderVocabGame() {
    const st = gameState.vocab;
    if (!st) { startVocab(viewState.gameGrade, "match"); return ""; }

    const modeSwitcher = `
      <div class="filter-pills" style="margin-bottom:14px;">
        <button type="button" class="filter-pill ${st.mode === "match" ? "active" : ""}" data-vocab-mode="match">🧩 โหมดจับคู่คำศัพท์</button>
        <button type="button" class="filter-pill ${st.mode === "flash" ? "active" : ""}" data-vocab-mode="flash">🃏 โหมดแฟลชการ์ดฝึกจำ</button>
      </div>`;

    if (st.mode === "flash") {
      const card = st.flashCards[st.flashIndex];
      const isLearned = progress.learnedVocabIds.includes(card.id);
      return `
        <div class="game-shell">
          <div class="game-topbar">
            <button type="button" class="cta-btn btn-soft" id="backToGamesBtn">← ออกจากเกม</button>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <span class="pill-btn">ระดับ: ${gradeLabel(st.grade)}</span>
              <span class="pill-btn">ใบที่ ${st.flashIndex + 1}/${st.flashCards.length}</span>
              <span class="pill-btn stars-pill">จำได้แล้ว: ${progress.learnedVocabIds.length}/${DATA.VOCAB_LIST.length}</span>
            </div>
          </div>
          ${modeSwitcher}
          <div class="box-card" style="text-align:center;">
            <div class="flashcard-stage">
              <div class="flashcard-inner ${st.flipped ? "flipped" : ""}" id="flashcardBox">
                <span class="grade-pill tag-${escapeHtml(card.grade)}" style="margin-bottom:10px;">${gradeLabel(card.grade)} • ${escapeHtml(card.topic)}</span>
                ${
                  !st.flipped
                    ? `<h2 style="font-size:2rem; margin:6px 0; color:#153c5c;">${escapeHtml(card.word)}</h2><p style="color:#475569; margin:0;">👆 คลิกที่การ์ดเพื่อพลิกดูความหมาย</p>`
                    : `<h3 style="font-size:1.25rem; margin:6px 0; color:#9d174d;">${escapeHtml(card.word)}</h3><p style="font-size:1.15rem; font-weight:600; color:#1e293b; margin:4px 0;">"${escapeHtml(card.meaning)}"</p>`
                }
              </div>
            </div>
            <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin-top:12px;">
              <button type="button" class="cta-btn btn-soft" id="flashPrevBtn">◀ ก่อนหน้า</button>
              <button type="button" class="cta-btn btn-soft" id="flashSpeakBtn">🔊 ฟังเสียงอ่าน</button>
              <button type="button" class="cta-btn ${isLearned ? "btn-mint" : "btn-primary"}" id="flashMarkBtn">${isLearned ? "✓ จำคำนี้ได้แล้ว" : "⭐ ทำเครื่องหมายว่าจำได้"}</button>
              <button type="button" class="cta-btn btn-soft" id="flashNextBtn">ถัดไป ▶</button>
            </div>
          </div>
        </div>`;
    }

    if (st.finished) {
      const secs = Math.max(1, Math.round((st.endTime - st.startTime) / 1000));
      return `
        <div class="game-shell box-card" style="text-align:center;">
          <div style="font-size:3rem;">🎉</div>
          <h2 style="color:#153c5c; margin:6px 0;">จับคู่ศัพทานุกรมสำเร็จครบ 6 คู่!</h2>
          <p style="font-size:1.08rem;">ใช้เวลา ${secs} วินาที • ตอบพลาด ${st.mistakes} ครั้ง</p>
          <p style="color:#b45309; font-weight:700;">ได้รับ +${st.earnedStars} ⭐ ดาวสะสม</p>
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:16px;">
            <button type="button" class="cta-btn btn-primary" id="vocabNewRoundBtn">🔄 เล่นชุดคำใหม่</button>
            <button type="button" class="cta-btn btn-soft" id="backToGamesBtn">← กลับหน้าโซนเกม</button>
          </div>
        </div>`;
    }

    return `
      <div class="game-shell">
        <div class="game-topbar">
          <button type="button" class="cta-btn btn-soft" id="backToGamesBtn">← ออกจากเกม</button>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <span class="pill-btn">ระดับ: ${gradeLabel(st.grade)}</span>
            <span class="pill-btn stars-pill">จับคู่แล้ว: ${st.matchedIds.length}/6</span>
            <span class="pill-btn">พลาด: ${st.mistakes}</span>
          </div>
        </div>
        ${modeSwitcher}
        <div class="box-card">
          <p style="margin:0 0 14px; font-weight:600; color:#153c5c;">📌 แตะเลือก <strong>คำศัพท์ฝั่งซ้าย</strong> แล้วจับคู่กับ <strong>ความหมายฝั่งขวา</strong> ให้ครบ 6 คู่</p>
          <div class="match-grid">
            <div class="match-col">
              ${st.leftItems
                .map((item) => {
                  const matched = st.matchedIds.includes(item.id);
                  const selected = st.selectedLeft === item.id;
                  const shake = st.wrongPair && st.wrongPair.left === item.id;
                  return `<button type="button" class="match-card ${matched ? "matched" : ""} ${selected ? "selected" : ""} ${shake ? "shake" : ""}" data-match-left="${escapeHtml(item.id)}" ${matched ? "disabled" : ""}><strong>${escapeHtml(item.text)}</strong><div style="font-size:0.78rem; color:#64748b;">${escapeHtml(item.topic)}</div></button>`;
                })
                .join("")}
            </div>
            <div class="match-col">
              ${st.rightItems
                .map((item) => {
                  const matched = st.matchedIds.includes(item.id);
                  const shake = st.wrongPair && st.wrongPair.right === item.id;
                  return `<button type="button" class="match-card ${matched ? "matched" : ""} ${shake ? "shake" : ""}" data-match-right="${escapeHtml(item.id)}" ${matched ? "disabled" : ""}>${escapeHtml(item.text)}</button>`;
                })
                .join("")}
            </div>
          </div>
        </div>
      </div>`;
  }

  function startTimeline(missionId = null) {
    stopVideoPlayback();
    const candidates = DATA.TIMELINE_MISSIONS.filter((m) => viewState.gameGrade === "all" || m.grade === viewState.gameGrade);
    const mission = DATA.TIMELINE_MISSIONS.find((m) => m.id === missionId) || candidates[0] || DATA.TIMELINE_MISSIONS[0];
    const items = mission.steps.map((text, idx) => ({ idx, text }));
    gameState.timeline = { mission, pool: shuffle(items), slots: Array(mission.steps.length).fill(null), checked: false, allCorrect: false };
    viewState.route = "games";
    viewState.activeGame = "timeline";
    syncHeader();
    render();
  }

  function renderTimelineGame() {
    const st = gameState.timeline;
    if (!st) { startTimeline(); return ""; }
    const missionPills = DATA.TIMELINE_MISSIONS.map(
      (m) => `<button type="button" class="filter-pill ${st.mission.id === m.id ? "active" : ""}" data-tl-mission="${escapeHtml(m.id)}">${progress.timelineCleared.includes(m.id) ? "✅ " : ""}${escapeHtml(m.title)} (${gradeLabel(m.grade)})</button>`
    ).join("");
    const allPlaced = st.slots.every((s) => s !== null);

    return `
      <div class="game-shell">
        <div class="game-topbar">
          <button type="button" class="cta-btn btn-soft" id="backToGamesBtn">← ออกจากเกม</button>
          <span class="pill-btn stars-pill">ภารกิจสำเร็จ: ${progress.timelineCleared.length}/${DATA.TIMELINE_MISSIONS.length}</span>
        </div>
        <div class="filter-pills" style="margin-bottom:14px;">${missionPills}</div>
        <div class="box-card">
          <h3 style="margin:0 0 4px; color:#153c5c;">🧭 ${escapeHtml(st.mission.title)}</h3>
          <p style="margin:0 0 14px; color:#475569;">${escapeHtml(st.mission.subtitle)}</p>
          <div class="timeline-columns">
            <div>
              <h4 style="margin:0 0 8px; color:#153c5c;">1) เหตุการณ์ที่รอจัดเรียง (คลิกเพื่อใส่ช่อง)</h4>
              ${
                st.pool.length
                  ? st.pool.map((item) => `<button type="button" class="tl-pool-card" data-tl-pick="${item.idx}"><span>➕</span><span>${escapeHtml(item.text)}</span></button>`).join("")
                  : `<div style="padding:14px; border-radius:14px; background:#f0fdf4; color:#065f46; font-weight:700;">จัดวางเหตุการณ์ลงช่องครบแล้ว กดปุ่ม "ตรวจคำตอบ" ด้านล่างได้เลย!</div>`
              }
            </div>
            <div>
              <h4 style="margin:0 0 8px; color:#153c5c;">2) ลำดับเหตุการณ์ของคุณ (คลิกช่องเพื่อนำออก)</h4>
              ${st.slots
                .map((slot, pos) => {
                  let cls = "tl-slot";
                  if (slot) cls += " filled";
                  if (st.checked && slot) cls += slot.idx === pos ? " is-right" : " is-wrong";
                  return `<button type="button" class="${cls}" data-tl-slot="${pos}" ${!slot || st.allCorrect ? "disabled" : ""}><span class="tl-num">${pos + 1}</span><span>${slot ? escapeHtml(slot.text) : "ว่างอยู่ — คลิกเหตุการณ์ฝั่งซ้ายมาวาง"}</span></button>`;
                })
                .join("")}
            </div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
            <button type="button" class="cta-btn btn-primary" id="tlCheckBtn" ${!allPlaced || st.allCorrect ? "disabled" : ""}>✅ ตรวจคำตอบ</button>
            <button type="button" class="cta-btn btn-soft" id="tlResetBtn">🔄 สลับใหม่</button>
          </div>
          ${
            st.checked
              ? `<div class="feedback-banner ${st.allCorrect ? "ok" : "bad"}">${
                  st.allCorrect
                    ? `<strong>🎉 ยอดเยี่ยมมาก! เรียงลำดับเหตุการณ์ถูกต้องครบทุกขั้น!</strong> (ได้รับ +3 ⭐ ดาวสะสม)`
                    : `<strong>💡 ยังมีบางตำแหน่งสลับกันอยู่นะคะ</strong> ช่องสีแดงคือตำแหน่งที่ยังไม่ตรง ลองคลิกนำออกแล้วจัดเรียงใหม่ได้เลย`
                }</div>`
              : ""
          }
        </div>
      </div>`;
  }

  function startDetective(grade = viewState.gameGrade) {
    stopVideoPlayback();
    const pool = DATA.DETECTIVE_CASES.filter((c) => grade === "all" || c.grade === grade);
    const cases = shuffle(pool).slice(0, Math.min(6, pool.length));
    gameState.detective = { grade, cases, index: 0, clueLevel: 1, selected: null, scoreStars: 0, solvedCount: 0, finished: false };
    viewState.route = "games";
    viewState.activeGame = "detective";
    syncHeader();
    render();
  }

  function renderDetectiveGame() {
    const st = gameState.detective;
    if (!st) { startDetective(viewState.gameGrade); return ""; }

    if (st.finished) {
      return `
        <div class="game-shell box-card" style="text-align:center;">
          <div style="font-size:3rem;">🕵️‍♀️</div>
          <h2 style="color:#153c5c; margin:6px 0;">ปิดแฟ้มคดีนักสืบวรรณคดีเรียบร้อย!</h2>
          <p style="font-size:1.12rem;">ไขคดีสำเร็จ <strong>${st.solvedCount} / ${st.cases.length} คดี</strong></p>
          <p style="color:#b45309; font-weight:700;">ได้รับ +${st.scoreStars} ⭐ ดาวสะสม</p>
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:16px;">
            <button type="button" class="cta-btn btn-primary" id="detRetryBtn">🔄 สืบคดีรอบใหม่</button>
            <button type="button" class="cta-btn btn-soft" id="backToGamesBtn">← กลับหน้าโซนเกม</button>
          </div>
        </div>`;
    }

    const c = st.cases[st.index];
    const potentialStars = 4 - st.clueLevel;
    const topicRef = DATA.TOPICS.find((t) => t.id === c.topicId);

    return `
      <div class="game-shell">
        <div class="game-topbar">
          <button type="button" class="cta-btn btn-soft" id="backToGamesBtn">← ออกจากเกม</button>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <span class="pill-btn">ระดับ: ${gradeLabel(st.grade)}</span>
            <span class="pill-btn">คดีที่ ${st.index + 1}/${st.cases.length}</span>
            <span class="pill-btn stars-pill">รางวัลรอบนี้: ${potentialStars} ⭐</span>
          </div>
        </div>
        <div class="box-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <span class="grade-pill tag-${escapeHtml(c.grade)}">${gradeLabel(c.grade)}</span>
            ${st.clueLevel < 3 && st.selected === null ? `<button type="button" class="pill-btn" id="detMoreClueBtn">💡 ขอคำใบ้เพิ่ม (เปิดเบาะแสที่ ${st.clueLevel + 1})</button>` : ""}
          </div>
          <h3 style="margin:0 0 10px; color:#153c5c;">🔎 เบาะแสประจำคดี:</h3>
          ${c.clues.slice(0, st.clueLevel).map((clue, i) => `<div class="clue-card"><strong>เบาะแสที่ ${i + 1}:</strong> ${escapeHtml(clue)}</div>`).join("")}
          <h4 style="margin:14px 0 10px; color:#153c5c;">คำตอบคือเรื่องหรือตัวละครใด?</h4>
          <div class="choices-grid">
            ${c.options
              .map((opt) => {
                let cls = "choice-btn";
                if (st.selected !== null) {
                  if (opt === c.answerTitle) cls += " correct";
                  else if (opt === st.selected) cls += " wrong";
                }
                return `<button type="button" class="${cls}" data-det-opt="${escapeHtml(opt)}" ${st.selected !== null ? "disabled" : ""}>${escapeHtml(opt)}</button>`;
              })
              .join("")}
          </div>
          ${
            st.selected !== null
              ? `<div class="feedback-banner ${st.selected === c.answerTitle ? "ok" : "bad"}">
                  <div style="font-family:'Mali',sans-serif; font-weight:700; margin-bottom:4px;">${
                    st.selected === c.answerTitle ? `✅ ปิดคดีสำเร็จ! รับ +${potentialStars} ⭐` : `❌ ยังไม่ตรง — คำตอบคือ "${escapeHtml(c.answerTitle)}"`
                  }</div>
                  <div>${escapeHtml(c.fact)}</div>
                  <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
                    <button type="button" class="cta-btn btn-navy" id="detNextBtn">${st.index + 1 < st.cases.length ? "คดีถัดไป →" : "สรุปผลงานนักสืบ 🏆"}</button>
                    ${topicRef ? `<button type="button" class="cta-btn btn-soft" data-open-detail="${escapeHtml(topicRef.id)}">📖 อ่านสรุป &amp; ดูวิดีโอเรื่องนี้</button>` : ""}
                  </div>
                </div>`
              : ""
          }
        </div>
      </div>`;
  }

  function renderCertificateView() {
    const thaiDate = new Date().toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" });
    const rank = getRankTitle(progress.stars);

    return `
      <div class="cert-wrapper">
        <div class="box-card no-print" style="margin-bottom:18px;">
          <h2 style="margin:0 0 10px; color:#153c5c;">🏆 สรุปความก้าวหน้า &amp; เกียรติบัตรออนไลน์</h2>
          <div style="display:flex; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
            <span class="pill-btn stars-pill">⭐ ดาวสะสมทั้งหมด: ${progress.stars} ดาว</span>
            <span class="pill-btn">🏅 ระดับเกียรติยศ: ${escapeHtml(rank)}</span>
            <span class="pill-btn">⚔️ สถิติควิซสูงสุด: ${progress.quizBest}/10</span>
            <span class="pill-btn">🧭 ภารกิจเรียงเหตุการณ์: ${progress.timelineCleared.length}/${DATA.TIMELINE_MISSIONS.length}</span>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr auto; gap:10px; align-items:end;">
            <div class="form-field" style="margin:0;">
              <label for="certNameInput">ชื่อบนเกียรติบัตร</label>
              <input type="text" id="certNameInput" value="${escapeHtml(progress.studentName)}" />
            </div>
            <div class="form-field" style="margin:0;">
              <label for="certGradeSelect">ระดับชั้น</label>
              <select id="certGradeSelect">
                <option value="ม.1" ${progress.studentGrade === "ม.1" ? "selected" : ""}>ม.1</option>
                <option value="ม.2" ${progress.studentGrade === "ม.2" ? "selected" : ""}>ม.2</option>
                <option value="ม.3" ${progress.studentGrade === "ม.3" ? "selected" : ""}>ม.3</option>
              </select>
            </div>
            <button type="button" class="cta-btn btn-primary" id="printCertBtn">🖨️ พิมพ์ / บันทึก PDF เกียรติบัตร</button>
          </div>
        </div>

        <section class="certificate-paper">
          <img src="../assets/logo-kruneung.png" alt="ตราห้องเรียนครูเบ็ญจวรรณ" class="cert-crest" />
          <div style="font-family:'Mali',sans-serif; font-weight:700; color:#b45309; font-size:0.98rem;">
            ห้องเรียนภาษาไทย ครูเบ็ญจวรรณ • โรงเรียนวัดราษฎร์บำรุง สพป.สระบุรี เขต 2
          </div>
          <h2 style="font-size:2rem; color:#153c5c; margin:8px 0 4px;">เกียรติบัตรเชิดชูเกียรติ</h2>
          <p style="margin:0 0 10px; color:#475569;">ขอมอบเกียรติบัตรฉบับนี้ให้ไว้เพื่อแสดงว่า</p>
          <div class="cert-name">${progress.avatar} ${escapeHtml(progress.studentName)}</div>
          <div style="font-weight:700; color:#1e527c; margin-bottom:10px;">นักเรียนระดับชั้น ${escapeHtml(progress.studentGrade)}</div>
          <p style="max-width:620px; margin:0 auto 14px; font-size:1.05rem;">
            ได้ศึกษาและผ่านการฝึกทักษะในชุดสื่อการเรียนรู้ <strong>"อาณาจักรวรรณคดีไทย ม.1–ม.3"</strong>
            ด้วยความมุ่งมั่นตั้งใจ สะสมดาวได้ <strong>${progress.stars} ดาว</strong> และได้รับเกียรติยศระดับ
            <strong>${escapeHtml(rank)}</strong>
          </p>
          <div style="color:#475569; font-size:0.95rem;">ให้ไว้ ณ วันที่ ${escapeHtml(thaiDate)}</div>
          <div style="margin-top:26px;">
            <div style="font-family:'Mali',sans-serif; font-weight:700; color:#153c5c;">นางสาวเบ็ญจวรรณ สิงห์กุล</div>
            <div style="font-size:0.86rem; color:#475569;">ครูผู้สอนวิชาภาษาไทย • วิทยฐานะครูชำนาญการ</div>
          </div>
        </section>
      </div>`;
  }

  // ===== Events =====
  document.addEventListener("click", (e) => {
    const t = e.target;

    const routeBtn = t.closest("[data-route], [data-route-jump]");
    if (routeBtn) {
      const targetRoute = routeBtn.dataset.route || routeBtn.dataset.routeJump;
      if (targetRoute === "games") viewState.activeGame = null;
      navigate(targetRoute);
      return;
    }

    if (t.closest("#brandHomeBtn")) { navigate("home"); return; }
    if (t.closest("#soundBtn")) { progress.soundEnabled = !progress.soundEnabled; saveProgress(); return; }
    if (t.closest("#starsBtn")) { navigate("certificate"); return; }
    if (t.closest("#profileBtn")) { openProfileModal(); return; }
    if (t.closest("#heroLessonsBtn")) { navigate("lessons"); return; }
    if (t.closest("#heroGamesBtn")) { viewState.activeGame = null; navigate("games"); return; }

    if (t.closest("#heroArtBtn")) {
      openArtModal(DATA.HERO_ART, "อาณาจักรวรรณคดีไทย ม.1–ม.3", "ภาพประกอบพาโนรามาอาณาจักรวรรณคดีไทย ห้องเรียนครูเบ็ญจวรรณ");
      return;
    }

    const openArtTopic = t.closest("[data-open-art-topic]");
    if (openArtTopic) {
      const topic = DATA.TOPICS.find((x) => x.id === openArtTopic.dataset.openArtTopic);
      if (topic) openArtModal(topic.artwork, topic.title, topic.artworkCaption);
      return;
    }

    if (t.closest("#artCloseBtn") || t.id === "artModal") {
      closeArtModal();
      return;
    }

    const goLessons = t.closest("[data-go-lessons]");
    if (goLessons) { navigate("lessons", { lessonsGrade: goLessons.dataset.goLessons }); return; }

    const gradeFilter = t.closest("[data-lessons-grade]");
    if (gradeFilter) { sfxClick(); viewState.lessonsGrade = gradeFilter.dataset.lessonsGrade; render(); return; }

    const openSlidesBtn = t.closest("[data-open-slides]");
    if (openSlidesBtn) { openSlides(openSlidesBtn.dataset.openSlides); return; }

    const playVideoTopic = t.closest("[data-play-video-topic]");
    if (playVideoTopic) {
      navigate("detail", { detailTopicId: playVideoTopic.dataset.playVideoTopic, autoPlayVideo: true });
      return;
    }

    const detailBtn = t.closest("[data-open-detail]");
    if (detailBtn) { navigate("detail", { detailTopicId: detailBtn.dataset.openDetail }); return; }

    if (t.closest("#backToLessonsBtn")) { navigate("lessons"); return; }

    // Video Theater Controls
    if (t.closest("#videoPlayBtn")) {
      const topic = DATA.TOPICS.find((x) => x.id === viewState.detailTopicId);
      if (!topic) return;
      const scenes = buildVideoScenes(topic);
      if (viewState.video.playing) {
        stopVideoPlayback();
        updateVideoDomOnly(topic, scenes);
      } else {
        viewState.video.playing = true;
        updateVideoDomOnly(topic, scenes);
        playCurrentVideoScene();
      }
      return;
    }

    if (t.closest("#videoPrevBtn")) {
      const topic = DATA.TOPICS.find((x) => x.id === viewState.detailTopicId);
      if (!topic) return;
      const scenes = buildVideoScenes(topic);
      viewState.video.sceneIdx = (viewState.video.sceneIdx - 1 + scenes.length) % scenes.length;
      updateVideoDomOnly(topic, scenes);
      if (viewState.video.playing) playCurrentVideoScene();
      else sfxClick();
      return;
    }

    if (t.closest("#videoNextBtn")) {
      const topic = DATA.TOPICS.find((x) => x.id === viewState.detailTopicId);
      if (!topic) return;
      const scenes = buildVideoScenes(topic);
      viewState.video.sceneIdx = (viewState.video.sceneIdx + 1) % scenes.length;
      updateVideoDomOnly(topic, scenes);
      if (viewState.video.playing) playCurrentVideoScene();
      else sfxClick();
      return;
    }

    if (t.closest("#videoRestartBtn")) {
      const topic = DATA.TOPICS.find((x) => x.id === viewState.detailTopicId);
      if (!topic) return;
      const scenes = buildVideoScenes(topic);
      viewState.video.sceneIdx = 0;
      viewState.video.playing = true;
      updateVideoDomOnly(topic, scenes);
      playCurrentVideoScene();
      return;
    }

    if (t.closest("#videoVoiceBtn")) {
      viewState.video.voiceOn = !viewState.video.voiceOn;
      if (!viewState.video.voiceOn) stopSpeech();
      const btn = document.getElementById("videoVoiceBtn");
      if (btn) btn.textContent = viewState.video.voiceOn ? "🔊 เสียงพากย์: เปิด" : "🔇 เสียงพากย์: ปิด";
      if (viewState.video.playing) playCurrentVideoScene();
      return;
    }

    const speakBtn = t.closest("[data-speak-text]");
    if (speakBtn) { speakThai(speakBtn.dataset.speakText); return; }

    const erawanBtn = t.closest("[data-erawan-step]");
    if (erawanBtn) { sfxClick(); viewState.erawanStep = Number(erawanBtn.dataset.erawanStep); render(); return; }

    const regionBtn = t.closest("[data-route-region]");
    if (regionBtn) { sfxClick(); viewState.routeRegionIdx = Number(regionBtn.dataset.routeRegion); render(); return; }

    if (t.closest("#smToggleAnsBtn") && viewState.slides.open) {
      sfxClick();
      viewState.slides.showAnswer = !viewState.slides.showAnswer;
      renderSlideModal();
      return;
    }

    const quickQuizBtn = t.closest("[data-quick-quiz]");
    if (quickQuizBtn) { sfxClick(); startQuiz(quickQuizBtn.dataset.quickQuiz); return; }

    const topicQuizBtn = t.closest("[data-topic-quiz]");
    if (topicQuizBtn) {
      sfxClick();
      const topic = DATA.TOPICS.find((x) => x.id === topicQuizBtn.dataset.topicQuiz);
      startQuiz(topic ? topic.grade : "all", topic ? topic.id : null);
      return;
    }

    const gameGradeBtn = t.closest("[data-game-grade]");
    if (gameGradeBtn) { sfxClick(); viewState.gameGrade = gameGradeBtn.dataset.gameGrade; render(); return; }

    const launchBtn = t.closest("[data-launch-game]");
    if (launchBtn) {
      sfxClick();
      const g = launchBtn.dataset.launchGame;
      if (g === "quiz") startQuiz(viewState.gameGrade);
      else if (g === "vocab") startVocab(viewState.gameGrade, "match");
      else if (g === "timeline") startTimeline();
      else if (g === "detective") startDetective(viewState.gameGrade);
      return;
    }

    if (t.closest("#backToGamesBtn")) { sfxClick(); viewState.activeGame = null; render(); return; }

    // Quiz
    const qChoice = t.closest("[data-quiz-choice]");
    if (qChoice && gameState.quiz && gameState.quiz.selected === null) {
      const idx = Number(qChoice.dataset.quizChoice);
      const st = gameState.quiz;
      const q = st.questions[st.index];
      st.selected = idx;
      if (idx === q.answer) { st.score++; st.combo++; st.maxCombo = Math.max(st.maxCombo, st.combo); sfxGood(); }
      else { st.combo = 0; sfxBad(); }
      render();
      return;
    }

    if (t.closest("#quizNextBtn") && gameState.quiz) {
      const st = gameState.quiz;
      sfxClick();
      if (st.index + 1 < st.questions.length) { st.index++; st.selected = null; }
      else {
        st.finished = true;
        st.earnedStars = Math.max(1, Math.round(st.score / 2));
        progress.stars += st.earnedStars;
        progress.quizBest = Math.max(progress.quizBest, st.score);
        saveProgress();
        if (st.score >= 7) sfxCelebrate();
      }
      render();
      return;
    }

    if (t.closest("#quizRetryBtn") && gameState.quiz) { startQuiz(gameState.quiz.grade, gameState.quiz.topicId); return; }

    // Vocab
    const vModeBtn = t.closest("[data-vocab-mode]");
    if (vModeBtn && gameState.vocab) { sfxClick(); gameState.vocab.mode = vModeBtn.dataset.vocabMode; render(); return; }

    const leftBtn = t.closest("[data-match-left]");
    if (leftBtn && gameState.vocab) { sfxClick(); gameState.vocab.selectedLeft = leftBtn.dataset.matchLeft; gameState.vocab.wrongPair = null; render(); return; }

    const rightBtn = t.closest("[data-match-right]");
    if (rightBtn && gameState.vocab && gameState.vocab.selectedLeft) {
      const st = gameState.vocab;
      const rightId = rightBtn.dataset.matchRight;
      if (st.selectedLeft === rightId) {
        st.matchedIds.push(rightId);
        st.selectedLeft = null;
        sfxGood();
        if (st.matchedIds.length === st.pairs.length) {
          st.finished = true;
          st.endTime = Date.now();
          st.earnedStars = st.mistakes <= 2 ? 4 : 2;
          progress.stars += st.earnedStars;
          progress.matchCleared += 1;
          saveProgress();
          sfxCelebrate();
        }
      } else {
        st.mistakes += 1;
        st.wrongPair = { left: st.selectedLeft, right: rightId };
        st.selectedLeft = null;
        sfxBad();
      }
      render();
      return;
    }

    if (t.closest("#vocabNewRoundBtn") && gameState.vocab) { startVocab(gameState.vocab.grade, "match"); return; }
    if (t.closest("#flashcardBox") && gameState.vocab) { sfxClick(); gameState.vocab.flipped = !gameState.vocab.flipped; render(); return; }
    if (t.closest("#flashPrevBtn") && gameState.vocab) {
      const len = gameState.vocab.flashCards.length;
      gameState.vocab.flashIndex = (gameState.vocab.flashIndex - 1 + len) % len;
      gameState.vocab.flipped = false;
      sfxClick();
      render();
      return;
    }
    if (t.closest("#flashNextBtn") && gameState.vocab) {
      const len = gameState.vocab.flashCards.length;
      gameState.vocab.flashIndex = (gameState.vocab.flashIndex + 1) % len;
      gameState.vocab.flipped = false;
      sfxClick();
      render();
      return;
    }
    if (t.closest("#flashSpeakBtn") && gameState.vocab) {
      const card = gameState.vocab.flashCards[gameState.vocab.flashIndex];
      speakThai(`${card.word} หมายถึง ${card.meaning}`);
      return;
    }
    if (t.closest("#flashMarkBtn") && gameState.vocab) {
      const card = gameState.vocab.flashCards[gameState.vocab.flashIndex];
      if (!progress.learnedVocabIds.includes(card.id)) {
        progress.learnedVocabIds.push(card.id);
        progress.stars += 1;
        saveProgress();
        sfxGood();
      }
      render();
      return;
    }

    // Timeline
    const tlMissionBtn = t.closest("[data-tl-mission]");
    if (tlMissionBtn) { sfxClick(); startTimeline(tlMissionBtn.dataset.tlMission); return; }

    const tlPick = t.closest("[data-tl-pick]");
    if (tlPick && gameState.timeline) {
      const st = gameState.timeline;
      const idx = Number(tlPick.dataset.tlPick);
      const emptyPos = st.slots.findIndex((s) => s === null);
      if (emptyPos >= 0) {
        const poolIdx = st.pool.findIndex((p) => p.idx === idx);
        if (poolIdx >= 0) {
          const [picked] = st.pool.splice(poolIdx, 1);
          st.slots[emptyPos] = picked;
          st.checked = false;
          sfxClick();
          render();
        }
      }
      return;
    }

    const tlSlot = t.closest("[data-tl-slot]");
    if (tlSlot && gameState.timeline) {
      const st = gameState.timeline;
      const pos = Number(tlSlot.dataset.tlSlot);
      if (st.slots[pos] && !st.allCorrect) {
        st.pool.push(st.slots[pos]);
        st.slots[pos] = null;
        st.checked = false;
        sfxClick();
        render();
      }
      return;
    }

    if (t.closest("#tlCheckBtn") && gameState.timeline) {
      const st = gameState.timeline;
      st.checked = true;
      st.allCorrect = st.slots.every((s, pos) => s && s.idx === pos);
      if (st.allCorrect) {
        if (!progress.timelineCleared.includes(st.mission.id)) progress.timelineCleared.push(st.mission.id);
        progress.stars += 3;
        saveProgress();
        sfxCelebrate();
      } else sfxBad();
      render();
      return;
    }

    if (t.closest("#tlResetBtn") && gameState.timeline) { sfxClick(); startTimeline(gameState.timeline.mission.id); return; }

    // Detective
    if (t.closest("#detMoreClueBtn") && gameState.detective) {
      sfxClick();
      gameState.detective.clueLevel = Math.min(3, gameState.detective.clueLevel + 1);
      render();
      return;
    }

    const detOpt = t.closest("[data-det-opt]");
    if (detOpt && gameState.detective && gameState.detective.selected === null) {
      const st = gameState.detective;
      const c = st.cases[st.index];
      st.selected = detOpt.dataset.detOpt;
      if (st.selected === c.answerTitle) {
        st.scoreStars += 4 - st.clueLevel;
        st.solvedCount += 1;
        sfxGood();
      } else sfxBad();
      render();
      return;
    }

    if (t.closest("#detNextBtn") && gameState.detective) {
      const st = gameState.detective;
      sfxClick();
      if (st.index + 1 < st.cases.length) { st.index += 1; st.clueLevel = 1; st.selected = null; }
      else {
        st.finished = true;
        progress.stars += st.scoreStars;
        progress.detectiveCleared += st.solvedCount;
        saveProgress();
        if (st.solvedCount >= 4) sfxCelebrate();
      }
      render();
      return;
    }

    if (t.closest("#detRetryBtn") && gameState.detective) { startDetective(gameState.detective.grade); return; }
    if (t.closest("#printCertBtn")) { sfxClick(); window.print(); }
  });

  document.addEventListener("input", (e) => {
    if (e.target.id === "lessonsSearchInput") {
      viewState.lessonsSearch = e.target.value;
      render();
      const input = document.getElementById("lessonsSearchInput");
      if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
    }
    if (e.target.id === "certNameInput") {
      progress.studentName = e.target.value.trim() || "นักเรียนคนเก่ง";
      saveProgress();
      const nameEl = document.querySelector(".cert-name");
      if (nameEl) nameEl.textContent = `${progress.avatar} ${progress.studentName}`;
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id === "certGradeSelect") {
      progress.studentGrade = e.target.value;
      saveProgress();
      render();
    }
  });

  // Slide Modal Controls
  document.getElementById("smPrevBtn").addEventListener("click", () => stepSlides(-1));
  document.getElementById("smNextBtn").addEventListener("click", () => stepSlides(1));
  document.getElementById("smFontUpBtn").addEventListener("click", () => {
    viewState.slides.fontScale = Math.min(135, viewState.slides.fontScale + 10);
    renderSlideModal();
  });
  document.getElementById("smFontDownBtn").addEventListener("click", () => {
    viewState.slides.fontScale = Math.max(85, viewState.slides.fontScale - 10);
    renderSlideModal();
  });
  document.getElementById("smFullscreenBtn").addEventListener("click", () => {
    const modal = document.getElementById("slideModal");
    if (!document.fullscreenElement) modal.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });
  document.getElementById("smCloseBtn").addEventListener("click", closeSlides);

  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("artModal").classList.contains("hidden") && e.key === "Escape") {
      closeArtModal();
      return;
    }
    if (!viewState.slides.open) return;
    if (e.key === "Escape") closeSlides();
    else if (e.key === "ArrowLeft") stepSlides(-1);
    else if (e.key === "ArrowRight") stepSlides(1);
  });

  // Profile Modal
  let tempAvatar = progress.avatar;
  function openProfileModal() {
    tempAvatar = progress.avatar;
    document.getElementById("profStudentName").value = progress.studentName;
    document.getElementById("profStudentGrade").value = progress.studentGrade;
    document.querySelectorAll(".avatar-choice-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.avatar === tempAvatar);
    });
    document.getElementById("profileModal").classList.remove("hidden");
  }

  document.getElementById("avatarChoices").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-avatar]");
    if (!btn) return;
    tempAvatar = btn.dataset.avatar;
    document.querySelectorAll(".avatar-choice-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.avatar === tempAvatar);
    });
  });

  document.getElementById("profCancelBtn").addEventListener("click", () => {
    document.getElementById("profileModal").classList.add("hidden");
  });

  document.getElementById("profileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    progress.studentName = document.getElementById("profStudentName").value.trim() || "นักเรียนคนเก่ง";
    progress.studentGrade = document.getElementById("profStudentGrade").value;
    progress.avatar = tempAvatar;
    saveProgress();
    document.getElementById("profileModal").classList.add("hidden");
    sfxGood();
    render();
  });

  syncHeader();
  render();
})();
