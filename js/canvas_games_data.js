/**
 * 『バンバン！中国語』2D Canvas 案内ゲーム 課別データ（第1課・第9課・第10課）
 * - 共通エンジン（canvas_game_kit.js）が読み込むだけで全課の2Dゲームが自動稼働！
 */
window.BANBAN_CANVAS_GAMES = {
  1: {
    lessonNum: 1,
    pageTitle: "第1課 2Dキャンパス案内ゲーム",
    bannerTitle: "🎓 留学生歓迎パーティー・専攻テーブル案内",
    subtitle: "留学生の中国語を聞いて、正しい専攻テーブル（国际文化・经济・法律・历史）へドラッグ（またはテーブルをタップ）して案内しよう！（全3ラウンド・9人）",
    bgTop: "#fff7ed", bgMid: "#fefce8", bgBot: "#f0fdfa",
    samples: [
      { label: "🔊 我的专业是〜", zh: "我的专业是国际文化。" },
      { label: "🔊 我学〜", zh: "我学中国历史。" },
      { label: "🔊 不是〜，是〜", zh: "我不是经济专业，我的专业是法律。" }
    ],
    tables: [
      { id: "intl", zh: "国际文化", ja: "国際文化専攻", icon: "🌍", color: "#0f766e", bg: "#ccfbf1", x: 165, y: 185 },
      { id: "econ", zh: "经济", ja: "経済専攻", icon: "📊", color: "#2563eb", bg: "#dbeafe", x: 395, y: 185 },
      { id: "law", zh: "法律", ja: "法律専攻", icon: "⚖️", color: "#7c3aed", bg: "#ede9fe", x: 625, y: 185 },
      { id: "hist", zh: "历史", ja: "歴史専攻", icon: "📜", color: "#d97706", bg: "#fef3c7", x: 855, y: 185 }
    ],
    rounds: [
      {
        title: "ラウンド 1：基本の自己紹介（我的专业是〜）",
        timeSec: 38,
        guests: [
          { name: "王爱力", country: "🇨🇳", hair: "#2b211e", shirt: "#ef4444", target: "intl", zh: "你好！我姓王，叫王爱力。我的专业是国际文化。", py: "Nǐhǎo! Wǒ xìng Wáng, jiào Wáng Àilì. Wǒ de zhuānyè shì guójì wénhuà.", ja: "こんにちは！王愛力といいます。専攻は国際文化です。" },
          { name: "林明", country: "🇨🇳", hair: "#1e293b", shirt: "#2563eb", target: "econ", zh: "你好！我是中国留学生。我的专业是经济。", py: "Nǐhǎo! Wǒ shì Zhōngguó liúxuéshēng. Wǒ de zhuānyè shì jīngjì.", ja: "こんにちは！中国人留学生です。専攻は経済です。" },
          { name: "金美娜", country: "🇰🇷", hair: "#4a2c2a", shirt: "#8b5cf6", target: "law", zh: "你好！我是一年级。我的专业是法律，请多关照。", py: "Nǐhǎo! Wǒ shì yī niánjí. Wǒ de zhuānyè shì fǎlǜ, qǐng duō guānzhào.", ja: "こんにちは！1年生です。専攻は法律です、よろしく。" }
        ]
      },
      {
        title: "ラウンド 2：学ぶ内容から案内（我学〜 / 我也是〜）",
        timeSec: 36,
        guests: [
          { name: "田中成美", country: "🇯🇵", hair: "#3f2718", shirt: "#ea580c", target: "intl", zh: "我叫田中成美。我也是国际文化专业，我学汉语语言学。", py: "Wǒ jiào Tiánzhōng Chéngměi. Wǒ yě shì guójì wénhuà zhuānyè, wǒ xué Hànyǔ yǔyánxué.", ja: "田中成美です。私も国際文化専攻で、中国語言語学を学んでいます。" },
          { name: "张伟", country: "🇨🇳", hair: "#1f2937", shirt: "#d97706", target: "hist", zh: "你好！我是二年级留学生。我学中国历史。", py: "Nǐhǎo! Wǒ shì èr niánjí liúxuéshēng. Wǒ xué Zhōngguó lìshǐ.", ja: "こんにちは！2年生の留学生です。中国歴史を学んでいます。" },
          { name: "艾玛", country: "🇬🇧", hair: "#b45309", shirt: "#0284c7", target: "econ", zh: "你好！我是英国留学生。我的专业是经济，我是一年级。", py: "Nǐhǎo! Wǒ shì Yīngguó liúxuéshēng. Wǒ de zhuānyè shì jīngjì, wǒ shì yī niánjí.", ja: "こんにちは！イギリス留学生です。専攻は経済、1年生です。" }
        ]
      },
      {
        title: "ラウンド 3：否定ひっかけ注意！（不是〜，是〜）",
        timeSec: 36,
        guests: [
          { name: "李明", country: "🇨🇳", hair: "#111827", shirt: "#7c3aed", target: "law", zh: "我不是经济专业，我的专业是法律！", py: "Wǒ bú shì jīngjì zhuānyè, wǒ de zhuānyè shì fǎlǜ!", ja: "私は経済専攻ではなく、法律専攻です！" },
          { name: "佐藤健", country: "🇯🇵", hair: "#292524", shirt: "#b45309", target: "hist", zh: "我不是国际文化专业，我学日本历史。", py: "Wǒ bú shì guójì wénhuà zhuānyè, wǒ xué Rìběn lìshǐ.", ja: "国際文化専攻ではなく、日本歴史を学んでいます。" },
          { name: "陈丽", country: "🇨🇳", hair: "#3b1d1d", shirt: "#0f766e", target: "intl", zh: "我不是法律专业，也不是经济专业。我学日本文化！", py: "Wǒ bú shì fǎlǜ zhuānyè, yě bú shì jīngjì zhuānyè. Wǒ xué Rìběn wénhuà!", ja: "法律でも経済でもなく、日本文化（国際文化）を学んでいます！" }
        ]
      }
    ]
  },

  9: {
    lessonNum: 9,
    pageTitle: "第9課 2D成人の日＆予定仕分けゲーム",
    bannerTitle: "👘 成人の日＆休み計画・準備ステーション案内",
    subtitle: "会話の音声を聞いて、内容に合う4つのステーション（着物・式典／把構文の片付け／写真・散歩／休み計画）へドラッグまたはタップしよう！（全3ラウンド・9人）",
    bgTop: "#fdf2f8", bgMid: "#fff7ed", bgBot: "#f0fdfa",
    samples: [
      { label: "🔊 快要…了", zh: "成人节快要到了，你打算去参加仪式吗？" },
      { label: "🔊 把構文", zh: "我已经把和服预订好了。" },
      { label: "🔊 離合動詞", zh: "你拍了照后发给我，好吗？" }
    ],
    tables: [
      { id: "seijin", zh: "着物・式典", ja: "和服・参加仪式", icon: "👘", color: "#db2777", bg: "#fce7f3", x: 165, y: 185 },
      { id: "ba", zh: "把構文・準備", ja: "把房间收拾干净", icon: "🧹", color: "#0f766e", bg: "#ccfbf1", x: 395, y: 185 },
      { id: "lihe", zh: "写真・散歩", ja: "拍了照・散散步", icon: "📸", color: "#4f46e5", bg: "#e0e7ff", x: 625, y: 185 },
      { id: "plan", zh: "休み計画", ja: "打算兜风・打工", icon: "🚗", color: "#d97706", bg: "#fef3c7", x: 855, y: 185 }
    ],
    rounds: [
      {
        title: "ラウンド 1：快要…了 と 打算（予定を聴き分けよう）",
        timeSec: 38,
        guests: [
          { name: "田中成美", country: "🇯🇵", hair: "#3f2718", shirt: "#db2777", target: "seijin", zh: "成人节快要到了，我当然要去参加仪式！", py: "Chéngrén jié kuàiyào dào le, wǒ dāngrán yào qù cānjiā yíshì!", ja: "もうすぐ成人の日、もちろん式典に参加するよ！" },
          { name: "王爱力", country: "🇨🇳", hair: "#2b211e", shirt: "#d97706", target: "plan", zh: "暑假我打算和朋友去海边兜风。", py: "Shǔjià wǒ dǎsuàn hé péngyou qù hǎibiān dōufēng.", ja: "夏休みは友達と海辺へドライブに行くつもりです。" },
          { name: "小美", country: "🇯🇵", hair: "#4a2c2a", shirt: "#4f46e5", target: "lihe", zh: "樱花快要开了，我们在校园里散散步吧！", py: "Yīnghuā kuàiyào kāi le, wǒmen zài xiàoyuán lǐ sànsan bù ba!", ja: "もうすぐ桜が咲くよ、キャンパスでちょっと散歩しよう！" }
        ]
      },
      {
        title: "ラウンド 2：“把”構文と離合動詞を聴き分けよう！",
        timeSec: 36,
        guests: [
          { name: "林明", country: "🇨🇳", hair: "#1e293b", shirt: "#0f766e", target: "ba", zh: "我已经把房间收拾干净了！", py: "Wǒ yǐjīng bǎ fángjiān shōushi gānjìng le!", ja: "もう部屋をきれいに片付けました！" },
          { name: "王爱力", country: "🇨🇳", hair: "#2b211e", shirt: "#4f46e5", target: "lihe", zh: "一定很漂亮吧！你拍了照后发给我，好吗？", py: "Yídìng hěn piàoliang ba! Nǐ pāi le zhào hòu fā gěi wǒ, hǎo ma?", ja: "きっときれいだろうね！写真を撮ったら送ってね。" },
          { name: "田中成美", country: "🇯🇵", hair: "#3f2718", shirt: "#db2777", target: "seijin", zh: "仪式那天我穿和服，已经把和服预订好了。", py: "Yíshì nà tiān wǒ chuān héfú, yǐjīng bǎ héfú yùdìng hǎo le.", ja: "式の日は着物を着るよ、もう着物を予約し終えたんだ。" }
        ]
      },
      {
        title: "ラウンド 3：ひっかけ注意！（是不是・不打算・把構文）",
        timeSec: 36,
        guests: [
          { name: "张伟", country: "🇨🇳", hair: "#1f2937", shirt: "#d97706", target: "plan", zh: "周末我不打算在家休息，我打算去打工。", py: "Zhōumò wǒ bù dǎsuàn zài jiā xiūxi, wǒ dǎsuàn qù dǎgōng.", ja: "週末は家で休むつもりはなく、バイトに行くつもりです。" },
          { name: "佐藤健", country: "🇯🇵", hair: "#292524", shirt: "#0f766e", target: "ba", zh: "明天上课前要预习新课文，我已经把便当准备好了。", py: "Míngtiān shàngkè qián yào yùxí xīn kèwén, wǒ yǐjīng bǎ biàndāng zhǔnbèi hǎo le.", ja: "明日の授業前に予習しなきゃ。お弁当ももう準備し終えたよ。" },
          { name: "陈丽", country: "🇨🇳", hair: "#3b1d1d", shirt: "#4f46e5", target: "lihe", zh: "我们拍了照后，一起去公园散散步吧！", py: "Wǒmen pāi le zhào hòu, yìqǐ qù gōngyuán sànsan bù ba!", ja: "写真を撮ったあと、一緒に公園をちょっと散歩しよう！" }
        ]
      }
    ]
  },

  10: {
    lessonNum: 10,
    pageTitle: "第10課 2D『压力山大』お悩み相談ゲーム",
    bannerTitle: "🏔️ 期末テスト『压力山大』お悩み＆アドバイス仕分け",
    subtitle: "会話の音声を聞いて、内容に合う4つのブース（体調ケア／試験・レポート／一点儿の気遣い／比喩・越…越…）へドラッグまたはタップしよう！（全3ラウンド・9人）",
    bgTop: "#eef2ff", bgMid: "#f0fdfa", bgBot: "#fff7ed",
    samples: [
      { label: "🔊 好像・为了", zh: "为了准备考试，昨天睡得有点儿晚。" },
      { label: "🔊 有点儿 vs 一点儿", zh: "今天有点儿发烧，早点儿休息吧！" },
      { label: "🔊 像…一样・越…越…", zh: "压力像山一样大，不过汉语越学越有意思。" }
    ],
    tables: [
      { id: "health", zh: "体調・有点儿", ja: "有点儿累・发烧", icon: "🤒", color: "#dc2626", bg: "#fee2e2", x: 165, y: 185 },
      { id: "exam", zh: "試験・为了", ja: "为了考试・写报告", icon: "📚", color: "#2563eb", bg: "#dbeafe", x: 395, y: 185 },
      { id: "care", zh: "気遣い・一点儿", ja: "早点儿・一点儿心意", icon: "🎁", color: "#0f766e", bg: "#ccfbf1", x: 625, y: 185 },
      { id: "simile", zh: "比喩・越…越…", ja: "像山一样・越学越…", icon: "✨", color: "#7c3aed", bg: "#ede9fe", x: 855, y: 185 }
    ],
    rounds: [
      {
        title: "ラウンド 1：好像・为了・有点儿 を聴き分けよう",
        timeSec: 38,
        guests: [
          { name: "王爱力", country: "🇨🇳", hair: "#2b211e", shirt: "#2563eb", target: "exam", zh: "为了准备考试，昨天睡得有点儿晚。", py: "Wèile zhǔnbèi kǎoshì, zuótiān shuì de yǒudiǎnr wǎn.", ja: "試験準備のために昨日ちょっと遅く寝たんだ。" },
          { name: "林明", country: "🇨🇳", hair: "#1e293b", shirt: "#dc2626", target: "health", zh: "我今天有点儿发烧，好像没有精神。", py: "Wǒ jīntiān yǒudiǎnr fāshāo, hǎoxiàng méiyǒu jīngshen.", ja: "今日ちょっと熱があって、元気がないみたい。" },
          { name: "田中成美", country: "🇯🇵", hair: "#3f2718", shirt: "#0f766e", target: "care", zh: "那今天早点儿休息吧！别着急。", py: "Nà jīntiān zǎodiǎnr xiūxi ba! Bié zháojí.", ja: "じゃあ今日は少し早めに休んでね！焦らないで。" }
        ]
      },
      {
        title: "ラウンド 2：“有点儿”と“一点儿”・比喩の聴き分け！",
        timeSec: 36,
        guests: [
          { name: "金美娜", country: "🇰🇷", hair: "#4a2c2a", shirt: "#0f766e", target: "care", zh: "请收下，这是我的一点儿心意。", py: "Qǐng shōuxià, zhè shì wǒ de yìdiǎnr xīnyì.", ja: "どうぞ受け取って、これは私のほんの気持ちです。" },
          { name: "田中成美", country: "🇯🇵", hair: "#3f2718", shirt: "#7c3aed", target: "simile", zh: "原来如此。汉语真是越学越有意思！", py: "Yuán lái rú cǐ. Hànyǔ zhēn shì yuè xué yuè yǒuyìsi!", ja: "なるほど。中国語は本当に学べば学ぶほど面白いね！" },
          { name: "张伟", country: "🇨🇳", hair: "#1f2937", shirt: "#2563eb", target: "exam", zh: "为了写报告，我查了很多书。", py: "Wèile xiě bàogào, wǒ chá le hěn duō shū.", ja: "レポートを書くためにたくさん本を調べました。" }
        ]
      },
      {
        title: "ラウンド 3：『压力山大』総合ミックス！",
        timeSec: 36,
        guests: [
          { name: "王爱力", country: "🇨🇳", hair: "#2b211e", shirt: "#7c3aed", target: "simile", zh: "“压力山大”是压力像山一样非常大的意思！", py: "“Yālì shān dà” shì yālì xiàng shān yíyàng fēicháng dà de yìsi!", ja: "「压力山大」はプレッシャーが山のように大きいという意味だよ！" },
          { name: "佐藤健", country: "🇯🇵", hair: "#292524", shirt: "#dc2626", target: "health", zh: "刚才跑步了，有点儿累，外面好像下雪了。", py: "Gāngcái pǎobù le, yǒudiǎnr lèi, wàimiàn hǎoxiàng xiàxuě le.", ja: "さっき走ってちょっと疲れたよ、外は雪みたい。" },
          { name: "陈丽", country: "🇨🇳", hair: "#3b1d1d", shirt: "#7c3aed", target: "simile", zh: "她的眼睛像星星一样漂亮，笑脸像花儿一样可爱！", py: "Tā de yǎnjing xiàng xīngxing yíyàng piàoliang, xiàoliǎn xiàng huār yíyàng kě'ài!", ja: "彼女の目は星のようにきれいで、笑顔は花のようにかわいい！" }
        ]
      }
    ]
  }
};
