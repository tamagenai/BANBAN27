/**
 * 『バンバン！中国語』TODO型3フェーズ共通テンプレート — 第10課データ
 * 压力山大（プレッシャーが山のように大きい）
 */
window.BANBAN_TODO_LESSONS = window.BANBAN_TODO_LESSONS || {};

window.BANBAN_TODO_LESSONS[10] = {
  meta: {
    num: 10,
    lessonLabel: "第10課",
    titleZh: "压力山大",
    titlePy: "Yālì shān dà",
    titleJa: "プレッシャーが山のように大きい",
    theme: "好像・为了・有点儿 vs 一点儿・像…一样・越…越…",
    cefr: "CEFR A2（体調・気遣い・比喩・程度変化）",
    sceneImg: "assets/img/l10_scene.jpg",
    avatars: {
      narumi: "assets/img/narumi.jpg",
      aili: "assets/img/aili.jpg"
    }
  },

  vocab: [
    { zh: "好像", py: "hǎoxiàng", pos: "副詞", ja: "〜のようだ、まるで" },
    { zh: "精神", py: "jīngshen", pos: "名詞", ja: "元気、気力" },
    { zh: "怎么了", py: "zěnme le", pos: "連語・語句", ja: "どうしたの" },
    { zh: "为了", py: "wèile", pos: "介詞", ja: "〜のために" },
    { zh: "准备", py: "zhǔnbèi", pos: "動詞", ja: "準備する" },
    { zh: "考试", py: "kǎoshì", pos: "名詞", ja: "試験、テスト" },
    { zh: "有点儿", py: "yǒudiǎnr", pos: "副詞", ja: "少し、ちょっと（形容詞・動詞の前）" },
    { zh: "晚", py: "wǎn", pos: "形容詞", ja: "遅い" },
    { zh: "早", py: "zǎo", pos: "形容詞", ja: "早い" },
    { zh: "一点儿", py: "yìdiǎnr", pos: "連語・語句", ja: "少し（名詞の前／形容詞の後ろ）" },
    { zh: "早(一)点儿", py: "zǎo (yì) diǎnr", pos: "連語・語句", ja: "少し早めに" },
    { zh: "不行", py: "bùxíng", pos: "動詞", ja: "駄目だ、いけない" },
    { zh: "期末", py: "qīmò", pos: "名詞", ja: "期末、学期末" },
    { zh: "时候", py: "shíhou", pos: "名詞", ja: "〜の時" },
    { zh: "压力山大", py: "yālì shān dà", pos: "連語・語句", ja: "プレッシャーが山のように大きい" },
    { zh: "意思", py: "yìsi", pos: "名詞", ja: "意味" },
    { zh: "像…一样", py: "xiàng…yíyàng", pos: "連語・語句", ja: "まるで〜のように" },
    { zh: "原来如此", py: "yuán lái rú cǐ", pos: "連語・語句", ja: "なるほど、そういうことか" },
    { zh: "越…越…", py: "yuè…yuè…", pos: "副詞", ja: "〜すればするほどますます…" },
    { zh: "报告", py: "bàogào", pos: "名詞", ja: "レポート、報告" },
    { zh: "发烧", py: "fāshāo", pos: "動詞", ja: "熱が出る" },
    { zh: "心意", py: "xīnyì", pos: "名詞", ja: "気持ち、心遣い" },
    { zh: "着急", py: "zháojí", pos: "形容詞", ja: "焦る、急ぐ" },
    { zh: "成绩", py: "chéngjì", pos: "名詞", ja: "成績" }
  ],

  grammar: [
    {
      id: "l10_g1",
      num: "文法 1",
      title: "“好像”「まるで〜のようだ、〜らしい」",
      summary: "話し手の推量や見た目の印象を表します。文末に“似的”や“一样”を伴うこともあります。",
      examples: [
        { zh: "你好像没有精神，怎么了？", py: "Nǐ hǎoxiàng méiyǒu jīngshen, zěnme le?", ja: "元気がないみたいだけど、どうしたの？" },
        { zh: "外面好像下雪了。", py: "Wàimiàn hǎoxiàng xiàxuě le.", ja: "外は雪が降っているみたいです。" }
      ]
    },
    {
      id: "l10_g2",
      num: "文法 2",
      title: "“为了”「〜のために（目的）」",
      summary: "行為の目的を導く介詞で、文頭または主語の後ろに置きます。",
      examples: [
        { zh: "为了准备考试，昨天睡得有点儿晚。", py: "Wèile zhǔnbèi kǎoshì, zuótiān shuì de yǒudiǎnr wǎn.", ja: "試験準備のために昨日ちょっと遅く寝ました。" },
        { zh: "为了写报告，查了很多书。", py: "Wèile xiě bàogào, chá le hěn duō shū.", ja: "レポートを書くためにたくさん本を調べました。" }
      ]
    },
    {
      id: "l10_g3",
      num: "文法 3",
      title: "副詞“有点儿” と 数量詞“一点儿”の使い分け（超重要！）",
      summary: "“有点儿”は【形容詞・動詞の前】（主にマイナス評価：有点儿晚・有点儿累）。“一点儿”は【形容詞の後ろ】（早点儿・慢点儿）または【名詞の前】（一点儿心意）。",
      examples: [
        { zh: "昨天睡得有点儿晚。 / 今天有点儿发烧。", py: "Zuótiān shuì de yǒudiǎnr wǎn. / Jīntiān yǒudiǎnr fāshāo.", ja: "ちょっと遅く寝た。／今日ちょっと熱がある。" },
        { zh: "那今天早点儿休息吧！ / 这是我的一点儿心意。", py: "Nà jīntiān zǎodiǎnr xiūxi ba! / Zhè shì wǒ de yìdiǎnr xīnyì.", ja: "じゃあ今日は少し早めに休んで！／これはほんの気持ちです。" }
      ]
    },
    {
      id: "l10_g4",
      num: "文法 4",
      title: "“像…一样”「まるで〜のように（…だ）」",
      summary: "A 像 B 一样 (＋形容詞) で比喩を表します。",
      examples: [
        { zh: "压力像山一样，非常大。", py: "Yālì xiàng shān yíyàng, fēicháng dà.", ja: "プレッシャーが山のようにとても大きい。" },
        { zh: "她的眼睛像星星一样漂亮。", py: "Tā de yǎnjing xiàng xīngxing yíyàng piàoliang.", ja: "彼女の目は星のようにきれいだ。" }
      ]
    },
    {
      id: "l10_g5",
      num: "文法 5",
      title: "“越…越…”「〜すればするほどますます…」",
      summary: "前の動作が進むにつれて後の状態も強まることを表します（時間経過だけなら“越来越＋形容詞”）。",
      examples: [
        { zh: "汉语真是越学越有意思。", py: "Hànyǔ zhēn shì yuè xué yuè yǒuyìsi.", ja: "中国語は本当に学べば学ぶほど面白い。" },
        { zh: "天气越来越冷了。", py: "Tiānqì yuèláiyuè lěng le.", ja: "天気はますます寒くなってきた。" }
      ]
    }
  ],

  preQuiz: [
    { q: "「元気がないみたいだけど、どうしたの？」の“〜みたい”は？", choices: ["为了", "好像", "原来", "一点儿"], ans: 1, exp: "推量・見た目の印象は“好像 (hǎoxiàng)”を使います。" },
    { q: "「試験の準備のために」の正しい中国語は？", choices: ["好像准备考试", "为了准备考试", "越准备考试", "像准备考试一样"], ans: 1, exp: "目的を表す介詞は“为了 (wèile)”です。" },
    { q: "「ちょっと疲れた」の正しい語順は？", choices: ["累有点儿", "有点儿累", "一点儿累", "累得一点儿"], ans: 1, exp: "副詞“有点儿”は形容詞・動詞の前に置きます。" },
    { q: "「少し早めに休んでね！」の正しい表現は？", choices: ["有点儿早休息吧！", "早点儿休息吧！", "一点儿早休息吧！", "早有点儿休息吧！"], ans: 1, exp: "形容詞の後ろには“（一）点儿”を置いて「少し〜めに」を表します。" },
    { q: "「これは私のほんの気持ちです」に入るのは？", choices: ["这是我的有点儿心意。", "这是我的一点儿心意。", "这是我的心意有点儿。", "这是我的越心意。"], ans: 1, exp: "名詞（心意）の前には数量詞“一点儿”を置きます。" },
    { q: "ネット流行語“压力山大”の意味として正しいのは？", choices: ["山登りが大変だ", "プレッシャーが山のように大きい", "テストが簡単だ", "山の上で勉強する"], ans: 1, exp: "“压力像山一样大”の短縮表現です。" },
    { q: "「まるで花のようにかわいい」の正しい形は？", choices: ["像花儿一样可爱", "花儿像可爱一样", "一样像花儿可爱", "为了花儿一样可爱"], ans: 0, exp: "「像＋名詞＋一样＋形容詞」の語順です。" },
    { q: "「中国語は学べば学ぶほど面白い」は？", choices: ["汉语越来越学有意思。", "汉语越学越有意思。", "汉语像学一样有意思。", "汉语有点儿学有意思。"], ans: 1, exp: "「越＋動詞＋越＋形容詞」で「〜するほどますます…」を表します。" },
    { q: "「なるほど、そういうことか」を表す四字表現は？", choices: ["压力山大", "原来如此", "请多关照", "新年快乐"], ans: 1, exp: "原来如此 (yuán lái rú cǐ) は納得したときの定番表現です。" },
    { q: "「熱がある」を表す中国語は？", choices: ["着急", "发烧", "成绩", "报告"], ans: 1, exp: "发烧 (fāshāo) は熱が出るという意味です。" }
  ],

  pictureCards: [
    { id: "b10_1", category: "haoxiang", categoryLabel: "好像", iconKey: "b10_tired", zh: "好像没有精神", py: "hǎoxiàng méiyǒu jīngshen", ja: "元気がないみたいだ", sentence: "你好像没有精神，怎么了？" },
    { id: "b10_2", category: "weile", categoryLabel: "为了・有点儿", iconKey: "b10_study", zh: "为了准备考试，睡得有点儿晚", py: "wèile zhǔnbèi kǎoshì, shuì de yǒudiǎnr wǎn", ja: "試験準備で少し遅く寝た", sentence: "为了准备考试，昨天睡得有点儿晚。" },
    { id: "b10_3", category: "xiang", categoryLabel: "压力山大", iconKey: "b10_mountain", zh: "压力山大", py: "yālì shān dà", ja: "プレッシャーが山のように大きい", sentence: "期末考试的时候，真是“压力山大”呀！" },
    { id: "b10_4", category: "weile", categoryLabel: "为了", iconKey: "b10_report", zh: "为了写报告，查了很多书", py: "wèile xiě bàogào, chá le hěn duō shū", ja: "レポートのためたくさん本を調べた", sentence: "为了写报告，我查了很多书。" },
    { id: "b10_5", category: "haoxiang", categoryLabel: "好像", iconKey: "b10_snow", zh: "外面好像下雪了", py: "wàimiàn hǎoxiàng xiàxuě le", ja: "外は雪が降っているみたい", sentence: "你快看，外面好像下雪了。" },
    { id: "b10_6", category: "youdianr", categoryLabel: "有点儿", iconKey: "b10_fever", zh: "今天有点儿发烧", py: "jīntiān yǒudiǎnr fāshāo", ja: "今日ちょっと熱がある", sentence: "我今天有点儿发烧，想早点儿休息。" },
    { id: "b10_7", category: "youdianr", categoryLabel: "有点儿", iconKey: "b10_run", zh: "跑步了，有点儿累", py: "pǎobù le, yǒudiǎnr lèi", ja: "走ったので少し疲れた", sentence: "刚才跑步了，有点儿累。" },
    { id: "b10_8", category: "youdianr", categoryLabel: "一点儿＋名詞", iconKey: "b10_gift", zh: "这是我的一点儿心意", py: "zhè shì wǒ de yìdiǎnr xīnyì", ja: "これは私のほんの気持ちです", sentence: "请收下，这是我的一点儿心意。" },
    { id: "b10_9", category: "youdianr", categoryLabel: "形容詞＋点儿", iconKey: "b10_rest", zh: "早点儿休息 / 慢点儿说", py: "zǎodiǎnr xiūxi / màndiǎnr shuō", ja: "少し早めに休む／ゆっくり話す", sentence: "那今天早点儿休息吧！" },
    { id: "b10_10", category: "xiang", categoryLabel: "像…一样", iconKey: "b10_star", zh: "眼睛像星星一样", py: "yǎnjing xiàng xīngxing yíyàng", ja: "目が星のように輝いている", sentence: "她的眼睛像星星一样漂亮。" },
    { id: "b10_11", category: "xiang", categoryLabel: "像…一样", iconKey: "b10_flower", zh: "笑脸像花儿一样可爱", py: "xiàoliǎn xiàng huār yíyàng kě'ài", ja: "笑顔が花のようにかわいい", sentence: "孩子的笑脸像花儿一样可爱。" },
    { id: "b10_12", category: "yue", categoryLabel: "越…越…", iconKey: "b10_fun", zh: "汉语越学越有意思", py: "Hànyǔ yuè xué yuè yǒuyìsi", ja: "中国語は学ぶほど面白い", sentence: "原来如此。汉语真是越学越有意思。" }
  ],

  slots: {
    "ア": {
      label: "目的（为了〜）",
      color: "slot-a",
      items: [
        { zh: "准备考试", py: "zhǔnbèi kǎoshì", ja: "試験準備をする" },
        { zh: "写报告", py: "xiě bàogào", ja: "レポートを書く" },
        { zh: "提高成绩", py: "tígāo chéngjì", ja: "成績を上げる" },
        { zh: "去中国留学", py: "qù Zhōngguó liúxué", ja: "中国へ留学する" }
      ]
    },
    "イ": {
      label: "体調・状態（有点儿〜）",
      color: "slot-b",
      items: [
        { zh: "累", py: "lèi", ja: "疲れた" },
        { zh: "晚", py: "wǎn", ja: "遅い" },
        { zh: "发烧", py: "fāshāo", ja: "熱がある" },
        { zh: "着急", py: "zháojí", ja: "焦っている" },
        { zh: "难", py: "nán", ja: "難しい" }
      ]
    },
    "ウ": {
      label: "アドバイス（〜点儿）",
      color: "slot-c",
      items: [
        { zh: "早点儿休息", py: "zǎodiǎnr xiūxi", ja: "早めに休む" },
        { zh: "慢点儿说", py: "màndiǎnr shuō", ja: "ゆっくり話す" },
        { zh: "多喝一点儿水", py: "duō hē yìdiǎnr shuǐ", ja: "水を多めに飲む" },
        { zh: "快点儿准备", py: "kuàidiǎnr zhǔnbèi", ja: "早めに準備する" }
      ]
    },
    "エ": {
      label: "比喩（像〜一样）",
      color: "slot-d",
      items: [
        { zh: "山", py: "shān", ja: "山" },
        { zh: "星星", py: "xīngxing", ja: "星" },
        { zh: "花儿", py: "huār", ja: "花" },
        { zh: "雪", py: "xuě", ja: "雪" }
      ]
    },
    "オ": {
      label: "越…越…の組",
      color: "slot-e",
      items: [
        { zh: "越学越有意思", py: "yuè xué yuè yǒuyìsi", ja: "学ぶほど面白い" },
        { zh: "越说越流利", py: "yuè shuō yuè liúlì", ja: "話すほど流暢" },
        { zh: "越看越喜欢", py: "yuè kàn yuè xǐhuan", ja: "見るほど好き" },
        { zh: "越走越累", py: "yuè zǒu yuè lèi", ja: "歩くほど疲れる" }
      ]
    }
  },
  drills: [
    { id: "l10_d1", group: "1) 好像 と 为了・有点儿", label: "例1", a: "你[好像]没有精神，怎么了？", b: "[为了]{ア}，昨天睡得[有点儿]{イ}。", jaHint: "アのために昨日ちょっとイだった", defaults: { "ア": "准备考试", "イ": "晚" } },
    { id: "l10_d2", group: "1) 好像 と 为了・有点儿", label: "例2", a: "我今天[有点儿]{イ}。", b: "那今天{ウ}吧！", jaHint: "じゃあ今日はウしよう！", defaults: { "イ": "发烧", "ウ": "早点儿休息" } },
    { id: "l10_d3", group: "2) 一点儿 の使い分け", label: "例3", a: "期末考试的时候，你觉得怎么样？", b: "有点儿{イ}，所以我每天{ウ}。", jaHint: "少しイなので毎日ウしている", defaults: { "イ": "着急", "ウ": "快点儿准备" } },
    { id: "l10_d4", group: "3) 像…一样（比喩）", label: "例4", a: "“压力山大”是什么意思？", b: "是压力[像]{エ}[一样]大的意思。", jaHint: "プレッシャーがエのように大きいという意味", defaults: { "エ": "山" } },
    { id: "l10_d5", group: "3) 像…一样（比喩）", label: "例5", a: "她的笑脸怎么样？", b: "她的笑脸[像]{エ}[一样]可爱。", jaHint: "笑顔がエのようにかわいい", defaults: { "エ": "花儿" } },
    { id: "l10_d6", group: "4) 越…越…", label: "例6", a: "你觉得汉语难吗？", b: "虽然有点儿{イ}，但是汉语真是{オ}！", jaHint: "少しイだけど本当にオ！", defaults: { "イ": "难", "オ": "越学越有意思" } }
  ],

  games: {
    situationTitle: "🏔️ ミッション：期末テスト『压力山大』を乗り切れ！（全6問）",
    situationDesc: "ちょっと元気がない王愛力さんを気遣いながら、第10課の重要表現を使いこなそう！",
    situationSteps: [
      {
        scene: "① 教室で王愛力さんが少しぐったりしています。",
        partner: "（王愛力さんが机に伏せています）",
        prompt: "「元気がないみたいだけど、どうしたの？」と声をかけましょう。",
        options: [
          { zh: "你好像没有精神，怎么了？", py: "Nǐ hǎoxiàng méiyǒu jīngshen, zěnme le?", ok: true, fb: "完璧！“好像”で優しく気遣えました！" },
          { zh: "你为了没有精神，怎么了？", py: "Nǐ wèile méiyǒu jīngshen...", ok: false, fb: "見た目の印象は“为了”ではなく“好像”です。" },
          { zh: "你一点儿没有精神吗？", py: "Nǐ yìdiǎnr méiyǒu jīngshen ma?", ok: false, fb: "“好像〜，怎么了？”が自然な気遣い表現です。" }
        ]
      },
      {
        scene: "② 王愛力さんが理由を話してくれました。",
        partner: "王爱力：「为了准备考试，昨天睡得有点儿晚。」",
        prompt: "「じゃあ今日は少し早めに休んでね！」とアドバイスしましょう。",
        options: [
          { zh: "那今天有点儿早休息吧！", py: "Nà jīntiān yǒudiǎnr zǎo xiūxi ba!", ok: false, fb: "「少し早めに」は形容詞の後ろに“点儿”を置いて“早点儿”にします！" },
          { zh: "那今天早点儿休息吧！", py: "Nà jīntiān zǎodiǎnr xiūxi ba!", ok: true, fb: "大正解！形容詞＋点儿＝“早点儿休息”バッチリです！" },
          { zh: "那今天一点儿早休息吧！", py: "Nà jīntiān yìdiǎnr zǎo xiūxi ba!", ok: false, fb: "“一点儿”は形容詞の後ろ（早点儿）に置きます。" }
        ]
      },
      {
        scene: "③ 王愛力さんが流行語を使いました。",
        partner: "王爱力：「期末考试的时候，真是“压力山大”呀！」",
        prompt: "「“压力山大”はどういう意味？」と尋ねましょう。",
        options: [
          { zh: "“压力山大”是什么意思？", py: "“Yālì shān dà” shì shénme yìsi?", ok: true, fb: "バッチリ！新しい言葉を聞くときの万能フレーズです！" },
          { zh: "“压力山大”像什么一样？", py: "“Yālì shān dà” xiàng shénme yíyàng?", ok: false, fb: "意味を尋ねるときは“是什么意思？”を使います。" },
          { zh: "“压力山大”有点儿意思。", py: "“Yālì shān dà” yǒudiǎnr yìsi.", ok: false, fb: "意味を質問してみましょう！" }
        ]
      },
      {
        scene: "④ 王愛力さんが比喩で説明してくれました。",
        partner: "王爱力：「是压力像山一样，非常大的意思。」",
        prompt: "「なるほど！中国語は本当に学べば学ぶほど面白いね。」と返しましょう。",
        options: [
          { zh: "原来如此。汉语真是越学越有意思。", py: "Yuán lái rú cǐ. Hànyǔ zhēn shì yuè xué yuè yǒuyìsi.", ok: true, fb: "完璧！“原来如此”＋“越学越有意思”が最高です！" },
          { zh: "原来如此。汉语真是越来越学有意思。", py: "Yuán lái rú cǐ. Hànyǔ zhēn shì yuèláiyuè xué...", ok: false, fb: "動作＋変化は“越＋動詞＋越＋形容詞”を使います。" },
          { zh: "不行。汉语有点儿有意思。", py: "Bùxíng. Hànyǔ yǒudiǎnr yǒuyìsi.", ok: false, fb: "納得＋称賛の“原来如此＋越学越有意思”を選びましょう！" }
        ]
      },
      {
        scene: "⑤ 頑張っている王愛力さんに差し入れのお菓子を渡します。",
        partner: "（小さなお菓子を差し出します）",
        prompt: "「これは私のほんの気持ちです。」（一点儿＋名詞）",
        options: [
          { zh: "这是我的有点儿心意。", py: "Zhè shì wǒ de yǒudiǎnr xīnyì.", ok: false, fb: "名詞“心意”の前は“有点儿”ではなく“一点儿”です！" },
          { zh: "这是我的一点儿心意。", py: "Zhè shì wǒ de yìdiǎnr xīnyì.", ok: true, fb: "大正解！名詞の前には必ず“一点儿”を使います！" },
          { zh: "这是我的心意一点儿。", py: "Zhè shì wǒ de xīnyì yìdiǎnr.", ok: false, fb: "“一点儿”は名詞の前に置きます。" }
        ]
      },
      {
        scene: "⑥ レポート提出に向けて、応援の一言を伝えよう！",
        partner: "王爱力：「谢谢你！为了提高成绩，我一定会努力的！」",
        prompt: "「外は雪みたいだよ。少し早めに帰って休んでね！」",
        options: [
          { zh: "外面好像下雪了。你早点儿回去休息吧！", py: "Wàimiàn hǎoxiàng xiàxuě le. Nǐ zǎodiǎnr huíqù xiūxi ba!", ok: true, fb: "ミッションクリア！第10課の表現を完全マスターしました🎉" },
          { zh: "外面为了下雪了。你有点儿早回去吧！", py: "Wàimiàn wèile xiàxuě le...", ok: false, fb: "推量は“好像”、少し早めは“早点儿”です。" },
          { zh: "外面越下雪越早。", py: "Wàimiàn yuè xiàxuě yuè zǎo.", ok: false, fb: "自然な応援文を選びましょう！" }
        ]
      }
    ],
    memoryCardIds: ["b10_1", "b10_3", "b10_5", "b10_8", "b10_9", "b10_12"]
  },

  dialogue: [
    { speaker: "田中成美", avatar: "narumi", zh: "你好像没有精神，怎么了？", py: "Nǐ hǎoxiàng méiyǒu jīngshen, zěnme le?", ja: "元気がないみたいだけど、どうしたの？" },
    { speaker: "王爱力", avatar: "aili", zh: "为了准备考试，昨天睡得有点儿晚。", py: "Wèile zhǔnbèi kǎoshì, zuótiān shuì de yǒudiǎnr wǎn.", ja: "試験準備のために、昨日ちょっと遅く寝たんだ。" },
    { speaker: "田中成美", avatar: "narumi", zh: "那今天早点儿休息吧！", py: "Nà jīntiān zǎodiǎnr xiūxi ba!", ja: "じゃあ今日は少し早めに休んでね！" },
    { speaker: "王爱力", avatar: "aili", zh: "不行。明天还有考试呢。", py: "Bùxíng. Míngtiān hái yǒu kǎoshì ne.", ja: "だめなんだ。明日もまだ試験があるんだよ。" },
    { speaker: "王爱力", avatar: "aili", zh: "期末考试的时候，真是“压力山大”呀！", py: "Qīmò kǎoshì de shíhou, zhēn shì “yālì shān dà” ya!", ja: "期末試験の時期は、本当に「プレッシャーが山のように大きい」よ！" },
    { speaker: "田中成美", avatar: "narumi", zh: "“压力山大”是什么意思？", py: "“Yālì shān dà” shì shénme yìsi?", ja: "「压力山大」ってどういう意味？" },
    { speaker: "王爱力", avatar: "aili", zh: "是压力像山一样，非常大的意思。", py: "Shì yālì xiàng shān yíyàng, fēicháng dà de yìsi.", ja: "プレッシャーが山のようにとても大きいという意味だよ。" },
    { speaker: "田中成美", avatar: "narumi", zh: "原来如此。汉语真是越学越有意思。", py: "Yuán lái rú cǐ. Hànyǔ zhēn shì yuè xué yuè yǒuyìsi.", ja: "なるほど。中国語は本当に学べば学ぶほど面白いね。" }
  ],

  aiPrompts: {
    roleplayPrompt: `あなたは大学の中国人留学生「王爱力」です。私は『バンバン！中国語』第10課を学ぶ日本人大学生です。
第10課の文法（好像・为了・有点儿/一点儿・像…一样・越…越…）を使って、期末試験やレポートの大変さを励まし合う4〜5往復のロールプレイをしてください。
1回の発言は中国語1〜2文＋（ピンイン）＋（日本語訳）にし、特に“有点儿”と“一点儿”の使い分けを間違えたら優しく直してください。まずは「你好像有点儿累，怎么了？」から始めてください。`,
    writingGuide: "「为了」「有点儿」「一点儿」「像…一样」「越…越…」のうち2つ以上を使って、最近の勉強やテストについて3〜5文で書いてみましょう。",
    writingSample: "为了准备期末考试，最近我每天学习到很晚，有点儿累。不过汉语越学越有意思，我会早点儿休息，继续加油！",
    buildWritingPrompt(studentEssay) {
      return `私は大学で中国語（第10課：好像・为了・有点儿/一点儿・像…一样・越…越…）を学んでいます。以下の作文を添削してください。

【私の中国語作文】
${studentEssay}

【出力してほしい5項目（日本語）】
1. 総合評価（100点満点と一言コメント）
2. 自然な添削例（簡体字＋ピンイン）
3. 良かった点
4. 修正ポイント（特に“有点儿”と“一点儿”の使い分け）
5. もう1文足すヒント`;
    }
  },

  canDo: [
    "「好像」を使って相手の体調や周囲の様子を気遣うことができる",
    "「为了〜」で行動の目的を説明できる",
    "「有点儿（前）」と「一点儿（後・名詞前）」を正しく使い分けられる",
    "「像…一样」の比喩や「越…越…」の程度変化を使って感想を言える"
  ]
};
