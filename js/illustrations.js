/**
 * 『バンバン！中国語』第9課・第10課 プロジェクター用『授業で見せる絵』24種SVGイラスト
 */
(function () {
  "use strict";

  function cardSvg(bg, accent, mainEmoji, subEmoji, badge, hint, decor) {
    let bgDecor = "";
    if (decor === "waves") {
      bgDecor = `<path d="M0 124 Q60 106 120 124 T240 124 L240 160 L0 160 Z" fill="${accent}" opacity="0.16"/>`;
    } else if (decor === "frame") {
      bgDecor = `<rect x="14" y="14" width="212" height="132" rx="12" fill="none" stroke="${accent}" stroke-width="2.5" stroke-dasharray="6,5" opacity="0.35"/>`;
    } else {
      bgDecor = `<circle cx="34" cy="30" r="18" fill="${accent}" opacity="0.15"/><circle cx="206" cy="130" r="24" fill="${accent}" opacity="0.15"/>`;
    }

    const badgeSvg = badge
      ? `<rect x="14" y="14" width="${Math.max(58, badge.length * 12.5 + 18)}" height="24" rx="12" fill="${accent}"/>
         <text x="23" y="30" font-size="11.5" font-weight="800" fill="#FFFFFF" font-family="Noto Sans JP, sans-serif">${badge}</text>`
      : "";

    const subSvg = subEmoji
      ? `<circle cx="176" cy="52" r="24" fill="#FFFFFF" stroke="${accent}" stroke-width="2.5"/>
         <text x="176" y="61" text-anchor="middle" font-size="26">${subEmoji}</text>`
      : "";

    const hintSvg = hint
      ? `<rect x="44" y="124" width="152" height="24" rx="12" fill="#FFFFFF" opacity="0.94"/>
         <text x="120" y="140" text-anchor="middle" font-size="12" font-weight="800" fill="${accent}" font-family="Noto Sans JP, sans-serif">${hint}</text>`
      : "";

    return `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="${bg}"/>
      ${bgDecor}
      ${badgeSvg}
      <circle cx="110" cy="78" r="42" fill="#FFFFFF" opacity="0.93"/>
      <text x="110" y="96" text-anchor="middle" font-size="54">${mainEmoji}</text>
      ${subSvg}
      ${hintSvg}
    </svg>`;
  }

  window.BANBAN_SVG_ICONS = {
    // ===== 第9課（成人节快要到了）=====
    b9_newyear: cardSvg("#FEF2F2", "#DC2626", "🎍", "🎊", "新年の挨拶", "あけましておめでとう", "dots"),
    b9_seijin: cardSvg("#FFF7ED", "#D95F2B", "🎌", "🎓", "快要…了", "もうすぐ成人の日！", "waves"),
    b9_kimono: cardSvg("#FDF2F8", "#DB2777", "👘", "❓", "是不是〜", "着物を着るんだよね？", "frame"),
    b9_reserve: cardSvg("#ECFDF5", "#059669", "📅", "✅", "把構文", "すでに着物を予約済", "dots"),
    b9_photo: cardSvg("#EFF6FF", "#2563EB", "📸", "📱", "離合動詞", "撮ったあと送って！", "waves"),
    b9_sakura: cardSvg("#FFF1F2", "#E11D48", "🌸", "🌱", "快要…了", "もうすぐ桜が咲く！", "dots"),
    b9_drive: cardSvg("#E0F2FE", "#0284C7", "🚗", "🏖️", "打算", "夏休みに海へドライブ", "waves"),
    b9_baito: cardSvg("#FEFCE8", "#CA8A04", "☕", "💼", "打算", "週末はアルバイト", "frame"),
    b9_preview: cardSvg("#EEF2FF", "#4F46E5", "📖", "✏️", "助動詞“要”", "新課の本文を予習！", "dots"),
    b9_clean: cardSvg("#F0FDF4", "#16A34A", "🧹", "✨", "把構文", "部屋をきれいに片付け", "waves"),
    b9_bento: cardSvg("#FFF7ED", "#EA580C", "🍱", "🏫", "把構文", "弁当を学校で食べる", "frame"),
    b9_walk: cardSvg("#ECFDF5", "#0D9488", "🚶", "🌳", "離合動詞", "キャンパスを散歩", "dots"),

    // ===== 第10課（越学越有意思）=====
    b10_tired: cardSvg("#F1F5F9", "#475569", "😪", "❓", "好像", "元気がないみたい", "dots"),
    b10_study: cardSvg("#EEF2FF", "#4338CA", "📚", "🌙", "为了・有点儿", "試験準備で寝るのが遅く", "waves"),
    b10_mountain: cardSvg("#FEF2F2", "#DC2626", "⛰️", "💦", "流行語", "压力山大！", "frame"),
    b10_report: cardSvg("#EFF6FF", "#2563EB", "📝", "📖", "为了", "レポートのため本を調査", "dots"),
    b10_snow: cardSvg("#F0F9FF", "#0284C7", "❄️", "🪟", "好像", "外は雪が降ってるみたい", "waves"),
    b10_fever: cardSvg("#FFF1F2", "#E11D48", "🤒", "🌡️", "有点儿", "今日ちょっと熱がある", "dots"),
    b10_run: cardSvg("#FFF7ED", "#EA580C", "🏃", "💦", "有点儿", "走ってちょっと疲れた", "waves"),
    b10_gift: cardSvg("#FEFCE8", "#CA8A04", "🎁", "💝", "一点儿＋名詞", "ほんの気持ちです", "frame"),
    b10_rest: cardSvg("#ECFDF5", "#059669", "🛌", "⏰", "形容詞＋点儿", "早めに休んでね！", "dots"),
    b10_star: cardSvg("#F5F3FF", "#7C3AED", "👀", "⭐", "像…一样", "目がまるで星のよう", "waves"),
    b10_flower: cardSvg("#FDF2F8", "#DB2777", "😊", "🌼", "像…一样", "花のようにかわいい笑顔", "dots"),
    b10_fun: cardSvg("#FFF7ED", "#D95F2B", "💡", "📈", "越…越…", "学べば学ぶほど面白い！", "frame")
  };
})();
