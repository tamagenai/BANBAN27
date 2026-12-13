/**
 * 『バンバン！中国語』TODO型3フェーズ共通テンプレート — 第9課データ
 * 成人节快要到了（もうすぐ成人の日です）
 */
window.BANBAN_TODO_LESSONS = window.BANBAN_TODO_LESSONS || {};

window.BANBAN_TODO_LESSONS[9] = {
  meta: {
    num: 9,
    lessonLabel: "第9課",
    titleZh: "成人节快要到了",
    titlePy: "Chéngrén jié kuàiyào dào le",
    titleJa: "もうすぐ成人の日です",
    theme: "快要…了・打算・助動詞“要”・反復疑問文・“把”構文・離合動詞",
    cefr: "CEFR A1–A2（予定・準備・処置表現）",
    sceneImg: "assets/img/l9_scene.jpg",
    avatars: {
      narumi: "assets/img/narumi.jpg",
      aili: "assets/img/aili.jpg"
    }
  },

  vocab: [
    { zh: "新年好", py: "xīnnián hǎo", pos: "連語・語句", ja: "あけましておめでとう" },
    { zh: "成人节", py: "Chéngrén jié", pos: "名詞", ja: "成人の日" },
    { zh: "快要…了", py: "kuàiyào…le", pos: "連語・語句", ja: "もうすぐ〜する、まもなく〜だ" },
    { zh: "打算", py: "dǎsuàn", pos: "動詞", ja: "〜するつもりだ、予定する" },
    { zh: "参加", py: "cānjiā", pos: "動詞", ja: "参加する" },
    { zh: "仪式", py: "yíshì", pos: "名詞", ja: "式、式典" },
    { zh: "要", py: "yào", pos: "助動詞", ja: "〜したい、〜するつもり、〜ねばならない" },
    { zh: "穿", py: "chuān", pos: "動詞", ja: "着る、履く" },
    { zh: "和服", py: "héfú", pos: "名詞", ja: "和服、着物" },
    { zh: "把", py: "bǎ", pos: "介詞", ja: "〜を（処置文）" },
    { zh: "预订", py: "yùdìng", pos: "動詞", ja: "予約する" },
    { zh: "漂亮", py: "piàoliang", pos: "形容詞", ja: "きれいだ、美しい" },
    { zh: "拍照", py: "pāizhào", pos: "動詞", ja: "写真を撮る（離合動詞）" },
    { zh: "好的", py: "hǎo de", pos: "連語・語句", ja: "分かりました、承知しました" },
    { zh: "春假", py: "chūnjià", pos: "名詞", ja: "春休み" },
    { zh: "樱花", py: "yīnghuā", pos: "名詞", ja: "桜" },
    { zh: "兜风", py: "dōu fēng", pos: "動詞", ja: "ドライブする" },
    { zh: "预习", py: "yùxí", pos: "動詞", ja: "予習する" },
    { zh: "收拾", py: "shōushi", pos: "動詞", ja: "片付ける" },
    { zh: "散步", py: "sàn bù", pos: "動詞", ja: "散歩する（離合動詞：散散步）" }
  ],

  grammar: [
    {
      id: "l9_g1",
      num: "文法 1",
      title: "“快要…了”「もうすぐ〜する、まもなく〜になる」",
      summary: "差し迫った未来の変化を表します（快…了 / 要…了 も同義）。具体的な時間詞があるときは“就要…了”を使います。",
      examples: [
        { zh: "成人节快要到了。", py: "Chéngrén jié kuàiyào dào le.", ja: "もうすぐ成人の日です。" },
        { zh: "樱花快要开了。", py: "Yīnghuā kuàiyào kāi le.", ja: "もうすぐ桜が咲きます。" }
      ]
    },
    {
      id: "l9_g2",
      num: "文法 2",
      title: "“打算”「〜するつもりだ、〜する予定だ」",
      summary: "動詞の前に置いて今後の計画や予定を述べます。否定は“不打算〜”。",
      examples: [
        { zh: "你打算去参加仪式吗？", py: "Nǐ dǎsuàn qù cānjiā yíshì ma?", ja: "式典に参加するつもりですか？" },
        { zh: "暑假我打算去海边兜风。", py: "Shǔjià wǒ dǎsuàn qù hǎibiān dōufēng.", ja: "夏休みは海辺へドライブに行くつもりです。" }
      ]
    },
    {
      id: "l9_g3",
      num: "文法 3",
      title: "助動詞“要”（意思・予定・必要義務）",
      summary: "「〜するつもりだ」「〜しなければならない」を表します。否定で「〜するな」は“不要”、必要がないは“不用”。",
      examples: [
        { zh: "我当然要去了。", py: "Wǒ dāngrán yào qù le.", ja: "もちろん行くつもりです。" },
        { zh: "上课前要预习新课文。", py: "Shàngkè qián yào yùxí xīn kèwén.", ja: "授業前に新しい本文を予習しなければなりません。" }
      ]
    },
    {
      id: "l9_g4",
      num: "文法 4",
      title: "反復疑問文と確認の“是不是”",
      summary: "肯定と否定を並べて尋ねる疑問文です。“是不是〜”は「〜ですよね／〜するんですよね」と確認するニュアンス（文末に“吗”は不要）。",
      examples: [
        { zh: "仪式那天，你是不是穿和服？", py: "Yíshì nà tiān, nǐ shì bu shì chuān héfú?", ja: "式の日は着物を着るんですよね？" },
        { zh: "你去不去参加仪式？", py: "Nǐ qù bu qù cānjiā yíshì?", ja: "式典に参加しますか？" }
      ]
    },
    {
      id: "l9_g5",
      num: "文法 5",
      title: "“把”構文（主語＋把＋目的語＋動詞＋結果補語/了）",
      summary: "特定のモノに処置を加えて「どう変化させたか」を強調します。動詞の後ろには結果補語（好・干净など）や“了”などが必要です。",
      examples: [
        { zh: "我已经把和服预订好了。", py: "Wǒ yǐjīng bǎ héfú yùdìng hǎo le.", ja: "もう着物を予約し終えました。" },
        { zh: "我把房间收拾干净了。", py: "Wǒ bǎ fángjiān shōushi gānjìng le.", ja: "部屋をきれいに片付けました。" }
      ]
    },
    {
      id: "l9_g6",
      num: "文法 6",
      title: "離合動詞（拍照 → 拍了照 ／ 散步 → 散散步）",
      summary: "「動詞＋目的語」の構造を持つ2字語（拍照・散步・见面など）は、間に“了”や重ね型を挟んで使います（✕拍照了 → ○拍了照）。",
      examples: [
        { zh: "你拍了照后发给我，好吗？", py: "Nǐ pāi le zhào hòu fā gěi wǒ, hǎo ma?", ja: "写真を撮ったら私に送ってね。" },
        { zh: "我们在校园里散散步吧。", py: "Wǒmen zài xiàoyuán lǐ sànsan bù ba.", ja: "キャンパス内をちょっと散歩しましょう。" }
      ]
    }
  ],

  preQuiz: [
    { q: "「もうすぐ成人の日です」の正しい表現は？", choices: ["成人节快要到了。", "成人节快要到。", "快要成人节了。", "成人节已经到了。"], ans: 0, exp: "差し迫った未来は「快要＋動詞＋了」を使います。" },
    { q: "「〜するつもりだ（計画）」を表す動詞は？", choices: ["参加", "打算", "预订", "收拾"], ans: 1, exp: "打算 (dǎsuàn) は計画・予定を表します。" },
    { q: "「式の日は着物を着るんですよね？」の確認表現は？", choices: ["你是不是穿和服吗？", "你是不是穿和服？", "你穿和服是不是吗？", "你不是穿和服？"], ans: 1, exp: "反復疑問文“是不是”を使うときは文末に“吗”をつけません。" },
    { q: "「すでに着物を予約し終えた」の正しい“把”構文は？", choices: ["我已经把和服预订。", "我已经把和服预订好了。", "我已经预订把和服好了。", "我把已经和服预订好了。"], ans: 1, exp: "“把”構文は「副詞＋把＋目的語＋動詞＋結果補語＋了」の語順です。" },
    { q: "離合動詞“拍照”に“了”をつけるときの正しい形は？", choices: ["拍照了", "拍了照", "了拍照", "拍拍照"], ans: 1, exp: "離合動詞“拍照”は動詞“拍”と目的語“照”の間に“了”を挟みます。" },
    { q: "離合動詞“散步”の重ね型（「ちょっと散歩する」）は？", choices: ["散步散步", "散散步", "散步步", "散了散步"], ans: 1, exp: "動詞部分だけを重ねて“散散步 (sànsan bù)”にします。" },
    { q: "「部屋をきれいに片付けた」の正しい中国語は？", choices: ["我把房间收拾干净了。", "我收拾把房间干净了。", "我把干净收拾房间了。", "我房间把收拾了。"], ans: 0, exp: "把＋房间（目的語）＋收拾（動詞）＋干净（結果補語）＋了 の順です。" },
    { q: "「ドライブする」を表す語句は？", choices: ["预习", "兜风", "参加", "拍照"], ans: 1, exp: "兜风 (dōu fēng) はドライブする・風にあたるという意味です。" },
    { q: "「分かりました・承知しました」の丁寧な返事は？", choices: ["好的", "快要了", "当然不", "怎么了"], ans: 0, exp: "好的 (hǎo de) は相手の依頼を快く引き受ける定番表現です。" },
    { q: "「桜がもうすぐ咲きます」は中国語で？", choices: ["樱花快要开了。", "樱花打算开了。", "樱花把开了。", "樱花开了吗。"], ans: 0, exp: "自然の変化の差し迫りにも“快要…了”を使います。" }
  ],

  pictureCards: [
    { id: "b9_1", category: "greet", categoryLabel: "本文・挨拶", iconKey: "b9_newyear", zh: "新年好 / 新年快乐", py: "xīnnián hǎo / xīnnián kuàilè", ja: "あけましておめでとう", sentence: "成美，新年好啊！— 谢谢。新年快乐！" },
    { id: "b9_2", category: "kuaiyao", categoryLabel: "快要…了", iconKey: "b9_seijin", zh: "成人节快要到了", py: "Chéngrén jié kuàiyào dào le", ja: "もうすぐ成人の日です", sentence: "成人节快要到了，你打算去参加仪式吗？" },
    { id: "b9_3", category: "shibushi", categoryLabel: "反復疑問文", iconKey: "b9_kimono", zh: "你是不是穿和服？", py: "Nǐ shì bu shì chuān héfú?", ja: "着物を着るんですよね？", sentence: "仪式那天，你是不是穿和服？" },
    { id: "b9_4", category: "ba", categoryLabel: "把構文", iconKey: "b9_reserve", zh: "把和服预订好了", py: "bǎ héfú yùdìng hǎo le", ja: "着物を予約し終えた", sentence: "是的，我已经把和服预订好了。" },
    { id: "b9_5", category: "lihe", categoryLabel: "離合動詞", iconKey: "b9_photo", zh: "拍了照后发给我", py: "pāi le zhào hòu fā gěi wǒ", ja: "写真を撮ったら送ってね", sentence: "你拍了照后发给我，好吗？" },
    { id: "b9_6", category: "kuaiyao", categoryLabel: "快要…了", iconKey: "b9_sakura", zh: "樱花快要开了", py: "yīnghuā kuàiyào kāi le", ja: "もうすぐ桜が咲く", sentence: "春天来了，樱花快要开了。" },
    { id: "b9_7", category: "dasuan", categoryLabel: "打算", iconKey: "b9_drive", zh: "暑假打算去海边兜风", py: "shǔjià dǎsuàn qù hǎibiān dōufēng", ja: "夏休みは海辺へドライブ予定", sentence: "暑假我打算去海边兜风。" },
    { id: "b9_8", category: "dasuan", categoryLabel: "打算", iconKey: "b9_baito", zh: "周末打算去打工", py: "zhōumò dǎsuàn qù dǎgōng", ja: "週末はバイトに行くつもり", sentence: "这个周末我打算去打工。" },
    { id: "b9_9", category: "yao", categoryLabel: "助動詞“要”", iconKey: "b9_preview", zh: "要预习新课文", py: "yào yùxí xīn kèwén", ja: "新しい本文を予習しないと", sentence: "明天上课前要预习新课文。" },
    { id: "b9_10", category: "ba", categoryLabel: "把構文", iconKey: "b9_clean", zh: "把房间收拾干净了", py: "bǎ fángjiān shōushi gānjìng le", ja: "部屋をきれいに片付けた", sentence: "我已经把房间收拾干净了。" },
    { id: "b9_11", category: "ba", categoryLabel: "把構文", iconKey: "b9_bento", zh: "把便当带到学校吃", py: "bǎ biàndāng dài dào xuéxiào chī", ja: "お弁当を学校へ持って行く", sentence: "我把便当带到学校吃。" },
    { id: "b9_12", category: "lihe", categoryLabel: "離合動詞", iconKey: "b9_walk", zh: "在校园里散散步", py: "zài xiàoyuán lǐ sànsan bù", ja: "キャンパス内を散歩する", sentence: "晚饭后我们在校园里散散步吧。" }
  ],

  slots: {
    "ア": {
      label: "行事・季節",
      color: "slot-a",
      items: [
        { zh: "成人节", py: "Chéngrén jié", ja: "成人の日" },
        { zh: "春假", py: "chūnjià", ja: "春休み" },
        { zh: "暑假", py: "shǔjià", ja: "夏休み" },
        { zh: "新年", py: "xīnnián", ja: "新年" },
        { zh: "周末", py: "zhōumò", ja: "週末" }
      ]
    },
    "イ": {
      label: "予定の活動",
      color: "slot-b",
      items: [
        { zh: "参加仪式", py: "cānjiā yíshì", ja: "式典に参加する" },
        { zh: "去海边兜风", py: "qù hǎibiān dōufēng", ja: "海辺へドライブ" },
        { zh: "去打工", py: "qù dǎgōng", ja: "バイトに行く" },
        { zh: "去看樱花", py: "qù kàn yīnghuā", ja: "お花見に行く" },
        { zh: "预习新课文", py: "yùxí xīn kèwén", ja: "新本文を予習" }
      ]
    },
    "ウ": {
      label: "把の目的語",
      color: "slot-c",
      items: [
        { zh: "和服", py: "héfú", ja: "着物" },
        { zh: "房间", py: "fángjiān", ja: "部屋" },
        { zh: "便当", py: "biàndāng", ja: "お弁当" },
        { zh: "新课文", py: "xīn kèwén", ja: "新しい本文" },
        { zh: "机票", py: "jīpiào", ja: "航空券" }
      ]
    },
    "エ": {
      label: "処置結果",
      color: "slot-d",
      items: [
        { zh: "预订好了", py: "yùdìng hǎo le", ja: "予約し終えた" },
        { zh: "收拾干净了", py: "shōushi gānjìng le", ja: "きれいに片付けた" },
        { zh: "准备好了", py: "zhǔnbèi hǎo le", ja: "準備し終えた" },
        { zh: "预习完了", py: "yùxí wán le", ja: "予習し終えた" }
      ]
    },
    "オ": {
      label: "離合動詞",
      color: "slot-e",
      items: [
        { zh: "拍了照", py: "pāi le zhào", ja: "写真を撮った" },
        { zh: "散散步", py: "sànsan bù", ja: "ちょっと散歩する" },
        { zh: "见了面", py: "jiàn le miàn", ja: "会った" },
        { zh: "聊聊天儿", py: "liáoliao tiānr", ja: "少しおしゃべり" }
      ]
    }
  },
  drills: [
    { id: "l9_d1", group: "1) 快要…了 と 打算", label: "例1", a: "{ア}[快要]到了，你[打算]做什么？", b: "我[打算]{イ}。", jaHint: "アがもうすぐ、イをするつもり", defaults: { "ア": "成人节", "イ": "参加仪式" } },
    { id: "l9_d2", group: "1) 快要…了 と 打算", label: "例2", a: "你[是不是][要]{イ}？", b: "[是的]，我当然[要]{イ}。", jaHint: "はい、もちろんイするつもりです", defaults: { "イ": "参加仪式" } },
    { id: "l9_d3", group: "2) “把”構文の処置表現", label: "例3", a: "你[把]{ウ}准备好了吗？", b: "我已经[把]{ウ}{エ}。", jaHint: "もうウをエしました", defaults: { "ウ": "和服", "エ": "预订好了" } },
    { id: "l9_d4", group: "2) “把”構文の処置表現", label: "例4", a: "你的{ウ}怎么样了？", b: "我刚才[把]{ウ}{エ}。", jaHint: "さっきウをエしました", defaults: { "ウ": "房间", "エ": "收拾干净了" } },
    { id: "l9_d5", group: "3) 離合動詞の使い分け", label: "例5", a: "你{オ}后发给我，好吗？", b: "[好的]，没问题！", jaHint: "分かりました、問題ありません", defaults: { "オ": "拍了照" } },
    { id: "l9_d6", group: "3) 離合動詞の使い分け", label: "例6", a: "{ア}我们一起去{オ}吧！", b: "好啊，我也想{オ}。", jaHint: "いいね、私もオしたい", defaults: { "ア": "周末", "オ": "散散步" } }
  ],

  games: {
    situationTitle: "👘 ミッション：成人の日の準備を成功させよう！（全6問）",
    situationDesc: "王愛力さんとの新年のやり取りから成人の日の準備・写真共有までを中国語でクリアしよう！",
    situationSteps: [
      {
        scene: "① 年明けに王愛力さんから新年の挨拶が届きました。",
        partner: "王爱力：「成美，新年好啊！」",
        prompt: "「ありがとう。あけましておめでとう！」と返しましょう。",
        options: [
          { zh: "谢谢。新年快乐！", py: "Xièxie. Xīnnián kuàilè!", ok: true, fb: "完璧！自然な新年の返事です！" },
          { zh: "好的。没问题。", py: "Hǎo de. Méi wèntí.", ok: false, fb: "新年の挨拶には“新年快乐！”で返しましょう。" },
          { zh: "我打算新年好。", py: "Wǒ dǎsuàn xīnnián hǎo.", ok: false, fb: "“打算”は予定を言う動詞です。" }
        ]
      },
      {
        scene: "② 王愛力さんが成人の日の予定を聞いてきました。",
        partner: "王爱力：「成人节快要到了，你打算去参加仪式吗？」",
        prompt: "「もちろん行くつもりだよ。」と答えましょう。",
        options: [
          { zh: "我当然要去了。", py: "Wǒ dāngrán yào qù le.", ok: true, fb: "バッチリ！助動詞“要”で強い予定が伝わります！" },
          { zh: "我当然把去了。", py: "Wǒ dāngrán bǎ qù le.", ok: false, fb: "予定・意思は“把”ではなく助動詞“要”を使います。" },
          { zh: "我快要不去了。", py: "Wǒ kuàiyào bú qù le.", ok: false, fb: "行くつもりなので肯定の“要去”を使います。" }
        ]
      },
      {
        scene: "③ 式の日の服装について確認されました。",
        partner: "王爱力：「仪式那天，你是不是穿和服？」",
        prompt: "「はい、もう着物を予約し終えました。」と“把”構文で答えましょう。",
        options: [
          { zh: "是的，我已经把和服预订。", py: "Shì de, wǒ yǐjīng bǎ héfú yùdìng.", ok: false, fb: "おしい！“把”構文では動詞の後ろに結果補語“好了”が必要です。" },
          { zh: "是的，我已经把和服预订好了。", py: "Shì de, wǒ yǐjīng bǎ héfú yùdìng hǎo le.", ok: true, fb: "大正解！“把＋和服＋预订好了”の完璧な語順です！" },
          { zh: "是的，我已经预订把和服好了。", py: "Shì de, wǒ yǐjīng yùdìng bǎ héfú hǎo le.", ok: false, fb: "“把＋目的語”は必ず動詞の前に置きます。" }
        ]
      },
      {
        scene: "④ 離合動詞“拍照”を使って写真をお願いされました。",
        partner: "王爱力：「一定很漂亮吧！你拍了照后发给我，好吗？」",
        prompt: "「分かりました。問題ないよ。」と快く返事しましょう。",
        options: [
          { zh: "好的。没问题。", py: "Hǎo de. Méi wèntí.", ok: true, fb: "すばらしい！快諾の定番表現です！" },
          { zh: "不是。我不拍照。", py: "Bú shì. Wǒ bù pāizhào.", ok: false, fb: "せっかくのお願いなので快く引き受けましょう！" },
          { zh: "快要拍照了。", py: "Kuàiyào pāizhào le.", ok: false, fb: "返事には“好的。没问题。”が自然です。" }
        ]
      },
      {
        scene: "⑤ 出かける前に部屋の片付けが終わったことを報告します。",
        partner: "（部屋がピカピカになりました！）",
        prompt: "「もう部屋をきれいに片付けました。」を“把”構文で言おう！",
        options: [
          { zh: "我已经把房间收拾干净了。", py: "Wǒ yǐjīng bǎ fángjiān shōushi gānjìng le.", ok: true, fb: "完璧！把＋房间＋收拾干净了！" },
          { zh: "我已经房间把收拾了。", py: "Wǒ yǐjīng fángjiān bǎ shōushi le.", ok: false, fb: "“把”は目的語“房间”の前に置きます。" },
          { zh: "我打算收拾干净了。", py: "Wǒ dǎsuàn shōushi gānjìng le.", ok: false, fb: "すでに完了したので“已经把〜了”を使います。" }
        ]
      },
      {
        scene: "⑥ 式典のあと、キャンパスで散歩に誘いましょう！",
        partner: "（春のあたたかい夕方になりました）",
        prompt: "「キャンパス内をちょっと散歩しよう！」（離合動詞の重ね型）",
        options: [
          { zh: "我们在校园里散步散步吧。", py: "Wǒmen zài xiàoyuán lǐ sànbù sànbù ba.", ok: false, fb: "離合動詞“散步”は動詞部分だけを重ねて“散散步”にします！" },
          { zh: "我们在校园里散散步吧。", py: "Wǒmen zài xiàoyuán lǐ sànsan bù ba.", ok: true, fb: "ミッションクリア！離合動詞の重ね型“散散步”バッチリです🎉" },
          { zh: "我们把校园散步了。", py: "Wǒmen bǎ xiàoyuán sànbù le.", ok: false, fb: "場所には“在校园里”を使いましょう。" }
        ]
      }
    ],
    memoryCardIds: ["b9_1", "b9_2", "b9_4", "b9_5", "b9_6", "b9_10"]
  },

  dialogue: [
    { speaker: "王爱力", avatar: "aili", zh: "成美，新年好啊！", py: "Chéngměi, xīnnián hǎo a!", ja: "成美、あけましておめでとう！" },
    { speaker: "田中成美", avatar: "narumi", zh: "谢谢。新年快乐！", py: "Xièxie. Xīnnián kuàilè!", ja: "ありがとう。あけましておめでとう！" },
    { speaker: "王爱力", avatar: "aili", zh: "成人节快要到了，你打算去参加仪式吗？", py: "Chéngrén jié kuàiyào dào le, nǐ dǎsuàn qù cānjiā yíshì ma?", ja: "もうすぐ成人の日だけど、式典に参加するつもり？" },
    { speaker: "田中成美", avatar: "narumi", zh: "我当然要去了。", py: "Wǒ dāngrán yào qù le.", ja: "もちろん行くつもりだよ。" },
    { speaker: "王爱力", avatar: "aili", zh: "仪式那天，你是不是穿和服？", py: "Yíshì nà tiān, nǐ shì bu shì chuān héfú?", ja: "式の日は着物を着るんだよね？" },
    { speaker: "田中成美", avatar: "narumi", zh: "是的，我已经把和服预订好了。", py: "Shì de, wǒ yǐjīng bǎ héfú yùdìng hǎo le.", ja: "うん、もう着物を予約し終えたよ。" },
    { speaker: "王爱力", avatar: "aili", zh: "一定很漂亮吧！你拍了照后发给我，好吗？", py: "Yídìng hěn piàoliang ba! Nǐ pāi le zhào hòu fā gěi wǒ, hǎo ma?", ja: "きっととてもきれいだろうね！写真を撮ったら送ってね。" },
    { speaker: "田中成美", avatar: "narumi", zh: "好的。没问题。", py: "Hǎo de. Méi wèntí.", ja: "分かった。問題ないよ。" }
  ],

  aiPrompts: {
    roleplayPrompt: `あなたは大学の中国人留学生「王爱力」です。私は『バンバン！中国語』第9課を学ぶ日本人大学生です。
第9課の文法（快要…了・打算・要・是不是・把構文・離合動詞）を使って、休みやイベントの予定について4〜5往復のロールプレイをしてください。
1回の発言は中国語1〜2文＋（ピンイン）＋（日本語訳）にし、間違いがあれば優しく1回だけ直して会話を続けてください。まずは「新年好！」から始めてください。`,
    writingGuide: "「快要…了」「打算」「把〜好了」「離合動詞」のうち2つ以上を使って、次の休みやイベントの予定を3〜5文で書いてみましょう。",
    writingSample: "春假快要到了！我打算和朋友去海边兜风。我已经把车预订好了。拍了照后发给你，好吗？",
    buildWritingPrompt(studentEssay) {
      return `私は大学で中国語（第9課：快要…了・打算・要・是不是・把構文・離合動詞）を学んでいます。以下の作文を添削してください。

【私の中国語作文】
${studentEssay}

【出力してほしい5項目（日本語）】
1. 総合評価（100点満点と一言コメント）
2. 自然な添削例（簡体字＋ピンイン）
3. 良かった点
4. 修正ポイント（特に把構文・離合動詞・語順）
5. もう1文足すヒント`;
    }
  },

  canDo: [
    "「快要…了」を使って間近な行事や季節の変化を言える",
    "「打算」「要」で今後の予定や計画を尋ねたり答えたりできる",
    "「把＋目的語＋動詞＋結果補語＋了」で準備完了を伝えられる",
    "離合動詞（拍了照・散散步など）を正しく切り離して使える"
  ]
};
