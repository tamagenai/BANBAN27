/**
 * 『バンバン！中国語』TODO型・3フェーズ共通エンジン（汎用テンプレート）
 * - ステップ1：1課＝3フェーズ（①授業の前 / ②授業中 / ③授業の後）× 9 TODO
 * - ステップ2：汎用ゲーム3種（①状況会話 / ②絵カード神経衰弱 / ③ペア採点バトル）
 * - ステップ3：大学LMS一括提出コピー ＋ Excel対応UTF-8(BOM) CSV出力
 */
(function () {
  "use strict";

  const LESSONS = window.BANBAN_TODO_LESSONS || {};
  const LESSON_NUMS = Object.keys(LESSONS).map(Number).sort((a, b) => a - b);
  const SVGS = Object.assign({}, window.BANBAN_SVG_ICONS || {}, window.BANBAN_TODO_SVGS || {});
  const VOICE = window.JiwajiwaVoice;
  const PROFILE_KEY = "banban_todo_profile_v2";
  const HIST_KEY = "banban_todo_csv_history_v1";

  function lessonStoreKey(num) {
    return `banban_todo_state_v2_L${num}`;
  }

  function loadProfile() {
    try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}"); }
    catch (_) { return {}; }
  }

  function loadLessonSaved(num) {
    try { return JSON.parse(localStorage.getItem(lessonStoreKey(num)) || "{}"); }
    catch (_) { return {}; }
  }

  function getLessonDoneCount(num) {
    const d = num === state.lessonNum ? state.todos : (loadLessonSaved(num).todos || {});
    return Object.values(d).filter(Boolean).length;
  }

  function saveState() {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify({
        studentName: state.studentName,
        studentId: state.studentId
      }));
      localStorage.setItem(lessonStoreKey(state.lessonNum), JSON.stringify({
        todos: state.todos,
        preQuizBest: state.preQuizBest,
        sitBest: state.sitBest,
        memBest: state.memBest,
        battleBest: state.battleBest,
        aiEssay: state.aiEssay,
        aiFeedback: state.aiFeedback,
        canDoRatings: state.canDoRatings,
        unclearMemo: state.unclearMemo
      }));
    } catch (_) {}
  }

  function getCsvHistory() {
    try {
      return JSON.parse(localStorage.getItem(HIST_KEY) || "[]");
    } catch (_) {
      return [];
    }
  }

  function pushCsvHistory(row) {
    const list = getCsvHistory();
    list.unshift(row);
    try {
      localStorage.setItem(HIST_KEY, JSON.stringify(list.slice(0, 100)));
    } catch (_) {}
  }

  function getInitialLesson() {
    const p = new URLSearchParams(window.location.search);
    const req = Number(p.get("lesson"));
    if (LESSONS[req]) return req;
    return LESSON_NUMS[0] || 1;
  }

  const profile = loadProfile();
  const initLesson = getInitialLesson();
  const saved = loadLessonSaved(initLesson);
  const state = {
    lessonNum: initLesson,
    phase: "p1",
    subtab: "vocab",

    // Persisted student & TODO data (per lesson!)
    studentName: profile.studentName || "",
    studentId: profile.studentId || "",
    todos: Object.assign({
      vocab: false, grammar: false, prequiz: false,
      pictures: false, drills: false, games: false,
      speaking: false, ai: false, lms: false
    }, saved.todos || {}),
    preQuizBest: saved.preQuizBest ?? null,
    sitBest: saved.sitBest ?? null,
    memBest: saved.memBest ?? null,
    battleBest: saved.battleBest ?? null,
    aiEssay: saved.aiEssay || "",
    aiFeedback: saved.aiFeedback || "",
    canDoRatings: saved.canDoRatings || {},
    unclearMemo: saved.unclearMemo || "",

    // Phase 1 ephemeral
    vocabStep: 0, // 0..N or "all"
    vocabHideJa: false,
    quizIdx: 0,
    quizScore: 0,
    quizAnswered: false,
    quizChosen: -1,

    // Phase 2 ephemeral
    picLimit: "1", // 先頭＆初期表示：1枚！
    picPageIdx: 0,
    picCat: "all",
    picOrder: null,
    picRevealed: new Set(),
    picSpeakOnTap: true,

    drillVals: {},
    activePicker: null,
    maskDrillB: false,
    revealedDrills: new Set(),

    // Step 2: Generic 3 Games
    activeGame: "situation", // "situation" | "memory" | "battle"
    sitIdx: 0,
    sitScore: 0,
    sitChosen: -1,

    memDeck: [],
    memOpen: [],
    memMatched: new Set(),
    memMoves: 0,
    memStartTs: 0,
    memElapsed: 0,
    memLock: false,

    battle: {
      phase: "setup",
      responder: "Bさん",
      grader: "Aさん",
      count: 5,
      seconds: 8,
      deck: [],
      index: 0,
      answerShown: false,
      records: [],
      timerId: null
    },

    // Phase 3 ephemeral
    speakLv: 1, // 1:見て言う, 2:拼音なし, 3:日訳だけ, 4:音だけ
    speakResults: {}
  };

  const PHASE_TABS = {
    p1: [
      { id: "vocab", label: "🃏 単語カード（品詞付）" },
      { id: "grammar", label: "⚡ 1分文法ポイント" },
      { id: "prequiz", label: "✅ 確認クイズ（10問）" }
    ],
    p2: [
      { id: "pictures", label: "🖼️ 授業で見せる絵（1/2枚）" },
      { id: "drills", label: "⚡ 置き換えボード" },
      { id: "games", label: "🎮 演習ゲーム3種" }
    ],
    p3: [
      { id: "speaking", label: "🎤 台本で話す（4段階）" },
      { id: "ai", label: "🤖 AI会話＆作文添削" },
      { id: "lms", label: "📤 Can-Do・不明点・LMS提出" }
    ]
  };

  function L() {
    return LESSONS[state.lessonNum] || LESSONS[1];
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2500);
  }

  function markTodo(key) {
    if (!state.todos[key]) {
      state.todos[key] = true;
      saveState();
      updateTodoProgressUI();
    }
  }

  function updateTodoProgressUI() {
    const total = Object.keys(state.todos).length;
    const done = Object.values(state.todos).filter(Boolean).length;
    const pill = document.getElementById("todo-progress-pill");
    if (pill) pill.textContent = `✅ 学習進捗 ${done} / ${total}`;

    ["p1", "p2", "p3"].forEach((ph) => {
      const ids = PHASE_TABS[ph].map((t) => t.id);
      const cnt = ids.filter((id) => state.todos[id]).length;
      const el = document.getElementById(`${ph}-count`);
      if (el) el.textContent = `${cnt}/${ids.length}`;
    });
    renderLessonSwitcher();
  }

  function renderLessonSwitcher() {
    const sw = document.getElementById("lesson-switcher");
    if (!sw) return;
    const curIdx = LESSON_NUMS.indexOf(state.lessonNum);
    const hasPrev = curIdx > 0;
    const hasNext = curIdx >= 0 && curIdx < LESSON_NUMS.length - 1;

    const optionsHtml = LESSON_NUMS.map((n) => {
      const item = LESSONS[n];
      const done = getLessonDoneCount(n);
      const sel = n === state.lessonNum ? "selected" : "";
      return `<option value="${n}" ${sel}>${esc(item.meta.lessonLabel)}：${esc(item.meta.titleZh)}［進捗 ${done}/9］</option>`;
    }).join("");

    sw.innerHTML = `
      <div class="lesson-select-group">
        <label class="lesson-select-label" for="sel-lesson-picker">📚 学習課を選ぶ：</label>
        <select id="sel-lesson-picker" class="lesson-select-box" aria-label="学習課を選択">
          ${optionsHtml}
        </select>
      </div>
      <div class="lesson-nav-btns">
        <button type="button" class="btn btn-sm" id="btn-lesson-prev" ${hasPrev ? "" : "disabled style=\"opacity:0.45;cursor:default;\""}>◀ 前の課</button>
        <button type="button" class="btn btn-sm" id="btn-lesson-next" ${hasNext ? "" : "disabled style=\"opacity:0.45;cursor:default;\""}>次の課 ▶</button>
      </div>
    `;

    sw.querySelector("#sel-lesson-picker")?.addEventListener("change", (e) => {
      selectLesson(Number(e.target.value));
    });
    sw.querySelector("#btn-lesson-prev")?.addEventListener("click", () => {
      if (hasPrev) selectLesson(LESSON_NUMS[curIdx - 1]);
    });
    sw.querySelector("#btn-lesson-next")?.addEventListener("click", () => {
      if (hasNext) selectLesson(LESSON_NUMS[curIdx + 1]);
    });
  }

  function selectLesson(num) {
    if (!LESSONS[num] || num === state.lessonNum) return;
    stopBattleTimer();
    VOICE?.stopAll();
    state.lessonNum = num;
    const s = loadLessonSaved(num);
    state.todos = Object.assign({
      vocab: false, grammar: false, prequiz: false,
      pictures: false, drills: false, games: false,
      speaking: false, ai: false, lms: false
    }, s.todos || {});
    state.preQuizBest = s.preQuizBest ?? null;
    state.sitBest = s.sitBest ?? null;
    state.memBest = s.memBest ?? null;
    state.battleBest = s.battleBest ?? null;
    state.aiEssay = s.aiEssay || "";
    state.aiFeedback = s.aiFeedback || "";
    state.canDoRatings = s.canDoRatings || {};
    state.unclearMemo = s.unclearMemo || "";

    // Reset ephemeral UI state
    state.vocabStep = 0; state.quizIdx = 0; state.quizScore = 0; state.quizAnswered = false; state.quizChosen = -1;
    state.picPageIdx = 0; state.picOrder = null; state.picRevealed = new Set();
    state.drillVals = {}; state.activePicker = null; state.revealedDrills = new Set();
    state.sitIdx = 0; state.sitScore = 0; state.sitChosen = -1; state._sitLoggedThisRun = false;
    state.memDeck = []; state.memOpen = []; state.memMatched = new Set(); state.memMoves = 0; state._memLoggedThisRun = false;
    state.battle.phase = "setup"; state.speakResults = {};

    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lesson", String(num));
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}

    renderHero();
    updateTodoProgressUI();
    renderSubtabs();
    renderStage();
    toast(`📘 ${LESSONS[num].meta.lessonLabel}「${LESSONS[num].meta.titleZh}」に切り替えました`);
  }

  function stopBattleTimer() {
    if (state.battle.timerId) {
      clearInterval(state.battle.timerId);
      state.battle.timerId = null;
    }
  }

  /* ---------- Top Hero & Phase Navigation ---------- */
  function renderHero() {
    const lesson = L();
    const box = document.getElementById("lesson-hero");
    if (!box) return;
    box.innerHTML = `
      <div class="hero-left">
        <img class="hero-scene" src="${esc(lesson.meta.sceneImg)}" alt="${esc(lesson.meta.titleZh)}" />
        <div>
          <div class="badge-row">
            <span class="badge badge-p2">📘 ${esc(lesson.meta.lessonLabel)}</span>
            <span class="badge badge-p1">🎯 ${esc(lesson.meta.cefr)}</span>
          </div>
          <h1 class="hero-zh">${esc(lesson.meta.titleZh)}</h1>
          <p class="hero-py">${esc(lesson.meta.titlePy)}</p>
          <p class="hero-ja">${esc(lesson.meta.titleJa)}　｜　${esc(lesson.meta.theme)}</p>
        </div>
      </div>
      <div class="toolbar-group">
        <button type="button" class="btn btn-p2" id="btn-hero-speak">🔊 タイトル発音</button>
        <button type="button" class="btn btn-p3" id="btn-hero-lms">📤 LMS提出へ</button>
      </div>
    `;
    document.getElementById("btn-hero-speak")?.addEventListener("click", (e) => {
      VOICE?.speakZh(lesson.meta.titleZh, { btnEl: e.currentTarget });
    });
    document.getElementById("btn-hero-lms")?.addEventListener("click", () => {
      switchPhase("p3", "lms");
    });
  }

  function switchPhase(phase, subtab = null) {
    stopBattleTimer();
    state.phase = phase;
    const tabs = PHASE_TABS[phase] || PHASE_TABS.p1;
    state.subtab = subtab && tabs.some((t) => t.id === subtab) ? subtab : tabs[0].id;

    document.querySelectorAll(".phase-btn").forEach((b) => {
      b.setAttribute("aria-selected", b.dataset.phase === phase ? "true" : "false");
    });
    renderSubtabs();
    renderStage();
  }

  function renderSubtabs() {
    const bar = document.getElementById("subtab-bar");
    if (!bar) return;
    const tabs = PHASE_TABS[state.phase] || [];
    bar.innerHTML = tabs
      .map((t) => {
        const done = state.todos[t.id] ? `<span class="done-dot">✓</span>` : "";
        return `<button type="button" class="subtab-btn" role="tab" data-sub="${t.id}" aria-selected="${t.id === state.subtab ? "true" : "false"}">${esc(t.label)} ${done}</button>`;
      })
      .join("");
    bar.querySelectorAll(".subtab-btn").forEach((b) => {
      b.addEventListener("click", () => {
        stopBattleTimer();
        state.subtab = b.dataset.sub;
        renderSubtabs();
        renderStage();
      });
    });
  }

  function renderStage() {
    const stage = document.getElementById("stage-content");
    if (!stage) return;
    const t = state.subtab;
    if (t === "vocab") renderVocab(stage);
    else if (t === "grammar") renderGrammar(stage);
    else if (t === "prequiz") renderPreQuiz(stage);
    else if (t === "pictures") renderPictures(stage);
    else if (t === "drills") renderDrills(stage);
    else if (t === "games") renderGamesHub(stage);
    else if (t === "speaking") renderSpeaking(stage);
    else if (t === "ai") renderAiPanel(stage);
    else if (t === "lms") renderLmsPanel(stage);
  }

  /* =========================================================
   * PHASE 1-1: 単語カード（ステップ学習＋品詞色分け）
   * ========================================================= */
  function renderVocab(stage) {
    const vocab = L().vocab || [];
    const chunkSize = 5;
    const chunks = [];
    for (let i = 0; i < vocab.length; i += chunkSize) chunks.push(vocab.slice(i, i + chunkSize));

    const showingAll = state.vocabStep === "all";
    const list = showingAll ? vocab : chunks[state.vocabStep] || chunks[0];

    const stepBtns = chunks
      .map((_, i) => `<button type="button" class="toggle-chip ${!showingAll && state.vocabStep === i ? "active" : ""}" data-vstep="${i}">Step ${i + 1}</button>`)
      .join("");

    const cards = list
      .map(
        (v) => `<button type="button" class="vocab-card" data-speak="${esc(v.zh)}">
          <div class="vocab-top">
            <span class="vocab-zh">${esc(v.zh)}</span>
            <span class="pos-badge pos-${esc(v.pos)}">${esc(v.pos)}</span>
          </div>
          <div class="vocab-py">${esc(v.py)}</div>
          <div class="vocab-ja">${state.vocabHideJa ? "🙈 タップで発音（訳非表示）" : esc(v.ja)}</div>
        </button>`
      )
      .join("");

    stage.innerHTML = `
      <div class="card">
        <div class="toolbar">
          <div class="toolbar-group">
            ${stepBtns}
            <button type="button" class="toggle-chip ${showingAll ? "active" : ""}" data-vstep="all">全${vocab.length}語一覧</button>
          </div>
          <div class="toolbar-group">
            <button type="button" class="toggle-chip ${state.vocabHideJa ? "active" : ""}" id="btn-v-hide">🙈 訳を隠す</button>
            <button type="button" class="btn btn-p1 btn-sm" id="btn-v-done">✅ 単語予習を完了にする</button>
          </div>
        </div>
        <div class="vocab-grid">${cards}</div>
      </div>
    `;

    stage.querySelectorAll("[data-vstep]").forEach((b) => {
      b.addEventListener("click", () => {
        state.vocabStep = b.dataset.vstep === "all" ? "all" : Number(b.dataset.vstep);
        renderVocab(stage);
      });
    });
    stage.querySelector("#btn-v-hide")?.addEventListener("click", () => {
      state.vocabHideJa = !state.vocabHideJa;
      renderVocab(stage);
    });
    stage.querySelector("#btn-v-done")?.addEventListener("click", () => {
      markTodo("vocab");
      renderSubtabs();
      toast("✅ 予習ステップ「単語カード」を完了しました！");
    });
    stage.querySelectorAll("[data-speak]").forEach((b) => {
      b.addEventListener("click", (e) => VOICE?.speakZh(b.dataset.speak, { btnEl: e.currentTarget }));
    });
  }

  /* =========================================================
   * PHASE 1-2: 1分文法ポイント
   * ========================================================= */
  function renderGrammar(stage) {
    const items = L().grammar || [];
    const html = items
      .map(
        (g) => `<article class="gram-card">
          <div class="badge-row"><span class="badge badge-p1">${esc(g.num)}</span></div>
          <h3 style="margin:4px 0 6px;font-size:1.06rem;">${esc(g.title)}</h3>
          <p style="margin:0 0 8px;color:var(--text-sub);font-size:0.9rem;">${esc(g.summary)}</p>
          ${g.examples
            .map(
              (ex) => `<div class="gram-ex">
                <div>
                  <div style="font-family:var(--zh-font);font-weight:800;font-size:1.06rem;">${esc(ex.zh)}</div>
                  <div style="font-size:0.84rem;color:var(--p1);font-weight:600;">${esc(ex.py)}</div>
                  <div style="font-size:0.84rem;color:var(--text-sub);">${esc(ex.ja)}</div>
                </div>
                <button type="button" class="btn btn-sm btn-p1" data-speak="${esc(ex.zh.split("/")[0])}">🔊</button>
              </div>`
            )
            .join("")}
        </article>`
      )
      .join("");

    stage.innerHTML = `
      <div class="card">
        <div class="toolbar">
          <div>
            <h2 style="margin:0;font-size:1.15rem;color:var(--p1);">⚡ 1分文法ポイント（全${items.length}項目）</h2>
            <p style="margin:2px 0 0;font-size:0.84rem;color:var(--text-muted);">授業の前にざっと目を通して音声を聞けば、教室での会話練習がぐっと楽になります。</p>
          </div>
          <button type="button" class="btn btn-p1" id="btn-g-done">✅ 文法予習を完了 → 確認クイズへ</button>
        </div>
        ${html}
      </div>
    `;

    stage.querySelector("#btn-g-done")?.addEventListener("click", () => {
      markTodo("grammar");
      state.subtab = "prequiz";
      renderSubtabs();
      renderStage();
      toast("✅ 文法予習を完了！確認クイズに挑戦しましょう");
    });
    stage.querySelectorAll("[data-speak]").forEach((b) => {
      b.addEventListener("click", (e) => VOICE?.speakZh(b.dataset.speak, { btnEl: e.currentTarget }));
    });
  }

  /* =========================================================
   * PHASE 1-3: 確認クイズ（10問・60%でクリア）
   * ========================================================= */
  function renderPreQuiz(stage) {
    const qs = L().preQuiz || [];
    if (state.quizIdx >= qs.length) {
      const pct = Math.round((state.quizScore / qs.length) * 100);
      const passed = pct >= 60;
      if (state.preQuizBest === null || pct > state.preQuizBest) {
        state.preQuizBest = pct;
        saveState();
      }
      if (passed) {
        markTodo("prequiz");
        renderSubtabs();
      }
      stage.innerHTML = `
        <div class="card" style="text-align:center;padding:30px 20px;">
          <span class="badge ${passed ? "badge-p1" : "badge-p2"}">${passed ? "🎉 予習確認クイズ 合格！" : "🔁 もう一歩（60%以上で合格）"}</span>
          <h2 style="font-size:1.9rem;margin:10px 0 4px;">${state.quizScore} / ${qs.length} 問正解（${pct}点）</h2>
          <p style="color:var(--text-sub);">${passed ? "これで「① 授業の前（予習）」の準備バッチリです！次は「② 授業中」へ進めます。" : "間違えたポイントを確認してもう一度挑戦しましょう。"}</p>
          <div class="toolbar-group" style="justify-content:center;margin-top:16px;">
            <button type="button" class="btn" id="btn-q-retry">🔁 もう一度挑戦</button>
            <button type="button" class="btn btn-p2" id="btn-goto-p2">🏫 ② 授業中（教室アクティビティ）へ進む →</button>
          </div>
        </div>
      `;
      stage.querySelector("#btn-q-retry")?.addEventListener("click", () => {
        state.quizIdx = 0; state.quizScore = 0; state.quizAnswered = false; state.quizChosen = -1;
        renderPreQuiz(stage);
      });
      stage.querySelector("#btn-goto-p2")?.addEventListener("click", () => switchPhase("p2", "pictures"));
      return;
    }

    const cur = qs[state.quizIdx];
    const choicesHtml = cur.choices
      .map((c, idx) => {
        let cls = "";
        if (state.quizAnswered) {
          if (idx === cur.ans) cls = "ok";
          else if (idx === state.quizChosen) cls = "bad";
        }
        return `<button type="button" class="quiz-choice ${cls}" data-qchoice="${idx}" ${state.quizAnswered ? "disabled" : ""}>${idx + 1}. ${esc(c)}</button>`;
      })
      .join("");

    stage.innerHTML = `
      <div class="card" style="max-width:740px;margin:0 auto;">
        <div class="toolbar">
          <span class="badge badge-p1">確認クイズ 第 ${state.quizIdx + 1} / ${qs.length} 問</span>
          <span style="font-weight:800;font-size:0.88rem;color:var(--text-sub);">現在の正解：${state.quizScore} 問${state.preQuizBest !== null ? `（最高 ${state.preQuizBest}点）` : ""}</span>
        </div>
        <h3 style="font-size:1.15rem;margin:6px 0 8px;">${esc(cur.q)}</h3>
        <div class="quiz-choices">${choicesHtml}</div>
        ${
          state.quizAnswered
            ? `<div style="margin-top:14px;padding:12px 14px;border-radius:11px;background:var(--surface-soft);border:1px solid var(--border);">
                <strong>${state.quizChosen === cur.ans ? "⭕ 正解！" : "❌ おしい！"}</strong> ${esc(cur.exp)}
                <div style="margin-top:10px;"><button type="button" class="btn btn-p1" id="btn-q-next">${state.quizIdx + 1 < qs.length ? "次の問題へ →" : "結果を見る 🎉"}</button></div>
              </div>`
            : ""
        }
      </div>
    `;

    stage.querySelectorAll("[data-qchoice]").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.qchoice);
        state.quizAnswered = true;
        state.quizChosen = idx;
        if (idx === cur.ans) {
          state.quizScore++;
          VOICE?.speakZh(cur.choices[idx]);
        }
        renderPreQuiz(stage);
      });
    });
    stage.querySelector("#btn-q-next")?.addEventListener("click", () => {
      state.quizIdx++;
      state.quizAnswered = false;
      state.quizChosen = -1;
      renderPreQuiz(stage);
    });
  }

  /* =========================================================
   * PHASE 2-1: 🖼️ 授業で見せる絵（先頭1枚・2枚・全画面・前後送り）
   * ========================================================= */
  function getOrderedPictures() {
    const cards = L().pictureCards || [];
    if (!state.picOrder || state.picOrder.length !== cards.length) {
      state.picOrder = cards.map((_, i) => i);
    }
    let list = state.picOrder.map((i) => cards[i]);
    if (state.picCat !== "all") list = list.filter((c) => c.category === state.picCat);
    return list;
  }

  function renderPictures(stage) {
    markTodo("pictures");
    const fullList = getOrderedPictures();
    const isSingle = state.picLimit === "1";
    const isPair = state.picLimit === "2";
    const isPaged = isSingle || isPair;
    let shown = fullList;
    let rangeLabel = "";

    if (isPaged && fullList.length) {
      const pageSize = Number(state.picLimit);
      const totalPages = Math.ceil(fullList.length / pageSize);
      state.picPageIdx = ((state.picPageIdx % totalPages) + totalPages) % totalPages;
      const start = state.picPageIdx * pageSize;
      shown = fullList.slice(start, start + pageSize);
      const s1 = start + 1;
      const e1 = Math.min(fullList.length, start + shown.length);
      rangeLabel = s1 === e1 ? `${s1} / ${fullList.length}` : `${s1}〜${e1} / ${fullList.length}`;
    } else if (state.picLimit !== "all") {
      shown = fullList.slice(0, Number(state.picLimit));
    }

    const isFs = Boolean(document.fullscreenElement);
    const cardsHtml = shown
      .map((c) => {
        const rev = state.picRevealed.has(c.id);
        return `
          <article class="pic-card ${rev ? "is-revealed" : ""}" data-pid="${esc(c.id)}" data-pzh="${esc(c.zh)}">
            <div style="width:100%;display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-p2">${esc(c.categoryLabel)}</span>
            </div>
            <div class="pic-svg-wrap">${SVGS[c.iconKey] || ""}</div>
            ${
              rev
                ? `<div class="pic-zh">${esc(c.zh)}</div>
                   <div class="pic-py">${esc(c.py)}</div>
                   <div class="pic-ja">${esc(c.ja)}</div>
                   <div class="toolbar-group" style="margin-top:8px;">
                     <button type="button" class="btn btn-sm btn-p2" data-pspeak="${esc(c.zh)}">🔊 表現</button>
                     <button type="button" class="btn btn-sm" data-pspeak="${esc(c.sentence)}">🔊 例文で聴く</button>
                   </div>`
                : `<span class="pic-hidden">👆 押して中国語を表示</span>`
            }
          </article>`;
      })
      .join("");

    stage.innerHTML = `
      <div class="picture-stage" id="picture-stage">
        <div class="toolbar">
          <div>
            <h2 style="margin:0;font-size:1.2rem;color:var(--p2);">🖼️ 授業で見せる絵（プロジェクター投影モード）</h2>
            <p style="margin:2px 0 0;font-size:0.84rem;color:var(--text-sub);">初期表示は大きく見やすい「1枚」。「2枚」で比較表示もできます。</p>
          </div>
          <button type="button" class="btn btn-p2" id="btn-pic-fs">${isFs ? "✕ 全画面を終了" : "⛶ 全画面で映す"}</button>
        </div>

        <div class="toolbar" style="background:var(--surface-soft);padding:10px 12px;border-radius:12px;border:1px solid var(--border);">
          <div class="toolbar-group">
            <select id="sel-pic-limit" aria-label="表示数">
              <option value="1" ${state.picLimit === "1" ? "selected" : ""}>表示数：1枚（大きく1枚ずつ）</option>
              <option value="2" ${state.picLimit === "2" ? "selected" : ""}>表示数：2枚（大きく2枚ずつ）</option>
              <option value="4" ${state.picLimit === "4" ? "selected" : ""}>表示数：4枚</option>
              <option value="6" ${state.picLimit === "6" ? "selected" : ""}>表示数：6枚</option>
              <option value="all" ${state.picLimit === "all" ? "selected" : ""}>表示数：すべて（${fullList.length}枚）</option>
            </select>
            <button type="button" class="btn btn-sm" id="btn-pic-shuf">🔀 ならべかえる</button>
            <button type="button" class="btn btn-sm" id="btn-pic-show">👁️ 全部見せる</button>
            <button type="button" class="btn btn-sm" id="btn-pic-hide">🙈 全部かくす</button>
          </div>
          <label class="toggle-chip"><input type="checkbox" id="chk-pic-spk" ${state.picSpeakOnTap ? "checked" : ""} /> 押したら読み上げる</label>
        </div>

        <div class="picture-grid ${isSingle ? "single-mode" : isPair ? "pair-mode" : state.picLimit === "4" ? "cols-2" : ""}">${cardsHtml}</div>

        ${
          isPaged && fullList.length
            ? `<div class="pic-nav">
                <button type="button" class="btn btn-p2" id="btn-pic-prev">◀ 前の絵</button>
                <span class="pic-counter" id="pic-counter">${rangeLabel}</span>
                <button type="button" class="btn btn-p2" id="btn-pic-next">次の絵 ▶</button>
                <span style="font-size:0.78rem;color:var(--text-muted);">⌨️ ← / → で切替・Space で表示</span>
              </div>`
            : ""
        }
      </div>
    `;

    stage.querySelector("#btn-pic-fs")?.addEventListener("click", async () => {
      const el = document.getElementById("picture-stage");
      try {
        if (!document.fullscreenElement) await el?.requestFullscreen?.();
        else await document.exitFullscreen?.();
      } catch (_) {}
    });
    stage.querySelector("#sel-pic-limit")?.addEventListener("change", (e) => {
      state.picLimit = e.target.value; state.picPageIdx = 0; renderPictures(stage);
    });
    stage.querySelector("#btn-pic-shuf")?.addEventListener("click", () => {
      const arr = [...state.picOrder];
      for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
      state.picOrder = arr; state.picPageIdx = 0; renderPictures(stage); toast("🔀 ならべかえました");
    });
    stage.querySelector("#btn-pic-show")?.addEventListener("click", () => { shown.forEach((c) => state.picRevealed.add(c.id)); renderPictures(stage); });
    stage.querySelector("#btn-pic-hide")?.addEventListener("click", () => { state.picRevealed.clear(); renderPictures(stage); });
    stage.querySelector("#chk-pic-spk")?.addEventListener("change", (e) => { state.picSpeakOnTap = e.target.checked; });
    stage.querySelector("#btn-pic-prev")?.addEventListener("click", () => { state.picPageIdx--; renderPictures(stage); });
    stage.querySelector("#btn-pic-next")?.addEventListener("click", () => { state.picPageIdx++; renderPictures(stage); });
    stage.querySelectorAll(".pic-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-pspeak]")) return;
        const id = card.dataset.pid;
        if (state.picRevealed.has(id)) state.picRevealed.delete(id);
        else {
          state.picRevealed.add(id);
          if (state.picSpeakOnTap) VOICE?.speakZh(card.dataset.pzh);
        }
        renderPictures(stage);
      });
    });
    stage.querySelectorAll("[data-pspeak]").forEach((b) => {
      b.addEventListener("click", (e) => { e.stopPropagation(); VOICE?.speakZh(b.dataset.pspeak, { btnEl: e.currentTarget }); });
    });
  }

  /* =========================================================
   * PHASE 2-2: ⚡ 置き換えボード（色分けスロット）
   * ========================================================= */
  function baseKey(sk) { return String(sk).replace(/[0-9]+$/, ""); }
  function extractSlots(drill) {
    const out = [], seen = new Set(), re = /\{([^}]+)\}/g;
    let m; const txt = `${drill.a} ${drill.b}`;
    while ((m = re.exec(txt)) !== null) { if (!seen.has(m[1])) { seen.add(m[1]); out.push(m[1]); } }
    return out;
  }
  function getDrillVals(drill) {
    if (!state.drillVals[drill.id]) state.drillVals[drill.id] = Object.assign({}, drill.defaults || {});
    return state.drillVals[drill.id];
  }
  function randomDrillVals(drill) {
    const lesson = L();
    const vals = {};
    const usedByBase = {};
    for (const sk of extractSlots(drill)) {
      const bk = baseKey(sk);
      const slot = lesson.slots[bk];
      if (!slot) continue;
      const used = usedByBase[bk] || new Set();
      let pool = slot.items.filter((it) => !used.has(it.zh));
      if (!pool.length) pool = slot.items;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      vals[sk] = pick.zh;
      used.add(pick.zh);
      usedByBase[bk] = used;
    }
    return vals;
  }
  function plainZh(tpl, vals) {
    return String(tpl || "").replace(/\[([^\]]+)\]/g, "$1").replace(/\{([^}]+)\}/g, (_, k) => vals[k] || k);
  }
  function richTpl(tpl, vals, interactive, drillId) {
    const slots = L().slots || {};
    return String(tpl || "").split(/(\[[^\]]+\]|\{[^}]+\})/g).map((part) => {
      if (!part) return "";
      if (part.startsWith("[") && part.endsWith("]")) return `<span class="kw-badge">${esc(part.slice(1, -1))}</span>`;
      if (part.startsWith("{") && part.endsWith("}")) {
        const sk = part.slice(1, -1), bk = baseKey(sk), meta = slots[bk] || { color: "slot-a" };
        const val = vals[sk] || "";
        if (interactive) {
          return `<button type="button" class="inline-slot ${meta.color}" data-pick-open="${esc(drillId)}|${esc(sk)}"><span class="inline-slot-tag">${esc(bk)}</span>${esc(val)}</button>`;
        }
        return `<span class="inline-slot ${meta.color}"><span class="inline-slot-tag">${esc(bk)}</span>${esc(val)}</span>`;
      }
      return esc(part);
    }).join("");
  }

  function renderDrills(stage) {
    markTodo("drills");
    const lesson = L();
    const cards = (lesson.drills || []).map((d) => {
      const vals = getDrillVals(d);
      const masked = state.maskDrillB && !state.revealedDrills.has(d.id);
      let pickerHtml = "";
      if (state.activePicker && state.activePicker.drillId === d.id) {
        const sk = state.activePicker.slotKey, bk = baseKey(sk), meta = lesson.slots[bk];
        if (meta) {
          pickerHtml = `<div class="picker-drawer ${meta.color}">
            <div class="toolbar" style="margin-bottom:4px;">
              <strong>🎨 【${esc(bk)}】${esc(meta.label)} — タップで入替＆発音</strong>
              <button type="button" class="btn btn-sm" data-pick-close="1">✕ 閉じる</button>
            </div>
            <div class="chip-list">${meta.items.map((it) => `<button type="button" class="word-chip ${meta.color} ${vals[sk] === it.zh ? "active" : ""}" data-pick-val="${esc(d.id)}|${esc(sk)}|${esc(it.zh)}"><div style="font-family:var(--zh-font);font-weight:800;">${esc(it.zh)}</div><div style="font-size:0.74rem;opacity:0.85;">${esc(it.py)} / ${esc(it.ja)}</div></button>`).join("")}</div>
          </div>`;
        }
      }
      return `
        <article class="drill-card">
          <div class="toolbar" style="margin-bottom:6px;">
            <div><span class="badge badge-p2">${esc(d.label)}</span> <span style="font-size:0.84rem;color:var(--text-muted);">💡 ${esc(d.jaHint)}</span></div>
            <div class="toolbar-group">
              <button type="button" class="btn btn-sm" data-drand="${esc(d.id)}">🎰 ランダム</button>
              <button type="button" class="btn btn-sm btn-p2" data-dplay="${esc(d.id)}">🔊 A・B再生</button>
              ${state.maskDrillB ? `<button type="button" class="btn btn-sm" data-drev="${esc(d.id)}">${masked ? "👁️ Bを見る" : "🙈 隠す"}</button>` : ""}
            </div>
          </div>
          <div class="drill-row drill-row-a"><div class="role-tag role-a">A</div><div class="drill-sent">${richTpl(d.a, vals, true, d.id)}</div></div>
          <div class="drill-row drill-row-b"><div class="role-tag role-b">B</div><div class="drill-sent" style="${masked ? "filter:blur(8px);opacity:0.3;" : ""}">${richTpl(d.b, vals, true, d.id)}</div></div>
          ${pickerHtml}
        </article>`;
    }).join("");

    stage.innerHTML = `
      <div class="card">
        <div class="toolbar">
          <div class="toolbar-group">
            <button type="button" class="btn btn-p2" id="btn-d-shuf-all">🎰 全文まとめてシャッフル</button>
            <button type="button" class="toggle-chip ${state.maskDrillB ? "active" : ""}" id="btn-d-mask">🙈 Bの答えを隠す（即答練習）</button>
          </div>
          <button type="button" class="btn btn-p3 btn-sm" id="btn-d-to-games">🎮 演習ゲーム3種へ →</button>
        </div>
        ${cards}
      </div>
    `;

    stage.querySelector("#btn-d-shuf-all")?.addEventListener("click", () => {
      lesson.drills.forEach((d) => { state.drillVals[d.id] = randomDrillVals(d); });
      state.revealedDrills.clear();
      renderDrills(stage);
      toast("🎰 全文をシャッフルしました！");
    });
    stage.querySelector("#btn-d-mask")?.addEventListener("click", () => { state.maskDrillB = !state.maskDrillB; state.revealedDrills.clear(); renderDrills(stage); });
    stage.querySelector("#btn-d-to-games")?.addEventListener("click", () => { state.subtab = "games"; renderSubtabs(); renderStage(); });
    stage.querySelectorAll("[data-pick-open]").forEach((b) => {
      b.addEventListener("click", () => {
        const [drillId, slotKey] = b.dataset.pickOpen.split("|");
        state.activePicker = state.activePicker && state.activePicker.drillId === drillId && state.activePicker.slotKey === slotKey ? null : { drillId, slotKey };
        renderDrills(stage);
      });
    });
    stage.querySelectorAll("[data-pick-close]").forEach((b) => b.addEventListener("click", () => { state.activePicker = null; renderDrills(stage); }));
    stage.querySelectorAll("[data-pick-val]").forEach((b) => {
      b.addEventListener("click", () => {
        const [drillId, sk, zh] = b.dataset.pickVal.split("|");
        const d = lesson.drills.find((x) => x.id === drillId);
        if (d) { getDrillVals(d)[sk] = zh; VOICE?.speakZh(zh); renderDrills(stage); }
      });
    });
    stage.querySelectorAll("[data-drand]").forEach((b) => {
      b.addEventListener("click", () => {
        const d = lesson.drills.find((x) => x.id === b.dataset.drand);
        if (d) { state.drillVals[d.id] = randomDrillVals(d); state.revealedDrills.delete(d.id); renderDrills(stage); }
      });
    });
    stage.querySelectorAll("[data-drev]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.drev;
        if (state.revealedDrills.has(id)) state.revealedDrills.delete(id); else state.revealedDrills.add(id);
        renderDrills(stage);
      });
    });
    stage.querySelectorAll("[data-dplay]").forEach((b) => {
      b.addEventListener("click", (e) => {
        const d = lesson.drills.find((x) => x.id === b.dataset.dplay);
        if (!d) return;
        const vals = getDrillVals(d);
        VOICE?.stopAll();
        VOICE?.speakZh(plainZh(d.a, vals), {
          btnEl: e.currentTarget,
          onEnd: () => setTimeout(() => VOICE?.speakZh(plainZh(d.b, vals), { btnEl: e.currentTarget }), 300)
        });
      });
    });
  }

  /* =========================================================
   * PHASE 2-3 (STEP 2): 🎮 汎用ゲーム3種エンジン
   * ① 状況会話ミニゲーム / ② 絵カード神経衰弱 / ③ ペア採点バトル
   * ========================================================= */
  function renderGamesHub(stage) {
    const g = state.activeGame;
    const canvasMetaMap = {
      1: { title: "🎓 留学生歓迎パーティー・専攻テーブル案内", desc: "初期設定「音だけ（リスニング優先）」＋ 効果音合成 ＋ 全3ラウンド（不是ひっかけ付き）！" },
      9: { title: "👘 成人の日＆休み計画・準備ステーション案内", desc: "快要…了・打算・把構文・離合動詞を聴き分けて4つのステーションへドラッグ＆タップ！" },
      10: { title: "🏔️ 期末テスト『压力山大』お悩み＆アドバイス仕分け", desc: "好像・为了・有点儿 vs 一点儿・像…一样・越…越…を聴き分けて4つのブースへ案内！" }
    };
    const cm = canvasMetaMap[state.lessonNum];
    const canvasBanner = cm
      ? `<div class="card" style="background:linear-gradient(135deg,#fff7ed 0%,#f0fdfa 100%);border:2px solid #fdba74;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;">
          <div>
            <span class="badge badge-p2">🌟 第${state.lessonNum}課 2D Canvas 案内ゲーム</span>
            <h3 style="margin:6px 0 2px;font-size:1.08rem;">${cm.title}</h3>
            <p style="margin:0;font-size:0.84rem;color:var(--text-sub);">${cm.desc}成績はCSVに自動記録されます。</p>
          </div>
          <a href="game.html?lesson=${state.lessonNum}" class="btn btn-p2 btn-lg" style="text-decoration:none;">🚀 2D案内ゲームをプレイ →</a>
        </div>`
      : "";

    stage.innerHTML = `
      ${canvasBanner}
      <div class="game-switcher" role="tablist">
        <button type="button" class="game-tab" data-gtab="situation" aria-selected="${g === "situation"}">
          <strong>① 状況会話ミニゲーム</strong><br>
          <span style="font-size:0.78rem;color:var(--text-muted);">場面ロールプレイ選択${state.sitBest !== null ? `（最高 ${state.sitBest}点）` : ""}</span>
        </button>
        <button type="button" class="game-tab" data-gtab="memory" aria-selected="${g === "memory"}">
          <strong>② 絵カード神経衰弱</strong><br>
          <span style="font-size:0.78rem;color:var(--text-muted);">絵と中国語をマッチング${state.memBest ? `（記録 ${state.memBest}）` : ""}</span>
        </button>
        <button type="button" class="game-tab" data-gtab="battle" aria-selected="${g === "battle"}">
          <strong>③ 🏆 ペア採点バトル</strong><br>
          <span style="font-size:0.78rem;color:var(--text-muted);">タイマー＆4段階ワンタップ採点${state.battleBest !== null ? `（最高 ${state.battleBest}点）` : ""}</span>
        </button>
      </div>
      <div id="game-body"></div>
    `;

    stage.querySelectorAll("[data-gtab]").forEach((b) => {
      b.addEventListener("click", () => {
        stopBattleTimer();
        state.activeGame = b.dataset.gtab;
        renderGamesHub(stage);
      });
    });

    const body = stage.querySelector("#game-body");
    if (g === "situation") renderSituationGame(body);
    else if (g === "memory") renderMemoryGame(body);
    else renderPairBattleGame(body);
  }

  /* --- 汎用ゲーム①：状況会話ミニゲーム --- */
  function renderSituationGame(body) {
    const steps = L().games.situationSteps || [];
    if (state.sitIdx >= steps.length) {
      const pct = Math.round((state.sitScore / steps.length) * 100);
      if (state.sitBest === null || pct > state.sitBest) { state.sitBest = pct; saveState(); }
      if (!state._sitLoggedThisRun) {
        state._sitLoggedThisRun = true;
        pushCsvHistory({
          type: "状況会話",
          date: new Date().toLocaleString("ja-JP", { hour12: false }),
          lesson: L().meta.lessonLabel,
          responder: state.studentName || "学生",
          grader: "-",
          score100: pct,
          raw: state.sitScore,
          max: steps.length,
          rank: pct >= 90 ? "S" : pct >= 75 ? "A" : pct >= 60 ? "B" : "C",
          sitVal: `${pct}点 (${state.sitScore}/${steps.length})`,
          memVal: ""
        });
      }
      markTodo("games");
      renderSubtabs();
      body.innerHTML = `
        <div class="card" style="text-align:center;padding:28px;">
          <span class="badge badge-p2">🎉 ミッション完了！</span>
          <h2 style="font-size:1.8rem;margin:10px 0 4px;">${state.sitScore} / ${steps.length} 問正解（${pct}点）</h2>
          <p style="color:var(--text-sub);">初対面の自己紹介ミッションをクリアしました！成績はCSVとLMSレポートに自動記録されました。</p>
          <button type="button" class="btn btn-p2" id="btn-sit-retry">🔁 最初からやり直す</button>
        </div>
      `;
      body.querySelector("#btn-sit-retry")?.addEventListener("click", () => { state.sitIdx = 0; state.sitScore = 0; state.sitChosen = -1; state._sitLoggedThisRun = false; renderSituationGame(body); });
      return;
    }

    const cur = steps[state.sitIdx];
    const opts = cur.options.map((o, idx) => {
      let cls = "";
      if (state.sitChosen !== -1) {
        if (o.ok) cls = "ok";
        else if (idx === state.sitChosen) cls = "bad";
      }
      return `<button type="button" class="quiz-choice ${cls}" data-sitopt="${idx}" ${state.sitChosen !== -1 ? "disabled" : ""}>
        <div style="font-family:var(--zh-font);font-size:1.05rem;">${esc(o.zh)}</div>
        <div style="font-size:0.78rem;color:var(--text-muted);">${esc(o.py)}</div>
      </button>`;
    }).join("");

    body.innerHTML = `
      <div class="card">
        <div class="toolbar">
          <span class="badge badge-p2">${esc(L().games.situationTitle)}（${state.sitIdx + 1}/${steps.length}）</span>
          <span style="font-weight:800;font-size:0.86rem;">スコア：${state.sitScore}</span>
        </div>
        <div style="padding:12px 14px;border-radius:12px;background:var(--p2-soft);border:1px solid var(--p2-light);margin-bottom:10px;">
          <div style="font-weight:800;font-size:0.9rem;">${esc(cur.scene)}</div>
          <div style="margin-top:4px;font-family:var(--zh-font);color:var(--text-sub);">${esc(cur.partner)}</div>
          <div style="margin-top:6px;font-weight:900;color:var(--p2);">🎯 お題：${esc(cur.prompt)}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">${opts}</div>
        ${
          state.sitChosen !== -1
            ? `<div style="margin-top:12px;padding:12px;border-radius:11px;background:var(--surface-soft);border:1px solid var(--border);">
                <strong>${cur.options[state.sitChosen].ok ? "🌟 正解！" : "💡 ヒント："}</strong> ${esc(cur.options[state.sitChosen].fb)}
                <div style="margin-top:10px;"><button type="button" class="btn btn-p2" id="btn-sit-next">${state.sitIdx + 1 < steps.length ? "次の場面へ →" : "結果を見る 🎉"}</button></div>
              </div>`
            : ""
        }
      </div>
    `;

    body.querySelectorAll("[data-sitopt]").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.sitopt);
        state.sitChosen = idx;
        if (cur.options[idx].ok) {
          state.sitScore++;
          VOICE?.speakZh(cur.options[idx].zh);
        }
        renderSituationGame(body);
      });
    });
    body.querySelector("#btn-sit-next")?.addEventListener("click", () => { state.sitIdx++; state.sitChosen = -1; renderSituationGame(body); });
  }

  /* --- 汎用ゲーム②：絵カード神経衰弱 --- */
  function initMemoryDeck() {
    const ids = L().games.memoryCardIds || [];
    const cards = (L().pictureCards || []).filter((c) => ids.includes(c.id));
    const deck = [];
    cards.forEach((c) => {
      deck.push({ uid: `${c.id}_svg`, pairId: c.id, kind: "svg", iconKey: c.iconKey, zh: c.zh });
      deck.push({ uid: `${c.id}_zh`, pairId: c.id, kind: "zh", zh: c.zh, py: c.py });
    });
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    state.memDeck = deck;
    state.memOpen = [];
    state.memMatched = new Set();
    state.memMoves = 0;
    state.memStartTs = Date.now();
    state.memElapsed = 0;
    state.memLock = false;
    state._memLoggedThisRun = false;
  }

  function renderMemoryGame(body) {
    if (!state.memDeck.length) initMemoryDeck();
    const totalPairs = state.memDeck.length / 2;
    const cleared = state.memMatched.size === totalPairs && totalPairs > 0;

    if (cleared) {
      if (!state.memElapsed) state.memElapsed = Math.max(1, Math.round((Date.now() - state.memStartTs) / 1000));
      state.memBest = `${state.memMoves}手・${state.memElapsed}秒`;
      saveState();
      if (!state._memLoggedThisRun) {
        state._memLoggedThisRun = true;
        pushCsvHistory({
          type: "神経衰弱",
          date: new Date().toLocaleString("ja-JP", { hour12: false }),
          lesson: L().meta.lessonLabel,
          responder: state.studentName || "学生",
          grader: "-",
          score100: 100,
          raw: totalPairs,
          max: totalPairs,
          rank: state.memMoves <= totalPairs + 3 ? "S" : state.memMoves <= totalPairs + 6 ? "A" : "B",
          sitVal: "",
          memVal: state.memBest
        });
      }
      markTodo("games");
      renderSubtabs();
    }

    const gridHtml = state.memDeck.map((c, idx) => {
      const isMatch = state.memMatched.has(c.pairId);
      const isOpen = isMatch || state.memOpen.includes(idx);
      let inner = `<span style="font-size:1.8rem;">🐼</span><span style="font-size:0.74rem;font-weight:800;color:var(--p2);">めくる</span>`;
      if (isOpen) {
        inner = c.kind === "svg"
          ? `<div style="width:100%;max-width:130px;">${SVGS[c.iconKey] || ""}</div>`
          : `<div style="font-family:var(--zh-font);font-weight:900;font-size:1.05rem;">${esc(c.zh)}</div><div style="font-size:0.74rem;color:var(--p3);margin-top:3px;">${esc(c.py)}</div>`;
      }
      return `<button type="button" class="mem-card ${isOpen ? "is-open" : ""} ${isMatch ? "is-matched" : ""}" data-memidx="${idx}" ${isMatch ? "disabled" : ""}>${inner}</button>`;
    }).join("");

    body.innerHTML = `
      <div class="card">
        <div class="toolbar">
          <div>
            <h3 style="margin:0;font-size:1.08rem;">🃏 絵カード神経衰弱（絵と中国語をペアにしよう！）</h3>
            <span style="font-size:0.84rem;color:var(--text-sub);">成立ペア：<strong>${state.memMatched.size} / ${totalPairs}</strong>　｜　めくった回数：<strong>${state.memMoves}</strong>回</span>
          </div>
          <button type="button" class="btn btn-sm btn-p2" id="btn-mem-reset">🔀 リセット＆シャッフル</button>
        </div>
        ${cleared ? `<div style="padding:12px;border-radius:12px;background:var(--ok-bg);color:#065f46;font-weight:800;margin-bottom:10px;text-align:center;">🎉 全ペア完成！（${state.memMoves}手・${state.memElapsed}秒）</div>` : ""}
        <div class="memory-grid">${gridHtml}</div>
      </div>
    `;

    body.querySelector("#btn-mem-reset")?.addEventListener("click", () => { initMemoryDeck(); renderMemoryGame(body); });
    body.querySelectorAll("[data-memidx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.memLock) return;
        const idx = Number(btn.dataset.memidx);
        if (state.memOpen.includes(idx)) return;
        state.memOpen.push(idx);
        if (state.memOpen.length === 2) {
          state.memMoves++;
          const [a, b] = state.memOpen;
          const ca = state.memDeck[a], cb = state.memDeck[b];
          if (ca.pairId === cb.pairId) {
            state.memMatched.add(ca.pairId);
            state.memOpen = [];
            VOICE?.speakZh(ca.zh);
            renderMemoryGame(body);
          } else {
            state.memLock = true;
            renderMemoryGame(body);
            setTimeout(() => {
              state.memOpen = [];
              state.memLock = false;
              renderMemoryGame(body);
            }, 850);
          }
        } else {
          renderMemoryGame(body);
        }
      });
    });
  }

  /* --- 汎用ゲーム③：🏆 ペア採点バトル --- */
  function startPairBattle(customDeck = null) {
    stopBattleTimer();
    const drills = L().drills || [];
    const b = state.battle;
    let deck = customDeck || [];
    if (!deck.length) {
      for (let i = 0; i < b.count; i++) {
        const d = drills[i % drills.length];
        deck.push({ drill: d, vals: randomDrillVals(d) });
      }
      for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
    }
    b.deck = deck; b.index = 0; b.records = []; b.answerShown = false; b.phase = "playing";
    renderStage();
    if (b.seconds > 0) runBattleTimer();
  }

  function runBattleTimer() {
    stopBattleTimer();
    const b = state.battle;
    const total = b.seconds * 1000, t0 = Date.now();
    b.timerId = setInterval(() => {
      const rem = Math.max(0, total - (Date.now() - t0));
      const fill = document.getElementById("bt-fill");
      const lbl = document.getElementById("bt-lbl");
      if (fill) fill.style.width = `${(rem / total) * 100}%`;
      if (lbl) lbl.textContent = rem > 0 ? `残り ${(rem / 1000).toFixed(1)} 秒` : "⏰ タイムアップ！";
      if (rem <= 0) stopBattleTimer();
    }, 80);
  }

  function gradeBattle(pts) {
    stopBattleTimer();
    const b = state.battle, cur = b.deck[b.index];
    b.records.push({ drill: cur.drill, vals: cur.vals, a: plainZh(cur.drill.a, cur.vals), b: plainZh(cur.drill.b, cur.vals), pts });
    if (b.index + 1 < b.deck.length) {
      b.index++; b.answerShown = false; renderStage();
      if (b.seconds > 0) runBattleTimer();
    } else {
      const raw = b.records.reduce((s, r) => s + r.pts, 0);
      const max = b.records.length * 3;
      const score100 = Math.round((raw / max) * 100);
      const rank = score100 >= 90 ? "S" : score100 >= 75 ? "A" : score100 >= 60 ? "B" : "C";
      if (state.battleBest === null || score100 > state.battleBest) state.battleBest = score100;
      markTodo("games");
      saveState();
      pushCsvHistory({
        type: "ペア採点",
        date: new Date().toLocaleString("ja-JP", { hour12: false }),
        lesson: L().meta.lessonLabel,
        responder: b.responder,
        grader: b.grader,
        score100,
        raw,
        max,
        rank,
        sitVal: "",
        memVal: ""
      });
      b.phase = "result";
      renderSubtabs();
      renderStage();
    }
  }

  function renderPairBattleGame(body) {
    const b = state.battle;
    if (b.phase === "setup") {
      body.innerHTML = `
        <div class="card" style="background:linear-gradient(135deg,#fff 0%,#eef2ff 100%);border-color:#c7d2fe;">
          <h3 style="margin:0 0 6px;font-size:1.15rem;">🏆 ペア採点バトル（A速問＆ワンタップ採点 ／ B即答）</h3>
          <p style="margin:0 0 14px;font-size:0.86rem;color:var(--text-sub);">置き換えボードの文型をランダム出題！結果は自動でLMS提出レポート＆Excel用CSVに記録されます。</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-bottom:14px;">
            <div><label style="font-size:0.78rem;font-weight:800;display:block;">回答者（B役）</label><input id="bt-r" type="text" value="${esc(b.responder)}" style="width:100%;" /></div>
            <div><label style="font-size:0.78rem;font-weight:800;display:block;">質問・採点役（A役）</label><input id="bt-g" type="text" value="${esc(b.grader)}" style="width:100%;" /></div>
            <div><label style="font-size:0.78rem;font-weight:800;display:block;">出題数</label>
              <select id="bt-cnt" style="width:100%;"><option value="5" ${b.count === 5 ? "selected" : ""}>5問</option><option value="6" ${b.count === 6 ? "selected" : ""}>6問</option></select>
            </div>
            <div><label style="font-size:0.78rem;font-weight:800;display:block;">制限時間</label>
              <select id="bt-sec" style="width:100%;"><option value="5" ${b.seconds === 5 ? "selected" : ""}>5秒</option><option value="8" ${b.seconds === 8 ? "selected" : ""}>8秒</option><option value="0" ${b.seconds === 0 ? "selected" : ""}>なし</option></select>
            </div>
          </div>
          <button type="button" class="btn btn-p3 btn-lg" id="btn-bt-start">🚀 バトルスタート！</button>
        </div>
      `;
      body.querySelector("#btn-bt-start")?.addEventListener("click", () => {
        b.responder = body.querySelector("#bt-r").value.trim() || "Bさん";
        b.grader = body.querySelector("#bt-g").value.trim() || "Aさん";
        b.count = Number(body.querySelector("#bt-cnt").value) || 5;
        b.seconds = Number(body.querySelector("#bt-sec").value);
        startPairBattle();
      });
      return;
    }

    if (b.phase === "playing") {
      const cur = b.deck[b.index];
      const aPlain = plainZh(cur.drill.a, cur.vals), bPlain = plainZh(cur.drill.b, cur.vals);
      const cues = extractSlots(cur.drill).map((sk) => `<span class="badge badge-p2">${esc(baseKey(sk))}: ${esc(cur.vals[sk])}</span>`).join(" ");
      body.innerHTML = `
        <div class="card" style="border:2px solid #c7d2fe;">
          <div class="toolbar">
            <div><span class="badge badge-p1">A:${esc(b.grader)}</span> <span class="badge badge-p3">B:${esc(b.responder)}</span></div>
            <div><strong>第 ${b.index + 1} / ${b.deck.length} 問</strong> <button type="button" class="btn btn-sm" id="btn-bt-quit">✕ 中断</button></div>
          </div>
          ${b.seconds > 0 ? `<div class="timer-track"><div id="bt-fill" class="timer-fill" style="width:100%;"></div></div><div id="bt-lbl" style="font-size:0.8rem;font-weight:700;color:var(--text-sub);margin-bottom:10px;">残り ${b.seconds}.0 秒</div>` : ""}
          <div class="drill-row drill-row-a" style="justify-content:space-between;align-items:center;">
            <div class="drill-sent">A：${richTpl(cur.drill.a, cur.vals, false)}</div>
            <button type="button" class="btn btn-sm btn-p1" id="bt-spk-a">🔊 A再生</button>
          </div>
          <div style="margin:10px 0;padding:10px 14px;border-radius:12px;background:var(--p3-soft);">
            <div style="font-size:0.8rem;font-weight:800;color:var(--p3);margin-bottom:4px;">🎯 Bが使うお題（${esc(cur.drill.jaHint)}）</div>
            ${cues}
          </div>
          <div style="padding:12px 14px;border-radius:12px;background:var(--surface-soft);border:1.5px dashed var(--border-strong);">
            <div class="toolbar" style="margin-bottom:4px;">
              <strong style="font-size:0.84rem;">模範解答（A確認用）</strong>
              <div class="toolbar-group">
                <button type="button" class="btn btn-sm" id="bt-rev">${b.answerShown ? "🙈 隠す" : "👁️ 模範解答を確認"}</button>
                <button type="button" class="btn btn-sm btn-p3" id="bt-spk-b">🔊 B再生</button>
              </div>
            </div>
            ${b.answerShown ? `<div class="drill-sent">${richTpl(cur.drill.b, cur.vals, false)}</div>` : `<div style="font-size:0.84rem;color:var(--text-muted);">Bが答えたら確認してワンタップ採点！</div>`}
          </div>
          <div class="score-grid">
            <button type="button" class="score-btn score-3" data-gr="3">🌟 ◎ 即答<span>3点</span></button>
            <button type="button" class="score-btn score-2" data-gr="2">👍 ○ 言えた<span>2点</span></button>
            <button type="button" class="score-btn score-1" data-gr="1">💡 △ ヒント<span>1点</span></button>
            <button type="button" class="score-btn score-0" data-gr="0">🔁 ✕ 要復習<span>0点</span></button>
          </div>
        </div>
      `;
      body.querySelector("#btn-bt-quit")?.addEventListener("click", () => { stopBattleTimer(); b.phase = "setup"; renderPairBattleGame(body); });
      body.querySelector("#bt-spk-a")?.addEventListener("click", () => VOICE?.speakZh(aPlain));
      body.querySelector("#bt-spk-b")?.addEventListener("click", () => VOICE?.speakZh(bPlain));
      body.querySelector("#bt-rev")?.addEventListener("click", () => { b.answerShown = !b.answerShown; renderPairBattleGame(body); });
      body.querySelectorAll("[data-gr]").forEach((btn) => btn.addEventListener("click", () => gradeBattle(Number(btn.dataset.gr))));
      return;
    }

    const raw = b.records.reduce((s, r) => s + r.pts, 0), max = b.records.length * 3;
    const score100 = Math.round((raw / max) * 100);
    const rank = score100 >= 90 ? "S" : score100 >= 75 ? "A" : score100 >= 60 ? "B" : "C";
    body.innerHTML = `
      <div class="card" style="text-align:center;">
        <span class="badge badge-p3">🏆 ペア採点バトル完了（Rank ${rank}）</span>
        <h2 style="font-size:2rem;margin:8px 0;">${score100} 点 <span style="font-size:1rem;color:var(--text-sub);">(${raw}/${max})</span></h2>
        <p style="font-size:0.88rem;color:var(--text-sub);">回答者：${esc(b.responder)} ／ 採点役：${esc(b.grader)}（自動保存済み）</p>
        <div class="toolbar-group" style="justify-content:center;margin-top:14px;">
          <button type="button" class="btn btn-p3" id="bt-swap-again">🔄 A・B役交代でもう1戦</button>
          <button type="button" class="btn btn-p1" id="bt-go-lms">📤 LMS提出・CSV画面へ →</button>
        </div>
      </div>
    `;
    body.querySelector("#bt-swap-again")?.addEventListener("click", () => { const t = b.responder; b.responder = b.grader; b.grader = t; startPairBattle(); });
    body.querySelector("#bt-go-lms")?.addEventListener("click", () => switchPhase("p3", "lms"));
  }

  /* =========================================================
   * PHASE 3-1: 🎤 台本で話す（4段階スピーキング）
   * ========================================================= */
  function calcSim(a, b) {
    const norm = (s) => String(s || "").replace(/[^\u4e00-\u9fff0-9a-zA-Z]/g, "").toLowerCase();
    const x = norm(a), y = norm(b);
    if (!x || !y) return 0;
    const map = {}; let hits = 0;
    for (const c of x) map[c] = (map[c] || 0) + 1;
    for (const c of y) { if (map[c] > 0) { hits++; map[c]--; } }
    return Math.round((hits / Math.max(x.length, y.length)) * 100);
  }

  function renderSpeaking(stage) {
    const lines = L().dialogue || [];
    const avatars = L().meta.avatars;
    const recOk = VOICE && VOICE.isRecognitionSupported();

    const rows = lines.map((ln, idx) => {
      const res = state.speakResults[idx];
      const hideZh = state.speakLv >= 3;
      const hidePy = state.speakLv >= 2;
      const hideJa = state.speakLv >= 4;
      return `
        <div class="dlg-row">
          <img class="dlg-avatar" src="${esc(avatars[ln.avatar] || avatars.narumi)}" alt="${esc(ln.speaker)}" />
          <div style="flex:1;">
            <div style="font-size:0.78rem;font-weight:800;color:var(--text-muted);">${esc(ln.speaker)}</div>
            ${hideZh ? `<div style="color:var(--text-muted);font-size:0.9rem;">🙈（声に出して言ってみよう！🔊で正解確認）</div>` : `<div style="font-family:var(--zh-font);font-size:1.18rem;font-weight:800;">${esc(ln.zh)}</div>`}
            ${!hidePy ? `<div style="font-size:0.86rem;color:var(--p3);font-weight:600;">${esc(ln.py)}</div>` : ""}
            ${!hideJa ? `<div style="font-size:0.86rem;color:var(--text-sub);">${esc(ln.ja)}</div>` : ""}
            ${res ? `<div style="margin-top:6px;font-size:0.82rem;font-weight:800;color:${res.sc >= 75 ? "var(--ok)" : "var(--warn)"};">判定：${res.sc}%（${esc(res.txt)}）</div>` : ""}
          </div>
          <div class="toolbar-group">
            <button type="button" class="btn btn-sm btn-p3" data-dspk="${idx}">🔊</button>
            <button type="button" class="btn btn-sm" data-dmic="${idx}">${recOk ? "🎤 発音" : "⌨️ 判定"}</button>
          </div>
        </div>`;
    }).join("");

    stage.innerHTML = `
      <div class="card">
        <div class="toolbar">
          <div class="toolbar-group">
            <button type="button" class="toggle-chip ${state.speakLv === 1 ? "active" : ""}" data-slv="1">Lv.1 見て言う</button>
            <button type="button" class="toggle-chip ${state.speakLv === 2 ? "active" : ""}" data-slv="2">Lv.2 拼音なし</button>
            <button type="button" class="toggle-chip ${state.speakLv === 3 ? "active" : ""}" data-slv="3">Lv.3 日訳だけ</button>
            <button type="button" class="toggle-chip ${state.speakLv === 4 ? "active" : ""}" data-slv="4">Lv.4 音だけ</button>
          </div>
          <button type="button" class="btn btn-p3 btn-sm" id="btn-spk-done">✅ 台本練習を完了にする</button>
        </div>
        ${rows}
      </div>
    `;

    stage.querySelectorAll("[data-slv]").forEach((b) => b.addEventListener("click", () => { state.speakLv = Number(b.dataset.slv); renderSpeaking(stage); }));
    stage.querySelector("#btn-spk-done")?.addEventListener("click", () => { markTodo("speaking"); renderSubtabs(); toast("✅ 台本スピーキングを完了しました！"); });
    stage.querySelectorAll("[data-dspk]").forEach((b) => b.addEventListener("click", (e) => VOICE?.speakZh(lines[Number(b.dataset.dspk)].zh, { btnEl: e.currentTarget })));
    stage.querySelectorAll("[data-dmic]").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.dmic);
        if (recOk) {
          toast("🎤 中国語で話してください…");
          VOICE.startRecognition({
            onResult: (txt) => { state.speakResults[idx] = { txt, sc: calcSim(lines[idx].zh, txt) }; markTodo("speaking"); renderSubtabs(); renderSpeaking(stage); },
            onError: () => toast("⚠️ マイク認識に失敗しました")
          });
        } else {
          const t = window.prompt(`中国語で入力（${lines[idx].ja}）：`, "");
          if (t && t.trim()) { state.speakResults[idx] = { txt: t, sc: calcSim(lines[idx].zh, t) }; markTodo("speaking"); renderSubtabs(); renderSpeaking(stage); }
        }
      });
    });
  }

  /* =========================================================
   * PHASE 3-2: 🤖 AIロールプレイ＆AI作文添削（プロンプトコピー方式）
   * ========================================================= */
  function renderAiPanel(stage) {
    const ai = L().aiPrompts;
    const essay = state.aiEssay || "";
    const writingPrompt = ai.buildWritingPrompt(essay.trim() || ai.writingSample);

    stage.innerHTML = `
      <div class="card">
        <span class="badge badge-p3">🤖 AI練習①：会話ロールプレイ（外部AI連携）</span>
        <h3 style="margin:6px 0 8px;">${esc(L().meta.lessonLabel)} 既習範囲限定・ロールプレイ用プロンプト</h3>
        <div class="prompt-box">${esc(ai.roleplayPrompt)}</div>
        <div class="toolbar-group" style="margin-top:12px;">
          <button type="button" class="btn btn-p3" id="btn-copy-rp">📋 プロンプトをコピー</button>
          <a class="btn btn-sm" href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPTを開く ↗</a>
          <a class="btn btn-sm" href="https://gemini.google.com/" target="_blank" rel="noopener">Geminiを開く ↗</a>
          <a class="btn btn-sm" href="https://claude.ai/" target="_blank" rel="noopener">Claudeを開く ↗</a>
        </div>
      </div>

      <div class="card">
        <span class="badge badge-p1">✍️ AI練習②：テーマ作文のAI添削 → 先生へ提出</span>
        <h3 style="margin:6px 0 6px;">${esc(L().meta.lessonLabel)} テーマ作文を書こう（3〜5文）</h3>
        <p style="margin:0 0 10px;font-size:0.86rem;color:var(--text-sub);">${esc(ai.writingGuide)}</p>
        <div style="margin-bottom:8px;">
          <button type="button" class="btn btn-sm" id="btn-fill-sample">💡 お手本を参考に入力</button>
        </div>
        <textarea id="txt-ai-essay" rows="3" style="width:100%;" placeholder="例：${esc(ai.writingSample)}">${esc(essay)}</textarea>
        <div class="toolbar-group" style="margin:10px 0;">
          <button type="button" class="btn btn-p1" id="btn-copy-wr">📋 添削プロンプトをコピーしてAIへ</button>
          <button type="button" class="btn btn-sm" id="btn-save-essay">💾 作文を保存</button>
        </div>
        <label style="display:block;font-size:0.82rem;font-weight:800;margin:10px 0 4px;">AIから返ってきた添削フィードバックを貼り付け（LMS提出レポートに自動反映されます）：</label>
        <textarea id="txt-ai-fb" rows="3" style="width:100%;" placeholder="ここにAIの添削コメント（要点のみでもOK）を貼り付けて保存してください">${esc(state.aiFeedback)}</textarea>
        <div style="margin-top:10px;">
          <button type="button" class="btn btn-p3" id="btn-save-ai-all">✅ 保存して「LMS提出画面」へ進む →</button>
        </div>
      </div>
    `;

    stage.querySelector("#btn-copy-rp")?.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(ai.roleplayPrompt); toast("📋 ロールプレイ用プロンプトをコピーしました！"); }
      catch (_) { window.prompt("コピーしてください：", ai.roleplayPrompt); }
      markTodo("ai"); renderSubtabs();
    });
    stage.querySelector("#btn-fill-sample")?.addEventListener("click", () => {
      state.aiEssay = ai.writingSample; saveState(); renderAiPanel(stage);
    });
    stage.querySelector("#btn-copy-wr")?.addEventListener("click", async () => {
      state.aiEssay = stage.querySelector("#txt-ai-essay").value.trim();
      saveState();
      const pr = ai.buildWritingPrompt(state.aiEssay || ai.writingSample);
      try { await navigator.clipboard.writeText(pr); toast("📋 作文添削プロンプトをコピーしました！AIに貼り付けてください"); }
      catch (_) { window.prompt("コピーしてください：", pr); }
      markTodo("ai"); renderSubtabs();
    });
    stage.querySelector("#btn-save-essay")?.addEventListener("click", () => {
      state.aiEssay = stage.querySelector("#txt-ai-essay").value.trim();
      state.aiFeedback = stage.querySelector("#txt-ai-fb").value.trim();
      saveState(); markTodo("ai"); renderSubtabs(); toast("💾 作文とフィードバックを保存しました");
    });
    stage.querySelector("#btn-save-ai-all")?.addEventListener("click", () => {
      state.aiEssay = stage.querySelector("#txt-ai-essay").value.trim();
      state.aiFeedback = stage.querySelector("#txt-ai-fb").value.trim();
      saveState(); markTodo("ai");
      state.subtab = "lms"; renderSubtabs(); renderStage();
    });
  }

  /* =========================================================
   * PHASE 3-3 (STEP 3): 📤 Can-Do・不明点メモ・大学LMS一括提出＆CSV
   * ========================================================= */
  function getSituationSummaryText() {
    if (state.sitBest !== null) return `${state.sitBest}点`;
    if (state.sitIdx > 0 || state.sitChosen !== -1) {
      const done = state.sitIdx + (state.sitChosen !== -1 ? 1 : 0);
      return `実施中(${state.sitScore}/${done}問)`;
    }
    return "未実施";
  }

  function getMemorySummaryText() {
    if (state.memBest) return state.memBest;
    if (state.memMoves > 0) {
      const total = Math.max(1, state.memDeck.length / 2);
      return `実施中(${state.memMatched.size}/${total}ペア・${state.memMoves}手)`;
    }
    return "未実施";
  }

  function buildLmsReport() {
    const lesson = L();
    const todoDone = Object.values(state.todos).filter(Boolean).length;
    const candoLines = (lesson.canDo || []).map((c, i) => `  ${i + 1}. [${state.canDoRatings[i] || "未評価"}] ${c}`).join("\n");
    return [
      `【バンバン！中国語 ${lesson.meta.lessonLabel}「${lesson.meta.titleZh}」学習提出レポート】`,
      `学籍番号：${state.studentId || "（未入力）"}　氏名：${state.studentName || "（未入力）"}`,
      `学習進捗：${todoDone} / 9`,
      `予習クイズ最高点：${state.preQuizBest !== null ? state.preQuizBest + "点" : "未受験"}`,
      `演習ゲーム記録：状況会話 ${getSituationSummaryText()} ／ 神経衰弱 ${getMemorySummaryText()} ／ ペア採点 ${state.battleBest !== null ? state.battleBest + "点" : "未実施"}`,
      `■ Can-Do 自己評価：\n${candoLines}`,
      `■ 自己紹介作文（AI添削）：\n${state.aiEssay || "（未入力）"}`,
      state.aiFeedback ? `■ AI添削メモ：\n${state.aiFeedback}` : "",
      `■ 先生へのわからないところメモ：\n${state.unclearMemo || "特になし"}`
    ].filter(Boolean).join("\n");
  }

  function downloadUnifiedCsv() {
    const hist = getCsvHistory();
    const sitSummary = getSituationSummaryText();
    const memSummary = getMemorySummaryText();
    const headers = ["種別", "日時", "課", "学籍番号", "氏名/回答者", "採点役", "スコア(100点)", "素点/満点", "ランク", "予習クイズ", "状況会話", "神経衰弱", "わからないところメモ"];
    const rows = [
      [
        "学習サマリー",
        new Date().toLocaleString("ja-JP", { hour12: false }),
        L().meta.lessonLabel,
        state.studentId || "",
        state.studentName || "学生",
        "-",
        state.battleBest !== null ? `${state.battleBest}点` : "未実施",
        "-",
        "-",
        state.preQuizBest !== null ? `${state.preQuizBest}点` : "未受験",
        sitSummary,
        memSummary,
        state.unclearMemo || ""
      ],
      ...hist.map((h) => [
        h.type || "ペア採点",
        h.date,
        h.lesson,
        state.studentId || "",
        h.responder,
        h.grader,
        `${h.score100}点`,
        `${h.raw}/${h.max}`,
        h.rank,
        "",
        h.sitVal || (h.type === "状況会話" ? `${h.score100}点` : ""),
        h.memVal || "",
        ""
      ])
    ];
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `バンバン中国語_第${L().meta.num}課_学習提出集計_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("📥 Excel対応CSV（状況会話・神経衰弱・ペア採点すべて収録）をダウンロードしました！");
  }

  function renderLmsPanel(stage) {
    const cando = L().canDo || [];
    const candoHtml = cando.map((txt, i) => {
      const cur = state.canDoRatings[i] || "";
      return `
        <div class="cando-row">
          <span style="font-size:0.9rem;font-weight:700;">${i + 1}. ${esc(txt)}</span>
          <div class="cando-btns">
            ${["◎", "○", "△", "✕"].map((lv) => `<button type="button" class="cando-opt ${cur === lv ? "active" : ""}" data-cd="${i}|${lv}">${lv}</button>`).join("")}
          </div>
        </div>`;
    }).join("");

    stage.innerHTML = `
      <div class="card">
        <span class="badge badge-p3">📤 学習記録の提出・集計（大学LMS × CSV）</span>
        <h2 style="margin:6px 0 12px;font-size:1.2rem;">Can-Do 自己評価・不明点メモ・LMS一括提出</h2>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:16px;">
          <div><label style="font-size:0.8rem;font-weight:800;display:block;margin-bottom:4px;">学籍番号</label><input id="inp-sid" type="text" value="${esc(state.studentId)}" placeholder="例：2027001" style="width:100%;" /></div>
          <div><label style="font-size:0.8rem;font-weight:800;display:block;margin-bottom:4px;">氏名</label><input id="inp-sname" type="text" value="${esc(state.studentName)}" placeholder="例：田中花子" style="width:100%;" /></div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:16px;padding:12px;border-radius:12px;background:var(--surface-soft);border:1px solid var(--border);">
          <div><span style="font-size:0.74rem;color:var(--text-muted);display:block;">予習クイズ</span><strong>${state.preQuizBest !== null ? state.preQuizBest + "点" : "未受験"}</strong></div>
          <div><span style="font-size:0.74rem;color:var(--text-muted);display:block;">① 状況会話</span><strong>${esc(getSituationSummaryText())}</strong></div>
          <div><span style="font-size:0.74rem;color:var(--text-muted);display:block;">② 神経衰弱</span><strong>${esc(getMemorySummaryText())}</strong></div>
          <div><span style="font-size:0.74rem;color:var(--text-muted);display:block;">③ ペア採点</span><strong>${state.battleBest !== null ? state.battleBest + "点" : "未実施"}</strong></div>
        </div>

        <h3 style="margin:0 0 8px;font-size:0.98rem;">① Can-Do 自己評価（◎ 余裕 ／ ○ できる ／ △ 不安 ／ ✕ 要復習）</h3>
        ${candoHtml}

        <h3 style="margin:16px 0 6px;font-size:0.98rem;">② 先生への「わからないところメモ」（次の授業で先生がフォローします）</h3>
        <textarea id="txt-unclear" rows="2" style="width:100%;" placeholder="例：“不是”の声調変化と、“的”を省略できる場合をもう一度確認したいです">${esc(state.unclearMemo)}</textarea>

        <div class="toolbar-group" style="margin-top:16px;">
          <button type="button" class="btn btn-p3 btn-lg" id="btn-copy-lms">📤 大学LMS提出用レポートを一括コピー</button>
          <button type="button" class="btn btn-p1 btn-lg" id="btn-dl-csv">📥 学習＆採点履歴をCSVダウンロード（Excel対応）</button>
        </div>

        <details style="margin-top:14px;">
          <summary style="cursor:pointer;font-size:0.86rem;font-weight:800;color:var(--text-sub);">👀 コピーされる提出レポートのプレビューを見る</summary>
          <pre id="lms-preview" class="prompt-box" style="margin-top:8px;">${esc(buildLmsReport())}</pre>
        </details>
      </div>
    `;

    const syncInputs = () => {
      state.studentId = stage.querySelector("#inp-sid").value.trim();
      state.studentName = stage.querySelector("#inp-sname").value.trim();
      state.unclearMemo = stage.querySelector("#txt-unclear").value.trim();
      saveState();
      const prev = stage.querySelector("#lms-preview");
      if (prev) prev.textContent = buildLmsReport();
    };

    stage.querySelector("#inp-sid")?.addEventListener("input", syncInputs);
    stage.querySelector("#inp-sname")?.addEventListener("input", syncInputs);
    stage.querySelector("#txt-unclear")?.addEventListener("input", syncInputs);

    stage.querySelectorAll("[data-cd]").forEach((b) => {
      b.addEventListener("click", () => {
        const [idx, lv] = b.dataset.cd.split("|");
        state.canDoRatings[idx] = lv;
        saveState();
        renderLmsPanel(stage);
      });
    });

    stage.querySelector("#btn-copy-lms")?.addEventListener("click", async () => {
      syncInputs();
      markTodo("lms");
      renderSubtabs();
      const report = buildLmsReport();
      try {
        await navigator.clipboard.writeText(report);
        toast("📤 大学LMS提出用レポートをコピーしました！Classroom / Moodle等に貼り付けて提出できます");
      } catch (_) {
        window.prompt("コピーして大学LMSに提出してください：", report);
      }
    });

    stage.querySelector("#btn-dl-csv")?.addEventListener("click", () => {
      syncInputs();
      markTodo("lms");
      renderSubtabs();
      downloadUnifiedCsv();
    });
  }

  /* ---------- Initialization & Global Keyboard Shortcuts ---------- */
  function init() {
    document.querySelectorAll(".speed-btn").forEach((b) => {
      b.addEventListener("click", () => {
        VOICE?.setRate(Number(b.dataset.rate) || 1.0);
        document.querySelectorAll(".speed-btn").forEach((x) => x.classList.toggle("active", x === b));
      });
    });
    document.getElementById("btn-stop-audio")?.addEventListener("click", () => VOICE?.stopAll());

    document.querySelectorAll(".phase-btn").forEach((b) => {
      b.addEventListener("click", () => switchPhase(b.dataset.phase));
    });

    document.addEventListener("fullscreenchange", () => {
      if (state.phase === "p2" && state.subtab === "pictures") renderStage();
    });

    document.addEventListener("keydown", (e) => {
      if (state.phase !== "p2" || state.subtab !== "pictures") return;
      if (state.picLimit !== "1" && state.picLimit !== "2") return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); state.picPageIdx--; renderStage(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); state.picPageIdx++; renderStage(); }
      else if (e.key === " ") {
        e.preventDefault();
        const cards = Array.from(document.querySelectorAll(".pic-card"));
        if (!cards.length) return;
        const allRev = cards.every((c) => state.picRevealed.has(c.dataset.pid));
        if (allRev) cards.forEach((c) => state.picRevealed.delete(c.dataset.pid));
        else {
          cards.forEach((c) => state.picRevealed.add(c.dataset.pid));
          if (cards.length === 1 && state.picSpeakOnTap) VOICE?.speakZh(cards[0].dataset.pzh);
        }
        renderStage();
      }
    });

    renderHero();
    updateTodoProgressUI();
    switchPhase("p1", "vocab");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
