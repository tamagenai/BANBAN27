/**
 * 『バンバン！中国語』第9課 教材データ（本文用PPT準拠）
 * 第9課：成人节快要到了（王爱力・田中成美）
 */
window.BANBAN_LESSONS = window.BANBAN_LESSONS || {};
window.BANBAN_LESSONS[9] = {
  meta: {
    lessonNum: 9,
    lessonLabel: "第 9 课",
    lessonPinyin: "Dì jiǔ kè",
    titleZh: "成人节快要到了",
    titlePy: "Chéngrén jié kuàiyào dào le",
    titleJa: "もうすぐ成人の日です",
    grammarTagsSummary: "快要…了・打算・助動詞“要”・反復疑問文・“把”構文・離合動詞",
    sceneImg: "assets/img/l9_scene.jpg",
    avatars: {
      narumi: "assets/img/narumi.jpg",
      aili: "assets/img/aili.jpg"
    }
  },

  dialogues: [
    {
      id: "d1",
      title: "本文会話",
      scene: "キャンパス：もうすぐ迎える成人の日と着物の準備について話し合う",
      audioTrack: "assets/audio/l9_media2.mp3",
      audioLabel: "本文音声（第9課）",
      roles: ["王爱力", "田中成美"],
      lines: [
        {
          id: "d1_1",
          speaker: "王爱力",
          zh: "成美，新年好啊！",
          py: "Chéngměi, xīnnián hǎo a!",
          ja: "成美さん、あけましておめでとうございます！",
          grammarRefs: []
        },
        {
          id: "d1_2",
          speaker: "田中成美",
          zh: "谢谢。新年快乐！",
          py: "Xièxie. Xīnnián kuàilè!",
          ja: "ありがとうございます、あけましておめでとうございます！",
          grammarRefs: []
        },
        {
          id: "d1_3",
          speaker: "王爱力",
          zh: "成人节快要到了，你打算去参加仪式吗？",
          py: "Chéngrén jié kuàiyào dào le, nǐ dǎsuàn qù cānjiā yíshì ma?",
          ja: "もうすぐ成人の日ですね、あなたは式に参加する予定ですか？",
          grammarRefs: ["g1", "g2"]
        },
        {
          id: "d1_4",
          speaker: "田中成美",
          zh: "我当然要去了。",
          py: "Wǒ dāngrán yào qù le.",
          ja: "もちろん参加するつもりです。",
          grammarRefs: ["g3"]
        },
        {
          id: "d1_5",
          speaker: "王爱力",
          zh: "仪式那天，你是不是穿和服？",
          py: "Yíshì nà tiān, nǐ shì bu shì chuān héfú?",
          ja: "式当日、あなたは着物を着るんですよね？",
          grammarRefs: ["g4"]
        },
        {
          id: "d1_6",
          speaker: "田中成美",
          zh: "是的，我已经把和服预订好了。",
          py: "Shì de, wǒ yǐjīng bǎ héfú yùdìng hǎo le.",
          ja: "そうです、私はすでに着物を予約しました。",
          grammarRefs: ["g5"]
        },
        {
          id: "d1_7",
          speaker: "王爱力",
          zh: "一定很漂亮吧！你拍了照后发给我，好吗？",
          py: "Yídìng hěn piàoliang ba! Nǐ pāi le zhào hòu fā gěi wǒ, hǎo ma?",
          ja: "きっととても綺麗なんでしょうね！写真を撮ったあとに私に送ってくれませんか？",
          grammarRefs: ["g6"]
        },
        {
          id: "d1_8",
          speaker: "田中成美",
          zh: "好的。没问题。",
          py: "Hǎo de. Méi wèntí.",
          ja: "分かりました。大丈夫ですよ。",
          grammarRefs: []
        }
      ]
    }
  ],

  grammarPoints: [
    {
      id: "g1",
      number: "1",
      shortTag: "快要…了（近い未来）",
      title: "1. “快要…了”「もうすぐ〜する、まもなく〜になる」",
      bunpoRef: "第9課 文法要点①",
      audioTrack: "assets/audio/l9_media3.mp3",
      audioLabel: "文法① 音声",
      summary: "副詞“快要”は文末の“了”と呼応して、「もうすぐ〜する、まもなく〜になる、〜しそうだ」という近い未来を表します。",
      formula: "主語 ＋ 快要 ＋ 動詞(句)／形容詞 ＋ 了",
      negation: "注意：具体的な時間詞（例：明天）がある場合は“快要”ではなく“就要…了”を使います。",
      dialogueLinks: [
        { lineId: "d1_3", label: "本文：成人节快要到了" }
      ],
      examples: [
        { zh: "成人节快要到了。", py: "Chéngrén jié kuàiyào dào le.", ja: "もうすぐ成人の日です。" },
        { zh: "日本的学校快要放春假了。", py: "Rìběn de xuéxiào kuàiyào fàng chūnjià le.", ja: "日本の学校はまもなく春休みに入ります。" },
        { zh: "樱花快要开了。", py: "Yīnghuā kuàiyào kāi le.", ja: "桜がもうすぐ咲きそうです。" }
      ],
      drill: {
        title: "【練習】近い未来の表現を声に出して確認しよう",
        items: [
          { zh: "考试快要结束了。", py: "Kǎoshì kuàiyào jiéshù le.", ja: "試験はもうすぐ終わります。", tip: "快要＋動詞＋了" },
          { zh: "夏天快要到了。", py: "Xiàtiān kuàiyào dào le.", ja: "もうすぐ夏になります。", tip: "季節の変化にもよく使う" }
        ]
      }
    },
    {
      id: "g2",
      number: "2",
      shortTag: "打算（〜するつもり）",
      title: "2. “打算”「〜するつもりだ、〜する予定だ」",
      bunpoRef: "第9課 文法要点②",
      audioTrack: "assets/audio/l9_media4.mp3",
      audioLabel: "文法② 音声",
      summary: "“打算”は動詞や動詞句を目的語にとり、「〜するつもりだ」という計画・予定を表します。否定は“不打算”。",
      formula: "主語 ＋ (不)打算 ＋ 動詞句",
      negation: "疑問文「週末どう過ごす予定？」：周末你打算怎么过？",
      dialogueLinks: [
        { lineId: "d1_3", label: "本文：你打算去参加仪式吗？" }
      ],
      examples: [
        { zh: "你打算去参加仪式吗？", py: "Nǐ dǎsuàn qù cānjiā yíshì ma?", ja: "あなたは式に参加する予定ですか？" },
        { zh: "我暑假打算去海边兜风。", py: "Wǒ shǔjià dǎsuàn qù hǎibiān dōu fēng.", ja: "私は夏休みに海へドライブしに行くつもりです。" },
        { zh: "周末你打算怎么过？", py: "Zhōumò nǐ dǎsuàn zěnme guò?", ja: "週末あなたはどのように過ごすつもりですか？" }
      ],
      drill: {
        title: "【疑問文に答えてみよう！】（PPT連動）",
        items: [
          { zh: "我打算去参加仪式。／我不打算去参加仪式。", py: "Wǒ dǎsuàn qù cānjiā yíshì. / Wǒ bù dǎsuàn qù cānjiā yíshì.", ja: "私は式に参加する予定です。／参加しない予定です。", tip: "否定は「不打算」" },
          { zh: "周末我打算去打工。／周末我打算在家学习。", py: "Zhōumò wǒ dǎsuàn qù dǎgōng. / Zhōumò wǒ dǎsuàn zài jiā xuéxí.", ja: "週末はアルバイトに行く予定です。／家で勉強する予定です。", tip: "自分の週末予定も言ってみよう！" }
        ]
      }
    },
    {
      id: "g3",
      number: "3",
      shortTag: "助動詞“要”",
      title: "3. 助動詞“要”（意思・必要義務・可能性）",
      bunpoRef: "第9課 文法要点③",
      audioTrack: "assets/audio/l9_media5.mp3",
      audioLabel: "文法③ 音声",
      summary: "助動詞“要”は使用範囲が広く、文脈によって(1)意思「〜したい、するつもり」、(2)必要・義務「〜しなければならない」、(3)可能性「〜しそうだ」の3つの意味を判断します。",
      formula: "(1) 意思：我当然要去了。 / 下课后，你要做什么？\n(2) 必要・義務：我要预习新课文。\n(3) 可能性：要下雨了。",
      negation: "ポイント：「〜したくない」は“不想”、「〜してはいけない（禁止）」は“不要”を使います。",
      dialogueLinks: [
        { lineId: "d1_4", label: "本文：我当然要去了。" }
      ],
      examples: [
        { zh: "我当然要去了。", py: "Wǒ dāngrán yào qù le.", ja: "私はもちろん参加するつもりです。" },
        { zh: "下课后，你要做什么？", py: "Xià kè hòu, nǐ yào zuò shénme?", ja: "授業が終わったら、あなたは何をするつもりですか？" },
        { zh: "我要预习新课文。", py: "Wǒ yào yùxí xīn kèwén.", ja: "私は新しい課の本文を予習しなければいけません。" }
      ],
      drill: {
        title: "【疑問文に答えてみよう！】下课后，你要做什么？",
        items: [
          { zh: "下课后，我要回家。", py: "Xià kè hòu, wǒ yào huí jiā.", ja: "授業が終わったら、私は家に帰るつもりです。", tip: "意思を表す“要”" },
          { zh: "下课后，我要去图书馆。", py: "Xià kè hòu, wǒ yào qù túshūguǎn.", ja: "授業が終わったら、私は図書館へ行くつもりです。", tip: "自分の予定に置き換えてみよう" }
        ]
      }
    },
    {
      id: "g4",
      number: "4",
      shortTag: "反復疑問文（是不是等）",
      title: "4. 反復疑問文（肯定＋否定）と確認の“是不是”",
      bunpoRef: "第9課 文法要点④",
      audioTrack: "assets/audio/l9_media6.mp3",
      audioLabel: "文法④ 音声",
      summary: "動詞や形容詞を「肯定＋否定」の順に並べて尋ねる疑問文です。文末に“吗”は不要！述語の前に“是不是”を置くと「〜なのですね？」と聞き手に確認を求められます。",
      formula: "・基本：主語 ＋ 動詞＋不＋動詞 ＋ (目的語)？\n・確認：主語 ＋ 是不是 ＋ 述語？（〜ですよね？）",
      negation: "注意：反復疑問文の文末には絶対に“吗”を付けません（× 吃不吃西瓜吗？）。",
      dialogueLinks: [
        { lineId: "d1_5", label: "本文：仪式那天，你是不是穿和服？" }
      ],
      examples: [
        { zh: "你是不是穿和服？", py: "Nǐ shì bu shì chuān héfú?", ja: "あなたは着物を着るんですよね？" },
        { zh: "你们吃不吃西瓜？", py: "Nǐmen chī bu chī xīguā?", ja: "あなたたちはスイカを食べますか？" },
        { zh: "你喜(欢)不喜欢看电视剧？", py: "Nǐ xǐ(huan) bu xǐhuan kàn diànshìjù?", ja: "あなたはドラマを見るのが好きですか？" }
      ],
      drill: {
        title: "【疑問文に答えてみよう！】肯定・否定の両方で言ってみよう",
        items: [
          { zh: "是的，我穿和服。／不是，我不穿和服。", py: "Shì de, wǒ chuān héfú. / Bú shì, wǒ bù chuān héfú.", ja: "そうです、着物を着ます。／いいえ、着ません。", tip: "是不是への受け答え" },
          { zh: "我们吃西瓜。／我们不吃西瓜。", py: "Wǒmen chī xīguā. / Wǒmen bù chī xīguā.", ja: "スイカを食べます。／食べません。", tip: "吃不吃への受け答え" },
          { zh: "我喜欢看电视剧。／我不喜欢看电视剧。", py: "Wǒ xǐhuan kàn diànshìjù. / Wǒ bù xǐhuan kàn diànshìjù.", ja: "ドラマを見るのが好きです。／好きではありません。", tip: "2音節動詞は AB不AB または A不AB（喜不喜欢）" }
        ]
      }
    },
    {
      id: "g5",
      number: "5",
      shortTag: "“把”構文（処置文）",
      title: "5. “把”構文：目的語を前に移す処置表現",
      bunpoRef: "第9課 文法要点⑤",
      audioTrack: "assets/audio/l9_media7.mp3",
      audioLabel: "文法⑤ 音声",
      summary: "介詞“把”を使い、処置・変化・移動の対象となる目的語を動詞の前に置きます。動詞の後ろには補語（好・干净・到〜）や“了”などが必要です。",
      formula: "主語 ＋ (副詞・否定・助動詞) ＋ 把 ＋ 物・人 ＋ 動詞 ＋ 補語など",
      negation: "語順の鉄則：否定副詞“不／没(有)”・助動詞“想／要”・副詞“已经”はすべて“把”の前に置きます！",
      dialogueLinks: [
        { lineId: "d1_6", label: "本文：我已经把和服预订好了。" }
      ],
      examples: [
        { zh: "我已经把和服预订好了。", py: "Wǒ yǐjīng bǎ héfú yùdìng hǎo le.", ja: "私はすでに着物を予約しました。" },
        { zh: "我把房间收拾干净了。", py: "Wǒ bǎ fángjiān shōushi gānjìng le.", ja: "私は部屋を綺麗に片付けました。" },
        { zh: "我想把便当带到学校吃。", py: "Wǒ xiǎng bǎ biàndāng dàidào xuéxiào chī.", ja: "私は弁当を学校まで持って行って食べたいです。" }
      ],
      drill: {
        title: "【把構文チェック】副詞・助動詞の位置に注目しよう",
        items: [
          { zh: "我已经把作业写完了。", py: "Wǒ yǐjīng bǎ zuòyè xiěwán le.", ja: "私はすでに宿題を書き終えました。", tip: "已经 は“把”の前！" },
          { zh: "我还没把房间收拾干净。", py: "Wǒ hái méi bǎ fángjiān shōushi gānjìng.", ja: "私はまだ部屋をきれいに片付けていません。", tip: "还没 は“把”の前！" }
        ]
      }
    },
    {
      id: "g6",
      number: "6",
      shortTag: "離合動詞（拍了照等）",
      title: "6. 離合動詞：「動詞＋目的語」を切り離して使う",
      bunpoRef: "第9課 文法要点⑥",
      audioTrack: "assets/audio/l9_media8.mp3",
      audioLabel: "文法⑥ 音声",
      summary: "拍照（写真を撮る）、散步（散歩する）、见面（会う）のように内部が「動詞＋目的語」構造の動詞は、“了”“过”や動作量（几次）を間に挟み、重ね型は動詞部分だけ重ねてAAB型にします。",
      formula: "・完了/経験/回数：拍了照 / 见过几次面 / 见过两次面\n・重ね型（AAB）：散散步（× 散步散步）",
      negation: "よくある間違い：× 拍照了 → ○ 拍了照 ／ × 见面她 → ○ 跟她见面",
      dialogueLinks: [
        { lineId: "d1_7", label: "本文：你拍了照后发给我，好吗？" }
      ],
      examples: [
        { zh: "你拍了照后发给我，好吗？——好的。没问题。", py: "Nǐ pāi le zhào hòu fā gěi wǒ, hǎo ma? — Hǎo de. Méi wèntí.", ja: "写真を撮ったあとに私に送ってくれませんか？——分かりました。大丈夫ですよ。" },
        { zh: "我们在校园里散散步吧。", py: "Wǒmen zài xiàoyuánli sànsan bù ba.", ja: "私達はキャンパスでちょっと散歩しましょう。" },
        { zh: "你跟她见过几次面？——我跟她见过两次面。", py: "Nǐ gēn tā jiànguo jǐ cì miàn? — Wǒ gēn tā jiànguo liǎng cì miàn.", ja: "あなたは彼女と何回会ったことがありますか？——2回会ったことがあります。" }
      ],
      drill: {
        title: "【離合動詞チェック】正しい位置に“了・过・重ね型”を入れよう",
        items: [
          { zh: "我昨天拍了很多照。", py: "Wǒ zuótiān pāi le hěn duō zhào.", ja: "私は昨日たくさん写真を撮りました。", tip: "拍＋了＋很多＋照" },
          { zh: "晚上我们去散散步吧。", py: "Wǎnshang wǒmen qù sànsan bù ba.", ja: "夜、ちょっと散歩に行きましょう。", tip: "散步の重ね型は AAB ＝ 散散步" }
        ]
      }
    }
  ],

  vocabAudioTracks: [
    { src: "assets/audio/l9_media1.mp3", label: "本文新出語句（1-14）" }
  ],

  vocab: [
    { id: 1, group: "main", zh: "新年好", py: "xīnnián hǎo", ja: "あけましておめでとう" },
    { id: 2, group: "main", zh: "成人节", py: "Chéngrén jié", ja: "成人の日" },
    { id: 3, group: "main", zh: "快要…了", py: "kuàiyào…le", ja: "もうすぐ〜する、まもなく〜だ" },
    { id: 4, group: "main", zh: "打算", py: "dǎsuàn", ja: "〜するつもりだ、予定する" },
    { id: 5, group: "main", zh: "参加", py: "cānjiā", ja: "参加する" },
    { id: 6, group: "main", zh: "仪式", py: "yíshì", ja: "式、式典" },
    { id: 7, group: "main", zh: "要", py: "yào", ja: "〜したい、〜するつもり、〜ねばならない" },
    { id: 8, group: "main", zh: "穿", py: "chuān", ja: "着る、履く" },
    { id: 9, group: "main", zh: "和服", py: "héfú", ja: "和服、着物" },
    { id: 10, group: "main", zh: "把", py: "bǎ", ja: "【介】〜を（処置文）" },
    { id: 11, group: "main", zh: "预订", py: "yùdìng", ja: "予約する" },
    { id: 12, group: "main", zh: "漂亮", py: "piàoliang", ja: "きれいだ、美しい" },
    { id: 13, group: "main", zh: "拍照", py: "pāizhào", ja: "写真を撮る（離合動詞）" },
    { id: 14, group: "main", zh: "好的", py: "hǎo de", ja: "分かりました、承知しました" },
    { id: 15, group: "extra", zh: "春假", py: "chūnjià", ja: "春休み" },
    { id: 16, group: "extra", zh: "樱花", py: "yīnghuā", ja: "桜" },
    { id: 17, group: "extra", zh: "兜风", py: "dōu fēng", ja: "ドライブする" },
    { id: 18, group: "extra", zh: "预习", py: "yùxí", ja: "予習する" },
    { id: 19, group: "extra", zh: "收拾", py: "shōushi", ja: "片付ける" },
    { id: 20, group: "extra", zh: "散步", py: "sàn bù", ja: "散歩する（離合動詞：散散步）" }
  ],

  /** バンバン特製：第9課 状況タスク型ミニゲーム（成人式チャット＆準備ミッション） */
  miniGame: {
    title: "🎮 ミッション：成人の日の準備を成功させよう！",
    subtitle: "中国人留学生の王爱力とチャットしながら、第9課の表現（快要…了・打算・要・是不是・把構文・離合動詞）を使って全6ミッションをクリアしよう！",
    partnerName: "王爱力（クラスメイト）",
    partnerAvatar: "assets/img/aili.jpg",
    stages: [
      {
        scene: "ミッション 1 / 6（新年の挨拶＆近い未来）",
        partnerMsg: "成美，新年好啊！もうすぐ成人の日だね！式に参加する予定？",
        prompt: "「もうすぐ成人の日だ」に合う正しい中国語表現を選ぼう：",
        choices: [
          { text: "成人节快要到了，我打算去参加仪式。", ok: true, fb: "完璧！「快要…了（もうすぐ〜）」と「打算（〜するつもり）」を正しく使えました！" },
          { text: "成人节快要到，我打算了去参加仪式。", ok: false, fb: "惜しい！“快要”は文末の“了”とセットで使います。また“打算”の後ろに“了”は不要です。" },
          { text: "成人节打算到了，我快要去参加仪式。", ok: false, fb: "“打算”と“快要”の意味が逆になっています。近い未来は“快要…了”！" }
        ]
      },
      {
        scene: "ミッション 2 / 6（反復疑問文の落とし穴）",
        partnerMsg: "式当日、着物を着るか確認したいな。反復疑問文で正しく聞いているのはどれ？",
        prompt: "「式当日、着物を着るんですよね？」として文法的に正しい文を選ぼう：",
        choices: [
          { text: "仪式那天，你是不是穿和服吗？", ok: false, fb: "注意！反復疑問文（是不是）の文末には“吗”を付けません！" },
          { text: "仪式那天，你是不是穿和服？", ok: true, fb: "大正解！「是不是」で聞き手に確認を求めるとき、文末の“吗”は不要です！" },
          { text: "仪式那天，你穿和服不穿吗？", ok: false, fb: "反復疑問文の語順は「穿不穿和服？」で、文末の“吗”も付けません。" }
        ]
      },
      {
        scene: "ミッション 3 / 6（“把”構文の語順パズル）",
        partnerMsg: "着物の予約はもう済んだ？「私はすでに着物を予約しました」と返事しよう！",
        prompt: "副詞“已经”と“把”の語順が正しい返事を選ぼう：",
        choices: [
          { text: "是的，我把已经和服预订好了。", ok: false, fb: "惜しい！副詞“已经”は必ず“把”の前に置きます。" },
          { text: "是的，我已经把和服预订好了。", ok: true, fb: "棒棒！（バンバン！）「主語＋已经＋把＋和服＋预订好了」の完璧な語順です！" },
          { text: "是的，我已经把和服预订。", ok: false, fb: "“把”構文の動詞の後ろには結果補語や“了”（预订好了）が必要です！" }
        ]
      },
      {
        scene: "ミッション 4 / 6（離合動詞“拍照”）",
        partnerMsg: "一定很漂亮吧！「写真を撮ったあと私に送ってくれませんか？」と言いたい！",
        prompt: "離合動詞“拍照”に“了”を正しく入れた文を選ぼう：",
        choices: [
          { text: "你拍了照后发给我，好吗？", ok: true, fb: "大正解！離合動詞「拍＋照」の間に“了”を入れて「拍了照」にします！" },
          { text: "你拍照了后发给我，好吗？", ok: false, fb: "“拍照”は離合動詞なので、“了”は後ろではなく間に入れて「拍了照」にします。" },
          { text: "你拍了拍了照发给我，好吗？", ok: false, fb: "重ね型と“了”が混ざっています。「拍了照」が自然です。" }
        ]
      },
      {
        scene: "ミッション 5 / 6（離合動詞“散步”と“见面”）",
        partnerMsg: "式の前にキャンパスでちょっと散歩しようよ！さらに「彼女と2回会った」も言えるかな？",
        prompt: "離合動詞の重ね型・回数の入れ方がどちらも正しい組み合わせを選ぼう：",
        choices: [
          { text: "散步散步 ／ 见面过两次她", ok: false, fb: "離合動詞の重ね型はAAB型（散散步）、相手は「跟她见过两次面」です！" },
          { text: "散散步 ／ 跟她见过两次面", ok: true, fb: "素晴らしい！AAB型「散散步」と「见过＋两次＋面」を完璧にマスターしました！" },
          { text: "散步一下 ／ 见了她面两次", ok: false, fb: "「跟她见过两次面」と間に回数を挟むのが離合動詞のルールです。" }
        ]
      },
      {
        scene: "ミッション 6 / 6（最終チェック：助動詞“要”の使い分け）",
        partnerMsg: "もうすぐ試験もあるね。「新しい課の本文を予習しなければいけません」を中国語で言おう！",
        prompt: "必要・義務を表す助動詞“要”を使った文を選ぼう：",
        choices: [
          { text: "我要预习新课文。", ok: true, fb: "ミッション完全クリア🎉 必要・義務の“要”をバッチリ使いこなせました！" },
          { text: "我快要预习新课文。", ok: false, fb: "“快要”は「もうすぐ〜しそうだ」で義務の意味にはなりません。" },
          { text: "我不要预习新课文。", ok: false, fb: "“不要”は禁止（〜するな）の意味になってしまいます。" }
        ]
      }
    ]
  },

  pictureCategories: [
    { value: "all", label: "すべて（12枚）" },
    { value: "seijin", label: "本文・成人の日（5枚）" },
    { value: "future", label: "快要…了・打算・要（4枚）" },
    { value: "grammar", label: "把構文・離合動詞（3枚）" }
  ],

  pictureCards: [
    { id: "b9_1", category: "seijin", categoryLabel: "本文・挨拶", zh: "新年好 / 新年快乐", py: "xīnnián hǎo / xīnnián kuàilè", ja: "あけましておめでとう", sentence: "成美，新年好啊！——谢谢。新年快乐！", iconKey: "b9_newyear" },
    { id: "b9_2", category: "seijin", categoryLabel: "快要…了", zh: "成人节快要到了", py: "Chéngrén jié kuàiyào dào le", ja: "もうすぐ成人の日です", sentence: "成人节快要到了，你打算去参加仪式吗？", iconKey: "b9_seijin" },
    { id: "b9_3", category: "seijin", categoryLabel: "反復疑問文", zh: "你是不是穿和服？", py: "nǐ shì bu shì chuān héfú?", ja: "あなたは着物を着るんですよね？", sentence: "仪式那天，你是不是穿和服？", iconKey: "b9_kimono" },
    { id: "b9_4", category: "seijin", categoryLabel: "把構文", zh: "把和服预订好了", py: "bǎ héfú yùdìng hǎo le", ja: "着物を予約しておいた", sentence: "是的，我已经把和服预订好了。", iconKey: "b9_reserve" },
    { id: "b9_5", category: "seijin", categoryLabel: "離合動詞", zh: "拍了照后发给我", py: "pāi le zhào hòu fā gěi wǒ", ja: "写真を撮ったあと私に送って", sentence: "你拍了照后发给我，好吗？", iconKey: "b9_photo" },
    { id: "b9_6", category: "future", categoryLabel: "快要…了", zh: "樱花快要开了", py: "yīnghuā kuàiyào kāi le", ja: "桜がもうすぐ咲きそうだ", sentence: "樱花快要开了。", iconKey: "b9_sakura" },
    { id: "b9_7", category: "future", categoryLabel: "打算", zh: "暑假打算去海边兜风", py: "shǔjià dǎsuàn qù hǎibiān dōu fēng", ja: "夏休みに海へドライブに行くつもり", sentence: "我暑假打算去海边兜风。", iconKey: "b9_drive" },
    { id: "b9_8", category: "future", categoryLabel: "打算", zh: "周末打算去打工", py: "zhōumò dǎsuàn qù dǎgōng", ja: "週末はアルバイトに行く予定", sentence: "周末我打算去打工。", iconKey: "b9_baito" },
    { id: "b9_9", category: "future", categoryLabel: "助動詞“要”", zh: "要预习新课文", py: "yào yùxí xīn kèwén", ja: "新しい課の本文を予習しなければ", sentence: "我要预习新课文。", iconKey: "b9_preview" },
    { id: "b9_10", category: "grammar", categoryLabel: "把構文", zh: "把房间收拾干净了", py: "bǎ fángjiān shōushi gānjìng le", ja: "部屋をきれいに片付けた", sentence: "我把房间收拾干净了。", iconKey: "b9_clean" },
    { id: "b9_11", category: "grammar", categoryLabel: "把構文", zh: "把便当带到学校吃", py: "bǎ biàndāng dàidào xuéxiào chī", ja: "弁当を学校へ持って行って食べる", sentence: "我想把便当带到学校吃。", iconKey: "b9_bento" },
    { id: "b9_12", category: "grammar", categoryLabel: "離合動詞", zh: "在校园里散散步", py: "zài xiàoyuánli sànsan bù", ja: "キャンパスでちょっと散歩する", sentence: "我们在校园里散散步吧。", iconKey: "b9_walk" }
  ],

  pairWork: [
    {
      id: "pw1",
      title: "ペアワーク①：週末・休みの予定インタビュー（打算・要・把）",
      subtitle: "隣の席の人と A役／B役に分かれ、4人の予定や済ませた準備を中国語で聞き合って表を完成させよう！",
      hints: [
        { zh: "周末你打算怎么过？", py: "Zhōumò nǐ dǎsuàn zěnme guò?", ja: "週末はどのように過ごす予定ですか？" },
        { zh: "下课后，他要做什么？", py: "Xià kè hòu, tā yào zuò shénme?", ja: "授業後、彼は何をするつもりですか？" },
        { zh: "她是不是穿和服？", py: "Tā shì bu shì chuān héfú?", ja: "彼女は着物を着るんですよね？" },
        { zh: "他已经把什么做好了？", py: "Tā yǐjīng bǎ shénme zuò hǎo le?", ja: "彼はすでに何を済ませましたか？" }
      ],
      columns: ["名前", "週末・休みの予定（打算）", "放課後の予定（要）", "済ませた準備・行動（把／離合動詞）"],
      rows: [
        {
          person: "田中成美",
          doing: { zh: "打算去参加成人仪式", py: "dǎsuàn qù cānjiā chéngrén yíshì", ja: "成人式に参加する予定", visibleTo: "A" },
          wearing: { zh: "要回家", py: "yào huí jiā", ja: "家に帰るつもり", visibleTo: "B" },
          club: { zh: "已经把和服预订好了", py: "yǐjīng bǎ héfú yùdìng hǎo le", ja: "すでに着物を予約した", visibleTo: "A" }
        },
        {
          person: "王爱力",
          doing: { zh: "暑假打算去海边兜风", py: "shǔjià dǎsuàn qù hǎibiān dōu fēng", ja: "夏休みに海へドライブ予定", visibleTo: "B" },
          wearing: { zh: "要去图书馆", py: "yào qù túshūguǎn", ja: "図書館へ行くつもり", visibleTo: "A" },
          club: { zh: "在校园里散散步", py: "zài xiàoyuánli sànsan bù", ja: "キャンパスでちょっと散歩", visibleTo: "B" }
        },
        {
          person: "小林",
          doing: { zh: "周末打算去打工", py: "zhōumò dǎsuàn qù dǎgōng", ja: "週末はアルバイト予定", visibleTo: "A" },
          wearing: { zh: "要预习新课文", py: "yào yùxí xīn kèwén", ja: "新課の本文を予習せねば", visibleTo: "B" },
          club: { zh: "把房间收拾干净了", py: "bǎ fángjiān shōushi gānjìng le", ja: "部屋をきれいに片付けた", visibleTo: "B" }
        },
        {
          person: "佐藤",
          doing: { zh: "周末打算在家学习", py: "zhōumò dǎsuàn zài jiā xuéxí", ja: "週末は家で勉強する予定", visibleTo: "B" },
          wearing: { zh: "想把便当带到学校吃", py: "xiǎng bǎ biàndāng dàidào xuéxiào chī", ja: "弁当を学校で食べたい", visibleTo: "A" },
          club: { zh: "跟她见过两次面", py: "gēn tā jiànguo liǎng cì miàn", ja: "彼女と2回会ったことがある", visibleTo: "A" }
        }
      ]
    },
    {
      id: "pw2",
      title: "ペアワーク②：留学生に日本の「成人の日」を紹介しよう！",
      subtitle: "中国人留学生（A役：王爱力）と日本の大学生（B役：成美）になりきって、成人式の予定と着物について会話しよう！",
      hints: [
        { zh: "成人节快要到了，你打算去参加仪式吗？", py: "Chéngrén jié kuàiyào dào le, nǐ dǎsuàn qù cānjiā yíshì ma?", ja: "もうすぐ成人の日ですね、式に参加しますか？" },
        { zh: "仪式那天，你是不是穿和服？", py: "Yíshì nà tiān, nǐ shì bu shì chuān héfú?", ja: "当日は着物を着るんですよね？" },
        { zh: "你拍了照后发给我，好吗？", py: "Nǐ pāi le zhào hòu fā gěi wǒ, hǎo ma?", ja: "写真を撮ったら送ってくれませんか？" }
      ],
      roleCards: {
        A: {
          roleName: "A役：王爱力（中国人留学生）",
          mission: "新年の挨拶から始め、日本の成人式について3つの質問を投げかけて、相手の予定をメモしましょう。",
          checklist: [
            "① 「新年好啊！」と挨拶し、成人式に参加する予定か聞く（快要到了 / 打算…吗？）",
            "② 当日、着物（またはスーツ）を着るか反復疑問文で確認する（是不是穿和服？）",
            "③ 「きっときれいだろうね！写真を撮ったら送ってくれる？」とお願いする（拍了照后发给我，好吗？）"
          ],
          secretInfo: "【追加質問チャレンジ】「週末どう過ごす予定？（周末你打算怎么过？）」も聞いてみよう！"
        },
        B: {
          roleName: "B役：田中成美（日本の大学生）",
          mission: "A役の質問に答え、準備の進捗（把構文）や当日の楽しみを伝えましょう。",
          checklist: [
            "① 「谢谢，新年快乐！」と返し、「もちろん行くつもり（我当然要去了）」と答える",
            "② すでに着物（またはスーツ）を予約済みだと答える（我已经把和服预订好了。）",
            "③ 写真のお願いに「好的，没问题！」と快諾する"
          ],
          secretInfo: "【オリジナルアレンジ】自分の本当の成人式（または週末の予定）に内容を言い換えてもOK！"
        }
      }
    }
  ],

  aiPrompts: {
    roleplay: `あなたは中国人留学生の友人（王爱力）です。私は『バンバン！中国語』を学ぶ日本の大学生です。
第9課『成人节快要到了』の復習として、成人の日や週末・春休みの予定について中国語でロールプレイ会話をしてください。

【ルール】
1. 1回の返答は1〜2文のやさしい中国語（簡体字＋ピンイン＋日本語訳）にしてください。
2. 次の第9課の文法を自然に引き出す質問をしてください：
   ・快要…了（もうすぐ〜）
   ・打算 / 助動詞“要”
   ・反復疑問文（是不是… / 吃不吃…）
   ・“把”構文（我已经把…预订好了）
   ・離合動詞（拍了照 / 散散步 / 见过几次面）
3. 私の返答のあとに、HSK・中国語検定を意識したやさしい日本語アドバイスを1行だけ添えてください。
4. 合計5往復したら、5技能（聞く・話す・読む・書く・訳す）の観点から良かった点と次の一歩をまとめてください。

では「新年好啊！もうすぐ成人の日（あるいは春休み）だね！どう過ごす予定？」から始めてください！`,
    defaultEssay: "成人节快要到了，我打算去参加仪式。我已经把和服预订好了。那天我拍了照后发给朋友。",
    essayGrammar: "・快要…了（近い未来）\n・打算 / 助動詞“要”\n・反復疑問文（是不是）\n・“把”構文（すでに〜しておいた）\n・離合動詞（拍了照 / 散散步）"
  },

  pinyinMap: {
    "成": "chéng", "美": "měi", "新": "xīn", "年": "nián", "好": "hǎo", "啊": "a", "谢": "xiè",
    "快": "kuài", "乐": "lè", "人": "rén", "节": "jié", "要": "yào", "到": "dào", "了": "le",
    "你": "nǐ", "打": "dǎ", "算": "suàn", "去": "qù", "参": "cān", "加": "jiā", "仪": "yí",
    "式": "shì", "吗": "ma", "我": "wǒ", "当": "dāng", "然": "rán", "那": "nà", "天": "tiān",
    "是": "shì", "不": "bù", "穿": "chuān", "和": "hé", "服": "fú", "的": "de", "已": "yǐ",
    "经": "jīng", "把": "bǎ", "预": "yù", "订": "dìng", "一": "yī", "定": "dìng", "很": "hěn",
    "漂": "piào", "亮": "liang", "吧": "ba", "拍": "pāi", "照": "zhào", "后": "hòu", "发": "fā",
    "给": "gěi", "没": "méi", "问": "wèn", "题": "tí", "樱": "yīng", "花": "huā", "开": "kāi",
    "周": "zhōu", "末": "mò", "怎": "zěn", "么": "me", "过": "guò", "工": "gōng", "房": "fáng",
    "间": "jiān", "收": "shōu", "拾": "shi", "干": "gān", "净": "jìng", "散": "sàn", "步": "bù"
  },

  canDoItems: [
    { id: "cd1", text: "「快要…了」を使って、もうすぐ来る行事や季節の変化を言える。" },
    { id: "cd2", text: "「打算」や助動詞「要」を使って、週末や放課後の予定・義務を伝えられる。" },
    { id: "cd3", text: "文末に“吗”を付けずに「是不是〜」「吃不吃〜」などの反復疑問文を作れる。" },
    { id: "cd4", text: "「把」構文（副詞は把の前！）と離合動詞（拍了照・散散步）を正しく使える。" }
  ]
};
