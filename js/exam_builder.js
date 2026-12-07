/**
 * 『バンバン！中国語』第9・10課 先生用 小テスト・試験自動作成エンジン
 */
(function () {
  "use strict";

  const LESSONS = window.BANBAN_LESSONS || {};
  const LESSON_NUMS = Object.keys(LESSONS).map(Number).sort((a, b) => a - b);
  const VOICE = window.JiwajiwaVoice;

  const GRAMMAR_KEYS = [
    "快要", "打算", "当然", "是不是", "吃不吃", "喜不喜欢", "已经", "把", "拍了照", "散散步", "见过",
    "好像", "为了", "有点儿", "早点儿", "慢点儿", "一点儿", "像", "一样", "越学越", "越来越"
  ];

  const ORDER_BANK = {
    9: [
      { chunks: ["成人节", "快要到了，", "你打算", "去参加仪式吗？"], answer: "成人节快要到了，你打算去参加仪式吗？", ja: "もうすぐ成人の日ですね、式に参加する予定ですか？" },
      { chunks: ["是的，", "我已经", "把和服", "预订好了。"], answer: "是的，我已经把和服预订好了。", ja: "そうです、すでに着物を予約しました。" },
      { chunks: ["仪式那天，", "你", "是不是", "穿和服？"], answer: "仪式那天，你是不是穿和服？", ja: "式当日、あなたは着物を着るんですよね？" },
      { chunks: ["你", "拍了照后", "发给我，", "好吗？"], answer: "你拍了照后发给我，好吗？", ja: "写真を撮ったあとに私に送ってくれませんか？" },
      { chunks: ["我", "把房间", "收拾", "干净了。"], answer: "我把房间收拾干净了。", ja: "私は部屋をきれいに片付けました。" }
    ],
    10: [
      { chunks: ["为了", "准备考试，", "昨天", "睡得有点儿晚。"], answer: "为了准备考试，昨天睡得有点儿晚。", ja: "試験の準備のために、昨日寝るのが少し遅かったんです。" },
      { chunks: ["你", "好像", "没有精神，", "怎么了？"], answer: "你好像没有精神，怎么了？", ja: "元気がないようですが、どうしたのですか？" },
      { chunks: ["是压力", "像山一样，", "非常大的", "意思。"], answer: "是压力像山一样，非常大的意思。", ja: "プレッシャーがまるで山のように非常に大きいという意味です。" },
      { chunks: ["汉语", "真是", "越学", "越有意思。"], answer: "汉语真是越学越有意思。", ja: "中国語は本当に学べば学ぶほど面白いです。" },
      { chunks: ["别着急，", "慢点儿", "说。"], answer: "别着急，慢点儿说。", ja: "焦らないで、少しゆっくり話してください。" }
    ]
  };

  let previewMode = "student";
  let currentExam = null;

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
  }
  function escapeHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function getSelectedLessons() {
    return Array.from(document.querySelectorAll("#lessonCheckboxes input:checked")).map((el) => Number(el.value)).sort((a, b) => a - b);
  }
  function getConfig() {
    const cfg = {};
    ["zh2ja", "ja2zh", "py2zh", "fill", "order", "trans"].forEach((t) => {
      cfg[t] = { cnt: Math.max(0, Number(document.getElementById("cnt_" + t).value) || 0), pts: Math.max(1, Number(document.getElementById("pts_" + t).value) || 1) };
    });
    return cfg;
  }
  function updateTotalDisplay() {
    const cfg = getConfig();
    let q = 0, pts = 0;
    Object.values(cfg).forEach((v) => { q += v.cnt; pts += v.cnt * v.pts; });
    document.getElementById("totalScoreDisplay").textContent = `${q}問 / ${pts}点`;
  }

  function buildPools(lessonNums) {
    const vocabPool = [], dialogueSentences = [], grammarSentences = [], fillPool = [], orderPool = [];
    lessonNums.forEach((num) => {
      const d = LESSONS[num]; if (!d) return;
      d.vocab.forEach((v) => vocabPool.push({ ...v, lesson: num }));
      d.dialogues.forEach((dlg) => dlg.lines.forEach((l) => { if (l.zh.length >= 6) dialogueSentences.push({ zh: l.zh, py: l.py, ja: l.ja, lesson: num, src: `第${num}課 本文` }); }));
      d.grammarPoints.forEach((g) => g.examples.forEach((ex) => { if (ex.zh.length >= 6) grammarSentences.push({ zh: ex.zh, py: ex.py, ja: ex.ja, lesson: num, src: `第${num}課 文法` }); }));

      const allSents = [
        ...d.dialogues.flatMap((dlg) => dlg.lines.map((l) => ({ zh: l.zh, py: l.py, ja: l.ja, src: `第${num}課 本文` }))),
        ...d.grammarPoints.flatMap((g) => g.examples.map((ex) => ({ zh: ex.zh, py: ex.py, ja: ex.ja, src: `第${num}課 文法` })))
      ];
      const used = new Set();
      allSents.forEach((s) => {
        if (used.has(s.zh)) return;
        for (const key of GRAMMAR_KEYS) {
          if (s.zh.includes(key) && s.zh.length > key.length + 3) {
            fillPool.push({ prompt: s.zh.replace(key, "（　　　）"), ja: s.ja, answer: key, fullZh: s.zh, py: s.py, lesson: num, src: s.src });
            used.add(s.zh);
            break;
          }
        }
      });
      (ORDER_BANK[num] || []).forEach((o) => orderPool.push({ ...o, lesson: num, src: `第${num}課` }));
    });
    return { vocabPool, dialogueSentences, grammarSentences, fillPool, orderPool };
  }

  function makeQuestionFromPool(type, pool, exclude) {
    const showPy = document.getElementById("optShowPyOnZh2Ja").checked;
    const cands = shuffle(pool).filter((item) => {
      const k = item.zh || item.prompt || item.answer;
      if (exclude.has(k)) return false;
      if (type === "fill" && item.answer && exclude.has("ans:" + item.answer)) return false;
      return true;
    });
    const picked = cands[0] || shuffle(pool)[0];
    if (!picked) return null;
    if (type === "zh2ja") return { prompt: showPy ? `${picked.zh}　（${picked.py}）` : picked.zh, answer: picked.ja, speakZh: picked.zh, src: `第${picked.lesson}課`, rawKey: picked.zh };
    if (type === "ja2zh") return { prompt: picked.ja, answer: `${picked.zh}（${picked.py}）`, speakZh: picked.zh, src: `第${picked.lesson}課`, rawKey: picked.zh };
    if (type === "py2zh") return { prompt: `${picked.py}　【ヒント：${picked.ja}】`, answer: picked.zh, speakZh: picked.zh, src: `第${picked.lesson}課`, rawKey: picked.zh };
    if (type === "fill") return { prompt: `${picked.prompt}　【訳：${picked.ja}】`, answer: `${picked.answer}　（全文：${picked.fullZh}）`, shortAnswer: picked.answer, speakZh: picked.fullZh, src: picked.src, rawKey: picked.fullZh };
    if (type === "order") {
      const sh = shuffle(picked.chunks);
      if (sh.join("") === picked.chunks.join("") && sh.length > 1) [sh[0], sh[sh.length - 1]] = [sh[sh.length - 1], sh[0]];
      return { prompt: `[ ${sh.join(" ／ ")} ]　（訳：${picked.ja}）`, answer: picked.answer, speakZh: picked.answer, src: picked.src, rawKey: picked.answer };
    }
    if (type === "trans") return { prompt: picked.zh, answer: `${picked.ja}（${picked.py}）`, speakZh: picked.zh, src: picked.src, rawKey: picked.zh };
    return null;
  }

  function generateExam() {
    const lessonNums = getSelectedLessons();
    if (!lessonNums.length) { showToast("⚠️ 出題範囲を1課以上選んでください"); return; }
    const cfg = getConfig(), pools = buildPools(lessonNums);
    const tm = document.getElementById("optTransSource").value;
    const transPool = tm === "dialogue" ? pools.dialogueSentences : tm === "grammar" ? pools.grammarSentences : [...pools.dialogueSentences, ...pools.grammarSentences];

    const spec = [
      { key: "zh2ja", title: "次の中国語（単語）の日本語訳を書きなさい。", pool: pools.vocabPool },
      { key: "ja2zh", title: "次の日本語にあたる中国語（簡体字とピンイン）を書きなさい。", pool: pools.vocabPool },
      { key: "py2zh", title: "次のピンインを簡体字で書きなさい。", pool: pools.vocabPool },
      { key: "fill", title: "次の（　　　）に入る最も適切な語句を書きなさい。", pool: pools.fillPool },
      { key: "order", title: "次の語句を正しい語順に並べ替えて、中国語の文を完成させなさい。", pool: pools.orderPool },
      { key: "trans", title: "次の中国語を自然な日本語に訳しなさい。", pool: transPool }
    ];

    const sections = [], usedVocabGlobal = new Set();
    spec.forEach((s) => {
      const { cnt, pts } = cfg[s.key]; if (!cnt || !s.pool.length) return;
      const items = [], localUsed = new Set();
      for (let i = 0; i < cnt; i++) {
        const ex = (s.key === "zh2ja" || s.key === "ja2zh" || s.key === "py2zh") ? new Set([...usedVocabGlobal, ...localUsed]) : localUsed;
        const q = makeQuestionFromPool(s.key, s.pool, ex);
        if (q) {
          items.push(q); localUsed.add(q.rawKey);
          if (q.shortAnswer) localUsed.add("ans:" + q.shortAnswer);
          if (s.key === "zh2ja" || s.key === "ja2zh" || s.key === "py2zh") usedVocabGlobal.add(q.rawKey);
        }
      }
      const wordBank = s.key === "fill" && document.getElementById("optWordBank").checked
        ? shuffle(Array.from(new Set(items.map((it) => it.shortAnswer).filter(Boolean)))) : null;
      sections.push({ key: s.key, title: s.title, ptsPerQ: pts, pool: s.pool, wordBank, items });
    });

    currentExam = { title: document.getElementById("examTitleInput").value.trim() || "バンバン！中国語 確認テスト", lessons: lessonNums, sections };
    renderExamPaper();
    renderAudioTray(lessonNums);
    showToast(`🎲 第${lessonNums.join("・")}課からテストを自動編成しました`);
  }

  function calcTotal() {
    let q = 0, pts = 0;
    (currentExam?.sections || []).forEach((s) => { q += s.items.length; pts += s.items.length * s.ptsPerQ; });
    return { q, pts };
  }

  function renderExamPaper() {
    const paper = document.getElementById("examPaper");
    if (!currentExam || !currentExam.sections.length) { paper.innerHTML = `<p>問題数を設定して生成してください。</p>`; return; }
    const totals = calcTotal(), roman = ["一", "二", "三", "四", "五", "六"];
    let html = `
      <div class="paper-head">
        <div>
          <h1 class="paper-title">${escapeHtml(currentExam.title)}</h1>
          <div style="font-size:0.85rem;color:#4b5563;margin-top:4px;">範囲：第${currentExam.lessons.join("・")}課　｜　全${totals.q}問（${totals.pts}点満点）</div>
        </div>
        <div class="paper-meta-boxes">
          <div class="meta-box">学籍番号：</div>
          <div class="meta-box" style="min-width:160px;">氏名：</div>
          <div class="meta-box" style="min-width:95px;">得点：　　 / ${totals.pts}</div>
        </div>
      </div>`;

    currentExam.sections.forEach((sec, sIdx) => {
      html += `
        <div class="sec-block">
          <h2 class="sec-heading"><span>${roman[sIdx] || sIdx + 1}． ${escapeHtml(sec.title)}</span><span style="font-size:0.84rem;color:#374151;">（各${sec.ptsPerQ}点 × ${sec.items.length}問 ＝ ${sec.items.length * sec.ptsPerQ}点）</span></h2>
          ${sec.wordBank && sec.wordBank.length ? `<div class="word-bank">【語群】　<span class="zh">${sec.wordBank.map(escapeHtml).join("　／　")}</span></div>` : ""}
          ${sec.items.map((item, qIdx) => `
            <div class="q-item">
              <div class="q-row-top">
                <div class="q-prompt">(${qIdx + 1}) <span class="zh">${escapeHtml(item.prompt)}</span><span class="q-source-tag">${escapeHtml(item.src)}</span></div>
                <div class="q-actions no-print">
                  <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(item.speakZh || item.prompt)}">🔊</button>
                  <button type="button" class="btn btn-sm" data-reroll="${sIdx}:${qIdx}">🔄</button>
                  <button type="button" class="btn btn-sm" data-edit="${sIdx}:${qIdx}">✏️</button>
                  <button type="button" class="btn btn-sm" data-del="${sIdx}:${qIdx}">🗑️</button>
                </div>
              </div>
              ${previewMode === "student" ? `<div class="q-blank-line"></div>` : ""}
              <div class="q-answer-box" style="${previewMode === "answer" ? "display:block;" : "display:none;"}">【解答】 <span class="zh">${escapeHtml(item.answer)}</span></div>
            </div>`).join("")}
        </div>`;
    });
    paper.innerHTML = html;
  }

  function renderAudioTray(lessonNums) {
    const btns = [];
    lessonNums.forEach((num) => {
      const d = LESSONS[num]; if (!d) return;
      btns.push(`<button type="button" class="btn btn-sm btn-audio" data-track="${d.dialogues[0].audioTrack}">🔊 第${num}課 本文会話</button>`);
      btns.push(`<button type="button" class="btn btn-sm btn-audio" data-track="${d.vocabAudioTracks[0].src}">🔊 第${num}課 新出語句</button>`);
    });
    document.getElementById("examAudioTray").innerHTML = btns.join("");
  }

  function downloadWord(includeAnswers) {
    if (!currentExam) return;
    const totals = calcTotal(), roman = ["一", "二", "三", "四", "五", "六"];
    const suffix = includeAnswers ? "【模範解答】" : "【問題用紙】";
    let body = `<h1 style="font-size:16pt;border-bottom:2pt solid #000;padding-bottom:6pt;">${escapeHtml(currentExam.title)} ${suffix}</h1><p style="font-size:10pt;">範囲：第${currentExam.lessons.join("・")}課 ／ 全${totals.q}問（${totals.pts}点満点）　学籍番号：＿＿＿＿＿＿　氏名：＿＿＿＿＿＿＿＿　得点：＿＿ / ${totals.pts}</p>`;
    currentExam.sections.forEach((sec, sIdx) => {
      body += `<h2 style="font-size:11.5pt;background:#eef3f8;padding:4pt 6pt;border-left:4pt solid #2b5db0;">${roman[sIdx] || sIdx + 1}． ${escapeHtml(sec.title)}（各${sec.ptsPerQ}点×${sec.items.length}問）</h2>`;
      if (sec.wordBank && sec.wordBank.length) body += `<p style="border:1pt solid #999;padding:4pt 8pt;">【語群】 ${sec.wordBank.map(escapeHtml).join(" ／ ")}</p>`;
      sec.items.forEach((it, qIdx) => {
        body += `<p style="font-size:11pt;margin:6pt 0 2pt;">(${qIdx + 1}) ${escapeHtml(it.prompt)}</p>`;
        body += includeAnswers ? `<p style="color:#b91c1c;margin:0 0 8pt 18pt;"><b>【解答】</b> ${escapeHtml(it.answer)}</p>` : `<p style="margin:2pt 0 12pt 18pt;border-bottom:0.75pt solid #888;">&nbsp;</p>`;
      });
    });
    const doc = `<!DOCTYPE html><html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="ja"><head><meta charset="utf-8" /><style>@page{size:A4 portrait;margin:18mm;}body{font-family:"Yu Mincho","SimSun",serif;line-height:1.5;}</style></head><body>${body}</body></html>`;
    const blob = new Blob(["\ufeff", doc], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = `バンバン中国語_第${currentExam.lessons.join("-")}課_${includeAnswers ? "解答付" : "問題用紙"}.doc`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`📄 Wordファイル（${includeAnswers ? "解答付" : "問題用紙"}）をダウンロードしました`);
  }

  function printExam(asAnswer) {
    document.body.classList.toggle("print-answer-key", asAnswer);
    document.body.classList.toggle("print-student-only", !asAnswer);
    window.print();
    setTimeout(() => document.body.classList.remove("print-answer-key", "print-student-only"), 500);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("lessonCheckboxes").innerHTML = LESSON_NUMS.map((n) => `<label class="check-pill"><input type="checkbox" value="${n}" checked /><span>第${n}課</span></label>`).join("");
    document.querySelectorAll(".qtype-table input").forEach((i) => i.addEventListener("input", updateTotalDisplay));
    updateTotalDisplay();
    document.getElementById("btnGenerateExam").addEventListener("click", generateExam);
    document.getElementById("btnPrintStudent").addEventListener("click", () => printExam(false));
    document.getElementById("btnPrintAnswer").addEventListener("click", () => printExam(true));
    document.getElementById("btnWordStudent").addEventListener("click", () => downloadWord(false));
    document.getElementById("btnWordAnswer").addEventListener("click", () => downloadWord(true));
    document.getElementById("btnPreviewStudent").addEventListener("click", () => { previewMode = "student"; document.getElementById("btnPreviewStudent").classList.add("btn-primary"); document.getElementById("btnPreviewAnswer").classList.remove("btn-primary"); renderExamPaper(); });
    document.getElementById("btnPreviewAnswer").addEventListener("click", () => { previewMode = "answer"; document.getElementById("btnPreviewAnswer").classList.add("btn-primary"); document.getElementById("btnPreviewStudent").classList.remove("btn-primary"); renderExamPaper(); });
    document.getElementById("examPaper").addEventListener("click", (e) => {
      const sp = e.target.closest("[data-speak]"); if (sp) { VOICE.speakZh(sp.dataset.speak, { btnEl: sp }); return; }
      const rr = e.target.closest("[data-reroll]");
      if (rr && currentExam) {
        const [si, qi] = rr.dataset.reroll.split(":").map(Number), sec = currentExam.sections[si];
        const ex = new Set(sec.items.map((it) => it.rawKey));
        const nq = makeQuestionFromPool(sec.key, sec.pool, ex);
        if (nq) { sec.items[qi] = nq; if (sec.key === "fill" && document.getElementById("optWordBank").checked) sec.wordBank = shuffle(Array.from(new Set(sec.items.map((it) => it.shortAnswer).filter(Boolean)))); renderExamPaper(); showToast("🔄 差し替えました"); }
        return;
      }
      const ed = e.target.closest("[data-edit]");
      if (ed && currentExam) {
        const [si, qi] = ed.dataset.edit.split(":").map(Number), it = currentExam.sections[si].items[qi];
        const np = prompt("問題文を編集：", it.prompt); if (np === null) return;
        const na = prompt("模範解答を編集：", it.answer); if (na === null) return;
        it.prompt = np; it.answer = na; renderExamPaper(); showToast("✏️ 更新しました"); return;
      }
      const dl = e.target.closest("[data-del]");
      if (dl && currentExam) {
        const [si, qi] = dl.dataset.del.split(":").map(Number);
        currentExam.sections[si].items.splice(qi, 1);
        if (!currentExam.sections[si].items.length) currentExam.sections.splice(si, 1);
        renderExamPaper(); showToast("🗑️ 削除しました");
      }
    });
    document.getElementById("examAudioTray").addEventListener("click", (e) => { const tr = e.target.closest("[data-track]"); if (tr) VOICE.playTrack(tr.dataset.track, tr); });
    document.getElementById("btnStopExamAudio").addEventListener("click", () => VOICE.stopAll());
    generateExam();
  });
})();
