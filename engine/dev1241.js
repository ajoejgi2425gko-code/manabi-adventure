/* dev1241: integrate the 35 story missions without changing the five-question,
   grade, answer checking, study record, replay, reward or checkpoint contracts. */
const HMStory1241=(()=>{
 const specs={
 c3e1:{"title": "つるの 奥の 歌", "intro": "小鳥が 帰れないのは 花時計が 止まっているからだ。歌が 聞こえる つるを たどって、時計を 止めた ものを 探そう。", "math": "木の実", "steps": ["小道が 見えた", "つるが 少し 動いた", "同じ 歌が くり返し 聞こえる", "音の する 葉を めくった", "花時計の 針を 見つけた！"], "ending": "時計の 針を 止めた つるが、巣の ある 枝を 支えていた。つるを 切れば 巣が 落ちる。歌は いつも 途中で 止まる。アクアは フローラに 曲を たずねようと、聞こえた ところまで 楽譜に 写した。", "finish": "花時計の 針を 見つけた！", "icon": "✿"},
 c3e2:{"title": "小鳥の 巣を 守ろう", "intro": "フローラと 種を 集めて、巣を 支える 枝を 育てよう。", "math": "花の種", "steps": ["種が 土に もぐった", "芽が 出た", "葉が ひらいた", "枝が 巣に 届いた", "枝が 巣を 支えた！"], "ending": "新しい 枝が 巣を 支えた。でも、つるの 根元は まだ からからだ。フローラの 地図で、水の 通り道を 探そう。", "finish": "小鳥の 巣を 守れた！", "icon": "✿"},
 c3e3:{"title": "森の 子守歌", "intro": "小鳥の 声を たよりに、途切れた 子守歌を つなごう。", "math": "音の粒", "steps": ["小鳥が 鳴いた", "葉が 揺れた", "歌の 言葉が 読めた", "木の 奥で 音が 重なった", "子守歌が 森に 響いた！"], "ending": "大樹の 枝から、同じ 歌が 返ってきたよ。", "finish": "子守歌が 森に 響いた！", "icon": "✿"},
 c3e4:{"title": "大樹の 根に 水を", "intro": "仲間と 根の 先まで 水を 分けよう。", "math": "水のしずく", "steps": ["土が しめった", "根が 水を 吸った", "幹の 印が 読めた", "枝に 芽が ついた", "大樹に 若葉が 広がった！"], "ending": "大樹の 高い ところから、別の ひなの 声が する。風が 吹くたび、巣が 傾く。巣を 支える 枝に、深い ひびが 入っていた。", "finish": "大樹に 若葉が 広がった！", "icon": "✿"},
 c3e5:{"title": "月を 指す 花冠", "intro": "大きすぎた 花冠が ミティの 目まで ずり落ちた。「あれ？　花びらの すきまから、青い 道が 見えるよ！」月に かざしてみよう。", "math": "光の粒", "steps": ["花冠が 光った", "花びらに 影が 差した", "月の 印が 読めた", "細い 光が 伸びた", "月の 門の 方角が わかった！"], "ending": "リボンと フレアが 花冠を 半分ずつ 支えると、青い 道の 先に 月の 門が 見えた。手前の 小屋から、煙が 細く 上がっている。", "finish": "月の 門の 方角が わかった！", "icon": "✿"},
 c4e1:{"title": "夢から 帰る 目印", "intro": "門の 外では 朝の 鐘。けれど 一歩 入ると、星が いっぱいの 夜だった。ルルと 一緒に 戻れるように、月の かけらを 並べよう。", "math": "月のかけら", "steps": ["門の 内側に 一つ 置いた", "振り向くと 道が 二つに 分かれた", "帰り道の 印が 読めた", "道が 動いても 印は 動かない", "帰り道に 光が 並んだ！"], "ending": "ちりん。道が 入れかわった。もう 一度、ちりん。リボンは 目を 閉じた。音は ずっと 同じ 方からだ。", "finish": "帰り道に 光が 並んだ！", "icon": "☾"},
 c4e2:{"title": "鈴を 追う 月明かり", "intro": "ルーナが 手紙に 描いたのは、ルルの 鈴。月の かけらを つないで、音の する 方へ 光を 送ろう。", "math": "月のかけら", "steps": ["鈴が 鳴った", "月が 雲から 出た", "手紙の 文字が 読めた", "道が 銀色に 光った", "鈴の 音が する 方が わかった！"], "ending": "風が 吹くたび、花の かげで ちりん。すぐ そばで「ルーナ！」と 声が した。鈴の 音とは ちがう 方からだ。", "finish": "鈴の 音が する 方が わかった！", "icon": "☾"},
 c4e3:{"title": "夢の お城の 輪郭", "intro": "ルルは 見つかった 鈴を 両手で そっと 包んだ。今度は 泣き声が はっきり 聞こえる。門の 絵と 同じ お城だ。泣いているのは どこに いるんだろう。", "math": "銀の光", "steps": ["塔が 見えた", "窓が 光った", "門の 印が 読めた", "階段が 浮かんだ", "古い お城が 姿を 見せた！"], "ending": "窓ぎわの 椅子に 黒い バラ。ロゼリアと 同じ 印だ。ルーナが 近づくと、女の子が 慌てて 椅子の 背を つかんだ。指先から 床まで、白い 霜が 走った。「わたしは ノクターンの ネージュ。お願い、まだ 朝に しないで。……その 椅子、片づけないで」", "finish": "古い お城が 姿を 見せた！", "icon": "☾"},
 c4e4:{"title": "朝を 迎える 窓", "intro": "ネージュが 開けた 門の 向こうに、白く 凍った 窓が あった。約束の 朝を ふたりで 見られるように、ルーナと 氷を とかそう。", "math": "光の粒", "steps": ["窓が 温まった", "氷が しずくに なった", "ルーナが 曇った ガラスに「また 明日」と 書いた", "ネージュが その 下に、小さく「うん」と 書いた。", "窓の 氷が とけた！"], "ending": "氷が とけた 窓の 外は、まだ 星の 空。ルーナは ネージュと 朝を 迎える 場所を 探した。", "finish": "窓の 氷が とけた！", "icon": "☾"},
 c4e5:{"title": "港からの 手紙", "intro": "手紙の すみに、船から 最後に 見えた 星の 並びが 描いてある。ルーナが 夢で 見た 地図に 重ねたら、船の 場所が わかるかも。", "math": "星の光", "steps": ["手紙が 開いた", "波が 見えた", "港の 名前が 読めた", "帆が 見えた", "帰れない 船を 見つけた！"], "ending": "船の 場所は わかった。でも、港へ 続く 線は 途中で 切れている。手紙の 差出人は ノア。地図を 持って 港へ 急ごう。", "finish": "帰れない 船を 見つけた！", "icon": "☾"},
 c5e1:{"title": "星を 結ぶ 航路", "intro": "岸で 小さな 子が 海を 見つめていた。「お父さんの 船、あの 岩に ぶつからない？」古い 海図に その 岩は ない。今の 星を 頼りに、安全な 道を 引こう。", "math": "星の光", "steps": ["北の 星が 光った", "港が 見えた", "海図の 印が 読めた", "岩を よけて 線を 引いた", "海図に 航路が 浮かんだ！"], "ending": "岩を よけた 線の 下に、かすれた 線が もう 一本。ステラが 指で たどると、両端に お城の 印が あった。", "finish": "海図に 航路が 浮かんだ！", "icon": "✧"},
 c5e2:{"title": "灯台へ 光を", "intro": "ステラが 見つけた 四つの 印を、灯台の 鏡に 映そう。船から 見えるように、光を 岩の 外側へ 向けるんだ。", "math": "星の光", "steps": ["階段が 光った", "鏡が 動いた", "四つの 印が 重なった", "レンズが 星の 方を 向いた", "灯台の レンズに 光が 集まった！"], "ending": "細い 光が 岩の 手前で 途切れた。船からは まだ 見えない。ステラと 一緒に、もう 少し 先まで 光を 伸ばそう。", "finish": "灯台の レンズに 光が 集まった！", "icon": "✧"},
 c5e3:{"title": "波に 混じる 歌", "intro": "船が 次々に 港へ 入ってくる。でも 岩場の 灯りは まだ 消えない。「星の 光で」と 歌う 声に 合わせて 明るくなる。声は どこから？", "math": "音の粒", "steps": ["波が 静まった", "高い 音が 聞こえた", "歌の 言葉が 読めた", "同じ 歌が 二度 聞こえた", "灯台の 上からも 歌が 聞こえる！"], "ending": "海からも 灯台からも 同じ 声が する。歌っているのは 一人？　二人？", "finish": "灯台の 上からも 歌が 聞こえる！", "icon": "✧"},
 c5e4:{"title": "夜の お城へ 届く 歌", "intro": "岩場の 灯りが 消えた。ステラが 本物の 灯台から 船に 合図を 送る。今度は 港の 星を 動かさずに、歌声だけを 海の 向こうへ 届けよう。", "math": "星の光", "steps": ["沖の 船が 合図を 返した", "船が 岩を よけた", "花びらに 歌の 続きが 浮かんだ", "歌声が 波を 越えた", "夜の 岸に 歌が 届いた！"], "ending": "五枚の 花びらが 夜の 岸を 指した。そのとき、港で 歓声が 上がった。岩の 向こうに、最後の 船の 帆が 見えた。", "finish": "夜の 岸に 歌が 届いた！", "icon": "✧"},
 c5e5:{"title": "黒い バラの 故郷", "intro": "二度目の 光は 来ない。リボンは 五枚の 花びらを もう一度 地図に 並べた。騎士が ひとりで 行こうと している 先を 確かめよう。", "math": "光の粒", "steps": ["花びらに 星形の ランタンが 映った。ヴィオラが ふっと 笑った。", "「昔、ネージュと ロゼリアと、三人で あれを 窓に 飾ったの」", "「わたしが 三つ 数えたら 持ち上げるのに、いつも 二つで 笑っちゃって」", "「あの 窓、まだ あるよ！」リボンが 地図の 上の 塔を 指した。", "夜の お城の 場所が わかった！"], "ending": "「わたしの 話、まだ 終わってないよ」リボンは 地図を 握り、門の 前で 待った。やがて、向こうを 向いていた 騎士が ふり返った。", "finish": "夜の お城の 場所が わかった！", "icon": "✧"},
 c6e1:{"title": "騎士の 守る 門", "intro": "門には 二つの 鍵穴が ある。リボンと セレナイトの 光を 一つずつ 届けよう。", "math": "月の光", "steps": ["門の 文字が 読めた", "リボンの 光が 左の 鍵穴に 届いた", "セレナイトの 光が 右の 鍵穴に 届いた", "二人の 光が 重なり、鍵が 回った", "影の お城への 門が 開いた！"], "ending": "「リボン。エクリプスは、ぼくの 母なんだ」セレナイトの 手が 止まった。「……どうして 黙ってたの。今度は ちゃんと 聞かせてね」リボンから 手を つないだ。二人は 同時に 門を くぐった。", "finish": "影の お城への 門が 開いた！", "icon": "❀"},
 c6e2:{"title": "届かなかった 声", "intro": "あの夜、船や ルルに 起きた ことを、光の 絵に して 女王に 見せよう。", "math": "光の粒", "steps": ["波が 映った", "船の 帆が 見えた", "手紙の 文字が 読めた", "鈴の 音が した", "遠い 場所の 声が 届いた！"], "ending": "お城の 窓に 灯りが 一つ ともるたび、港の 灯りが 一つずつ 消えていく。女王は 自分の 手で 窓を 閉めた。けれど 港は 暗いままだ。", "finish": "遠い 場所の 声が 届いた！", "icon": "❀"},
 c6e3:{"title": "バラを 守る 手", "intro": "「母さん、手を 貸して。ぼくも 支えるよ」ふたりが 根を 押さえる 間に、水で ほどこう。切ると 光の 帰り道も なくなる。", "math": "水のしずく", "steps": ["根の 奥で 黒い とげが 光った。柱の 陰から、ロゼリアが 出てきた。", "「触らないで！」ネージュが 立ちはだかった。「また 光を 奪うの？」", "ロゼリアは 手袋を 外した。「この とげを 刺したのは わたしよ。……抜き方も 知ってる」", "「今度は 三つまで 数えるわよ。いち、に……さん！」ヴィオラの 声に 合わせ、ネージュが 根を 支え、ロゼリアが とげを 抜いた。", "バラの 根まで 道が 通った！"], "ending": "アクアが 水を 一滴 落とすと、根が ほどけた。女王の 手のひらで、閉じていた 花びらが 一枚 開いた。", "finish": "バラの 根まで 道が 通った！", "icon": "❀"},
 c6e4:{"title": "帰っていく 光", "intro": "女王が 送り出した 光を、船を 待つ 人たちの 窓まで 届けよう。", "math": "光の粒", "steps": ["港の 塔に 光が ともった。ロゼリアは 地図から 目を そらした。", "「見て。あの 階段、まだ 暗いよ」ネージュが 地図を 引き寄せた。", "「……あそこ、わたしが 消した 灯りだわ」ロゼリアは 階段まで 指で 道を たどった。", "一段ずつ 灯りが ともる。ヴィオラの 歌に 合わせて、小さな 靴が 階段を 駆け下りた。", "王国に 明かりが 戻った！"], "ending": "港の 窓に 灯りが 戻った。階段の 下で、子どもが 船を 待つ 家族に 飛びついた。セレナイトが 母の 手に 自分の 手を 重ね、窓から 二度、光を 送る。沖の 船も 二度。女王が 待ち続けた 返事だった。", "finish": "王国に 明かりが 戻った！", "icon": "❀"},
 c6e5:{"title": "ふたつの お城の 記録", "intro": "欠けた 地図を 合わせて、昔の 道を 探そう。", "math": "地図のかけら", "steps": ["紙の 端が 合った", "川が つながった", "お城の 印が 読めた", "古い 道が 見えた", "地図に 二つの お城が 並んだ！"], "ending": "二つの 道は、同じ 白い ところで ぷつりと 切れていた。あの夜、ここで 何が あったのか、クリスタル女王と エクリプスに 聞いてみよう。", "finish": "地図に 二つの お城が 並んだ！", "icon": "❀"},
 c7e1:{"title": "地図の 暗い 場所", "intro": "あの夜、妹の エクリプスは 災いを 夜の 城に 封じ、王国を 救った。姉の クリスタル女王が 道を 閉じたのは、災いを 外へ 出さないためだった。六つの 石で 地図を 照らそう。", "math": "光の粒", "steps": ["森が 見えた", "海が 光った", "門の 名前が 読めた", "二つの 道が 見えた", "地図の 中央に バラの 影が 浮いた！"], "ending": "「この ひび、星の道の 門で 見たよ！」リボンが 指で なぞる。「百年前の あの夜、七つ目の 石は 砕けたのです」女王が 答えた。ミティが 地図に 耳を 当てた。「ねえ、あの 歌が 聞こえない？」", "finish": "地図の 中央に バラの 影が 浮いた！", "icon": "✦"},
 c7e2:{"title": "光を 分ける 道", "intro": "黒い バラの 花びらに、泉と ランタンの 光が 映った。朝と 夜、どちらの 岸にも 同じだけ 光を 届けよう。", "math": "光の粒", "steps": ["朝の 岸が 光った", "夜の 岸が 光った", "道の 印が 読めた", "両方の 門が 動いた", "二つの 門に 光が 届いた！"], "ending": "両方の 門が 動いた とたん、黒い 根が 石の ひびを 押し広げた。門の 向こうから、懐かしい 歌が 聞こえる。その 歌を さえぎって、低い 声が 響いた。「ようやく 出られる。百年も 待ったぞ」エクリプスが 青ざめた。「あのとき 私が 封じた 災いの 声よ！」", "finish": "二つの 門に 光が 届いた！", "icon": "✦"},
 c7e3:{"title": "虹を 渡る 歌", "intro": "黒い 影が 虹の 橋を 引き裂こうと している。二つの 城から 同時に 歌を 響かせて、影を 押し返そう。", "math": "音の粒", "steps": ["アクアの 水が 影の 手を はじいた。フレアの 炎が 橋を 照らす。", "フローラの つるが 橋の 裂け目を つないだ。", "ルーナと ステラが 照らした 歌詞を、リボンが 歌い始めた。", "影が 歌を かき消した。闇の 中で 月の 光が 二回。リボンも 二回、光を 返した。", "虹の 向こうから 歌が 返ってきた！"], "ending": "エクリプスが 開いた 夜の 門から、歌が 返ってきた。二つの お城の 声が 重なると、門を こじ開けていた 影が ほどけた。黒い 根が 抜け、橋を つないだ つるが 石の ひびを ふさいだ。虹の 真ん中に 小さな 光が 生まれた。", "finish": "虹の 向こうから 歌が 返ってきた！", "icon": "✦"},
 c7e4:{"title": "七色の 約束を 記そう", "intro": "百年前に 砕けた 七つ目の 石。みんなの 声が もう一度 結晶に なった。新しい 七つ目の 石に、仲間との 約束を 刻もう。", "math": "虹の光", "steps": ["姉が 石に 指を 当てた。「こわくて 門を 開けられない 日も……」", "「わたしが たたいたら？」妹が 姉の 手に 指を 重ねた。", "「必ず 返事を するわ。こわい って、あなたに 話す」", "二人の 指の 下に、約束の 言葉が 浮かんだ。", "七色の 石に 約束が 残った！"], "ending": "虹の 橋の 向こうに、見覚えの ある 窓が 見えた。ミティが ハンカチを たたむ 間に、リボンは 楽譜を かばんに しまった。セレナイトに さよならを 言うのは、もう 少し あとで いい。", "finish": "七色の 石に 約束が 残った！", "icon": "✦"},
 c7e5:{"title": "窓辺に 帰る 星", "intro": "ミティが ハンカチに 縫った ふたつの 星。夜の お城からも 見えるように、冒険の 思い出を こめて 窓辺に 飾ろう。", "math": "星の光", "steps": ["リボンが ハンカチを 広げると、すみっこに 小さな 結び目が あった。", "一つ目の 星は、少し いびつだ。何度も 縫い直した あとが ある。", "二つ目の 星は、最初の 星に ぴったり 寄りそっていた。", "リボンは 二つの 星を 隠さないように、白い 布の 端を 窓に 留めた。", "窓辺に 思い出の 星が ともった！"], "ending": "窓の 星が ふたつ 光った。遠くの お城の 窓でも、返事の ように 光が またたいた。翌朝、昼の 門を 姉が 三回 たたいた。すぐに、三回の 返事。門を 開けると、妹が 朝食の かごを 提げて 迎えに 来ていた。二人で 招待状に 今日の 日付を 書いた。", "finish": "窓辺に 思い出の 星が ともった！", "icon": "✦"},

 c2e5:{"title": "小鳥の 道しるべ", "intro": "リボンの 靴の つま先に、小鳥が ちょこんと とまった。さっき 騎士に 踏まれた 方だ。小鳥の 手紙を 広げて、森への 道を 探そう。", "math": "星の光", "icon": "✿", "steps": ["手紙に 星が 浮かんだ。", "木々の 影が 見えた。", "森の 名前が 読めた。", "小鳥が 道を 指した。", "花時計への 地図が できた！"], "finish": "花時計への 地図が できた！", "ending": "地図の 上で、小鳥は 羽に くちばしを うずめた。今夜は ここで おやすみ。朝に なったら、一緒に 巣へ 帰ろうね。"},
 c2e4:{"title": "みんなの 灯り", "intro": "火の 精が 選んだのは、子どもたちが のぞいている 窓だった。そこから 舞踏会の 入口まで、フレアと 灯りを つなごう。", "math": "灯り", "icon": "✧", "steps": ["窓に 小さな 火が ともった。", "小道に 火が ともった。", "案内の 文字が 読めた。", "子どもたちが 手を つないだ。", "舞踏会の 入り口が 輝いた！"], "finish": "舞踏会の 入り口が 輝いた！", "ending": "最後の 一人が 広間に 入ると、ワルツが 聞こえた。「待って、わたし、まだ 着替えてない！」リボンは フレアの 手を 引いた。"},
 c2e3:{"title":"黒い バラの 手がかり","intro":"女王さまに 見せる 前に、泉と ランタンに 残った 花びらを 見くらべよう。","math":"光の粒","icon":"✿","steps":["泉の 花びらを 広げた。","ランタンの 花びらを となりに 置いた。","どちらも 先が とがっている。","裏には 同じ 銀色の すじが ある。","二枚を ハンカチに 包んだ。"],"finish":"手がかりを 守った！","ending":"お城に 向かう 階段は まだ 暗い。フレアが 火の 精の そばに しゃがんだ。"},
 c2e2:{"title": "火の 精の 逃げ道", "intro": "庭の 茂みに 赤い 火が 見えた。フレアが 指先に ともすのは、明かり番の 仕事で 火の精に 教わった 小さな 種火。いつもの 合図で 出口まで 案内しよう。", "math": "光の粒", "icon": "✦", "steps": ["種火を 一度 ゆらすと、茂みの 火も 一度 ゆれた。", "曲がり角まで ついてきた。", "出口の 文字が 読めた。", "小さな 火が 動いた。", "出口まで 光が つながった！"], "finish": "出口まで 光が つながった！", "ending": "出口まで あと 一歩。黒い 影が ぱちんと 扉を 閉めた。中から、小さな こぶしで ガラスを たたく 音が した。"},
 c2e1:{"title": "声の する 場所", "intro": "子どもたちは みんな お城に 入った。なのに、まだ 泣き声が する。フレアと 声の する 方へ 進もう。", "math": "火の粉", "icon": "✧", "steps": ["石だたみが 見えた。", "階段の 先で 声が した。", "広場の 印が 読めた。", "庭へ 続く 階段で、ガラスが 鳴った。", "声は ランタンの 中からだ！"], "finish": "声は ランタンの 中からだ！", "ending": "風が 吹いた。取っ手の 外れた ランタンが 階段を ころころと 転がり、庭の 暗がりに 消えた。"},
 c1e5:{"title": "赤い 手紙の ひみつ", "intro": "手紙の 黒い バラに 光を 当てて、消えかけた 案内を 読もう。", "math": "光の粒", "icon": "✉", "steps": ["封の バラが 光った。", "金色の 線が 浮かんだ。", "お城の 名前が 読めた。", "広場の 絵が 見えた。", "舞踏会への 道が わかった！"], "finish": "舞踏会への 道が わかった！", "ending": "ふたりは 招待状の 地図を 頼りに、お城の 広場へ 走った。ランタンが 一つ 消えて、封の 黒い バラの 花びらが 一枚、金色に 染まった。もう 一つ 消えると、二枚目も。"},
 c1e4:{"title": "水の 光を 庭へ", "intro": "最後の 分かれ道だ。右は 石の 壁で 行き止まり。左の 水路に 光を 送って、噴水まで 水を 通そう。", "math": "水のしずく", "icon": "◆", "steps": ["左の 水路が 光った。", "曲がり角を 水が 回った。", "石の 下から 庭の 印が 見えた。", "庭の 水路に 届いた。", "噴水に 水が 戻った！"], "finish": "噴水に 水が 戻った！", "ending": "噴水が 戻った！　リボンの ノートには、行き止まりの 線が いっぱい。「明日の 放課後、魔法学校で 水路の 読み方を 教えてくれる？」「うん。じゃあ、わたしが 先生ね！」", "next": "assets/royal-garden.webp"},
 c1e1:{title:'王国への 星の道',intro:'ミティは クリスタリア王国の 女王に 仕える 見習い妖精。窓の 外には 王国へ 続く 星の道。消えかけた 足場を 五つ、手の 光で つなごう。',math:'星の光',icon:'✧',steps:['星に 昨日の 朝の 王国が 映った。水の 精霊が 川の 水で 水車を 回している。','水車小屋の パン屋さんだ。毎朝、ミティは ここの 焼きたてを 買いに 走るんだって。','門には 七つの 石の 絵。ひとつだけ ひびが 入っている。','六つの 石の 絵に 光が ともった。七つ目は 砕けた かけらの ままだ。','王国への 門が 開いた！'],finish:'王国への 門が 開いた！',ending:'ミティが ハンカチの 端を ぎゅっと 握った。リボンも 反対の 端を つかんだ。ふたりで 一歩、門の 向こうへ。',next:'assets/bg-castle-night.webp'},
 c1e2:{title:'庭に 花の光を 届けよう',intro:'池は からっぽ。なのに、黒い バラの そばだけ 花が 咲いている。花びらの 光を となりの つぼみに 分けてみよう。',math:'花の光',icon:'✿',steps:['小さな 花に 光が 届いた。','葉が 少し 元気に なった。','花の魔法の 文字が 読めた。','つぼみが 光った。','小さな 花が 咲いた！'],finish:'花の魔法が 目を覚ました！',ending:'花は 咲いた。でも、噴水からは 一滴も 出ない。水は どこで 止まったのかな。図書室で 泉の 地図を 探そう。'},
 c1e3:{title:'泉への 道を 読み解こう',intro:'アクアが 地図に 細い 水路を 描き足した。ふたりで 泉の 裏へ 続く 道を たどろう。',math:'水のしずく',icon:'◆',steps:['地図の 印を 見つけた。','水の道が 一つ わかった。','水路の 名前が 読めた。','泉へ 続く 道が 見えた。','泉の 裏へ 続く 道が わかった！'],finish:'泉への 道を 見つけた！',ending:'涙の あとが 残る 場所で、アクアが 足を 止めた。リボンが 手を 差し出す。今度は 二人で、水門へ。',next:'assets/bg-pond-before.webp'}
 };
 const gardenBefore='assets/bg-garden-before1241.webp',gardenPartial='assets/bg-garden-partial1241.webp';
 function contextualQuestion(q,id){const spec=specs[id];if(!spec||!q||!['add','sub','add43','sub43'].includes(q.key))return q;
  const m=String(q.text).normalize('NFKC').match(/^\s*(\d+)\s*([+−-])\s*(\d+)\s*は\s*[?？]\s*$/);
  if(!m)return q;const a=+m[1],b=+m[3],plus=m[2]==='+';
  if(String(plus?a+b:a-b)!==q.answer||a<b&&!plus)return q;
  const noun=spec.math;
  const retry1401=plus?'あわせると いくつかな。'+a+' ＋ '+b+' を かんがえよう。':'のこりは いくつかな。'+a+' − '+b+' を かんがえよう。';
  return {...q,retry1401,equation1434:a+(plus?'＋':'−')+b,text:plus?noun+'が '+a+'こ。あと '+b+'こ 集めると、全部で 何こ？':noun+'が '+a+'こ。'+b+'こ 魔法に 使うと、残りは 何こ？'};
 }
 function gardenAt(line,end,watered){return line>=end&&!!watered}
 function pondBackground(lines,line){
  const spell=globalThis.HMAquaCostume1287?.spell;
  const cue=spell?lines.findIndex(([speaker,text])=>speaker==='アクア'&&text.includes(spell)):-1;
  return cue>=0&&line<cue?specs.c1e3.next:'assets/bg-pond-after.webp';
 }
 return Object.freeze({specs,gardenBefore,gardenPartial,gardenAt,contextualQuestion,pondBackground});
})();
(()=>{
 const {specs,gardenBefore,gardenPartial,contextualQuestion}=HMStory1241,make=(tag,cls='',txt)=>Object.assign(document.createElement(tag),{className:cls,textContent:txt||''});
 const oldQ=HMStoryMission298.question;
 HMStoryMission298.question=function(i,j){const q=oldQ.call(this,HMCore.episodes[i]?.missionIndex??i,j);const e=HMCore.episodes[i],item=contextualQuestion(q,e?.id);
  return typeof HMGrade1434==='undefined'?item:HMGrade1434.mission(item,s.grade,e,j,specs[e?.id]?.math)};
 // The original illustration contains flowing water. Retain its album identity; use after water is restored.
 const storyCG=storyCG775;
 storyCG775=function(e,i){
  if(e?.illustration)return null;
  if(e?.id==='c5e5'&&i===0&&e.lines[i]?.[0]==='ヴィオラ')return 'cg-nocturne-lantern.png';
  // The original group illustrations already show the friends in magical costumes.
  if(['c1e2','c1e3','c2e1','c2e2','c2e3','c3e2','c3e3','c4e1','c5e1'].includes(e?.id))return null;
  if(e?.id==='c4e2'||e?.id==='c5e2'){
   const [who,spell,file]=e.id==='c4e2'
    ?['ルーナ','ルーナ・プリズムチェンジ','cg-luna-transform1469.png']
    :['ステラ','ステラ・プリズムチェンジ','cg-stella-transform1469.png'];
   const line=e.lines[i];
   return line?.[0]===who&&line[1].includes(spell)?file:null;
  }
  if(e?.id==='c2e4')return i===8?'cg836-friendship.webp':null;
  if(e?.id==='c3e4')return i===7?'cg810-tree.webp':null;
  if(e?.id==='c1e5'&&i===0)return 'cg-garden749.webp';return storyCG(e,i)};
 // Replay has its own scene rendering; only select the garden background while showing the relevant story.
 function stageGarden(panel,partial=false){if(!panel)return;const background=partial?gardenPartial:gardenBefore;
  const stage=panel.querySelector('.story285Frame > .hmScene,.replayArt759 > .hmScene,.gardenHelpStage1241');
  if(stage)stage.style.setProperty('background-image','url("'+background+'")','important');
  const frame=panel.querySelector('.story285Frame');if(frame){frame.style.setProperty('--end-bg1215','url("'+background+'")');if(panel.classList.contains('story707')){frame.style.setProperty('background-image','url("'+background+'")','important');stage?.style.setProperty('background-image','none','important')}}
 }
 function milestone(spec,progress){const group=make('div','missionPath1241');group.setAttribute('role','group');group.setAttribute('aria-label',progress+' / 5');
  for(let i=0;i<5;i++){const gem=make('span',i<progress?'lit1241':'',spec.icon);if(i===progress-1)gem.classList.add('latest1241');gem.setAttribute('aria-hidden','true');group.append(gem)}return group;}
 function decorate(panel,r,ep){const spec=specs[r.id];if(!panel||!spec)return;
  panel.dataset.story1241=r.id;const stage=panel.querySelector('.story285Frame > .hmScene,.story285Frame > .hmCG259');
  if(r.id==='c1e2')stageGarden(panel,HMStory1241.gardenAt(r.line,ep.lines.length,hmState().garden));
  if(r.id==='c1e4'&&stage?.matches('.hmScene:not(.cgScene749)')){
   const restored=r.line>=ep.lines.length&&r.mission298&&r.progress484===5;
   const bg='url("'+(restored?spec.next:HMStory1241.pondBackground(ep.lines,r.line))+'")';
   stage.style.setProperty('background-image',bg,'important');
   if(r.line>=ep.lines.length){
    stage.parentElement.style.setProperty('--end-bg1215',bg);
    stage.parentElement.style.setProperty('background-image',bg,'important');
   }
  }
  if(r.line<ep.lines.length)return;
  const box=panel.querySelector('.story285Choices');if(!box)return;
  const mission=box.querySelector('.mission298'),complete=r.mission298&&r.progress484===5;
  const isGardenHelp=!!box.querySelector('button[onclick="hmGarden(true)"]');
  if(!mission&&!complete&&!isGardenHelp)return; // leave quest prompts and replay choices intact
  const heading=box.querySelector(':scope > strong');
  if(heading)heading.textContent=isGardenHelp?'庭の 花を 助けよう':spec.title;
  const legacy=box.querySelector(':scope > p[role="status"]');if(legacy&&(mission||complete))legacy.hidden=true;else if(legacy&&!complete)legacy.textContent=isGardenHelp?'水を 持って、小さな 花に 届けよう。':spec.intro;
  if(mission){panel.classList.add('missionStory1241');const done=Math.min(5,Math.max(0,r.progress484||0));
   const path=milestone(spec,done);const objective=make('p','missionObjective1241',spec.intro);
   const reaction=make('p','missionReaction1241',done?spec.steps[done-1]:'魔法の 光を 集めよう。');reaction.setAttribute('role','status');
   mission.prepend(objective,path,reaction);
   const q=r.questions484?.[done];
   if(q&&typeof HMGrade1434!=='undefined'&&typeof HMStudy1425!=='undefined'){
    const listen=make('button','','よみあげ');
    listen.type='button';
    listen.onclick=()=>{
     if(!listen.isConnected||hmRun!==r||r.owner!==s||s.voiceEnabled1107===false)return;
     const kind=HMStudy1425.reading(q.key,q.text);
     const text=mission.querySelector('details[open]')?(kind?HMStudy1425.clue(kind):q.hint):HMStudy1425.prompt({k:q.key,q:{t:q.text}});
     speak(HMGrade1434.voice(text),'レイディ先生');
    };
    mission.querySelector('small')?.append(listen);
   }
   // The five problem answers remain exactly as generated/saved. Visual light is tied to completed steps.
   if(stage){stage.dataset.magicProgress1241=String(done);stage.append(make('div','magicLight1241'))}
  }else if(complete){
   panel.classList.add('missionStory1241','missionComplete1241');
   const reward=box.querySelector('p.reward295');if(reward)reward.textContent=spec.finish;else box.prepend(make('p','reward295',spec.finish));
   box.prepend(milestone(spec,5));
   const note=make('p','missionEnding1241',spec.ending);box.querySelector('button[onclick="hmFinish()"]')?.before(note);
   const readings=(r.questions484||[]).filter(q=>q.why||typeof HMStudy1425!=='undefined'&&HMStudy1425.reading(q.key,q.text)==='read');
   if(readings.length){
    const answers=make('details','missionRead1433');
    answers.append(make('summary','',readings.some(q=>q.why)?'こたえと ときかたを みる':'かんじの よみを みる'));
    for(const q of readings){
     const b=make('button','kanjiAnswer1392',q.text+'　→　'+(q.why||q.answer)+'　🔊');
     b.type='button';b.onclick=()=>{if(b.isConnected&&hmRun===r&&r.owner===s)speak(q.why&&typeof HMGrade1434!=='undefined'?HMGrade1434.voice(q.why):q.answer,'レイディ先生')};
     answers.append(b);
    }
    note.after(answers);
   }
   if(stage){stage.dataset.magicProgress1241='5';stage.append(make('div','magicLight1241'));
    if(r.id==='c1e2')stageGarden(panel,true);
    if(spec.next){const frame=stage.parentElement;frame.style.setProperty('--end-bg1215','url("'+spec.next+'")');stage.style.setProperty('background-image','url("'+spec.next+'")','important')}
   }
  }
 }
 const render=hmRender;
 hmRender=function(...args){const result=render.apply(this,args),r=hmRun,ep=HMCore.episodes.find(x=>x.id===r?.id);if(r?.owner===s&&ep){const panel=app.querySelector('.story285');decorate(panel,r,ep);if(typeof HMCurtain1430!=='undefined')HMCurtain1430.stage(panel,r,ep)}return result};
 // The help action remains a real persisted quest; it leads straight into the existing mission.
 const oldGarden=hmGarden,oldWater=hmWater;
 const activeGarden=back=>back===true&&hmRun?.owner===s&&hmRun.id==='c1e2'&&hmRun.line>=HMCore.episodes.find(e=>e.id==='c1e2').lines.length;
 hmGarden=function(back=false){if(!back)return oldGarden.call(this,back);if(!activeGarden(back))return false;
  hmPage('お花の おてつだい', '<section class="gardenHelp1241"><div class="gardenHelpStage1241" role="img" aria-label="色を失った庭"></div><div class="gardenHelpCard1241"><p>ミティ：噴水の 水は まだ 止まっているね。持ってきた 水を 小さな 花に あげよう。</p><button onclick="hmWater(true)">花に 水を あげる</button></div></section>');
  HMShell1047('お花の おてつだい','bg-garden-before1241.webp',()=>hmRender(),'‹ おはなしへ');
  const panel=app.querySelector('.hmPanel');panel?.classList.add('gardenHelpPanel1241');stageGarden(panel);window.scrollTo(0,0);
 };
 hmWater=function(back=false){if(!back)return oldWater.call(this,back);if(!activeGarden(back))return false;
  if(!app.querySelector('.gardenHelp1241'))return false;
  const n=hmState();n.garden=true;
  if(!hmCommit865(n)){
   // Keep the existing rollback alert next to the action, inside the scrolling card.
   const card=app.querySelector('.gardenHelpCard1241'),alert=app.querySelector('.gardenHelpPanel1241 .friendSave865');
   const button=card?.querySelector('button');
   if(button){
    if(alert)button.before(alert);
    button.textContent='もういちど 水を あげる';
    button.focus();
   }
   return false;
  }
  return hmRender();
 };
 const finish=hmFinish;
 hmFinish=function(...args){const r=hmRun,owner=s,ret=finish.apply(this,args),spec=specs[r?.id];
  if(ret===false||!spec||r?.owner!==owner||s!==owner||hmRun||!hmState().completed.includes(r.id))return ret;
  const panel=app.querySelector('.storyClear775'),card=panel?.querySelector('.clearCard775'),title=card?.querySelector('h2');
  if(!card||!title)return ret;title.textContent=spec.finish;card.querySelector('.clearEpisode775')?.after(make('p','clearEnding1241',spec.ending));
  if(spec.next||r.id==='c1e2')panel.style.setProperty('background-image','url("'+(spec.next||gardenPartial)+'")','important');
  const gem=card.querySelector('.clearGem775');if(gem)gem.textContent=spec.icon;return ret;
 };
})();
