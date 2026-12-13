/**
 * 『バンバン！中国語』共通 2D Canvas 案内ゲームエンジン（第1課・第9課・第10課対応）
 * - URLパラメータ ?lesson=1 / 9 / 10 で課ごとのデータを読み込み、全課同一エンジンで動作！
 * - 純粋な HTML5 <canvas> + Web Audio API 効果音合成 + 既存 voice.js
 */
(function () {
  "use strict";

  const VOICE = window.JiwajiwaVoice;
  const ALL_GAMES = window.BANBAN_CANVAS_GAMES || {};
  const HIST_KEY = "banban_todo_csv_history_v1";

  function getLessonNum() {
    const p = new URLSearchParams(window.location.search);
    const n = Number(p.get("lesson"));
    if (ALL_GAMES[n]) return n;
    return 1;
  }

  const LESSON_NUM = getLessonNum();
  const CFG = ALL_GAMES[LESSON_NUM] || ALL_GAMES[1];
  const TABLES = CFG.tables;
  const ROUNDS = CFG.rounds;
  const LESSON_STORE_KEY = `banban_todo_state_v2_L${LESSON_NUM}`;

  /* =========================================================
   * 1. Web Audio API 効果音シンセサイザー
   * ========================================================= */
  const SFX = {
    ctx: null,
    enabled: true,
    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return this.ctx;
    },
    tone(freq, dur, type = "sine", vol = 0.14, delay = 0) {
      const c = this.ensure();
      if (!c) return;
      const t0 = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    },
    good() {
      this.tone(587.33, 0.12, "triangle", 0.16, 0);
      this.tone(880.0, 0.22, "triangle", 0.18, 0.09);
    },
    bad() {
      this.tone(240, 0.16, "sawtooth", 0.09, 0);
      this.tone(190, 0.22, "sawtooth", 0.09, 0.12);
    },
    win() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.22, "triangle", 0.15, i * 0.09));
    },
    pop() {
      this.tone(440, 0.06, "sine", 0.08, 0);
    }
  };

  /* =========================================================
   * 2. ゲーム状態
   * ========================================================= */
  const CW = 1020;
  const CH = 560;
  const GUEST_HOME = { x: 510, y: 445 };

  function makeEmptySeated() {
    const m = {};
    TABLES.forEach((t) => { m[t.id] = []; });
    return m;
  }

  const G = {
    phase: "start",
    roundIdx: 0,
    guestIdx: 0,
    score: 0,
    roundHits: 0,
    totalHits: 0,
    totalGuests: ROUNDS.reduce((s, r) => s + r.guests.length, 0),
    mistakes: [],

    optSpeak: true,
    optShowZh: false,
    optShowPy: false,
    optSfx: true,
    tempRevealZh: false,

    timeLeft: ROUNDS[0].timeSec,
    timeMax: ROUNDS[0].timeSec,
    lastFrameTs: 0,

    guestPos: { x: GUEST_HOME.x, y: GUEST_HOME.y },
    dragging: false,
    hoverTableId: null,
    seatedByTable: makeEmptySeated(),
    particles: [],
    feedbackBanner: null,
    shakeTtl: 0
  };

  let canvas, ctx;

  function curRound() { return ROUNDS[G.roundIdx]; }
  function curGuest() { return curRound()?.guests[G.guestIdx] || null; }

  function spawnParticles(x, y, color, count = 20) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 2.2 + Math.random() * 4.5;
      G.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.5,
        r: 4 + Math.random() * 4,
        color: i % 2 === 0 ? color : "#fbbf24",
        life: 1
      });
    }
  }

  function speakCurrentGuest() {
    const g = curGuest();
    if (!g || !G.optSpeak) return;
    VOICE?.speakZh(g.zh);
  }

  function updateHud() {
    const roundEl = document.getElementById("hud-round");
    const scoreEl = document.getElementById("hud-score");
    const timeFill = document.getElementById("hud-time-fill");
    const timeTxt = document.getElementById("hud-time-txt");
    const promptBox = document.getElementById("guest-prompt-text");
    const promptPy = document.getElementById("guest-prompt-py");
    const guestTag = document.getElementById("guest-name-tag");
    const revBtn = document.getElementById("btn-temp-reveal");

    if (roundEl) roundEl.textContent = `ラウンド ${G.roundIdx + 1} / ${ROUNDS.length}`;
    if (scoreEl) scoreEl.textContent = `${G.score} 点`;
    if (timeFill) {
      const pct = Math.max(0, (G.timeLeft / Math.max(1, G.timeMax)) * 100);
      timeFill.style.width = `${pct}%`;
      timeFill.style.background = pct > 45 ? "#10b981" : pct > 20 ? "#f59e0b" : "#ef4444";
    }
    if (timeTxt) timeTxt.textContent = `${Math.ceil(G.timeLeft)}秒`;

    const g = curGuest();
    if (g && guestTag) guestTag.textContent = `${g.country} ${g.name}（${G.guestIdx + 1}/${curRound().guests.length}人目）`;
    const showZh = G.optShowZh || G.tempRevealZh;
    if (promptBox) {
      promptBox.textContent = g
        ? showZh
          ? g.zh
          : "🎧 よく聞いて！該当するテーブルへドラッグ（またはテーブルをタップ）"
        : "";
    }
    if (promptPy) promptPy.textContent = g && (G.optShowPy || G.tempRevealZh) ? g.py : "";
    if (revBtn) revBtn.textContent = showZh ? "🙈 文字を隠す" : "👁️ 文字を見る";
  }

  function startRound(idx) {
    G.roundIdx = idx;
    G.guestIdx = 0;
    G.roundHits = 0;
    G.tempRevealZh = false;
    G.timeMax = ROUNDS[idx].timeSec;
    G.timeLeft = ROUNDS[idx].timeSec;
    G.seatedByTable = makeEmptySeated();
    G.guestPos = { x: GUEST_HOME.x, y: GUEST_HOME.y };
    G.dragging = false;
    G.phase = "playing";
    hideOverlays();
    updateHud();
    setTimeout(speakCurrentGuest, 260);
  }

  function startNewGame() {
    SFX.enabled = G.optSfx;
    G.score = 0;
    G.totalHits = 0;
    G.mistakes = [];
    startRound(0);
  }

  function handleTableSelect(tableId) {
    if (G.phase !== "playing") return;
    const g = curGuest();
    if (!g) return;
    const tbl = TABLES.find((t) => t.id === tableId);
    if (!tbl) return;

    if (tableId === g.target) {
      SFX.good();
      const timeBonus = Math.round(G.timeLeft * 0.5);
      G.score += 100 + timeBonus;
      G.roundHits++;
      G.totalHits++;
      G.seatedByTable[tableId].push(g);
      spawnParticles(tbl.x, tbl.y, tbl.color, 22);
      G.feedbackBanner = { text: `⭕ 正解！ ${tbl.zh}（+${100 + timeBonus}点）`, ok: true, ttl: 1.25 };
      advanceGuest();
    } else {
      SFX.bad();
      G.score = Math.max(0, G.score - 20);
      G.shakeTtl = 0.45;
      G.guestPos = { x: GUEST_HOME.x, y: GUEST_HOME.y };
      const rightTbl = TABLES.find((t) => t.id === g.target);
      if (!G.mistakes.some((m) => m.zh === g.zh)) {
        G.mistakes.push({ name: g.name, zh: g.zh, ja: g.ja, right: rightTbl ? rightTbl.zh : "" });
      }
      G.feedbackBanner = { text: `✕ おしい！もう一度よく聞いてみよう`, ok: false, ttl: 1.25 };
      updateHud();
      speakCurrentGuest();
    }
  }

  function advanceGuest() {
    G.tempRevealZh = false;
    G.guestPos = { x: GUEST_HOME.x, y: GUEST_HOME.y };
    G.dragging = false;
    G.guestIdx++;
    if (G.guestIdx >= curRound().guests.length) {
      if (G.roundIdx + 1 < ROUNDS.length) {
        G.phase = "roundEnd";
        SFX.win();
        showRoundModal();
      } else {
        G.phase = "final";
        SFX.win();
        recordScoreToApp();
        showFinalModal();
      }
    } else {
      updateHud();
      setTimeout(speakCurrentGuest, 420);
    }
  }

  function recordScoreToApp() {
    const pct = Math.min(100, Math.round((G.totalHits / Math.max(1, G.totalGuests)) * 100));
    const rank = pct >= 90 && G.mistakes.length === 0 ? "S" : pct >= 80 ? "A" : pct >= 60 ? "B" : "C";
    try {
      const list = JSON.parse(localStorage.getItem(HIST_KEY) || "[]");
      list.unshift({
        type: "2D案内ゲーム",
        date: new Date().toLocaleString("ja-JP", { hour12: false }),
        lesson: `第${LESSON_NUM}課`,
        responder: "学生",
        grader: "-",
        score100: pct,
        raw: G.totalHits,
        max: G.totalGuests,
        rank,
        sitVal: `2D案内 ${pct}点 (${G.score}pt)`,
        memVal: ""
      });
      localStorage.setItem(HIST_KEY, JSON.stringify(list.slice(0, 100)));

      const st = JSON.parse(localStorage.getItem(LESSON_STORE_KEY) || "{}");
      st.todos = Object.assign({}, st.todos || {}, { games: true });
      if (st.sitBest === null || st.sitBest === undefined || pct > st.sitBest) st.sitBest = pct;
      localStorage.setItem(LESSON_STORE_KEY, JSON.stringify(st));
    } catch (_) {}
  }

  /* =========================================================
   * 3. Canvas 描画
   * ========================================================= */
  function drawRoundedRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function drawCharacter(c, x, y, g, scale = 1, bob = 0) {
    c.save();
    c.translate(x, y + bob);
    c.scale(scale, scale);

    c.fillStyle = "rgba(15, 23, 42, 0.14)";
    c.beginPath(); c.ellipse(0, 44, 28, 9, 0, 0, Math.PI * 2); c.fill();

    c.fillStyle = g.shirt;
    drawRoundedRect(c, -22, 6, 44, 38, 16);
    c.fill();
    c.strokeStyle = "#1e293b"; c.lineWidth = 2.5; c.stroke();

    c.fillStyle = "#ffffff";
    c.beginPath(); c.moveTo(-8, 6); c.lineTo(0, 18); c.lineTo(8, 6); c.closePath(); c.fill();

    c.fillStyle = "#fde6cd";
    c.beginPath(); c.arc(0, -14, 24, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#1e293b"; c.lineWidth = 2.5; c.stroke();

    c.fillStyle = g.hair;
    c.beginPath(); c.arc(0, -18, 24, Math.PI, Math.PI * 2); c.fill();

    c.fillStyle = "#1e293b";
    c.beginPath(); c.arc(-8, -12, 3, 0, Math.PI * 2); c.arc(8, -12, 3, 0, Math.PI * 2); c.fill();
    c.fillStyle = "rgba(244, 114, 182, 0.45)";
    c.beginPath(); c.ellipse(-14, -6, 4.5, 2.5, 0, 0, Math.PI * 2); c.ellipse(14, -6, 4.5, 2.5, 0, 0, Math.PI * 2); c.fill();

    c.strokeStyle = "#1e293b"; c.lineWidth = 2.2;
    c.beginPath(); c.arc(0, -7, 6, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();

    if (scale >= 0.85) {
      c.fillStyle = "#ffffff";
      drawRoundedRect(c, -44, 50, 88, 22, 11);
      c.fill();
      c.strokeStyle = "#cbd5e1"; c.lineWidth = 1.5; c.stroke();
      c.fillStyle = "#0f172a";
      c.font = "bold 12px sans-serif";
      c.textAlign = "center";
      c.fillText(`${g.country} ${g.name}`, 0, 65);
    }
    c.restore();
  }

  function renderFrame(ts) {
    if (!ctx) return;
    const dt = G.lastFrameTs ? Math.min(0.08, (ts - G.lastFrameTs) / 1000) : 0.016;
    G.lastFrameTs = ts;

    if (G.phase === "playing") {
      G.timeLeft = Math.max(0, G.timeLeft - dt);
      if (G.timeLeft <= 0) {
        G.phase = G.roundIdx + 1 < ROUNDS.length ? "roundEnd" : "final";
        if (G.phase === "roundEnd") showRoundModal(true);
        else { recordScoreToApp(); showFinalModal(); }
      }
      updateHud();
    }

    if (G.shakeTtl > 0) G.shakeTtl = Math.max(0, G.shakeTtl - dt);
    if (G.feedbackBanner) {
      G.feedbackBanner.ttl -= dt;
      if (G.feedbackBanner.ttl <= 0) G.feedbackBanner = null;
    }

    ctx.clearRect(0, 0, CW, CH);

    const grad = ctx.createLinearGradient(0, 0, 0, CH);
    grad.addColorStop(0, CFG.bgTop || "#fff7ed");
    grad.addColorStop(0.55, CFG.bgMid || "#fefce8");
    grad.addColorStop(1, CFG.bgBot || "#f0fdfa");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CW, CH);

    ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
    ctx.lineWidth = 1;
    for (let x = 0; x < CW; x += 60) { ctx.beginPath(); ctx.moveTo(x, 100); ctx.lineTo(x, CH); ctx.stroke(); }
    for (let y = 100; y < CH; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(CW, y); ctx.stroke(); }

    const flagColors = ["#ea580c", "#0f766e", "#4f46e5", "#eab308", "#ec4899"];
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 26); ctx.quadraticCurveTo(CW / 2, 54, CW, 26); ctx.stroke();
    for (let i = 0; i < 16; i++) {
      const fx = 32 + i * 62;
      const fy = 28 + Math.sin((i / 15) * Math.PI) * 14;
      ctx.fillStyle = flagColors[i % flagColors.length];
      ctx.beginPath(); ctx.moveTo(fx - 14, fy); ctx.lineTo(fx + 14, fy); ctx.lineTo(fx, fy + 24); ctx.closePath(); ctx.fill();
    }

    ctx.fillStyle = "#ffffff";
    drawRoundedRect(ctx, CW / 2 - 235, 16, 470, 44, 22);
    ctx.fill();
    ctx.strokeStyle = "#fdba74"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = "#9a3412";
    ctx.font = "bold 17px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(CFG.bannerTitle, CW / 2, 44);

    for (const tbl of TABLES) {
      const isHover = G.hoverTableId === tbl.id;
      ctx.save();
      ctx.translate(tbl.x, tbl.y);
      if (isHover) ctx.scale(1.06, 1.06);

      ctx.fillStyle = isHover ? tbl.bg : "#ffffff";
      drawRoundedRect(ctx, -94, -62, 188, 150, 22);
      ctx.fill();
      ctx.strokeStyle = tbl.color; ctx.lineWidth = isHover ? 4.5 : 2.5; ctx.stroke();

      ctx.fillStyle = tbl.color;
      drawRoundedRect(ctx, -94, -62, 188, 38, 18);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 16px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${tbl.icon} ${tbl.zh}`, 0, -37);

      ctx.fillStyle = "#475569";
      ctx.font = "bold 12.5px sans-serif";
      ctx.fillText(tbl.ja, 0, -4);

      const seated = G.seatedByTable[tbl.id] || [];
      if (seated.length) {
        seated.forEach((sg, si) => {
          const sx = -42 + si * 42;
          drawCharacter(ctx, sx, 46, sg, 0.52, 0);
        });
      } else {
        ctx.fillStyle = "rgba(148, 163, 184, 0.45)";
        ctx.font = "bold 12px sans-serif";
        ctx.fillText("ここにドラッグ / タップ", 0, 48);
      }
      ctx.restore();
    }

    ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
    drawRoundedRect(ctx, 290, 355, 440, 175, 24);
    ctx.fill();
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2; ctx.stroke();

    ctx.fillStyle = "#64748b";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("▼ 話している学生（上のテーブルへドラッグ、またはテーブルをタップ！）", CW / 2, 382);

    const g = curGuest();
    if (g && G.phase === "playing") {
      const bob = G.dragging ? 0 : Math.sin(ts / 220) * 4;
      const shakeX = G.shakeTtl > 0 ? Math.sin(ts / 25) * 10 : 0;
      drawCharacter(ctx, G.guestPos.x + shakeX, G.guestPos.y, g, G.dragging ? 1.12 : 1.0, bob);
    }

    for (let i = G.particles.length - 1; i >= 0; i--) {
      const p = G.particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.14; p.life -= dt * 1.4;
      if (p.life <= 0) { G.particles.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }

    if (G.feedbackBanner) {
      ctx.save();
      ctx.fillStyle = G.feedbackBanner.ok ? "#059669" : "#dc2626";
      drawRoundedRect(ctx, CW / 2 - 210, 305, 420, 40, 20);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 16px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(G.feedbackBanner.text, CW / 2, 331);
      ctx.restore();
    }

    requestAnimationFrame(renderFrame);
  }

  function toCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CW,
      y: ((e.clientY - rect.top) / rect.height) * CH
    };
  }

  function hitTable(x, y) {
    for (const t of TABLES) {
      if (Math.abs(x - t.x) <= 96 && Math.abs(y - t.y) <= 78) return t.id;
    }
    return null;
  }

  function bindCanvasEvents() {
    canvas.addEventListener("pointerdown", (e) => {
      if (G.phase !== "playing") return;
      const pt = toCanvasCoords(e);
      const tHit = hitTable(pt.x, pt.y);
      if (tHit) { handleTableSelect(tHit); return; }
      if (Math.hypot(pt.x - G.guestPos.x, pt.y - G.guestPos.y) <= 75) {
        G.dragging = true;
        SFX.pop();
        canvas.setPointerCapture?.(e.pointerId);
      }
    });
    canvas.addEventListener("pointermove", (e) => {
      if (G.phase !== "playing") return;
      const pt = toCanvasCoords(e);
      G.hoverTableId = hitTable(pt.x, pt.y);
      if (G.dragging) { G.guestPos.x = pt.x; G.guestPos.y = pt.y; }
    });
    const endDrag = (e) => {
      if (!G.dragging) return;
      G.dragging = false;
      const pt = toCanvasCoords(e);
      const tHit = hitTable(pt.x, pt.y);
      if (tHit) handleTableSelect(tHit);
      else G.guestPos = { x: GUEST_HOME.x, y: GUEST_HOME.y };
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
  }

  function hideOverlays() {
    document.querySelectorAll(".g-overlay").forEach((el) => el.classList.add("hidden"));
  }

  function showRoundModal(timeout = false) {
    const ov = document.getElementById("ov-round");
    if (!ov) return;
    document.getElementById("ov-round-title").textContent = timeout
      ? `⏰ ラウンド ${G.roundIdx + 1} 終了`
      : `🎉 ラウンド ${G.roundIdx + 1} クリア！`;
    document.getElementById("ov-round-desc").textContent =
      `現在スコア：${G.score} 点（このラウンド ${G.roundHits} / ${curRound().guests.length} 人案内成功）`;
    document.getElementById("ov-round-next-title").textContent = `次：${ROUNDS[G.roundIdx + 1].title}`;
    ov.classList.remove("hidden");
  }

  function showFinalModal() {
    const ov = document.getElementById("ov-final");
    if (!ov) return;
    const pct = Math.min(100, Math.round((G.totalHits / Math.max(1, G.totalGuests)) * 100));
    const rank = pct >= 90 && G.mistakes.length === 0 ? "S（バンバン達人！）" : pct >= 80 ? "A（すばらしい！）" : pct >= 60 ? "B（合格！）" : "C（もう一回！）";
    document.getElementById("ov-final-score").textContent = `${G.score} 点（成功 ${G.totalHits}/${G.totalGuests}人 ・ ランク ${rank}）`;
    const mBox = document.getElementById("ov-final-mistakes");
    if (mBox) {
      mBox.innerHTML = G.mistakes.length
        ? `<div style="text-align:left;margin-top:10px;background:#fff7ed;padding:10px 12px;border-radius:10px;font-size:0.84rem;">
            <strong>📝 まちがえた表現を復習しよう：</strong>
            ${G.mistakes.map((m) => `<div style="margin-top:5px;">・<strong>${m.zh}</strong>（正解：${m.right}）</div>`).join("")}
          </div>`
        : `<div style="margin-top:8px;color:#059669;font-weight:800;">🌟 ノーミス完全クリア！完璧なリスニング力です！</div>`;
    }
    ov.classList.remove("hidden");
  }

  function hydrateLessonUI() {
    document.title = `${CFG.pageTitle}｜バンバン！中国語 インタラクティブ学習Web`;
    const brand = document.getElementById("game-brand-title");
    if (brand) brand.textContent = `🎮 バンバン！中国語 ${CFG.pageTitle}`;
    const backLinks = document.querySelectorAll("[data-back-lesson]");
    backLinks.forEach((a) => { a.href = `index.html?lesson=${LESSON_NUM}`; });

    const modalTitle = document.getElementById("start-modal-title");
    if (modalTitle) modalTitle.textContent = CFG.bannerTitle;
    const modalSub = document.getElementById("start-modal-sub");
    if (modalSub) modalSub.textContent = CFG.subtitle;
    const sampleTitle = document.getElementById("start-sample-title");
    if (sampleTitle) sampleTitle.textContent = `📘 このゲームで使う第${LESSON_NUM}課の表現（押すと発音）：`;

    const sampleRow = document.getElementById("start-sample-row");
    if (sampleRow) {
      sampleRow.innerHTML = CFG.samples
        .map((s) => `<button type="button" class="btn" style="padding:4px 9px;font-size:0.8rem;" data-sample-zh="${s.zh}">${s.label}</button>`)
        .join("");
      sampleRow.querySelectorAll("[data-sample-zh]").forEach((btn) => {
        btn.addEventListener("click", () => VOICE?.speakZh(btn.dataset.sampleZh));
      });
    }

    // Lesson switcher pills inside game header
    const switcher = document.getElementById("game-lesson-pills");
    if (switcher) {
      switcher.innerHTML = Object.keys(ALL_GAMES)
        .map(Number)
        .sort((a, b) => a - b)
        .map((n) => `<a href="game.html?lesson=${n}" class="btn ${n === LESSON_NUM ? "btn-primary" : ""}" style="padding:5px 11px;font-size:0.8rem;">第${n}課</a>`)
        .join("");
    }
  }

  function init() {
    canvas = document.getElementById("gameCanvas");
    if (!canvas) return;
    canvas.width = CW;
    canvas.height = CH;
    ctx = canvas.getContext("2d");
    hydrateLessonUI();
    bindCanvasEvents();

    document.getElementById("opt-speak")?.addEventListener("change", (e) => { G.optSpeak = e.target.checked; });
    document.getElementById("opt-zh")?.addEventListener("change", (e) => { G.optShowZh = e.target.checked; });
    document.getElementById("opt-py")?.addEventListener("change", (e) => { G.optShowPy = e.target.checked; });
    document.getElementById("opt-sfx")?.addEventListener("change", (e) => { G.optSfx = e.target.checked; SFX.enabled = G.optSfx; });

    document.getElementById("btn-game-start")?.addEventListener("click", startNewGame);
    document.getElementById("btn-next-round")?.addEventListener("click", () => startRound(G.roundIdx + 1));
    document.getElementById("btn-replay-game")?.addEventListener("click", startNewGame);
    document.getElementById("btn-replay-voice")?.addEventListener("click", speakCurrentGuest);
    document.getElementById("btn-temp-reveal")?.addEventListener("click", () => {
      G.tempRevealZh = !G.tempRevealZh;
      updateHud();
    });

    requestAnimationFrame(renderFrame);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
