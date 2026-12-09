/**
 * 『バンバン！中国語』第9課・第10課 統合アプリ メインロジック
 */
(function () {
  "use strict";

  const LESSONS = window.BANBAN_LESSONS || {};
  const LESSON_NUMS = Object.keys(LESSONS).map(Number).sort((a, b) => a - b);
  const VOICE = window.JiwajiwaVoice;
  const SVGS = window.BANBAN_SVG_ICONS || {};

  function getInitialLesson() {
    const params = new URLSearchParams(window.location.search);
    const num = Number(params.get("lesson"));
    if (LESSONS[num]) return num;
    return LESSON_NUMS[0] || 9;
  }

  let currentLessonNum = getInitialLesson();
  let DATA = LESSONS[currentLessonNum];
  let currentTab = "kaiwa";
  let currentPictures = [];
  let revealedPicIds = new Set();
  let currentPicSingleIdx = 0;
  let currentPwId = "pw1";
  let currentPwRole = "A";
  let speakLevel = 1;
  let activeRecognition = null;
  let vocabChunks = [];
  let currentVocabStep = 0;
  let vocabMode = "study";
  let quizIndex = 0;
  let quizCorrect = 0;
  let aiMode = "roleplay";

  // ミニゲーム状態
  let gameIdx = 0;
  let gameScore = 0;
  let gameAnswered = false;

  function storageKey(num) { return `banban_l${num}_state_v1`; }

  function makeDefaultState(data) {
    return {
      stamps: { kaiwa: false, bunpo: false, game: false, pictures: false, pairwork: false, speaking: false, vocabai: false },
      vocabStepsDone: [],
      clearedSpeakLines: [],
      bestGameScore: 0,
      canDo: {},
      questionMemo: "",
      essayDraft: (data.aiPrompts && data.aiPrompts.defaultEssay) || "",
      pw2Memo: ""
    };
  }

  function loadLessonState(num) {
    const data = LESSONS[num];
    const def = makeDefaultState(data);
    try {
      const raw = localStorage.getItem(storageKey(num));
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return { ...def, ...parsed, stamps: { ...def.stamps, ...(parsed.stamps || {}) } };
    } catch (_) {
      return def;
    }
  }

  let state = loadLessonState(currentLessonNum);

  function saveState() {
    try { localStorage.setItem(storageKey(currentLessonNum), JSON.stringify(state)); } catch (_) {}
    updateStampUI();
    renderLessonSwitcher();
  }

  function earnStamp(key, msg) {
    if (!state.stamps[key]) {
      state.stamps[key] = true;
      saveState();
      if (msg) showToast("🔥 棒棒スタンプ獲得！" + msg);
    }
  }

  function updateStampUI() {
    const keys = Object.keys(state.stamps);
    const count = keys.filter((k) => state.stamps[k]).length;
    document.getElementById("stampCounter").textContent = `🔥 棒棒スタンプ ${count} / ${keys.length}`;
    keys.forEach((k) => {
      const el = document.getElementById("chk-" + k);
      if (el) el.textContent = state.stamps[k] ? "✓" : "";
    });
  }

  let toastTimer = null;
  function showToast(text) {
    const el = document.getElementById("toast");
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // ==================== 課セレクター ====================
  function renderLessonSwitcher() {
    const nav = document.getElementById("lessonSwitcher");
    nav.innerHTML = LESSON_NUMS.map((num) => {
      const d = LESSONS[num];
      const st = num === currentLessonNum ? state : loadLessonState(num);
      const cnt = Object.values(st.stamps).filter(Boolean).length;
      const isActive = num === currentLessonNum;
      return `
        <button type="button" class="lesson-pill ${isActive ? "active" : ""}" data-lesson="${num}" aria-current="${isActive ? "page" : "false"}">
          <div class="lesson-pill-top">
            <span>第${num}課（${escapeHtml(d.meta.lessonPinyin)}）</span>
            <span class="lesson-pill-stamp">${cnt === 7 ? "★棒棒！" : `${cnt}/7`}</span>
          </div>
          <div class="lesson-pill-zh zh">${escapeHtml(d.meta.titleZh)}　<span style="font-size:0.8rem;font-weight:600;opacity:0.85;">${escapeHtml(d.meta.titleJa)}</span></div>
        </button>`;
    }).join("");
  }

  function loadLesson(num, opts = {}) {
    if (!LESSONS[num]) return;
    VOICE.stopAll();
    if (activeRecognition) { try { activeRecognition.stop(); } catch (_) {} activeRecognition = null; }

    currentLessonNum = num;
    DATA = LESSONS[num];
    state = loadLessonState(num);

    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lesson", String(num));
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}

    document.title = `バンバン！中国語｜第${num}課 ${DATA.meta.titleZh}`;
    document.getElementById("heroTitleZh").textContent = DATA.meta.titleZh;
    document.getElementById("heroTitlePy").textContent = DATA.meta.titlePy;
    document.getElementById("heroTitleJa").textContent = `${DATA.meta.titleJa}　｜　${DATA.meta.grammarTagsSummary}`;
    document.getElementById("heroSceneImg").src = DATA.meta.sceneImg;

    currentPictures = [...DATA.pictureCards];
    revealedPicIds = new Set();
    currentPicSingleIdx = 0;
    currentPwId = "pw1";
    currentPwRole = "A";
    speakLevel = 1;
    gameIdx = 0;
    gameScore = 0;
    gameAnswered = false;
    vocabChunks = [];
    for (let i = 0; i < DATA.vocab.length; i += 4) vocabChunks.push(DATA.vocab.slice(i, i + 4));
    currentVocabStep = 0;
    vocabMode = "study";
    quizIndex = 0;
    quizCorrect = 0;
    aiMode = "roleplay";

    renderLessonSwitcher();
    updateStampUI();
    setBookMode(currentTab === "bunpo" ? "bunpo" : "kaiwa");
    renderKaiwa();
    renderBunpo();
    renderGame();
    setupPictureFilters();
    renderPictures();
    setupPairWorkHeader();
    renderPairWork();
    setupSpeakingControls();
    renderSpeaking();
    setupVocabHeader();
    renderVocabStage();
    setupAiButtons();
    renderAiTodo();
    renderCanDo();

    if (opts.notify) showToast(`📖 第${num}課「${DATA.meta.titleZh}」に切り替えました`);
  }

  function setBookMode(mode) {
    const isBunpo = mode === "bunpo";
    document.body.classList.toggle("mode-bunpo", isBunpo);
    document.body.classList.toggle("mode-kaiwa", !isBunpo);
    document.getElementById("btnModeKaiwa").classList.toggle("active-kaiwa", !isBunpo);
    document.getElementById("btnModeBunpo").classList.toggle("active-bunpo", isBunpo);
    document.getElementById("brandModeLabel").textContent = isBunpo
      ? `第${currentLessonNum}課 文法要点・ドリル`
      : `第${currentLessonNum}課 本文会話・5技能アプリ`;
    document.getElementById("heroBadge").textContent = isBunpo
      ? `${DATA.meta.lessonLabel} 文法要点（${DATA.meta.lessonPinyin}）`
      : `${DATA.meta.lessonLabel} 本文（${DATA.meta.lessonPinyin}）`;
    document.getElementById("brandMascot").src = isBunpo ? DATA.meta.avatars.aili : DATA.meta.avatars.narumi;
  }

  function switchTab(tabId) {
    currentTab = tabId;
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });
    document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("active", p.id === "panel-" + tabId));
    if (tabId === "bunpo") { setBookMode("bunpo"); earnStamp("bunpo", `第${currentLessonNum}課の文法要点を確認`); }
    else if (tabId === "kaiwa") setBookMode("kaiwa");
    else if (tabId === "pictures") earnStamp("pictures", "授業で見せる絵を開きました");
    else if (tabId === "pairwork") earnStamp("pairwork", "ペアワークを開きました");
  }

  function jumpToGrammar(grammarId) {
    switchTab("bunpo");
    const target = document.getElementById("grammar-" + grammarId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.remove("highlight-jump");
      void target.offsetWidth;
      target.classList.add("highlight-jump");
      showToast("📘 該当の文法要点へ移動しました");
    }
  }

  function jumpToDialogueLine(lineId) {
    switchTab("kaiwa");
    const target = document.getElementById("line-" + lineId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      document.querySelectorAll(".highlight-line").forEach((el) => el.classList.remove("highlight-line"));
      target.classList.add("highlight-line");
      setTimeout(() => target.classList.remove("highlight-line"), 2600);
      showToast("📖 本文会話の該当セリフへ戻りました");
    }
  }

  // ==================== 1. 本文会話 ====================
  function renderKaiwa() {
    const container = document.getElementById("kaiwaContent");
    const gMap = Object.fromEntries(DATA.grammarPoints.map((g) => [g.id, g]));
    container.innerHTML = DATA.dialogues.map((dlg) => `
      <article class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">${escapeHtml(dlg.title)}（${escapeHtml(dlg.scene)}）</h2>
            <p class="card-subtitle">セリフを押すと1文ずつ発音します。青いバッジで文法要点へ直接ジャンプできます。</p>
          </div>
          <div class="toolbar-group">
            <button type="button" class="btn btn-audio" data-track="${dlg.audioTrack}">🔊 ${escapeHtml(dlg.audioLabel)}</button>
            <button type="button" class="btn btn-sm" data-goto-speak="1">🎤 台本で話す</button>
          </div>
        </div>
        <div class="dialogue-list">
          ${dlg.lines.map((line, idx) => {
            const gBadges = (line.grammarRefs || []).map((gid) => {
              const g = gMap[gid];
              return g ? `<button type="button" class="grammar-pill" data-jump-grammar="${gid}">📘 文法：${escapeHtml(g.shortTag)} →</button>` : "";
            }).join("");
            return `
              <div class="dialogue-line" id="line-${line.id}">
                <div class="speaker-badge ${idx % 2 === 1 ? "alt" : ""}">${escapeHtml(line.speaker)}</div>
                <div class="line-body">
                  <div class="line-zh zh" data-speak="${escapeHtml(line.zh)}">${escapeHtml(line.zh)}</div>
                  <div class="line-py py">${escapeHtml(line.py)}</div>
                  <div class="line-ja">${escapeHtml(line.ja)}</div>
                  ${gBadges ? `<div class="grammar-link-row">${gBadges}</div>` : ""}
                </div>
                <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(line.zh)}">🔊</button>
              </div>`;
          }).join("")}
        </div>
      </article>`).join("");
    container.classList.toggle("hide-py", !document.getElementById("toggleKaiwaPy").checked);
    container.classList.toggle("hide-ja", !document.getElementById("toggleKaiwaJa").checked);
  }

  // ==================== 2. 文法要点 ====================
  function renderBunpo() {
    const container = document.getElementById("bunpoContent");
    container.innerHTML = DATA.grammarPoints.map((g) => `
      <article class="card" id="grammar-${g.id}">
        <div class="card-header">
          <div>
            <span class="hero-badge" style="margin-bottom:4px;">${escapeHtml(g.bunpoRef)}</span>
            <h2 class="card-title">${escapeHtml(g.title)}</h2>
          </div>
          <button type="button" class="btn btn-audio" data-track="${g.audioTrack}">🔊 ${escapeHtml(g.audioLabel)}</button>
        </div>
        <p style="margin:0 0 10px;line-height:1.65;">${escapeHtml(g.summary)}</p>
        <div class="formula-box">${escapeHtml(g.formula)}</div>
        <div class="negation-note">${escapeHtml(g.negation)}</div>
        <div style="margin:12px 0;">
          <div style="font-size:0.8rem;font-weight:800;color:var(--text-sub);margin-bottom:6px;">📖 本文の該当セリフで確認する：</div>
          <div class="grammar-link-row" style="margin-top:0;">
            ${g.dialogueLinks.map((dl) => `<button type="button" class="kaiwa-pill" data-jump-line="${dl.lineId}">← ${escapeHtml(dl.label)}</button>`).join("")}
          </div>
        </div>
        <div style="margin-top:14px;">
          <div style="font-size:0.86rem;font-weight:800;color:var(--primary-dark);margin-bottom:8px;">例文（クリックで読み上げ）</div>
          ${g.examples.map((ex, idx) => `
            <div class="example-item">
              <div>
                <div class="ex-zh zh" style="cursor:pointer;" data-speak="${escapeHtml(ex.zh)}">${idx + 1}. ${escapeHtml(ex.zh)}</div>
                <div class="ex-py py">${escapeHtml(ex.py)}</div>
                <div class="ex-ja">${escapeHtml(ex.ja)}</div>
              </div>
              <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(ex.zh)}">🔊</button>
            </div>`).join("")}
        </div>
        <div class="drill-box">
          <div class="drill-title">${escapeHtml(g.drill.title)}</div>
          ${g.drill.items.map((item, idx) => `
            <div class="drill-row">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <div class="zh" style="font-size:1.05rem;font-weight:700;">(${idx + 1}) ${escapeHtml(item.zh)}</div>
                <div class="toolbar-group">
                  <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(item.zh)}">🔊 音声</button>
                  <button type="button" class="btn btn-sm" data-toggle-drill="${g.id}_${idx}">💡 答え・解説を見る</button>
                </div>
              </div>
              <div class="drill-answer" id="drill-${g.id}_${idx}">
                <div class="py" style="font-size:0.86rem;">${escapeHtml(item.py)}</div>
                <div style="font-weight:700;margin-top:2px;">訳：${escapeHtml(item.ja)}</div>
                <div style="font-size:0.82rem;color:#9c4a1a;margin-top:3px;">ポイント：${escapeHtml(item.tip)}</div>
              </div>
            </div>`).join("")}
        </div>
      </article>`).join("");
    container.classList.toggle("hide-py", !document.getElementById("toggleBunpoPy").checked);
    container.classList.toggle("hide-ja", !document.getElementById("toggleBunpoJa").checked);
  }

  // ==================== 3. 🎮 状況タスク型ミニゲーム ====================
  function renderGame() {
    const mg = DATA.miniGame;
    document.getElementById("gameTitle").textContent = mg.title;
    document.getElementById("gameSubtitle").textContent = mg.subtitle;
    const stageEl = document.getElementById("gameStage");

    if (gameIdx >= mg.stages.length) {
      const pct = Math.round((gameScore / mg.stages.length) * 100);
      if (pct > (state.bestGameScore || 0)) {
        state.bestGameScore = pct;
        saveState();
      }
      if (pct >= 66) earnStamp("game", `状況ミニゲーム ${pct}点クリア！`);
      stageEl.innerHTML = `
        <div class="game-shell" style="text-align:center;padding:28px;">
          <div style="font-size:2.4rem;">${pct === 100 ? "🏆" : pct >= 66 ? "🎉" : "💪"}</div>
          <h3 style="margin:8px 0 4px;font-size:1.4rem;color:var(--primary-dark);">
            スコア：${pct}点（${gameScore} / ${mg.stages.length} ミッション正解）
          </h3>
          <p style="font-size:0.9rem;color:var(--text-sub);margin:4px 0 14px;">
            最高スコア：<strong>${state.bestGameScore}点</strong>　｜　${pct === 100 ? "棒棒！（バンバン！）全問パーフェクトです！" : "もう一度挑戦して100点を目指そう！"}
          </p>
          <button type="button" class="btn btn-primary" id="btnGameReplay">🔁 もういちど挑戦する</button>
        </div>`;
      document.getElementById("btnGameReplay").addEventListener("click", () => {
        gameIdx = 0; gameScore = 0; gameAnswered = false; renderGame();
      });
      return;
    }

    const st = mg.stages[gameIdx];
    gameAnswered = false;
    stageEl.innerHTML = `
      <div class="game-shell">
        <div class="game-status-bar">
          <span class="hero-badge" style="margin:0;">${escapeHtml(st.scene)}</span>
          <span style="font-size:0.84rem;font-weight:800;color:var(--primary-dark);">現在スコア：${gameScore} / ${mg.stages.length}（最高 ${state.bestGameScore || 0}点）</span>
        </div>
        <div class="game-chat-bubble">
          <img src="${mg.partnerAvatar}" alt="${escapeHtml(mg.partnerName)}" class="game-avatar" />
          <div>
            <div style="font-size:0.78rem;font-weight:800;color:var(--text-sub);margin-bottom:3px;">${escapeHtml(mg.partnerName)}</div>
            <div style="font-size:0.98rem;font-weight:700;line-height:1.55;">${escapeHtml(st.partnerMsg)}</div>
          </div>
        </div>
        <div style="font-size:0.88rem;font-weight:800;margin-bottom:10px;color:var(--primary-dark);">▶ ${escapeHtml(st.prompt)}</div>
        <div class="game-choices" id="gameChoices">
          ${st.choices.map((c, idx) => `
            <button type="button" class="game-choice-btn zh" data-choice-idx="${idx}">${idx + 1}. ${escapeHtml(c.text)}</button>`).join("")}
        </div>
        <div id="gameFeedbackArea"></div>
      </div>`;

    document.getElementById("gameChoices").addEventListener("click", (e) => {
      if (gameAnswered) return;
      const btn = e.target.closest("[data-choice-idx]");
      if (!btn) return;
      gameAnswered = true;
      const idx = Number(btn.dataset.choiceIdx);
      const picked = st.choices[idx];
      const allBtns = document.querySelectorAll("#gameChoices .game-choice-btn");
      allBtns.forEach((b, i) => {
        b.disabled = true;
        if (st.choices[i].ok) b.classList.add("is-correct");
        else if (i === idx && !picked.ok) b.classList.add("is-wrong");
      });
      if (picked.ok) {
        gameScore++;
        VOICE.speakZh(picked.text);
      }
      const okChoice = st.choices.find((c) => c.ok);
      document.getElementById("gameFeedbackArea").innerHTML = `
        <div class="game-feedback ${picked.ok ? "ok" : "ng"}">
          ${picked.ok ? "⭕ 正解！" : "❌ 惜しい！"} ${escapeHtml(picked.fb)}
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            ${okChoice ? `<button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(okChoice.text)}">🔊 正解文を聴く</button>` : ""}
            <button type="button" class="btn btn-sm btn-primary" id="btnNextStage">${gameIdx < mg.stages.length - 1 ? "次のミッションへ →" : "結果を見る 🏆"}</button>
          </div>
        </div>`;
      document.getElementById("gameFeedbackArea").addEventListener("click", (ev) => {
        const sp = ev.target.closest("[data-speak]");
        if (sp) VOICE.speakZh(sp.dataset.speak, { btnEl: sp });
      });
      document.getElementById("btnNextStage").addEventListener("click", () => {
        gameIdx++;
        renderGame();
      });
    });
  }

  // ==================== 4. 授業で見せる絵 ====================
  function setupPictureFilters() {
    const sel = document.getElementById("picCategoryFilter");
    sel.innerHTML = DATA.pictureCategories.map((c) => `<option value="${escapeHtml(c.value)}">${escapeHtml(c.label)}</option>`).join("");
    sel.value = "all";
    currentPicSingleIdx = 0;
  }

  function getCategoryPictures() {
    const cat = document.getElementById("picCategoryFilter").value;
    return cat === "all" ? [...currentPictures] : currentPictures.filter((p) => p.category === cat);
  }

  function getFilteredPictures() {
    const countVal = document.getElementById("picCountSelect").value;
    let list = getCategoryPictures();
    if (countVal === "1" || countVal === "2") {
      if (!list.length) return [];
      const pageSize = Number(countVal);
      const totalPages = Math.ceil(list.length / pageSize);
      currentPicSingleIdx = ((currentPicSingleIdx % totalPages) + totalPages) % totalPages;
      const start = currentPicSingleIdx * pageSize;
      return list.slice(start, start + pageSize);
    }
    if (countVal !== "all") list = list.slice(0, Number(countVal));
    return list;
  }

  function renderPictures() {
    const grid = document.getElementById("pictureGrid");
    const countVal = document.getElementById("picCountSelect").value;
    const isSingle = countVal === "1";
    const isPair = countVal === "2";
    const isPaged = isSingle || isPair;
    const fullCatList = getCategoryPictures();
    const shown = getFilteredPictures();

    grid.classList.toggle("single-mode", isSingle);
    grid.classList.toggle("pair-mode", isPair);
    const nav = document.getElementById("picSingleNav");
    const counter = document.getElementById("picSingleCounter");
    if (nav) {
      nav.style.display = isPaged && fullCatList.length > 0 ? "flex" : "none";
      if (counter && fullCatList.length > 0) {
        const pageSize = Number(countVal);
        const start = currentPicSingleIdx * pageSize + 1;
        const end = Math.min(fullCatList.length, start + shown.length - 1);
        counter.textContent = start === end ? `${start} / ${fullCatList.length}` : `${start}〜${end} / ${fullCatList.length}`;
      }
    }

    grid.innerHTML = shown.map((card) => {
      const isRev = revealedPicIds.has(card.id);
      return `
        <div class="pic-card ${isRev ? "revealed" : ""}" data-pic-id="${card.id}">
          <div class="pic-cat-tag">${escapeHtml(card.categoryLabel)}</div>
          <div class="pic-svg-wrap">${SVGS[card.iconKey] || ""}</div>
          <div class="pic-meta">
            ${isRev
              ? `<div class="pic-zh zh">${escapeHtml(card.zh)}</div>
                 <div class="pic-py py">${escapeHtml(card.py)}</div>
                 <div class="pic-ja">${escapeHtml(card.ja)}</div>
                 <div style="margin-top:6px;"><button type="button" class="btn btn-sm btn-audio" data-pic-sentence="${escapeHtml(card.sentence)}">🔊 例文で聴く</button></div>`
              : `<span class="pic-hidden-hint">👆 押して中国語を表示</span>`}
          </div>
        </div>`;
    }).join("");
  }

  // ==================== 5. ペアワーク A/B ====================
  function setupPairWorkHeader() {
    document.getElementById("btnPw1").textContent = "① " + DATA.pairWork[0].title.replace(/^ペアワーク①：/, "").slice(0, 14);
    document.getElementById("btnPw2").textContent = "② " + DATA.pairWork[1].title.replace(/^ペアワーク②：/, "").slice(0, 14);
    document.getElementById("btnPw1").classList.add("btn-primary");
    document.getElementById("btnPw2").classList.remove("btn-primary");
    document.querySelectorAll("#pwRoleSelector .role-card-btn").forEach((b) => {
      b.classList.remove("active-a", "active-b", "active-all");
      if (b.dataset.role === "A") b.classList.add("active-a");
    });
  }

  function renderPairWork() {
    const pw = DATA.pairWork.find((p) => p.id === currentPwId) || DATA.pairWork[0];
    const box = document.getElementById("pairWorkContent");
    const hintsHtml = `
      <details style="margin:12px 0;background:#f8fafc;border:1px solid var(--border);border-radius:12px;padding:10px 14px;">
        <summary style="cursor:pointer;font-weight:800;font-size:0.88rem;color:var(--primary-dark);">💡 使える質問フレーズ・ヒントを見る（押すと音声再生）</summary>
        <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
          ${pw.hints.map((h) => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;padding:8px 10px;border-radius:8px;border:1px solid var(--border);">
              <div>
                <div class="zh" style="font-weight:700;">${escapeHtml(h.zh)}</div>
                <div class="py" style="font-size:0.82rem;">${escapeHtml(h.py)} ／ ${escapeHtml(h.ja)}</div>
              </div>
              <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(h.zh)}">🔊</button>
            </div>`).join("")}
        </div>
      </details>`;

    if (pw.rows) {
      const renderCell = (cell) => {
        if (currentPwRole === "ALL" || cell.visibleTo === currentPwRole) {
          return `<td>
            <div class="zh" style="font-weight:800;font-size:0.98rem;cursor:pointer;" data-speak="${escapeHtml(cell.zh)}">🔊 ${escapeHtml(cell.zh)}</div>
            <div class="py" style="font-size:0.78rem;">${escapeHtml(cell.py)}</div>
            <div style="font-size:0.78rem;color:var(--text-sub);">${escapeHtml(cell.ja)}</div>
          </td>`;
        }
        return `<td class="pw-cell-gap"><span class="pw-gap-badge">？ 相手に中国語で聞こう</span><input type="text" class="pw-input" placeholder="聞き取った内容メモ..." /></td>`;
      };
      box.innerHTML = `
        <h3 style="margin:0 0 4px;font-size:1.05rem;">${escapeHtml(pw.title)}</h3>
        <p style="margin:0 0 8px;font-size:0.86rem;color:var(--text-sub);">${escapeHtml(pw.subtitle)}</p>
        ${hintsHtml}
        <div class="pw-table-wrap"><table class="pw-table">
          <thead><tr>${pw.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead>
          <tbody>${pw.rows.map((r) => `<tr><td style="font-weight:800;">${escapeHtml(r.person)}</td>${renderCell(r.doing)}${renderCell(r.wearing)}${renderCell(r.club)}</tr>`).join("")}</tbody>
        </table></div>`;
    } else {
      const renderRoleCard = (roleKey) => {
        const rc = pw.roleCards[roleKey];
        return `
          <div class="pw-mission-box ${roleKey === "A" ? "role-a" : "role-b"}" style="margin-bottom:12px;">
            <h4 style="margin:0 0 6px;font-size:1.05rem;">${escapeHtml(rc.roleName)}</h4>
            <p style="margin:0 0 10px;font-size:0.88rem;line-height:1.55;">${escapeHtml(rc.mission)}</p>
            <ol style="margin:0;padding-left:20px;line-height:1.7;font-size:0.88rem;">${rc.checklist.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}</ol>
            <div class="secret-box">${escapeHtml(rc.secretInfo)}</div>
            ${roleKey === "A" ? `<div style="margin-top:12px;"><label style="display:block;font-size:0.82rem;font-weight:800;margin-bottom:4px;">📝 メモ欄</label><textarea id="pw2MemoArea" class="pw-input" rows="3">${escapeHtml(state.pw2Memo)}</textarea></div>` : ""}
          </div>`;
      };
      box.innerHTML = `<h3 style="margin:0 0 4px;font-size:1.05rem;">${escapeHtml(pw.title)}</h3><p style="margin:0 0 8px;font-size:0.86rem;color:var(--text-sub);">${escapeHtml(pw.subtitle)}</p>${hintsHtml}${currentPwRole === "ALL" ? renderRoleCard("A") + renderRoleCard("B") : renderRoleCard(currentPwRole)}`;
      const mEl = document.getElementById("pw2MemoArea");
      if (mEl) mEl.addEventListener("input", (e) => { state.pw2Memo = e.target.value; saveState(); });
    }
  }

  // ==================== 6. 台本で話す ====================
  function setupSpeakingControls() {
    const dlg = DATA.dialogues[0];
    const roleSel = document.getElementById("speakRoleSelect");
    roleSel.innerHTML = `<option value="ALL">全役シャドーイング</option>` + dlg.roles.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r)} 役を担当</option>`).join("");
    document.querySelectorAll("#speakLevelPills .level-pill").forEach((p) => p.classList.toggle("active", Number(p.dataset.level) === speakLevel));
  }

  function stripPunct(s) { return (s || "").replace(/[。，、！？!?,.\s：:；;（）()「」『』“”""'']/g, ""); }

  function evaluatePronunciation(targetZh, recognizedZh) {
    const tChars = Array.from(stripPunct(targetZh));
    const rChars = Array.from(stripPunct(recognizedZh));
    const n = tChars.length, m = rChars.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        dp[i][j] = tChars[i] === rChars[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const matched = new Array(n).fill(false), rMatched = new Array(m).fill(false);
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (tChars[i] === rChars[j]) { matched[i] = true; rMatched[j] = true; i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
      else j++;
    }
    const score = n ? Math.round((matched.filter(Boolean).length / n) * 100) : 0;
    const pMap = DATA.pinyinMap || {};
    const unmatchedR = rChars.filter((_, idx) => !rMatched[idx]);
    let rc = 0;
    const feedbacks = [];
    tChars.forEach((ch, idx) => {
      if (!matched[idx]) {
        const exp = pMap[ch] ? `${ch} (${pMap[ch]})` : ch;
        const heard = unmatchedR[rc++];
        if (heard) feedbacks.push(`「${exp}」が「${pMap[heard] ? `${heard} (${pMap[heard]})` : heard}」に聞こえました`);
        else feedbacks.push(`「${exp}」が聞き取れませんでした`);
      }
    });
    const coloredHtml = tChars.map((ch, idx) => `<span class="${matched[idx] ? "char-ok" : "char-ng"}">${escapeHtml(ch)}</span>`).join("");
    return { score, coloredHtml, feedbacks };
  }

  function renderSpeaking() {
    document.getElementById("speechSupportNotice").innerHTML = !VOICE.isRecognitionSupported()
      ? `<div class="negation-note">⚠️ お使いのブラウザはマイク音声認識非対応です。Chrome / Edge をおすすめします（下の「⌨️ 模擬チェック」で試せます）。</div>`
      : "";
    const lines = DATA.dialogues[0].lines;
    const myRole = document.getElementById("speakRoleSelect").value;
    document.getElementById("speakingList").innerHTML = lines.map((line) => {
      const isMine = myRole === "ALL" || line.speaker === myRole;
      const isCleared = state.clearedSpeakLines.includes(line.id);
      const promptHtml = speakLevel === 1
        ? `<div class="line-zh zh">${escapeHtml(line.zh)}</div><div class="line-py py">${escapeHtml(line.py)}</div><div class="line-ja">${escapeHtml(line.ja)}</div>`
        : speakLevel === 2
        ? `<div class="line-zh zh">${escapeHtml(line.zh)}</div><div class="line-ja">${escapeHtml(line.ja)}</div>`
        : `<div style="font-size:1.05rem;font-weight:800;color:var(--primary-dark);">${escapeHtml(line.ja)}</div>
           <details style="margin-top:6px;"><summary style="cursor:pointer;font-size:0.8rem;color:var(--text-sub);">💡 正解ヒントを見る</summary><div class="zh" style="margin-top:4px;font-weight:700;">${escapeHtml(line.zh)}</div><div class="py" style="font-size:0.84rem;">${escapeHtml(line.py)}</div></details>`;
      return `
        <div class="speak-card ${!isMine ? "is-partner" : ""} ${isCleared ? "is-cleared" : ""}" id="speak-card-${line.id}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="speaker-badge">${escapeHtml(line.speaker)}</span>
              ${isCleared ? `<span style="font-size:0.8rem;font-weight:800;color:#15803d;">★ クリア！</span>` : ""}
            </div>
            <div class="toolbar-group">
              <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(line.zh)}">🔊 お手本</button>
              ${isMine ? `<button type="button" class="btn btn-sm btn-accent" data-mic-line="${line.id}">🎤 声でチェック</button><button type="button" class="btn btn-sm" data-sim-line="${line.id}">⌨️ 模擬チェック</button>` : ""}
            </div>
          </div>
          ${promptHtml}
          <div id="speak-res-${line.id}"></div>
        </div>`;
    }).join("");
  }

  function showSpeakingResult(lineId, targetZh, spokenText) {
    const resBox = document.getElementById("speak-res-" + lineId);
    if (!resBox) return;
    if (!spokenText || !spokenText.trim()) { resBox.innerHTML = `<div class="diff-result">音声が聞き取れませんでした。もう一度お試しください。</div>`; return; }
    const ev = evaluatePronunciation(targetZh, spokenText);
    const cleared = ev.score >= 75;
    if (cleared && !state.clearedSpeakLines.includes(lineId)) {
      state.clearedSpeakLines.push(lineId);
      saveState();
      earnStamp("speaking", "台本で話すをクリア！");
      const c = document.getElementById("speak-card-" + lineId);
      if (c) c.classList.add("is-cleared");
    }
    resBox.innerHTML = `
      <div class="diff-result">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
          <strong>判定スコア：${ev.score}点 ${cleared ? "🎉 ★クリア！" : "（75点以上でクリア）"}</strong>
          <span style="font-size:0.8rem;color:var(--text-sub);">認識結果：<span class="zh">${escapeHtml(spokenText)}</span></span>
        </div>
        <div class="zh" style="font-size:1.2rem;line-height:1.8;">${ev.coloredHtml}</div>
        ${ev.feedbacks.length ? `<ul class="feedback-list">${ev.feedbacks.slice(0, 5).map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>` : `<div style="margin-top:6px;color:#15803d;font-weight:700;font-size:0.86rem;">棒棒！とてもクリアな発音です！</div>`}
      </div>`;
  }

  // ==================== 7. 単語・AI TODO・Can-Do ====================
  function setupVocabHeader() {
    document.getElementById("vocabCardTitle").textContent = `🃏 4語チャンク単語学習（第${currentLessonNum}課 全${DATA.vocab.length}語）`;
    document.getElementById("vocabTrackButtons").innerHTML = DATA.vocabAudioTracks.map((t) => `<button type="button" class="btn btn-sm btn-audio" data-track="${t.src}">🔊 ${escapeHtml(t.label)}</button>`).join("");
    document.getElementById("btnVocabStudy").classList.add("btn-primary");
    document.getElementById("btnVocabQuiz").classList.remove("btn-primary");
  }

  function renderVocabStage() {
    document.getElementById("vocabStepChips").innerHTML = vocabChunks.map((_, idx) => {
      const done = state.vocabStepsDone.includes(idx);
      return `<button type="button" class="step-chip ${idx === currentVocabStep ? "active" : ""} ${done ? "done" : ""}" data-vstep="${idx}">Step ${idx + 1} ${done ? "✓" : ""}</button>`;
    }).join("");
    document.getElementById("vocabProgressLabel").textContent = `クリア済み：${state.vocabStepsDone.length} / ${vocabChunks.length} ステップ`;
    const stage = document.getElementById("vocabStage");
    const words = vocabChunks[currentVocabStep] || [];

    if (vocabMode === "study") {
      stage.innerHTML = `
        <div class="vocab-grid">
          ${words.map((w) => `<div class="vocab-card" data-speak="${escapeHtml(w.zh)}"><div style="display:flex;justify-content:space-between;"><span style="font-size:0.74rem;color:var(--text-sub);font-weight:700;">#${w.id}</span><span>🔊</span></div><div class="vocab-zh zh">${escapeHtml(w.zh)}</div><div class="vocab-py py">${escapeHtml(w.py)}</div><div class="vocab-ja">${escapeHtml(w.ja)}</div></div>`).join("")}
        </div>
        <div style="margin-top:14px;text-align:right;"><button type="button" class="btn btn-primary" id="btnStartStepQuiz">この${words.length}語をチェックテストする →</button></div>`;
      document.getElementById("btnStartStepQuiz").addEventListener("click", () => {
        vocabMode = "quiz"; quizIndex = 0; quizCorrect = 0;
        document.getElementById("btnVocabQuiz").classList.add("btn-primary");
        document.getElementById("btnVocabStudy").classList.remove("btn-primary");
        renderVocabStage();
      });
    } else {
      if (quizIndex >= words.length) {
        const passed = quizCorrect === words.length;
        if (passed && !state.vocabStepsDone.includes(currentVocabStep)) {
          state.vocabStepsDone.push(currentVocabStep);
          saveState();
          earnStamp("vocabai", `単語Step ${currentVocabStep + 1}クリア！`);
        }
        stage.innerHTML = `<div style="text-align:center;padding:20px;background:var(--primary-soft);border-radius:14px;"><div style="font-size:1.3rem;font-weight:800;color:var(--primary-dark);">${passed ? "🎉 棒棒！Step " + (currentVocabStep + 1) + " クリア！" : `結果：${quizCorrect} / ${words.length} 問正解`}</div><div class="toolbar-group" style="justify-content:center;margin-top:12px;"><button type="button" class="btn" id="btnRetryQuiz">🔁 もういちど</button>${currentVocabStep < vocabChunks.length - 1 ? `<button type="button" class="btn btn-primary" id="btnNextStep">次のStep ${currentVocabStep + 2}へ →</button>` : ""}</div></div>`;
        document.getElementById("btnRetryQuiz").addEventListener("click", () => { quizIndex = 0; quizCorrect = 0; renderVocabStage(); });
        const nBtn = document.getElementById("btnNextStep");
        if (nBtn) nBtn.addEventListener("click", () => { currentVocabStep++; vocabMode = "study"; document.getElementById("btnVocabStudy").classList.add("btn-primary"); document.getElementById("btnVocabQuiz").classList.remove("btn-primary"); renderVocabStage(); });
        return;
      }
      const target = words[quizIndex];
      const options = [target, ...DATA.vocab.filter((w) => w.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
      stage.innerHTML = `<div style="background:#f8fafc;border:1.5px solid var(--border);border-radius:14px;padding:18px;"><div style="font-size:0.8rem;color:var(--text-sub);font-weight:700;">問題 ${quizIndex + 1} / ${words.length}</div><div style="display:flex;align-items:center;gap:12px;margin:8px 0 14px;"><span class="zh" style="font-size:1.8rem;font-weight:800;">${escapeHtml(target.zh)}</span><span class="py">${escapeHtml(target.py)}</span><button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(target.zh)}">🔊</button></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">${options.map((o) => `<button type="button" class="btn" style="padding:12px;justify-content:flex-start;" data-quiz-opt="${o.id}">${escapeHtml(o.ja)}</button>`).join("")}</div></div>`;
      stage.querySelectorAll("[data-quiz-opt]").forEach((btn) => btn.addEventListener("click", () => {
        if (Number(btn.dataset.quizOpt) === target.id) { quizCorrect++; showToast("⭕ 正解！"); } else showToast(`❌ 正解は「${target.ja}」`);
        quizIndex++; renderVocabStage();
      }));
    }
  }

  function setupAiButtons() {
    document.getElementById("btnAiRoleplay").classList.toggle("btn-primary", aiMode === "roleplay");
    document.getElementById("btnAiEssay").classList.toggle("btn-primary", aiMode === "essay");
  }

  function buildAiPrompt() {
    if (aiMode === "roleplay") return DATA.aiPrompts.roleplay;
    const draft = (state.essayDraft || "").trim() || "（ここに自分の中国語文を入れてください）";
    return `あなたは大学の中国語教師です。以下の学生の作文（『バンバン！中国語』第${currentLessonNum}課）を、中検・HSK対策も踏まえて添削してください。\n\n【第${currentLessonNum}課の目標文法】\n${DATA.aiPrompts.essayGrammar}\n\n【学生の中国語文】\n${draft}\n\n【出力形式】\n1. 良い点（褒めるポイント）\n2. 自然な中国語への添削案（簡体字＋ピンイン＋日本語訳）\n3. 修正した理由（初級者向けのやさしい文法解説）\n4. もう1文レベルアップさせる表現提案`;
  }

  function renderAiTodo() {
    const box = document.getElementById("aiTodoContent");
    box.innerHTML = `
      ${aiMode === "essay" ? `<div style="margin-bottom:12px;"><label style="display:block;font-size:0.84rem;font-weight:800;margin-bottom:5px;">✍️ 第${currentLessonNum}課の作文・翻訳を入力</label><textarea id="essayDraftInput" class="pw-input zh" rows="3">${escapeHtml(state.essayDraft)}</textarea></div>` : ""}
      <textarea id="aiPromptOutput" class="prompt-preview" readonly>${escapeHtml(buildAiPrompt())}</textarea>
      <div class="toolbar-group" style="margin-top:10px;">
        <button type="button" class="btn btn-primary" id="btnCopyAiPrompt">📋 プロンプトをコピー</button>
        <a href="https://gemini.google.com/" target="_blank" rel="noopener" class="btn btn-sm" style="text-decoration:none;">✨ Gemini を開く ↗</a>
        <a href="https://chatgpt.com/" target="_blank" rel="noopener" class="btn btn-sm" style="text-decoration:none;">💬 ChatGPT を開く ↗</a>
      </div>
      <p style="font-size:0.78rem;color:var(--text-sub);margin:8px 0 0;">※ 氏名・学籍番号などの個人情報は外部AIに入力しないでください。</p>`;
    const dEl = document.getElementById("essayDraftInput");
    if (dEl) dEl.addEventListener("input", (e) => { state.essayDraft = e.target.value; saveState(); document.getElementById("aiPromptOutput").value = buildAiPrompt(); });
    document.getElementById("btnCopyAiPrompt").addEventListener("click", () => {
      navigator.clipboard.writeText(document.getElementById("aiPromptOutput").value).then(() => {
        showToast("📋 プロンプトをコピーしました！");
        earnStamp("vocabai", "AI TODOプロンプトを活用しました");
      });
    });
  }

  function renderCanDo() {
    const box = document.getElementById("canDoContent");
    const levels = ["できた", "だいたい", "もう少し"];
    box.innerHTML = DATA.canDoItems.map((item) => `
      <div class="cando-row">
        <div style="font-size:0.88rem;font-weight:600;flex:1;min-width:220px;">${escapeHtml(item.text)}</div>
        <div class="cando-btns">${levels.map((lv) => `<button type="button" class="cando-btn ${state.canDo[item.id] === lv ? "selected" : ""}" data-cd-id="${item.id}" data-cd-val="${lv}">${lv}</button>`).join("")}</div>
      </div>`).join("") + `
      <div style="margin-top:12px;"><label style="display:block;font-size:0.84rem;font-weight:800;margin-bottom:5px;">❓ 不明点・先生に聞きたいメモ</label><textarea id="questionMemoInput" class="pw-input" rows="3">${escapeHtml(state.questionMemo)}</textarea></div>
      <div class="toolbar-group" style="margin-top:10px;"><button type="button" class="btn btn-primary" id="btnCopyReport">📤 先生・LMS提出用まとめをコピー</button></div>`;
    box.querySelectorAll("[data-cd-id]").forEach((btn) => btn.addEventListener("click", () => { state.canDo[btn.dataset.cdId] = btn.dataset.cdVal; saveState(); renderCanDo(); }));
    document.getElementById("questionMemoInput").addEventListener("input", (e) => { state.questionMemo = e.target.value; saveState(); });
    document.getElementById("btnCopyReport").addEventListener("click", () => {
      const lines = [
        `【バンバン！中国語 第${currentLessonNum}課 ふりかえり】`,
        `ミニゲーム最高点：${state.bestGameScore || 0}点`,
        `単語ステップ完了：${state.vocabStepsDone.length} / ${vocabChunks.length}`,
        `台本で話すクリア：${state.clearedSpeakLines.length} 文`,
        "--- Can-Do 自己評価 ---",
        ...DATA.canDoItems.map((i) => `・${i.text} → ${state.canDo[i.id] || "未評価"}`),
        "--- 不明点メモ ---",
        state.questionMemo || "（特になし）",
        "--- 作文下書き ---",
        state.essayDraft || "（未記入）"
      ];
      navigator.clipboard.writeText(lines.join("\n")).then(() => showToast("📤 提出用まとめをコピーしました！"));
    });
  }

  function bindAllEventsOnce() {
    document.getElementById("lessonSwitcher").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lesson]");
      if (btn && Number(btn.dataset.lesson) !== currentLessonNum) loadLesson(Number(btn.dataset.lesson), { notify: true });
    });
    document.getElementById("btnModeKaiwa").addEventListener("click", () => switchTab("kaiwa"));
    document.getElementById("btnModeBunpo").addEventListener("click", () => switchTab("bunpo"));
    document.querySelectorAll(".nav-tab").forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
    document.querySelectorAll(".speed-control button").forEach((btn) => btn.addEventListener("click", () => {
      VOICE.setRate(Number(btn.dataset.rate));
      document.querySelectorAll(".speed-control button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      showToast(`🔊 再生速度を ${btn.dataset.rate}x にしました`);
    }));
    document.getElementById("btnStopAudio").addEventListener("click", () => { VOICE.stopAll(); showToast("⏹ 音声を停止しました"); });

    const kaiwaBox = document.getElementById("kaiwaContent");
    kaiwaBox.addEventListener("click", (e) => {
      const tr = e.target.closest("[data-track]");
      if (tr) { VOICE.playTrack(tr.dataset.track, tr); earnStamp("kaiwa", "本文音声を聴きました"); return; }
      const sp = e.target.closest("[data-speak]");
      if (sp) { VOICE.speakZh(sp.dataset.speak, { btnEl: sp.tagName === "BUTTON" ? sp : null }); earnStamp("kaiwa", "本文を学習しました"); return; }
      const g = e.target.closest("[data-jump-grammar]");
      if (g) { jumpToGrammar(g.dataset.jumpGrammar); return; }
      if (e.target.closest("[data-goto-speak]")) switchTab("speaking");
    });
    document.getElementById("toggleKaiwaPy").addEventListener("change", (e) => kaiwaBox.classList.toggle("hide-py", !e.target.checked));
    document.getElementById("toggleKaiwaJa").addEventListener("change", (e) => kaiwaBox.classList.toggle("hide-ja", !e.target.checked));

    const bunpoBox = document.getElementById("bunpoContent");
    bunpoBox.addEventListener("click", (e) => {
      const tr = e.target.closest("[data-track]"); if (tr) { VOICE.playTrack(tr.dataset.track, tr); return; }
      const sp = e.target.closest("[data-speak]"); if (sp) { VOICE.speakZh(sp.dataset.speak, { btnEl: sp.tagName === "BUTTON" ? sp : null }); return; }
      const ln = e.target.closest("[data-jump-line]"); if (ln) { jumpToDialogueLine(ln.dataset.jumpLine); return; }
      const dr = e.target.closest("[data-toggle-drill]");
      if (dr) { const b = document.getElementById("drill-" + dr.dataset.toggleDrill); if (b) dr.textContent = b.classList.toggle("open") ? "🙈 かくす" : "💡 答え・解説を見る"; }
    });
    document.getElementById("toggleBunpoPy").addEventListener("change", (e) => bunpoBox.classList.toggle("hide-py", !e.target.checked));
    document.getElementById("toggleBunpoJa").addEventListener("change", (e) => bunpoBox.classList.toggle("hide-ja", !e.target.checked));

    document.getElementById("btnRestartGame").addEventListener("click", () => { gameIdx = 0; gameScore = 0; gameAnswered = false; renderGame(); });

    document.getElementById("pictureGrid").addEventListener("click", (e) => {
      const sb = e.target.closest("[data-pic-sentence]");
      if (sb) { e.stopPropagation(); VOICE.speakZh(sb.dataset.picSentence, { btnEl: sb }); return; }
      const c = e.target.closest("[data-pic-id]"); if (!c) return;
      const card = DATA.pictureCards.find((p) => p.id === c.dataset.picId); if (!card) return;
      if (revealedPicIds.has(card.id)) revealedPicIds.delete(card.id);
      else { revealedPicIds.add(card.id); if (document.getElementById("togglePicSpeak").checked) VOICE.speakZh(card.zh); }
      renderPictures();
    });
    document.getElementById("picCategoryFilter").addEventListener("change", () => { currentPicSingleIdx = 0; renderPictures(); });
    document.getElementById("picCountSelect").addEventListener("change", () => { currentPicSingleIdx = 0; renderPictures(); });
    document.getElementById("btnPicPrev").addEventListener("click", () => { currentPicSingleIdx--; renderPictures(); });
    document.getElementById("btnPicNext").addEventListener("click", () => { currentPicSingleIdx++; renderPictures(); });
    document.addEventListener("keydown", (e) => {
      const cv = document.getElementById("picCountSelect").value;
      if (currentTab !== "pictures" || (cv !== "1" && cv !== "2")) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); currentPicSingleIdx--; renderPictures(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); currentPicSingleIdx++; renderPictures(); }
      else if (e.key === " ") {
        e.preventDefault();
        const curList = getFilteredPictures();
        if (!curList.length) return;
        const allRev = curList.every((c) => revealedPicIds.has(c.id));
        if (allRev) curList.forEach((c) => revealedPicIds.delete(c.id));
        else {
          curList.forEach((c) => revealedPicIds.add(c.id));
          if (curList.length === 1 && document.getElementById("togglePicSpeak").checked) VOICE.speakZh(curList[0].zh);
        }
        renderPictures();
      }
    });
    document.getElementById("btnPicShuffle").addEventListener("click", () => {
      for (let i = currentPictures.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [currentPictures[i], currentPictures[j]] = [currentPictures[j], currentPictures[i]]; }
      currentPicSingleIdx = 0;
      renderPictures(); showToast("🔀 シャッフルしました");
    });
    document.getElementById("btnPicShowAll").addEventListener("click", () => { getFilteredPictures().forEach((c) => revealedPicIds.add(c.id)); renderPictures(); });
    document.getElementById("btnPicHideAll").addEventListener("click", () => { revealedPicIds.clear(); renderPictures(); });
    const stage = document.getElementById("pictureStage"), fsBtn = document.getElementById("btnFullscreenPic");
    fsBtn.addEventListener("click", () => { if (!document.fullscreenElement) stage.requestFullscreen?.(); else document.exitFullscreen?.(); });
    document.addEventListener("fullscreenchange", () => { fsBtn.textContent = document.fullscreenElement ? "✕ 全画面を終了" : "⛶ 全画面で映す"; });

    document.getElementById("btnPw1").addEventListener("click", () => { currentPwId = "pw1"; document.getElementById("btnPw1").classList.add("btn-primary"); document.getElementById("btnPw2").classList.remove("btn-primary"); renderPairWork(); });
    document.getElementById("btnPw2").addEventListener("click", () => { currentPwId = "pw2"; document.getElementById("btnPw2").classList.add("btn-primary"); document.getElementById("btnPw1").classList.remove("btn-primary"); renderPairWork(); });
    document.getElementById("pwRoleSelector").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-role]"); if (!btn) return;
      currentPwRole = btn.dataset.role;
      document.querySelectorAll("#pwRoleSelector .role-card-btn").forEach((b) => b.classList.remove("active-a", "active-b", "active-all"));
      btn.classList.add(currentPwRole === "A" ? "active-a" : currentPwRole === "B" ? "active-b" : "active-all");
      renderPairWork();
    });
    document.getElementById("pairWorkContent").addEventListener("click", (e) => { const sp = e.target.closest("[data-speak]"); if (sp) VOICE.speakZh(sp.dataset.speak, { btnEl: sp.tagName === "BUTTON" ? sp : null }); });

    document.getElementById("speakRoleSelect").addEventListener("change", renderSpeaking);
    document.getElementById("speakLevelPills").addEventListener("click", (e) => {
      const p = e.target.closest("[data-level]"); if (!p) return;
      speakLevel = Number(p.dataset.level);
      document.querySelectorAll("#speakLevelPills .level-pill").forEach((x) => x.classList.toggle("active", x === p));
      renderSpeaking();
    });
    document.getElementById("speakingList").addEventListener("click", (e) => {
      const sp = e.target.closest("[data-speak]"); if (sp) { VOICE.speakZh(sp.dataset.speak, { btnEl: sp }); return; }
      const sim = e.target.closest("[data-sim-line]");
      if (sim) { const ln = DATA.dialogues[0].lines.find((l) => l.id === sim.dataset.simLine); if (ln) { const inp = prompt(`模擬テスト：中国語を入力\n正解：${ln.zh}`, ln.zh); if (inp !== null) showSpeakingResult(ln.id, ln.zh, inp); } return; }
      const mic = e.target.closest("[data-mic-line]");
      if (mic) {
        const ln = DATA.dialogues[0].lines.find((l) => l.id === mic.dataset.micLine); if (!ln) return;
        if (activeRecognition) { try { activeRecognition.stop(); } catch (_) {} activeRecognition = null; }
        const rb = document.getElementById("speak-res-" + ln.id);
        mic.classList.add("is-playing-audio"); mic.textContent = "🎙️ 聞いています...";
        rb.innerHTML = `<div class="diff-result">🎙️ マイクに向かって中国語で話してください...</div>`;
        activeRecognition = VOICE.startRecognition({
          onInterim: (t) => { rb.innerHTML = `<div class="diff-result">🎙️ 認識中：<span class="zh">${escapeHtml(t)}</span></div>`; },
          onResult: (t) => showSpeakingResult(ln.id, ln.zh, t),
          onError: (er) => { mic.classList.remove("is-playing-audio"); mic.textContent = "🎤 声でチェック"; rb.innerHTML = `<div class="diff-result">⚠️ マイクエラー（${escapeHtml(er)}）</div>`; },
          onEnd: () => { mic.classList.remove("is-playing-audio"); mic.textContent = "🎤 声でチェック"; activeRecognition = null; }
        });
      }
    });

    document.getElementById("vocabStepChips").addEventListener("click", (e) => { const c = e.target.closest("[data-vstep]"); if (c) { currentVocabStep = Number(c.dataset.vstep); quizIndex = 0; quizCorrect = 0; renderVocabStage(); } });
    document.getElementById("btnVocabStudy").addEventListener("click", () => { vocabMode = "study"; document.getElementById("btnVocabStudy").classList.add("btn-primary"); document.getElementById("btnVocabQuiz").classList.remove("btn-primary"); renderVocabStage(); });
    document.getElementById("btnVocabQuiz").addEventListener("click", () => { vocabMode = "quiz"; quizIndex = 0; quizCorrect = 0; document.getElementById("btnVocabQuiz").classList.add("btn-primary"); document.getElementById("btnVocabStudy").classList.remove("btn-primary"); renderVocabStage(); });
    document.getElementById("vocabStage").addEventListener("click", (e) => { const sp = e.target.closest("[data-speak]"); if (sp) VOICE.speakZh(sp.dataset.speak, { btnEl: sp.tagName === "BUTTON" ? sp : null }); });
    document.getElementById("panel-vocabai").addEventListener("click", (e) => { const tr = e.target.closest("[data-track]"); if (tr) VOICE.playTrack(tr.dataset.track, tr); });
    document.getElementById("btnAiRoleplay").addEventListener("click", () => { aiMode = "roleplay"; setupAiButtons(); renderAiTodo(); });
    document.getElementById("btnAiEssay").addEventListener("click", () => { aiMode = "essay"; setupAiButtons(); renderAiTodo(); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindAllEventsOnce();
    loadLesson(currentLessonNum, { notify: false });
  });
})();
