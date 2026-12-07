/**
 * 『バンバン！中国語』第10課 教材データ（本文用PPT準拠）
 * 第10課：越学越有意思（田中成美・王爱力）
 */
window.BANBAN_LESSONS = window.BANBAN_LESSONS || {};
window.BANBAN_LESSONS[10] = {
  meta: {
    lessonNum: 10,
    lessonLabel: "第 10 课",
    lessonPinyin: "Dì shí kè",
    titleZh: "越学越有意思",
    titlePy: "Yuè xué yuè yǒu yìsi",
    titleJa: "学べば学ぶほど面白い",
    grammarTagsSummary: "好像・为了・有点儿と一点儿・像…一样・越…越…（越来越…）",
    sceneImg: "assets/img/l10_scene.jpg",
    avatars: {
      narumi: "assets/img/narumi.jpg",
      aili: "assets/img/aili.jpg"
    }
  },

  dialogues: [
    {
      id: "d1",
      title: "本文会話",
      scene: "キャンパス：期末試験前の疲れと流行語『压力山大』について話し合う",
      audioTrack: "assets/audio/l10_media2.mp3",
      audioLabel: "本文音声（第10課）",
      roles: ["田中成美", "王爱力"],
      lines: [
        {
          id: "d1_1",
          speaker: "田中成美",
          zh: "你好像没有精神，怎么了？",
          py: "Nǐ hǎoxiàng méiyǒu jīngshen, zěnme le?",
          ja: "元気がないようですが、どうしたのですか？",
          grammarRefs: ["g1"]
        },
        {
          id: "d1_2",
          speaker: "王爱力",
          zh: "为了准备考试，昨天睡得有点儿晚。",
          py: "Wèile zhǔnbèi kǎoshì, zuótiān shuì de yǒudiǎnr wǎn.",
          ja: "試験の準備のために、昨日寝るのが少し遅かったんです。",
          grammarRefs: ["g2", "g3"]
        },
        {
          id: "d1_3",
          speaker: "田中成美",
          zh: "那今天早点儿休息吧！",
          py: "Nà jīntiān zǎodiǎnr xiūxi ba!",
          ja: "それなら今日は少し早めに休んでくださいね！",
          grammarRefs: ["g3"]
        },
        {
          id: "d1_4",
          speaker: "王爱力",
          zh: "不行。明天还有考试呢。",
          py: "Bùxíng. Míngtiān hái yǒu kǎoshì ne.",
          ja: "駄目です。明日も試験があるんです。",
          grammarRefs: []
        },
        {
          id: "d1_5",
          speaker: "王爱力",
          zh: "期末考试的时候，真是“压力山大”呀！",
          py: "Qīmò kǎoshì de shíhou, zhēnshi “yālì shān dà” ya!",
          ja: "期末試験の時は、本当に“压力山大”ですよね！",
          grammarRefs: []
        },
        {
          id: "d1_6",
          speaker: "田中成美",
          zh: "“压力山大”是什么意思？",
          py: "“Yālì shān dà” shì shénme yìsi?",
          ja: "“压力山大”とはどんな意味ですか？",
          grammarRefs: []
        },
        {
          id: "d1_7",
          speaker: "王爱力",
          zh: "是压力像山一样，非常大的意思。",
          py: "Shì yālì xiàng shān yíyàng, fēicháng dà de yìsi.",
          ja: "プレッシャーがまるで山のように、とても大きいという意味です。",
          grammarRefs: ["g4"]
        },
        {
          id: "d1_8",
          speaker: "田中成美",
          zh: "原来如此。汉语真是越学越有意思。",
          py: "Yuán lái rú cǐ. Hànyǔ zhēnshi yuè xué yuè yǒu yìsi.",
          ja: "なるほど。中国語は本当に学べば学ぶほど面白いですね。",
          grammarRefs: ["g5"]
        }
      ]
    }
  ],

  grammarPoints: [
    {
      id: "g1",
      number: "1",
      shortTag: "好像（〜のようだ）",
      title: "1. “好像”「まるで〜のようだ、〜らしい」",
      bunpoRef: "第10課 文法要点①",
      audioTrack: "assets/audio/l10_media3.mp3",
      audioLabel: "文法① 音声",
      summary: "副詞“好像”は形容詞（句）や動詞（句）の前に置き、推量・不確かな印象や比喩（「〜のようだ」）を表します。",
      formula: "主語 ＋ 好像 ＋ 動詞(句)／形容詞(句)",
      negation: "ポイント：相手の様子を気遣う「你好像没有精神（元気がないようですね）」は会話の定番！",
      dialogueLinks: [
        { lineId: "d1_1", label: "本文：你好像没有精神，怎么了？" }
      ],
      examples: [
        { zh: "你好像没有精神。", py: "Nǐ hǎoxiàng méiyǒu jīngshen.", ja: "あなたは元気がないようですね。" },
        { zh: "外面好像下雪了。", py: "Wàimian hǎoxiàng xià xuě le.", ja: "外は雪が降っているようです。" },
        { zh: "南方好像很暖和。", py: "Nánfāng hǎoxiàng hěn nuǎnhuo.", ja: "南方は暖かいようです。" }
      ],
      drill: {
        title: "【推量表現チェック】“好像”を使って言ってみよう",
        items: [
          { zh: "他好像感冒了。", py: "Tā hǎoxiàng gǎnmào le.", ja: "彼は風邪をひいたようです。", tip: "見た目からの推量" },
          { zh: "这里好像很有名。", py: "Zhèli hǎoxiàng hěn yǒumíng.", ja: "ここはとても有名なようです。", tip: "好像＋形容詞句" }
        ]
      }
    },
    {
      id: "g2",
      number: "2",
      shortTag: "为了（〜のために）",
      title: "2. “为了”「〜のために（目的）」",
      bunpoRef: "第10課 文法要点②",
      audioTrack: "assets/audio/l10_media4.mp3",
      audioLabel: "文法② 音声",
      summary: "介詞“为了”は後ろに名詞や動詞句を伴い、後に続く動作の「目的」を表します。文頭（主語の前）に置くことが多いです。",
      formula: "为了 ＋ 名詞／動詞句，主語 ＋ 動作・行動",
      negation: "ポイント：目的（为了〜）を先に述べ、そのための具体的な行動を後ろに続けます。",
      dialogueLinks: [
        { lineId: "d1_2", label: "本文：为了准备考试，昨天睡得有点儿晚。" }
      ],
      examples: [
        { zh: "为了准备考试，昨天睡得有点儿晚。", py: "Wèile zhǔnbèi kǎoshì, zuótiān shuì de yǒudiǎnr wǎn.", ja: "試験の準備のために、昨日寝るのが少し遅かったんです。" },
        { zh: "为了写报告，我查了很多书。", py: "Wèile xiě bàogào, wǒ chá le hěn duō shū.", ja: "レポートを書くために、私はたくさんの本を調べました。" },
        { zh: "为了成功，他每天努力学习。", py: "Wèile chénggōng, tā měitiān nǔlì xuéxí.", ja: "成功するために、彼は毎日勉強に励みます。" }
      ],
      drill: {
        title: "【目的トーク】自分の目標を“为了〜”で言ってみよう",
        items: [
          { zh: "为了去中国留学，我每天练习汉语。", py: "Wèile qù Zhōngguó liúxué, wǒ měitiān liànxí Hànyǔ.", ja: "中国へ留学するために、毎日中国語を練習しています。", tip: "为了＋動詞句" }
        ]
      }
    },
    {
      id: "g3",
      number: "3",
      shortTag: "有点儿 と 一点儿",
      title: "3. 副詞“有点儿” と 数量詞“一点儿”の使い分け（超重要！）",
      bunpoRef: "第10課 文法要点③",
      audioTrack: "assets/audio/l10_media5.mp3",
      audioLabel: "文法③ 音声",
      summary: "どちらも「少し、ちょっと」ですが位置と意味が決定的に違います！\n・“有点儿”は形容詞・動詞の【前】に置き、好ましくない・望ましくないニュアンスを表します。\n・“一点儿”は名詞の前（わずかな量）、または形容詞の【後ろ】に置き、比較やお願い（早点儿／慢点儿）を表します。",
      formula: "① 有点儿 ＋ 形容詞／動詞（望ましくない）：有点儿晚 / 有点儿发烧 / 有点儿累\n② 一点儿 ＋ 名詞：一点儿心意\n③ 形容詞 ＋ (一)点儿（比較・依頼）：早点儿休息 / 慢点儿说",
      negation: "試験頻出の落とし穴：× 晚有点儿 → ○ 有点儿晚 ／ × 有点儿早休息 → ○ 早点儿休息！",
      dialogueLinks: [
        { lineId: "d1_2", label: "本文：昨天睡得有点儿晚。" },
        { lineId: "d1_3", label: "本文：那今天早点儿休息吧！" }
      ],
      examples: [
        { zh: "昨天睡得有点儿晚。", py: "Zuótiān shuì de yǒudiǎnr wǎn.", ja: "昨日寝るのが少し遅かったんです。" },
        { zh: "我今天有点儿发烧。", py: "Wǒ jīntiān yǒudiǎnr fāshāo.", ja: "私は今日少し熱があります。" },
        { zh: "刚才跑步了，有点儿累。", py: "Gāngcái pǎobù le, yǒudiǎnr lèi.", ja: "先ほどランニングしたので、少し疲れています。" },
        { zh: "这是我的一点儿心意。", py: "Zhè shì wǒ de yìdiǎnr xīnyì.", ja: "これは私のほんの気持ちです。" },
        { zh: "那今天早点儿休息吧！", py: "Nà jīntiān zǎodiǎnr xiūxi ba!", ja: "それなら今日は少し早めに休んでくださいね！" },
        { zh: "别着急，慢点儿说。", py: "Bié zháojí, màndiǎnr shuō.", ja: "焦らないで、少しゆっくりと話してください。" }
      ],
      drill: {
        title: "【中検・HSK頻出】“有点儿”と“一点儿”の使い分け確認",
        items: [
          { zh: "这件衣服有点儿贵，能便宜一点儿吗？", py: "Zhè jiàn yīfu yǒudiǎnr guì, néng piányi yìdiǎnr ma?", ja: "この服は少し高いですね、もう少し安くなりますか？", tip: "不満（有点儿＋贵）vs 希望の比較（便宜＋一点儿）！" }
        ]
      }
    },
    {
      id: "g4",
      number: "4",
      shortTag: "像…一样（比喩）",
      title: "4. “像…一样”「まるで〜のようだ／〜のように…だ」",
      bunpoRef: "第10課 文法要点④",
      audioTrack: "assets/audio/l10_media6.mp3",
      audioLabel: "文法④ 音声",
      summary: "“像”は後ろに“一样”を伴って鮮やかな比喩を表します。“一样”の後ろに形容詞を置くと「まるで〜のように…だ」と詳しく描写できます。",
      formula: "A ＋ 像 ＋ B ＋ 一样 (＋ 形容詞)",
      negation: "豆知識：「压力山大」は中国のネット発の流行語（アレクサンダー大王の中国語「亚历山大」とのダジャレ）！",
      dialogueLinks: [
        { lineId: "d1_7", label: "本文：是压力像山一样，非常大的意思。" }
      ],
      examples: [
        { zh: "是压力像山一样，非常大的意思。", py: "Shì yālì xiàng shān yíyàng, fēicháng dà de yìsi.", ja: "プレッシャーがまるで山のように、非常に大きいという意味です。" },
        { zh: "她的眼睛像星星一样。", py: "Tā de yǎnjing xiàng xīngxing yíyàng.", ja: "彼女の目はまるで星のようです。" },
        { zh: "小朋友的笑脸像花儿一样可爱。", py: "Xiǎo péngyǒu de xiàoliǎn xiàng huār yíyàng kě'ài.", ja: "子どもの笑顔はまるで花のようにかわいいです。" }
      ],
      drill: {
        title: "【表現練習】比喩を使って描写してみよう",
        items: [
          { zh: "他的汉语像中国人一样流利。", py: "Tā de Hànyǔ xiàng Zhōngguórén yíyàng liúlì.", ja: "彼の中国語はまるで中国人のように流暢です。", tip: "像〜一样＋形容詞" }
        ]
      }
    },
    {
      id: "g5",
      number: "5",
      shortTag: "越…越… / 越来越…",
      title: "5. “越…越…”（〜するほどますます）と“越来越…”",
      bunpoRef: "第10課 文法要点⑤",
      audioTrack: "assets/audio/l10_media7.mp3",
      audioLabel: "文法⑤ 音声",
      summary: "“越A越B”は「AであればあるほどますますBだ」、“越来越B”は時間経過とともに程度が進む「ますますBになる」を表します。",
      formula: "・越 A 越 B：越学越有意思\n・越来越 ＋ 形容詞/心理動詞：越来越好 / 越来越重要",
      negation: "注意：“越来越”の後ろに“很”は入れません（× 越来越很好）。",
      dialogueLinks: [
        { lineId: "d1_8", label: "本文：汉语真是越学越有意思。" }
      ],
      examples: [
        { zh: "汉语真是越学越有意思。", py: "Hànyǔ zhēnshì yuè xué yuè yǒu yìsi.", ja: "中国語は本当に学べば学ぶほど面白いです。" },
        { zh: "她的成绩越来越好。", py: "Tā de chéngjì yuè lái yuè hǎo.", ja: "彼女の成績はますます良くなりました。" },
        { zh: "保护环境越来越重要。", py: "Bǎohù huánjìng yuè lái yuè zhòngyào.", ja: "環境を保全することはますます重要です。" }
      ],
      drill: {
        title: "【まとめスピーチ】自分の中国語学習を振り返ろう",
        items: [
          { zh: "中文虽然有点儿难，但是越学越有意思。", py: "Zhōngwén suīrán yǒudiǎnr nán, dànshì yuè xué yuè yǒu yìsi.", ja: "中国語は少し難しいですが、学べば学ぶほど面白いです。", tip: "有点儿＋越学越有意思のコラボ！" }
        ]
      }
    }
  ],

  vocabAudioTracks: [
    { src: "assets/audio/l10_media1.mp3", label: "本文新出語句（1-19）" }
  ],

  vocab: [
    { id: 1, group: "main", zh: "好像", py: "hǎoxiàng", ja: "〜のようだ、まるで" },
    { id: 2, group: "main", zh: "精神", py: "jīngshen", ja: "元気、気力" },
    { id: 3, group: "main", zh: "怎么了", py: "zěnme le", ja: "どうしたの" },
    { id: 4, group: "main", zh: "为了", py: "wèile", ja: "〜のために" },
    { id: 5, group: "main", zh: "准备", py: "zhǔnbèi", ja: "準備する" },
    { id: 6, group: "main", zh: "考试", py: "kǎoshì", ja: "試験、テスト" },
    { id: 7, group: "main", zh: "有点儿", py: "yǒudiǎnr", ja: "少し、ちょっと（形容詞・動詞の前）" },
    { id: 8, group: "main", zh: "晚", py: "wǎn", ja: "遅い" },
    { id: 9, group: "main", zh: "早", py: "zǎo", ja: "早い" },
    { id: 10, group: "main", zh: "一点儿", py: "yìdiǎnr", ja: "少し（名詞の前／形容詞の後ろ）" },
    { id: 11, group: "main", zh: "早(一)点儿", py: "zǎo (yì) diǎnr", ja: "少し早めに" },
    { id: 12, group: "main", zh: "不行", py: "bùxíng", ja: "駄目だ、いけない" },
    { id: 13, group: "main", zh: "期末", py: "qīmò", ja: "期末、学期末" },
    { id: 14, group: "main", zh: "时候", py: "shíhou", ja: "〜の時" },
    { id: 15, group: "main", zh: "压力山大", py: "yālì shān dà", ja: "プレッシャーが山のように大きい" },
    { id: 16, group: "main", zh: "意思", py: "yìsi", ja: "意味" },
    { id: 17, group: "main", zh: "像…一样", py: "xiàng…yíyàng", ja: "まるで〜のように" },
    { id: 18, group: "main", zh: "原来如此", py: "yuán lái rú cǐ", ja: "なるほど、そういうことか" },
    { id: 19, group: "main", zh: "越…越…", py: "yuè…yuè…", ja: "〜すればするほどますます…" },
    { id: 20, group: "extra", zh: "报告", py: "bàogào", ja: "レポート、報告" },
    { id: 21, group: "extra", zh: "发烧", py: "fāshāo", ja: "熱が出る" },
    { id: 22, group: "extra", zh: "心意", py: "xīnyì", ja: "気持ち、心遣い" },
    { id: 23, group: "extra", zh: "着急", py: "zháojí", ja: "焦る、急ぐ" },
    { id: 24, group: "extra", zh: "成绩", py: "chéngjì", ja: "成績" }
  ],

  /** バンバン特製：第10課 状況タスク型ミニゲーム（期末試験『压力山大』脱出ミッション！） */
  miniGame: {
    title: "🎮 ミッション：期末テスト『压力山大』を乗り切れ！",
    subtitle: "寝不足の王爱力と会話しながら、第10課の最重要ポイント（特に“有点儿”vs“一点儿”の使い分け！）を全6ステージで完全攻略しよう！",
    partnerName: "王爱力（寝不足のクラスメイト）",
    partnerAvatar: "assets/img/aili.jpg",
    stages: [
      {
        scene: "ステージ 1 / 6（相手を気遣う“好像”）",
        partnerMsg: "（ふぁあ…眠いなあ、元気が出ないよ…）",
        prompt: "「元気がないようですが、どうしたの？」とやさしく声をかけよう：",
        choices: [
          { text: "你好像没有精神，怎么了？", ok: true, fb: "完璧！「好像（〜のようだ）」＋「没有精神（元気がない）」で自然な気遣いができました！" },
          { text: "你为了没有精神，怎么了？", ok: false, fb: "“为了”は「〜のために（目的）」という意味です。様子の推量は“好像”！" },
          { text: "你一点儿没有精神，怎么了？", ok: false, fb: "“一点儿”は名詞の前や形容詞の後ろに置きます。ここは“好像”がぴったり！" }
        ]
      },
      {
        scene: "ステージ 2 / 6（目的“为了”＋望ましくない“有点儿”）",
        partnerMsg: "「試験の準備のために、昨日寝るのが少し遅かったんだ」と言いたいよ！",
        prompt: "“为了”と“有点儿”の使い方が正しい文を選ぼう：",
        choices: [
          { text: "为了准备考试，昨天睡得晚有点儿。", ok: false, fb: "惜しい！“有点儿”は形容詞の【前】に置いて「有点儿晚」にします！" },
          { text: "为了准备考试，昨天睡得有点儿晚。", ok: true, fb: "大正解！「为了＋目的」＋「有点儿＋晚（望ましくない状態）」の完璧な文です！" },
          { text: "因为准备考试，昨天睡得一点儿晚。", ok: false, fb: "形容詞の前で「ちょっと〜（困った）」は“一点儿”ではなく“有点儿”を使います！" }
        ]
      },
      {
        scene: "ステージ 3 / 6（超重要：“早点儿” vs “有点儿早”）",
        partnerMsg: "今日も眠そうだね。「それなら今日は少し早めに休んで！」とアドバイスしよう！",
        prompt: "「少し早めに休んでくださいね」として正しい中国語はどれ？",
        choices: [
          { text: "那今天有点儿早休息吧！", ok: false, fb: "要注意！“有点儿早”は「（困るくらい）ちょっと早すぎる」という意味になってしまいます。" },
          { text: "那今天早点儿休息吧！", ok: true, fb: "棒棒！（バンバン！）「形容詞＋(一)点儿」で『いつもより少し早めに』という比較・提案になります！" },
          { text: "那今天休息有点儿早吧！", ok: false, fb: "語順が違います。提案の「少し早めに休む」は「早点儿休息」！"}
        ]
      },
      {
        scene: "ステージ 4 / 6（名詞の前の“一点儿”＋励まし“慢点儿”）",
        partnerMsg: "友人に差し入れを渡しながら「これは私のほんの気持ちです。焦らずゆっくり話して」と言いたい！",
        prompt: "2つの“一点儿”の使い方がどちらも正しいものを選ぼう：",
        choices: [
          { text: "这是我的一点儿心意。别着急，慢点儿说。", ok: true, fb: "完璧！「一点儿＋名詞（心意）」と「形容詞＋点儿（慢点儿说）」の両方を制覇！" },
          { text: "这是我的有点儿心意。别着急，有点儿慢说。", ok: false, fb: "名詞の前は“一点儿”、依頼「ゆっくり話して」は“慢点儿说”です！" },
          { text: "这是我心意一点儿。别着急，说一点儿慢。", ok: false, fb: "語順を見直しましょう。「一点儿＋名詞」「慢点儿＋動詞」です！" }
        ]
      },
      {
        scene: "ステージ 5 / 6（流行語“压力山大”と比喩“像…一样”）",
        partnerMsg: "「压力山大」ってどういう意味？と聞かれたよ！",
        prompt: "「プレッシャーがまるで山のようにとても大きいという意味」を正しく説明しよう：",
        choices: [
          { text: "是压力像山一样，非常大的意思。", ok: true, fb: "大正解！「像＋山＋一样」で鮮やかな比喩表現がバッチリ決まりました！" },
          { text: "是压力比山一样，非常大的意思。", ok: false, fb: "比喩は“比”ではなく「像…一样」を使います！" },
          { text: "是压力一样像山，非常大的意思。", ok: false, fb: "語順は「像 ＋ B ＋ 一样」の順です！" }
        ]
      },
      {
        scene: "ステージ 6 / 6（フィナーレ：“越…越…”＆“越来越…”）",
        partnerMsg: "原来如此！「中国語は本当に学べば学ぶほど面白いし、成績もますます良くなった！」と締めくくろう！",
        prompt: "“越…越…”と“越来越…”がどちらも文法的に正しい文を選ぼう：",
        choices: [
          { text: "汉语真是越学越有意思，成绩越来越很好。", ok: false, fb: "惜しい！“越来越”の後ろには“很”を付けません（○ 越来越好）！" },
          { text: "汉语真是越学越有意思，成绩越来越好。", ok: true, fb: "全ステージ完全クリア🎉 第10課の重要文法をすべてマスターしました！棒棒！" },
          { text: "汉语真是越来越学有意思，成绩越越好。", ok: false, fb: "「学べば学ぶほど面白い」は“越学越有意思”、「ますます良い」は“越来越好”です！" }
        ]
      }
    ]
  },

  pictureCategories: [
    { value: "all", label: "すべて（12枚）" },
    { value: "exam", label: "本文・期末試験（5枚）" },
    { value: "dianr", label: "有点儿 vs 一点儿（4枚）" },
    { value: "simile", label: "像…一样・越…越…（3枚）" }
  ],

  pictureCards: [
    { id: "b10_1", category: "exam", categoryLabel: "好像", zh: "好像没有精神", py: "hǎoxiàng méiyǒu jīngshen", ja: "元気がないようだ", sentence: "你好像没有精神，怎么了？", iconKey: "b10_tired" },
    { id: "b10_2", category: "exam", categoryLabel: "为了・有点儿", zh: "为了准备考试，睡得有点儿晚", py: "wèile zhǔnbèi kǎoshì, shuì de yǒudiǎnr wǎn", ja: "試験準備で寝るのが少し遅かった", sentence: "为了准备考试，昨天睡得有点儿晚。", iconKey: "b10_study" },
    { id: "b10_3", category: "exam", categoryLabel: "流行語", zh: "压力山大", py: "yālì shān dà", ja: "プレッシャーが山のように大きい", sentence: "期末考试的时候，真是“压力山大”呀！", iconKey: "b10_mountain" },
    { id: "b10_4", category: "exam", categoryLabel: "为了", zh: "为了写报告，查了很多书", py: "wèile xiě bàogào, chá le hěn duō shū", ja: "レポートのために本をたくさん調べた", sentence: "为了写报告，我查了很多书。", iconKey: "b10_report" },
    { id: "b10_5", category: "exam", categoryLabel: "好像", zh: "外面好像下雪了", py: "wàimian hǎoxiàng xià xuě le", ja: "外は雪が降っているようだ", sentence: "外面好像下雪了。", iconKey: "b10_snow" },
    { id: "b10_6", category: "dianr", categoryLabel: "有点儿（不満）", zh: "今天有点儿发烧", py: "jīntiān yǒudiǎnr fāshāo", ja: "今日少し熱がある", sentence: "我今天有点儿发烧。", iconKey: "b10_fever" },
    { id: "b10_7", category: "dianr", categoryLabel: "有点儿（疲れ）", zh: "跑步了，有点儿累", py: "pǎobù le, yǒudiǎnr lèi", ja: "ランニングして少し疲れた", sentence: "刚才跑步了，有点儿累。", iconKey: "b10_run" },
    { id: "b10_8", category: "dianr", categoryLabel: "一点儿＋名詞", zh: "这是我的一点儿心意", py: "zhè shì wǒ de yìdiǎnr xīnyì", ja: "これは私のほんの気持ちです", sentence: "这是我的一点儿心意。", iconKey: "b10_gift" },
    { id: "b10_9", category: "dianr", categoryLabel: "形容詞＋点儿", zh: "早点儿休息 / 慢点儿说", py: "zǎodiǎnr xiūxi / màndiǎnr shuō", ja: "早めに休んで／ゆっくり話して", sentence: "别着急，慢点儿说。", iconKey: "b10_rest" },
    { id: "b10_10", category: "simile", categoryLabel: "像…一样", zh: "眼睛像星星一样", py: "yǎnjing xiàng xīngxing yíyàng", ja: "目がまるで星のようだ", sentence: "她的眼睛像星星一样。", iconKey: "b10_star" },
    { id: "b10_11", category: "simile", categoryLabel: "像…一样", zh: "笑脸像花儿一样可爱", py: "xiàoliǎn xiàng huār yíyàng kě'ài", ja: "笑顔が花のようにかわいい", sentence: "小朋友的笑脸像花儿一样可爱。", iconKey: "b10_flower" },
    { id: "b10_12", category: "simile", categoryLabel: "越…越…", zh: "汉语越学越有意思", py: "Hànyǔ yuè xué yuè yǒu yìsi", ja: "中国語は学べば学ぶほど面白い", sentence: "原来如此。汉语真是越学越有意思。", iconKey: "b10_fun" }
  ],

  pairWork: [
    {
      id: "pw1",
      title: "ペアワーク①：期末テスト前の体調＆目標チェック（为了・有点儿・越来越）",
      subtitle: "隣の席の人と A役／B役に分かれ、4人の悩みと目標・アドバイスを中国語で聞き合って表を完成させよう！",
      hints: [
        { zh: "他怎么了？好像没有精神。", py: "Tā zěnme le? Hǎoxiàng méiyǒu jīngshen.", ja: "彼どうしたの？元気がないみたい。" },
        { zh: "他为了什么这么努力？", py: "Tā wèile shénme zhème nǔlì?", ja: "彼は何のためにそんなに頑張っているの？" },
        { zh: "你觉得他的成绩怎么样？", py: "Nǐ juéde tā de chéngjì zěnmeyàng?", ja: "彼の成績はどう思う？" }
      ],
      columns: ["名前", "目的（为了〜）", "今の体調・悩み（有点儿〜）", "アドバイス／変化（一点儿・越来越）"],
      rows: [
        {
          person: "王爱力",
          doing: { zh: "为了准备期末考试", py: "wèile zhǔnbèi qīmò kǎoshì", ja: "期末試験の準備のため", visibleTo: "A" },
          wearing: { zh: "昨天睡得有点儿晚", py: "zuótiān shuì de yǒudiǎnr wǎn", ja: "昨日寝るのが少し遅かった", visibleTo: "B" },
          club: { zh: "今天早点儿休息吧", py: "jīntiān zǎodiǎnr xiūxi ba", ja: "今日は早めに休んでね", visibleTo: "A" }
        },
        {
          person: "田中成美",
          doing: { zh: "为了写中文报告", py: "wèile xiě Zhōngwén bàogào", ja: "中国語レポートを書くため", visibleTo: "B" },
          wearing: { zh: "查了很多书，有点儿累", py: "chá le hěn duō shū, yǒudiǎnr lèi", ja: "本をたくさん調べて少し疲れた", visibleTo: "A" },
          club: { zh: "汉语越学越有意思", py: "Hànyǔ yuè xué yuè yǒu yìsi", ja: "中国語は学べば学ぶほど面白い", visibleTo: "B" }
        },
        {
          person: "佐藤",
          doing: { zh: "为了考HSK成功", py: "wèile kǎo HSK chénggōng", ja: "HSK合格のため", visibleTo: "A" },
          wearing: { zh: "今天有点儿发烧", py: "jīntiān yǒudiǎnr fāshāo", ja: "今日少し熱がある", visibleTo: "B" },
          club: { zh: "成绩越来越好", py: "chéngjì yuè lái yuè hǎo", ja: "成績がますます良くなった", visibleTo: "B" }
        },
        {
          person: "林",
          doing: { zh: "为了锻炼身体跑步", py: "wèile duànliàn shēntǐ pǎobù", ja: "健康のためにランニング", visibleTo: "B" },
          wearing: { zh: "刚才跑步了，有点儿累", py: "gāngcái pǎobù le, yǒudiǎnr lèi", ja: "さっき走って少し疲れた", visibleTo: "A" },
          club: { zh: "别着急，慢点儿说", py: "bié zháojí, màndiǎnr shuō", ja: "焦らずゆっくり話して", visibleTo: "A" }
        }
      ]
    },
    {
      id: "pw2",
      title: "ペアワーク②：『压力山大』を教え合おう！励ましロールプレイ",
      subtitle: "気遣う友人（A役：成美）と試験前でくたくたの友人（B役：王爱力）になりきって対話しよう！",
      hints: [
        { zh: "你好像没有精神，怎么了？", py: "Nǐ hǎoxiàng méiyǒu jīngshen, zěnme le?", ja: "元気がないようですが、どうしたのですか？" },
        { zh: "“压力山大”是什么意思？", py: "“Yālì shān dà” shì shénme yìsi?", ja: "「压力山大」とはどんな意味ですか？" },
        { zh: "原来如此。汉语真是越学越有意思。", py: "Yuán lái rú cǐ. Hànyǔ zhēnshi yuè xué yuè yǒu yìsi.", ja: "なるほど。中国語は本当に学べば学ぶほど面白いですね。" }
      ],
      roleCards: {
        A: {
          roleName: "A役：田中成美（心配して声をかける）",
          mission: "元気がなさそうなB役に声をかけ、知らない中国語フレーズの意味を質問してメモしましょう。",
          checklist: [
            "① 「元気がないみたい、どうしたの？」と聞く（你好像没有精神，怎么了？）",
            "② 「それなら今日は早めに休んでね！」と気遣う（那今天早点儿休息吧！）",
            "③ B役が言った「压力山大」の意味を聞き（是什么意思？）、最後に「原来如此！越学越有意思！」と感動する"
          ],
          secretInfo: "【差し入れミッション】「这是我的一点儿心意（ほんの気持ちです）」と言ってチョコや飲み物を渡す演技をしよう！"
        },
        B: {
          roleName: "B役：王爱力（期末試験でくたくた）",
          mission: "寝不足の理由を「为了〜」「有点儿〜」で話し、「压力山大」の意味を比喩（像…一样）でわかりやすく説明しましょう。",
          checklist: [
            "① 試験準備で昨日寝るのが少し遅かったと話す（为了准备考试，昨天睡得有点儿晚。）",
            "② 明日も試験があるので休めない、本当に“压力山大”だ！と嘆く",
            "③ 「プレッシャーがまるで山のように非常に大きいという意味」と解説する（压力像山一样，非常大的意思。）"
          ],
          secretInfo: "【おまけ】他に自分が最近ちょっと疲れていること（有点儿累など）も1文付け足してみよう！"
        }
      }
    }
  ],

  aiPrompts: {
    roleplay: `あなたは中国人留学生の友人（王爱力）です。私は『バンバン！中国語』最終課（第10課）を学んでいる日本の大学生です。
第10課『越学越有意思』の復習として、期末試験の準備や中国語学習の面白さについてロールプレイ会話をしてください。

【ルール】
1. 1回の返答は1〜2文のやさしい中国語（簡体字＋ピンイン＋日本語訳）にしてください。
2. 次の第10課の文法を自然に引き出す質問をしてください：
   ・好像（〜のようだ）
   ・为了（〜のために）
   ・有点儿（望ましくない）と 一点儿（比較・依頼・少量）の使い分け
   ・像…一样（まるで〜のように）
   ・越…越… / 越来越…
3. 私の返答のあとに、中検・HSK対策の視点で日本語アドバイスを1行だけ添えてください。
4. 合計5往復したら、全10課の修了を祝う温かいフィードバックで締めくくってください。

では「你好像有点儿累，怎么了？期末考试快要到了吗？」から話しかけてください！`,
    defaultEssay: "为了准备期末考试，我每天努力学习，有点儿累。虽然压力像山一样大，但是汉语真是越学越有意思，我的成绩也越来越好了。",
    essayGrammar: "・好像（推量）\n・为了（目的）\n・有点儿 と 一点儿 の正しい使い分け\n・像…一样（比喩）\n・越…越… / 越来越…"
  },

  pinyinMap: {
    "你": "nǐ", "好": "hǎo", "像": "xiàng", "没": "méi", "有": "yǒu", "精": "jīng", "神": "shen",
    "怎": "zěn", "么": "me", "了": "le", "为": "wèi", "准": "zhǔn", "备": "bèi", "考": "kǎo",
    "试": "shì", "昨": "zuó", "天": "tiān", "睡": "shuì", "得": "de", "点": "diǎn", "儿": "r",
    "晚": "wǎn", "那": "nà", "今": "jīn", "早": "zǎo", "休": "xiū", "息": "xi", "吧": "ba",
    "不": "bù", "行": "xíng", "明": "míng", "还": "hái", "呢": "ne", "期": "qī", "末": "mò",
    "的": "de", "时": "shí", "候": "hou", "真": "zhēn", "是": "shì", "压": "yā", "力": "lì",
    "山": "shān", "大": "dà", "呀": "ya", "什": "shén", "意": "yì", "思": "si", "一": "yī",
    "样": "yàng", "非": "fēi", "常": "cháng", "原": "yuán", "来": "lái", "如": "rú", "此": "cǐ",
    "汉": "hàn", "语": "yǔ", "越": "yuè", "学": "xué", "报": "bào", "告": "gào", "发": "fā",
    "烧": "shāo", "累": "lèi", "心": "xīn", "慢": "màn", "说": "shuō", "成": "chéng", "绩": "jì"
  },

  canDoItems: [
    { id: "cd1", text: "「好像」を使って相手の様子を気遣ったり、天気・状況を推量して言える。" },
    { id: "cd2", text: "「为了〜」を使って、自分の勉強や行動の目的を説明できる。" },
    { id: "cd3", text: "「有点儿＋形容詞（望ましくない）」と「形容詞＋(一)点儿（早点儿・慢点儿）」を正確に使い分けられる。" },
    { id: "cd4", text: "「像…一样」と「越…越…／越来越…」を使って感想や成長を表現できる。" }
  ]
};
