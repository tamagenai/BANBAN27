/**
 * 『バンバン！中国語』TODO型3フェーズ共通テンプレート — 第1課データ
 * ★ 第2課以降を追加するときは、このファイルをコピーして BANBAN_TODO_LESSONS[2] を定義するだけで
 *   3フェーズ学習・汎用ゲーム3種・LMS提出＆CSV出力のすべてが自動展開されます！
 */
window.BANBAN_TODO_LESSONS = window.BANBAN_TODO_LESSONS || {};

window.BANBAN_TODO_LESSONS[1] = {
  meta: {
    num: 1,
    lessonLabel: "第1課",
    titleZh: "我是中国留学生",
    titlePy: "Wǒ shì Zhōngguó liúxuéshēng",
    titleJa: "私は中国人留学生です",
    theme: "人称代名詞・“是”の文・“吗”疑問文・“的”・S+V+O・“什么/谁”",
    cefr: "CEFR A1（初対面の挨拶・自己紹介・専攻）",
    sceneImg: "assets/img/l1_scene.jpg",
    avatars: {
      narumi: "assets/img/narumi.jpg",
      aili: "assets/img/aili.jpg"
    }
  },

  /* ---------- Phase 1: 単語（第1課 公式新出語句 26語・品詞付き） ---------- */
  vocab: [
    { zh: "你好", py: "nǐhǎo", pos: "感動詞", ja: "こんにちは" },
    { zh: "你", py: "nǐ", pos: "代詞", ja: "あなた" },
    { zh: "是", py: "shì", pos: "動詞", ja: "〜である（イコール）" },
    { zh: "中国", py: "Zhōngguó", pos: "名詞", ja: "中国" },
    { zh: "留学生", py: "liúxuéshēng", pos: "名詞", ja: "留学生" },
    { zh: "吗", py: "ma", pos: "助詞", ja: "〜か（諾否疑問文の文末）" },
    { zh: "是的", py: "shì de", pos: "連語・語句", ja: "はい、そうです" },
    { zh: "我", py: "wǒ", pos: "代詞", ja: "私" },
    { zh: "姓", py: "xìng", pos: "動詞", ja: "（名字は）〜という" },
    { zh: "王", py: "Wáng", pos: "名詞", ja: "王（姓）" },
    { zh: "叫", py: "jiào", pos: "動詞", ja: "（名前は）〜という" },
    { zh: "爱力", py: "Àilì", pos: "名詞", ja: "愛力（名）" },
    { zh: "田中成美", py: "Tiánzhōng Chéngměi", pos: "名詞", ja: "田中成美（人名）" },
    { zh: "的", py: "de", pos: "助詞", ja: "〜の（連体修飾）" },
    { zh: "专业", py: "zhuānyè", pos: "名詞", ja: "専攻、専門" },
    { zh: "什么", py: "shénme", pos: "疑問詞", ja: "何、どんな" },
    { zh: "国际", py: "guójì", pos: "名詞", ja: "国際" },
    { zh: "文化", py: "wénhuà", pos: "名詞", ja: "文化" },
    { zh: "一年级", py: "yī niánjí", pos: "名詞", ja: "1年生" },
    { zh: "也", py: "yě", pos: "副詞", ja: "〜も（動詞・形容詞の前）" },
    { zh: "二年级", py: "èr niánjí", pos: "名詞", ja: "2年生" },
    { zh: "学", py: "xué", pos: "動詞", ja: "学ぶ、勉強する" },
    { zh: "日本", py: "Rìběn", pos: "名詞", ja: "日本" },
    { zh: "汉语", py: "Hànyǔ", pos: "名詞", ja: "中国語" },
    { zh: "语言学", py: "yǔyánxué", pos: "名詞", ja: "言語学" },
    { zh: "请多关照", py: "qǐng duō guānzhào", pos: "連語・語句", ja: "よろしくお願いします" }
  ],

  /* ---------- Phase 1: 1分文法ポイント（公式6項目） ---------- */
  grammar: [
    {
      id: "g1",
      num: "文法 1",
      title: "人称代名詞（単数・複数・敬称“您”）",
      summary: "単数は 我・你・您（敬称）・他・她・它・谁。複数は 们 をつけますが、“您”に複数形（✕您们）はなく、敬語では“您二位”などを使います。また“咱们”は聞き手を含む「私たち」です。",
      examples: [
        { zh: "我 / 你 / 您 / 他 / 她 / 它 / 谁", py: "wǒ / nǐ / nín / tā / tā / tā / shéi", ja: "私・あなた・あなた（敬称）・彼・彼女・それ・誰" },
        { zh: "我们 / 咱们 / 你们 / 他们", py: "wǒmen / zánmen / nǐmen / tāmen", ja: "私たち・私たち（聞き手含む）・あなたたち・彼ら" }
      ]
    },
    {
      id: "g2",
      num: "文法 2",
      title: "“是”を用いる文（A 是 B ／ A 不是 B）",
      summary: "「AはBです」は A 是 B、否定は前に“不”を置いて A 不是 B。第4声の“是(shì)”の前では“不”が第2声に声調変化（bú shì）します。",
      examples: [
        { zh: "我是中国留学生。", py: "Wǒ shì Zhōngguó liúxuéshēng.", ja: "私は中国人留学生です。" },
        { zh: "我不是日本人，我是中国人。", py: "Wǒ bú shì Rìběn rén, wǒ shì Zhōngguó rén.", ja: "私は日本人ではなく、中国人です。" },
        { zh: "她不是大学生，她是高中生。", py: "Tā bú shì dàxuéshēng, tā shì gāozhōngshēng.", ja: "彼女は大学生ではなく、高校生です。" }
      ]
    },
    {
      id: "g3",
      num: "文法 3",
      title: "諾否疑問文“吗”「〜か」",
      summary: "平叙文の文末に“吗？”をつけるだけで「〜ですか？」の疑問文になります。語順は変わりません。",
      examples: [
        { zh: "你是中国留学生吗？", py: "Nǐ shì Zhōngguó liúxuéshēng ma?", ja: "あなたは中国人留学生ですか？" },
        { zh: "你是大学生吗？— 我是大学生。/ 我不是大学生。", py: "Nǐ shì dàxuéshēng ma? — Wǒ shì / bú shì dàxuéshēng.", ja: "大学生ですか？— はい／いいえ。" }
      ]
    },
    {
      id: "g4",
      num: "文法 4",
      title: "構造助詞“的”の使い方と省略",
      summary: "「〜の」は“的”で後ろの名詞を修飾します。人称代名詞＋親族名称・人間関係・所属機関では“的”を省略できます（例：我(的)哥哥、他们(的)大学）。",
      examples: [
        { zh: "我的专业是国际文化。", py: "Wǒ de zhuānyè shì guójì wénhuà.", ja: "私の専攻は国際文化です。" },
        { zh: "日本的大学 / 她的学生证 / 我(的)哥哥", py: "Rìběn de dàxué / Tā de xuéshēngzhèng / Wǒ (de) gēge", ja: "日本の大学／彼女の学生証／私の兄" }
      ]
    },
    {
      id: "g5",
      num: "文法 5",
      title: "動詞述語文（主語 S ＋ 動詞 V ＋ 目的語 O）",
      summary: "中国語の動詞文は、日本語と異なり英語と同じく「主語 → 動詞 → 目的語」の語順になります。",
      examples: [
        { zh: "我学日本文化。", py: "Wǒ xué Rìběn wénhuà.", ja: "私は日本文化を学んでいます。" },
        { zh: "他去学校。 / 我们吃饭。", py: "Tā qù xuéxiào. / Wǒmen chī fàn.", ja: "彼は学校へ行きます。／私たちはご飯を食べます。" }
      ]
    },
    {
      id: "g6",
      num: "文法 6",
      title: "疑問詞疑問文（什么・谁）",
      summary: "英語のように疑問詞を文頭に動かさず、たずねたい箇所をそのまま“什么（何）”“谁（誰）”に置き換えます（文末に“吗”はつけません）。",
      examples: [
        { zh: "你的专业是什么？— 我的专业是国际文化。", py: "Nǐ de zhuānyè shì shénme? — Wǒ de zhuānyè shì guójì wénhuà.", ja: "専攻は何ですか？— 国際文化です。" },
        { zh: "你学什么？— 我学日本文化。", py: "Nǐ xué shénme? — Wǒ xué Rìběn wénhuà.", ja: "何を学んでいますか？— 日本文化を学んでいます。" },
        { zh: "她是谁？— 她是我(的)妹妹。", py: "Tā shì shéi? — Tā shì wǒ (de) mèimei.", ja: "彼女は誰ですか？— 私の妹です。" }
      ]
    }
  ],

  /* ---------- Phase 1: 確認クイズ（10問・60%以上で予習クリア） ---------- */
  preQuiz: [
    { q: "「こんにちは」を中国語で言うと？", choices: ["你好", "是的", "请多关照", "谢谢"], ans: 0, exp: "你好 (nǐhǎo) が基本の挨拶です。" },
    { q: "「あなたの名字は？」に答える「私は王という名字です」は？", choices: ["我叫王", "我姓王", "我是王", "我学王"], ans: 1, exp: "名字（姓）だけを言うときは“姓 (xìng)”を使います。" },
    { q: "「私は日本人ではありません」の正しい中国語は？", choices: ["我不是日本人。", "我不日本人。", "我是日本人吗？", "我也不日本人。"], ans: 0, exp: "否定は“是”の前に“不”を置いて“不是 (bú shì)”にします。" },
    { q: "“不是”の正しいピンイン（声調変化後）はどれ？", choices: ["bù shì", "bú shì", "bǔ shì", "bū shì"], ans: 1, exp: "第4声の前では“不”は第2声（bú）に変化します。" },
    { q: "「あなた（敬称）」を表す人称代名詞として誤っているものは？", choices: ["您", "您二位", "您们", "你们"], ans: 2, exp: "“您”に複数形“您们”はありません。" },
    { q: "「あなたの専攻は何ですか？」の正しい語順は？", choices: ["什么你的专业是？", "你的专业是什么吗？", "你的专业是什么？", "你的什么专业是？"], ans: 2, exp: "疑問詞はたずねたい位置にそのまま置き、文末に“吗”はつけません。" },
    { q: "「私も国際文化専攻です」の“也”を入れる正しい位置は？", choices: ["我也是国际文化专业。", "也我是国际文化专业。", "我是也国际文化专业。", "我是国际文化专业也。"], ans: 0, exp: "副詞“也”は必ず主語の後・動詞（是）の前に置きます。" },
    { q: "「私は日本文化を学んでいます」の正しいS+V+O語順は？", choices: ["我日本文化学。", "我学日本文化。", "日本文化我学。", "学我日本文化。"], ans: 1, exp: "動詞述語文は 主語(我)＋動詞(学)＋目的語(日本文化) です。" },
    { q: "次のうち、“的”を省略しても自然な表現はどれ？", choices: ["我(的)哥哥", "日本(的)大学", "她(的)学生证", "国际(的)文化"], ans: 0, exp: "人称代名詞＋親族名称・所属機関では“的”を省略できます。" },
    { q: "「よろしくお願いします」を意味するフレーズは？", choices: ["是的", "你好", "请多关照", "你是留学生吗"], ans: 2, exp: "请多关照 (qǐng duō guānzhào) は初対面の定番表現です。" }
  ],

  /* ---------- Phase 2: 授業で見せる絵（12枚・1枚/2枚/4枚/6枚/すべて対応） ---------- */
  pictureCards: [
    { id: "p1", category: "greet", categoryLabel: "挨拶・自己紹介", iconKey: "hello", zh: "你好！", py: "Nǐhǎo!", ja: "こんにちは！", sentence: "你好！你是中国留学生吗？" },
    { id: "p2", category: "shi", categoryLabel: "是の文・身分", iconKey: "student_cn", zh: "我是中国留学生。", py: "Wǒ shì Zhōngguó liúxuéshēng.", ja: "私は中国人留学生です。", sentence: "是的。我是中国留学生。" },
    { id: "p3", category: "greet", categoryLabel: "挨拶・自己紹介", iconKey: "name_card", zh: "我姓王，叫王爱力。", py: "Wǒ xìng Wáng, jiào Wáng Àilì.", ja: "名字は王で、王愛力といいます。", sentence: "我姓王，叫王爱力。" },
    { id: "p4", category: "qword", categoryLabel: "疑問詞（什么・谁）", iconKey: "major_q", zh: "你的专业是什么？", py: "Nǐ de zhuānyè shì shénme?", ja: "あなたの専攻は何ですか？", sentence: "我叫田中成美。你的专业是什么？" },
    { id: "p5", category: "de", categoryLabel: "構造助詞“的”", iconKey: "intl_culture", zh: "我的专业是国际文化。", py: "Wǒ de zhuānyè shì guójì wénhuà.", ja: "私の専攻は国際文化です。", sentence: "我的专业是国际文化。我是一年级。" },
    { id: "p6", category: "shi", categoryLabel: "是の文・学年", iconKey: "grade2", zh: "我也是国际文化专业。我是二年级。", py: "Wǒ yě shì guójì wénhuà zhuānyè. Wǒ shì èr niánjí.", ja: "私も国際文化専攻です。2年生です。", sentence: "我也是国际文化专业。我是二年级。" },
    { id: "p7", category: "svo", categoryLabel: "動詞述語文 S+V+O", iconKey: "study_jp", zh: "我学日本文化。", py: "Wǒ xué Rìběn wénhuà.", ja: "私は日本文化を学んでいます。", sentence: "我学日本文化。" },
    { id: "p8", category: "svo", categoryLabel: "動詞述語文 S+V+O", iconKey: "study_cn", zh: "我学汉语语言学。", py: "Wǒ xué Hànyǔ yǔyánxué.", ja: "私は中国語言語学を学んでいます。", sentence: "我学汉语语言学。请多关照。" },
    { id: "p9", category: "shi", categoryLabel: "否定文“不是”", iconKey: "not_jp", zh: "我不是日本人，我是中国人。", py: "Wǒ bú shì Rìběn rén, wǒ shì Zhōngguó rén.", ja: "日本人ではなく、中国人です。", sentence: "我不是日本人，我是中国人。" },
    { id: "p10", category: "de", categoryLabel: "“的”の省略", iconKey: "family_sister", zh: "她是谁？— 她是我妹妹。", py: "Tā shì shéi? — Tā shì wǒ mèimei.", ja: "彼女は誰？— 私の妹です。", sentence: "她是谁？她是我妹妹。" },
    { id: "p11", category: "svo", categoryLabel: "動詞述語文 S+V+O", iconKey: "go_school", zh: "他去学校。/ 我们吃饭。", py: "Tā qù xuéxiào. / Wǒmen chī fàn.", ja: "彼は学校へ行く。／ご飯を食べる。", sentence: "他去学校。" },
    { id: "p12", category: "greet", categoryLabel: "挨拶・自己紹介", iconKey: "yoroshiku", zh: "请多关照。", py: "Qǐng duō guānzhào.", ja: "よろしくお願いします。", sentence: "请多关照。" }
  ],

  /* ---------- Phase 2: 置き換えボード＆ペア採点バトル共通データ ---------- */
  slots: {
    "ア": {
      label: "国・地域",
      color: "slot-a",
      items: [
        { zh: "中国", py: "Zhōngguó", ja: "中国" },
        { zh: "日本", py: "Rìběn", ja: "日本" },
        { zh: "韩国", py: "Hánguó", ja: "韓国" },
        { zh: "美国", py: "Měiguó", ja: "アメリカ" },
        { zh: "英国", py: "Yīngguó", ja: "イギリス" },
        { zh: "法国", py: "Fǎguó", ja: "フランス" }
      ]
    },
    "イ": {
      label: "身分・学年",
      color: "slot-b",
      items: [
        { zh: "留学生", py: "liúxuéshēng", ja: "留学生" },
        { zh: "大学生", py: "dàxuéshēng", ja: "大学生" },
        { zh: "一年级", py: "yī niánjí", ja: "1年生" },
        { zh: "二年级", py: "èr niánjí", ja: "2年生" },
        { zh: "三年级", py: "sān niánjí", ja: "3年生" },
        { zh: "高中生", py: "gāozhōngshēng", ja: "高校生" }
      ]
    },
    "ウ": {
      label: "専攻分野",
      color: "slot-c",
      items: [
        { zh: "国际文化", py: "guójì wénhuà", ja: "国際文化" },
        { zh: "经济", py: "jīngjì", ja: "経済" },
        { zh: "法律", py: "fǎlǜ", ja: "法律" },
        { zh: "历史", py: "lìshǐ", ja: "歴史" },
        { zh: "教育", py: "jiàoyù", ja: "教育" },
        { zh: "文学", py: "wénxué", ja: "文学" }
      ]
    },
    "エ": {
      label: "学ぶ内容",
      color: "slot-d",
      items: [
        { zh: "日本文化", py: "Rìběn wénhuà", ja: "日本文化" },
        { zh: "汉语语言学", py: "Hànyǔ yǔyánxué", ja: "中国語言語学" },
        { zh: "汉语", py: "Hànyǔ", ja: "中国語" },
        { zh: "英语", py: "Yīngyǔ", ja: "英語" },
        { zh: "中国历史", py: "Zhōngguó lìshǐ", ja: "中国歴史" },
        { zh: "国际政治", py: "guójì zhèngzhì", ja: "国際政治" }
      ]
    },
    "オ": {
      label: "人物",
      color: "slot-e",
      items: [
        { zh: "我妹妹", py: "wǒ mèimei", ja: "私の妹" },
        { zh: "我哥哥", py: "wǒ gēge", ja: "私の兄" },
        { zh: "我朋友", py: "wǒ péngyou", ja: "私の友達" },
        { zh: "王爱力", py: "Wáng Àilì", ja: "王愛力" },
        { zh: "田中成美", py: "Tiánzhōng Chéngměi", ja: "田中成美" }
      ]
    }
  },
  drills: [
    { id: "d1", group: "1) “是”と“吗”の速問即答", label: "例1", a: "你[是]{ア}留学生[吗]？", b: "[是的]。我[是]{ア}留学生。", jaHint: "はい、私はアの留学生です", defaults: { "ア": "中国" } },
    { id: "d2", group: "1) “是”と“吗”の速問即答", label: "例2", a: "你[是]{ア}人[吗]？", b: "我[不是]{ア}人，我[是]{ア2}人。", jaHint: "ア人ではなく、ア2人です", defaults: { "ア": "日本", "ア2": "中国" } },
    { id: "d3", group: "2) “的”と専攻・学年", label: "例3", a: "你[的]专业[是][什么]？", b: "我[的]专业[是]{ウ}。我[是]{イ}。", jaHint: "私の専攻はウで、イです", defaults: { "ウ": "国际文化", "イ": "一年级" } },
    { id: "d4", group: "2) “的”と専攻・学年", label: "例4", a: "你[也][是]{ウ}专业[吗]？", b: "[是的]，我[也][是]{ウ}专业。", jaHint: "はい、私もウ専攻です", defaults: { "ウ": "国际文化" } },
    { id: "d5", group: "3) 動詞述語文と疑問詞", label: "例5", a: "你[学][什么]？", b: "我[学]{エ}。", jaHint: "私はエを学んでいます", defaults: { "エ": "日本文化" } },
    { id: "d6", group: "3) 動詞述語文と疑問詞", label: "例6", a: "她[是][谁]？", b: "她[是]{オ}，她[是]{イ}。", jaHint: "彼女はオで、イです", defaults: { "オ": "我妹妹", "イ": "高中生" } }
  ],

  /* ---------- Phase 2: 汎用ゲーム3種のデータ ---------- */
  games: {
    // 汎用ゲーム①：状況会話ミニゲーム
    situationTitle: "🎓 キャンパス初対面ミッション（全6問）",
    situationDesc: "新学期のキャンパスで中国人留学生・王愛力さんと初対面の会話を成立させよう！",
    situationSteps: [
      {
        scene: "① キャンパスの前で目が合いました。相手に中国人留学生か尋ねましょう！",
        partner: "（王愛力さんがこちらを見て微笑んでいます）",
        prompt: "「こんにちは！あなたは中国人留学生ですか？」",
        options: [
          { zh: "你好！你是中国留学生吗？", py: "Nǐhǎo! Nǐ shì Zhōngguó liúxuéshēng ma?", ok: true, fb: "完璧！“〜吗？”で自然な質問ができました！" },
          { zh: "你好！你是什么中国留学生？", py: "Nǐhǎo! Nǐ shì shénme Zhōngguó liúxuéshēng?", ok: false, fb: "はい/いいえで答える質問は“什么”ではなく文末に“吗？”を使います。" },
          { zh: "请多关照！我不是留学生。", py: "Qǐng duō guānzhào! Wǒ bú shì liúxuéshēng.", ok: false, fb: "まずは相手に質問してみましょう！" }
        ]
      },
      {
        scene: "② 王愛力さんが自己紹介してくれました。",
        partner: "王爱力：「是的。我是中国留学生。我姓王，叫王爱力。」",
        prompt: "「私は田中成美といいます。あなたの専攻は何ですか？」と返しましょう！",
        options: [
          { zh: "我姓田中成美。什么你的专业是？", py: "Wǒ xìng Tiánzhōng Chéngměi. Shénme nǐ de zhuānyè shì?", ok: false, fb: "フルネームは“叫”を使い、疑問詞“什么”は文末に置きます。" },
          { zh: "我叫田中成美。你的专业是什么？", py: "Wǒ jiào Tiánzhōng Chéngměi. Nǐ de zhuānyè shì shénme?", ok: true, fb: "大正解！フルネームは“叫”、疑問詞“什么”の語順もバッチリです！" },
          { zh: "我是田中成美。你的专业是吗？", py: "Wǒ shì Tiánzhōng Chéngměi. Nǐ de zhuānyè shì ma?", ok: false, fb: "「何ですか？」は“是什么？”を使います。" }
        ]
      },
      {
        scene: "③ 王愛力さんが専攻と学年を教えてくれました。",
        partner: "王爱力：「我的专业是国际文化。我是一年级。」",
        prompt: "「私も国際文化専攻です。私は2年生です。」と答えましょう！",
        options: [
          { zh: "也我是国际文化专业。我是二年级。", py: "Yě wǒ shì guójì wénhuà zhuānyè...", ok: false, fb: "おしい！副詞“也”は主語“我”の後ろに置きます。" },
          { zh: "我也是国际文化专业。我是二年级。", py: "Wǒ yě shì guójì wénhuà zhuānyè. Wǒ shì èr niánjí.", ok: true, fb: "すばらしい！“我也是〜”の語順が完璧です！" },
          { zh: "我不是国际文化专业。我是一年级。", py: "Wǒ bú shì guójì wénhuà zhuānyè...", ok: false, fb: "同じ専攻なので肯定＋“也”を使いましょう！" }
        ]
      },
      {
        scene: "④ 王愛力さんが勉強していることを教えてくれました。",
        partner: "王爱力：「我学日本文化。你学什么？」",
        prompt: "「私は中国語言語学を学んでいます。」と答えましょう！",
        options: [
          { zh: "我汉语语言学学。", py: "Wǒ Hànyǔ yǔyánxué xué.", ok: false, fb: "中国語は S+V+O の語順なので動詞“学”を前に置きます！" },
          { zh: "我学汉语语言学。", py: "Wǒ xué Hànyǔ yǔyánxué.", ok: true, fb: "バッチリ！S(我)＋V(学)＋O(汉语语言学) の語順です！" },
          { zh: "我的学是汉语语言学。", py: "Wǒ de xué shì Hànyǔ yǔyánxué.", ok: false, fb: "シンプルに“我学＋目的語”で言えます。" }
        ]
      },
      {
        scene: "⑤ 近くにいた女の子を見て王愛力さんが聞きました。",
        partner: "王爱力：「她是谁？她也是大学生吗？」",
        prompt: "「彼女は私の妹です。大学生ではなく高校生です。」と答えましょう！",
        options: [
          { zh: "她是我妹妹。她不是大学生，她是高中生。", py: "Tā shì wǒ mèimei. Tā bú shì dàxuéshēng, tā shì gāozhōngshēng.", ok: true, fb: "完璧！親族の“的”省略＋“不是…是…”の対比が最高です！" },
          { zh: "她是我的谁。她不大学生，她是高中生。", py: "Tā shì wǒ de shéi...", ok: false, fb: "否定には“是”が必要です（不是大学生）。" },
          { zh: "她是我妹妹吗？她是大学生。", py: "Tā shì wǒ mèimei ma?...", ok: false, fb: "自分の妹なので“吗？”は不要です。" }
        ]
      },
      {
        scene: "⑥ 自己紹介の最後に、丁寧にあいさつして締めくくりましょう！",
        partner: "王爱力：「很高兴认识你！请多关照。」",
        prompt: "「よろしくお願いします。」と返しましょう！",
        options: [
          { zh: "是的。", py: "Shì de.", ok: false, fb: "あいさつの締めくくりフレーズを使いましょう！" },
          { zh: "请多关照。", py: "Qǐng duō guānzhào.", ok: true, fb: "ミッションクリア！最高の初対面会話でした🎉" },
          { zh: "你学什么？", py: "Nǐ xué shénme?", ok: false, fb: "最後に「よろしくお願いします」で締めましょう！" }
        ]
      }
    ],

    // 汎用ゲーム②：絵カード神経衰弱（pictureCardsのidを指定するだけで自動生成！）
    memoryCardIds: ["p1", "p2", "p4", "p5", "p7", "p12"]
  },

  /* ---------- Phase 3: 本文会話（公式8セリフ・4段階スピーキング用） ---------- */
  dialogue: [
    { speaker: "田中成美", avatar: "narumi", zh: "你好！你是中国留学生吗？", py: "Nǐhǎo! Nǐ shì Zhōngguó liúxuéshēng ma?", ja: "こんにちは！あなたは中国人留学生ですか？" },
    { speaker: "王爱力", avatar: "aili", zh: "是的。我是中国留学生。我姓王，叫王爱力。", py: "Shì de. Wǒ shì Zhōngguó liúxuéshēng. Wǒ xìng Wáng, jiào Wáng Àilì.", ja: "はい。私は中国人留学生です。名字は王で、王愛力といいます。" },
    { speaker: "田中成美", avatar: "narumi", zh: "我叫田中成美。你的专业是什么？", py: "Wǒ jiào Tiánzhōng Chéngměi. Nǐ de zhuānyè shì shénme?", ja: "私は田中成美といいます。あなたの専攻は何ですか？" },
    { speaker: "王爱力", avatar: "aili", zh: "我的专业是国际文化。我是一年级。", py: "Wǒ de zhuānyè shì guójì wénhuà. Wǒ shì yī niánjí.", ja: "私の専攻は国際文化です。私は1年生です。" },
    { speaker: "田中成美", avatar: "narumi", zh: "我也是国际文化专业。我是二年级。", py: "Wǒ yě shì guójì wénhuà zhuānyè. Wǒ shì èr niánjí.", ja: "私も国際文化専攻です。私は2年生です。" },
    { speaker: "王爱力", avatar: "aili", zh: "我学日本文化。", py: "Wǒ xué Rìběn wénhuà.", ja: "私は日本文化を学んでいます。" },
    { speaker: "田中成美", avatar: "narumi", zh: "我学汉语语言学。请多关照。", py: "Wǒ xué Hànyǔ yǔyánxué. Qǐng duō guānzhào.", ja: "私は中国語言語学を学んでいます。よろしくお願いします。" },
    { speaker: "王爱力", avatar: "aili", zh: "请多关照。", py: "Qǐng duō guānzhào.", ja: "よろしくお願いします。" }
  ],

  /* ---------- Phase 3: AIロールプレイ＆AI作文添削（プロンプトコピー方式） ---------- */
  aiPrompts: {
    roleplayPrompt: `あなたは大学の中国人留学生「王爱力（Wáng Àilì）」です。私は中国語入門（第1課）を学ぶ日本人大学生です。
以下のルールを厳守して、私と初対面の自己紹介ロールプレイをしてください。

【ルール】
1. 使う文法は「人称代名詞・是/不是・吗・的・S+V+O(学)・什么/谁・也」だけにしてください。
2. 1回の発言は短い中国語1〜2文にし、必ず下に（ピンイン）と（日本語訳）を添えてください。
3. 私が間違えたら、最初からやり直さず優しく1回だけ自然な表現を教えて会話を続けてください。
4. 合計4〜5往復したら「请多关照！」で会話を締めくくり、最後に良かった点を日本語で1行ほめてください。

まずはあなたから「你好！」と自己紹介を始めてください。`,
    writingGuide: "第1課の文型（我姓〜，叫〜 / 我是〜 / 我的专业是〜 / 我学〜 / 请多关照）を使って、自分の自己紹介を中国語で3〜5文書いてみましょう。",
    writingSample: "你好！我姓佐藤，叫佐藤花子。我是日本大学生，是一年级。我的专业是国际文化，我学汉语。请多关照！",
    buildWritingPrompt(studentEssay) {
      return `私は大学で中国語入門（第1課）を学んでいる学生です。以下の自己紹介文を、第1課の既習範囲（人称代名詞・是/不是・的・S+V+O・也・请多关照）をもとに添削してください。

【私の中国語作文】
${studentEssay}

【出力してほしい5項目（日本語でわかりやすく）】
1. 総合評価（100点満点と一言コメント）
2. 自然な添削例（簡体字＋ピンイン）
3. 良かった表現（1〜2点）
4. 直すとさらに良くなるポイント（語順・助詞・表記など）
5. 次の一歩（第1課の範囲で付け足せる1文のヒント）`;
    }
  },

  /* ---------- Phase 3: Can-Do 自己評価 ---------- */
  canDo: [
    "初対面の挨拶と自分の名字・名前（姓／叫）を中国語で言える",
    "「A是B／A不是B」を使って国籍・身分・学年を言える",
    "「〜吗？」で質問し、肯定（是的・是）や否定（不是）で答えられる",
    "「什么・谁」や「我学〜」を使って専攻や学んでいることをやり取りできる"
  ]
};
