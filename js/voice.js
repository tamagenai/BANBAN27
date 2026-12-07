/**
 * 氷野式・3層音声フォールバック＆音声認識エンジン（静的HTML版）
 * Tier 1: 公式MP3トラック（163.mp3〜171.mp3）または個別フレーズMP3
 * Tier 2: 最適化されたブラウザ中国語TTS（zh-CN：Edge Natural / Google 普通話 等を優先）
 * + iOS Safari初回タップ音声ロック解除
 * + Web Speech Recognition (zh-CN) による発音チェック
 */
(function () {
  "use strict";

  const BAD_VOICE_RE = /(Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Zarvox|Bells|Boing|Bubbles|Trinoids|Whisper|Wobble|Albert|Bad News|Bahh|Cellos|Good News|Jester|Organ|Superstar)/i;

  let currentAudio = null;
  let currentTrackUrl = null;
  let playbackRate = 1.0;
  let audioUnlocked = false;
  let cachedBestVoice = null;
  let customClipMap = {}; // 将来的に単語別MP3を追加したい場合はここに登録

  function scoreVoice(v) {
    const lang = (v.lang || "").toLowerCase();
    if (!lang.startsWith("zh")) return -100;
    if (BAD_VOICE_RE.test(v.name || "")) return -50;
    let s = 0;
    if (lang === "zh-cn" || lang === "zh_cn" || lang === "cmn-hans-cn") s += 40;
    else if (lang.includes("cn") || lang.includes("hans")) s += 30;
    else if (lang.includes("tw") || lang.includes("hk")) s += 5;

    const n = v.name || "";
    if (/Natural|Online|Neural/i.test(n)) s += 50;
    if (/Xiaoxiao|Yunxi|Xiaoyi|Yunjian/i.test(n)) s += 40;
    if (/Google\s*普通话|Google.*zh/i.test(n)) s += 35;
    if (/Tingting|Ting-Ting|Lili|Meijia/i.test(n)) s += 25;
    if (/Microsoft.*Chinese/i.test(n)) s += 20;
    return s;
  }

  function pickBestZhVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return cachedBestVoice;
    let best = null;
    let bestScore = -999;
    for (const v of voices) {
      const sc = scoreVoice(v);
      if (sc > bestScore) {
        bestScore = sc;
        best = v;
      }
    }
    if (bestScore > 0) cachedBestVoice = best;
    return cachedBestVoice;
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      pickBestZhVoice();
    };
    pickBestZhVoice();
  }

  // iOS Safari サイレントモード／初回再生ロック解除
  function unlockAudioOnce() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    try {
      if (navigator.audioSession) {
        navigator.audioSession.type = "playback";
      }
    } catch (_) {}
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const buf = ctx.createBuffer(1, 1, 22050);
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(ctx.destination);
        src.start(0);
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
      }
    } catch (_) {}
  }

  ["pointerdown", "touchend", "keydown", "click"].forEach((ev) => {
    window.addEventListener(ev, unlockAudioOnce, { once: true, passive: true });
  });

  function stopAll() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (_) {}
      currentAudio = null;
      currentTrackUrl = null;
    }
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    document.querySelectorAll(".is-playing-audio").forEach((el) => {
      el.classList.remove("is-playing-audio");
    });
  }

  function playTrack(url, btnEl) {
    unlockAudioOnce();
    // 同じトラックが再生中なら一時停止/停止
    if (currentAudio && currentTrackUrl === url && !currentAudio.paused) {
      stopAll();
      return;
    }
    stopAll();
    const audio = new Audio(url);
    audio.playbackRate = playbackRate;
    currentAudio = audio;
    currentTrackUrl = url;
    if (btnEl) btnEl.classList.add("is-playing-audio");

    audio.addEventListener("ended", () => {
      if (btnEl) btnEl.classList.remove("is-playing-audio");
      currentAudio = null;
      currentTrackUrl = null;
    });
    audio.addEventListener("error", () => {
      if (btnEl) btnEl.classList.remove("is-playing-audio");
      currentAudio = null;
      currentTrackUrl = null;
    });
    audio.play().catch((err) => {
      console.warn("MP3再生エラー:", err);
      if (btnEl) btnEl.classList.remove("is-playing-audio");
    });
  }

  function normalizeKey(text) {
    return (text || "")
      .replace(/（[^）]*）|\([^)]*\)/g, "")
      .replace(/[。，、！？!?,.\s]/g, "")
      .trim();
  }

  function speakZh(text, opts = {}) {
    unlockAudioOnce();
    const clean = (text || "").replace(/（[^）]*）|\([^)]*\)/g, "").trim();
    if (!clean) return;

    // Tier 1: 個別録音クリップがあれば優先
    const key = normalizeKey(clean);
    if (customClipMap[key]) {
      playTrack(customClipMap[key], opts.btnEl);
      return;
    }

    // Tier 2: 最適化ブラウザTTS
    stopAll();
    if (!("speechSynthesis" in window)) {
      alert("お使いのブラウザは音声読み上げに対応していません。");
      return;
    }
    const utt = new SpeechSynthesisUtterance(clean);
    utt.lang = "zh-CN";
    utt.rate = opts.rate || playbackRate;
    const voice = pickBestZhVoice();
    if (voice) utt.voice = voice;

    if (opts.btnEl) opts.btnEl.classList.add("is-playing-audio");
    utt.onend = () => {
      if (opts.btnEl) opts.btnEl.classList.remove("is-playing-audio");
      if (typeof opts.onEnd === "function") opts.onEnd();
    };
    utt.onerror = () => {
      if (opts.btnEl) opts.btnEl.classList.remove("is-playing-audio");
    };
    window.speechSynthesis.speak(utt);
  }

  function setRate(rate) {
    playbackRate = rate;
    if (currentAudio) {
      currentAudio.playbackRate = rate;
    }
  }

  function getRate() {
    return playbackRate;
  }

  // 音声認識（Web Speech API: zh-CN）
  function isRecognitionSupported() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function startRecognition({ onResult, onInterim, onEnd, onError }) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      if (onError) onError("not-supported");
      return null;
    }
    stopAll();
    const rec = new SR();
    rec.lang = "zh-CN";
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;

    let finalText = "";
    rec.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalText += transcript;
        } else {
          interim += transcript;
        }
      }
      if (interim && onInterim) onInterim(finalText + interim);
      if (finalText && onResult) onResult(finalText);
    };
    rec.onerror = (e) => {
      if (onError) onError(e.error || "unknown");
    };
    rec.onend = () => {
      if (onEnd) onEnd(finalText);
    };
    rec.start();
    return rec;
  }

  window.JiwajiwaVoice = {
    playTrack,
    speakZh,
    stopAll,
    setRate,
    getRate,
    isRecognitionSupported,
    startRecognition,
    registerClips(map) {
      customClipMap = Object.assign(customClipMap, map || {});
    }
  };
})();
