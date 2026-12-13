/**
 * 『バンバン！中国語』TODO型テンプレート — 絵カード専用SVGイラスト集
 * - 「授業で見せる絵（1枚/2枚/全画面）」と「絵カード神経衰弱」の両方で共通利用！
 */
(function () {
  "use strict";

  function wrap(bg, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 140" class="scene-svg" role="img" aria-hidden="true">
      <rect x="2" y="2" width="206" height="136" rx="18" fill="${bg}"/>
      ${inner}
    </svg>`;
  }

  const ICONS = {
    hello: wrap("#fff7ed", `
      <circle cx="72" cy="60" r="24" fill="#fed7aa" stroke="#ea580c" stroke-width="3"/>
      <text x="72" y="69" text-anchor="middle" font-size="26">🙋‍♀️</text>
      <circle cx="138" cy="60" r="24" fill="#ccfbf1" stroke="#0f766e" stroke-width="3"/>
      <text x="138" y="69" text-anchor="middle" font-size="26">🙋‍♂️</text>
      <rect x="52" y="98" width="106" height="26" rx="13" fill="#ea580c"/>
      <text x="105" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="sans-serif">初対面の挨拶</text>
    `),
    student_cn: wrap("#fef2f2", `
      <circle cx="105" cy="54" r="32" fill="#fecaca" stroke="#dc2626" stroke-width="3"/>
      <text x="105" y="66" text-anchor="middle" font-size="34">🎓</text>
      <rect x="140" y="20" width="46" height="24" rx="12" fill="#dc2626"/>
      <text x="163" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="sans-serif">中国</text>
      <rect x="40" y="98" width="130" height="26" rx="13" fill="#b91c1c"/>
      <text x="105" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="sans-serif">中国人留学生</text>
    `),
    name_card: wrap("#eff6ff", `
      <rect x="38" y="22" width="134" height="66" rx="12" fill="#fff" stroke="#2563eb" stroke-width="3"/>
      <circle cx="68" cy="55" r="16" fill="#dbeafe"/>
      <text x="68" y="62" text-anchor="middle" font-size="20">👤</text>
      <line x1="94" y1="45" x2="154" y2="45" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
      <line x1="94" y1="63" x2="140" y2="63" stroke="#93c5fd" stroke-width="4" stroke-linecap="round"/>
      <rect x="44" y="100" width="122" height="26" rx="13" fill="#2563eb"/>
      <text x="105" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="sans-serif">名字と名前</text>
    `),
    major_q: wrap("#f5f3ff", `
      <circle cx="105" cy="54" r="32" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>
      <text x="105" y="65" text-anchor="middle" font-size="32">📚❓</text>
      <rect x="40" y="98" width="130" height="26" rx="13" fill="#7c3aed"/>
      <text x="105" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="sans-serif">専攻は何？</text>
    `),
    intl_culture: wrap("#f0fdfa", `
      <circle cx="105" cy="54" r="32" fill="#ccfbf1" stroke="#0f766e" stroke-width="3"/>
      <text x="105" y="66" text-anchor="middle" font-size="34">🌍</text>
      <rect x="42" y="98" width="126" height="26" rx="13" fill="#0f766e"/>
      <text x="105" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="sans-serif">国際文化専攻</text>
    `),
    grade2: wrap("#ecfdf5", `
      <rect x="42" y="24" width="54" height="58" rx="12" fill="#a7f3d0" stroke="#059669" stroke-width="2.5"/>
      <text x="69" y="60" text-anchor="middle" font-size="22" font-weight="900" fill="#065f46">1年</text>
      <rect x="114" y="24" width="54" height="58" rx="12" fill="#059669"/>
      <text x="141" y="60" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">2年</text>
      <rect x="42" y="98" width="126" height="26" rx="13" fill="#047857"/>
      <text x="105" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="sans-serif">私も！2年生</text>
    `),
    study_jp: wrap("#fdf2f8", `
      <circle cx="105" cy="54" r="32" fill="#fbcfe8" stroke="#db2777" stroke-width="3"/>
      <text x="105" y="66" text-anchor="middle" font-size="32">🗾📖</text>
      <rect x="38" y="98" width="134" height="26" rx="13" fill="#db2777"/>
      <text x="105" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="sans-serif">日本文化を学ぶ</text>
    `),
    study_cn: wrap("#fffbeb", `
      <circle cx="105" cy="54" r="32" fill="#fde68a" stroke="#d97706" stroke-width="3"/>
      <text x="105" y="66" text-anchor="middle" font-size="32">🗣️📝</text>
      <rect x="30" y="98" width="150" height="26" rx="13" fill="#d97706"/>
      <text x="105" y="116" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff" font-family="sans-serif">中国語言語学を学ぶ</text>
    `),
    not_jp: wrap("#fef2f2", `
      <circle cx="68" cy="54" r="24" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
      <text x="68" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#dc2626">✕日</text>
      <text x="105" y="60" text-anchor="middle" font-size="20">→</text>
      <circle cx="142" cy="54" r="24" fill="#dcfce7" stroke="#059669" stroke-width="2.5"/>
      <text x="142" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#059669">◎中</text>
      <rect x="36" y="98" width="138" height="26" rx="13" fill="#dc2626"/>
      <text x="105" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="sans-serif">〜ではない（不是）</text>
    `),
    family_sister: wrap("#eef2ff", `
      <circle cx="105" cy="54" r="32" fill="#e0e7ff" stroke="#4f46e5" stroke-width="3"/>
      <text x="105" y="66" text-anchor="middle" font-size="34">👧</text>
      <rect x="38" y="98" width="134" height="26" rx="13" fill="#4f46e5"/>
      <text x="105" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="sans-serif">誰？— 私の妹</text>
    `),
    go_school: wrap("#e0f2fe", `
      <circle cx="72" cy="54" r="24" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
      <text x="72" y="63" text-anchor="middle" font-size="26">🏫</text>
      <circle cx="138" cy="54" r="24" fill="#fed7aa" stroke="#ea580c" stroke-width="2.5"/>
      <text x="138" y="63" text-anchor="middle" font-size="26">🍚</text>
      <rect x="38" y="98" width="134" height="26" rx="13" fill="#0284c7"/>
      <text x="105" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="sans-serif">S ＋ V ＋ O</text>
    `),
    yoroshiku: wrap("#fff7ed", `
      <circle cx="105" cy="54" r="32" fill="#ffedd5" stroke="#ea580c" stroke-width="3"/>
      <text x="105" y="66" text-anchor="middle" font-size="34">🤝✨</text>
      <rect x="32" y="98" width="146" height="26" rx="13" fill="#ea580c"/>
      <text x="105" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="sans-serif">よろしくお願いします</text>
    `)
  };

  window.BANBAN_TODO_SVGS = ICONS;
})();
