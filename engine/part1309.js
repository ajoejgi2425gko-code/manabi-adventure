// Part I: display order is separate from the original 35 reward-bearing IDs.
const HMPart1309=(()=>{
 const order=[
 [
  "c1e1",
  "窓辺の星"
 ],
 [
  "p1-bread",
  "ようこそ、クリスタリア王国へ"
],
 [
  "p1-gate",
  "帰れなくなっちゃった！？"
],
 [
  "c1e2",
  "色をなくした庭"
 ],
 [
  "p1-school",
  "魔法学校の転校生"
],
 [
  "p1-library",
  "図書室では、お静かに！"
 ],
 [
  "c1e3",
  "水色の出会い"
 ],
 [
  "c1e4",
  "はじめての共闘"
 ],
 [
  "p1-lesson",
  "アクア先生の大失敗"
 ],
 [
  "p1-tart",
  "消えたいちごタルト事件"
 ],
 [
  "c1e5",
  "ふたりの約束"
 ],
 [
  "c2e1",
  "消えたランタン"
 ],
 [
  "c2e2",
  "赤いリボンの少女"
 ],
 [
  "c2e3",
  "小さな火の精"
 ],
 [
  "c2e4",
  "影の招待客"
 ],
 [
  "p1-dress",
  "ドレスより大事なもの"
 ],
 [
  "p1-steps",
  "左足がふたつあるの？"
 ],
 [
  "p1-dance",
  "仮面の人と、たった一曲"
 ],
 [
  "c2e5",
  "星明かりのダンス"
 ],
 [
  "c3e1",
  "森からの手紙"
 ],
 [
  "c3e2",
  "花冠の少女"
 ],
 [
  "c3e3",
  "迷子の小鳥"
 ],
 [
  "c3e4",
  "眠る大樹"
 ],
 [
  "p1-quarrel",
  "大きらい、と言ったあと"
 ],
 [
  "p1-nest",
  "巣箱はふたつ、手紙は一通"
 ],
 [
  "c3e5",
  "森のありがとう"
 ],
 [
  "p1-sleep",
  "ひみつのお泊まり会"
 ],
 [
  "c4e1",
  "眠れない夜"
 ],
 [
  "c4e2",
  "月の少女"
 ],
 [
  "c4e3",
  "ルルの鈴"
 ],
 [
  "c4e4",
  "氷の夢"
 ],
 [
  "p1-chair",
  "窓ぎわの予約席"
 ],
 [
  "p1-dawn",
  "夜明けまで、あと五分"
 ],
 [
  "c4e5",
  "朝の約束"
 ],
 [
  "c5e1",
  "星の手紙"
 ],
 [
  "c5e2",
  "星の少女"
 ],
 [
  "c5e3",
  "騎士の灯台"
 ],
 [
  "p1-echo",
  "海の向こうの返事"
 ],
 [
  "c5e4",
  "黒薔薇の歌"
 ],
 [
  "p1-watch",
  "待つほうが、こわい"
 ],
 [
  "c5e5",
  "星の帰り道"
 ],
 [
  "c6e1",
  "黒い手紙"
 ],
 [
  "p1-name",
  "名前で呼ぶ練習"
 ],
 [
  "c6e2",
  "影の門"
 ],
 [
  "c6e3",
  "ふたりの涙"
 ],
 [
  "c6e4",
  "女王の孤独"
 ],
 [
  "p1-letter",
  "届かなかった招待状"
 ],
 [
  "c6e5",
  "消えない灯"
 ],
 [
  "c7e1",
  "六つの光"
 ],
 [
  "p1-reply",
  "返事は、まだ来ない"
 ],
 [
  "c7e2",
  "最後の魔法石"
 ],
 [
  "c7e3",
  "夜明けの歌"
 ],
 [
  "c7e4",
  "七色の約束"
 ],
 [
  "p1-next",
  "次の一曲は予約済み"
 ],
 [
  "c7e5",
  "おかえり、リボン"
 ]
];
 const stories={
 "p1-school": {
  "bg": "classroom778",
  "opening": "庭の隣にある魔法学校。母に宛てた手紙を握るリボンの前で、ミティが職員室に駆け込むと、レイディ先生が二人を空き教室に通してくれた。",
  "lines": [
    [
      "レイディ先生",
      "まず、けがはない？　……よかった。お母さんへの手紙は、私からも女王さまに届けるよう頼んでおくわ。"
    ],
    [
      "リボン",
      "ありがとうございます。あの、元の学校に戻れるまで、わたし、どこにいればいいですか？"
    ],
    [
      "レイディ先生",
      "寄宿舎に空いている部屋があるわ。よかったら、私が担任をしているクラスに来てみない？"
    ],
    [
      "リボン",
      "えっ、わたしが魔法学校に？　さっき初めて杖を使ったばかりで、もう一度できるかどうか……。"
    ],
    [
      "レイディ先生",
      "じゃあ、最初の授業よ。町の水車が止まりました。あなたなら、どこから調べる？"
    ],
    [
      "リボン",
      "水車を回してた水の精がいなくなりました。川をさかのぼったら、庭の池も空っぽで……その先の泉を調べたいです。"
    ],
    [
      "レイディ先生",
      "いい観察ね。ここでは、精霊と一緒に町の暮らしを守る方法を学ぶの。明日から仮入学ね、リボンさん。"
    ],
    [
      "ミティ",
      "先生、今日のうちに水路の地図を見てもいい？　……図書室は廊下の奥？　ありがとう、行ってきます！"
    ]
  ],
  "ask": 5
},
 "p1-gate": {
  "bg": "bg-garden-before1241",
  "opening": "水の途切れた川をさかのぼると、庭の入り口に出た。振り返ると、さっき渡った光の道が細くなっていた。",
  "lines": [
    [
      "リボン",
      "ねえ、ミティ。向こうに見えるの、わたしの部屋だよね？　机の上、明日の小テストのプリント出しっぱなしだ。"
    ],
    [
      "ミティ",
      "リボン、今ならまだ間に合う。ぼくのことはいいから、走って！"
    ],
    [
      "リボン",
      "待って、道が……！　ミティ、わたしの部屋が見えない！"
    ],
    [
      "ミティ",
      "……ごめん。こっちで一日たつと、きみの世界でも一日たつんだ。朝までに送ってあげたかったのに。"
    ],
    [
      "リボン",
      "お母さん、朝になったら起こしに来るよ。わたし、行ってきますも言ってない。"
    ],
    [
      "ミティ",
      "……うん。お母さんに無事だって伝える方法、ぼくも探す。女王さまに手紙を出そう。"
    ],
    [
      "リボン",
      "紙、ある？　わたしも書く。もし先に手紙だけでも届けられるなら、ちゃんと自分で書きたい。"
    ],
    [
      "ミティ",
      "うん。このハンカチで涙を拭いて。……庭の噴水まで行ってみよう。あそこからも、向こうの世界が見えるんだ。"
    ]
  ],
  "ask": 5
},
 "p1-bread": {
  "bg": "bakery779",
  "opening": "門の向こうには、川沿いに広がる町と、丘の上にそびえる白いお城が見えた。",
  "lines": [
    [
      "ミティ",
      "ようこそ、クリスタリア王国へ！　ここでは人と精霊が一緒に暮らしてるんだ。ほら、川の上にいるのが水の精だよ。"
    ],
    [
      "ミティ",
      "あの水車でパン屋さんの小麦をひいてるんだ。最近よく止まるって聞いたから、お城へ行く前に様子を見ていこう。"
    ],
    [
      "ミント",
      "ミティ！　おかえり！　そっちのお姉ちゃんも、焼きたて食べる？"
    ],
    [
      "リボン",
      "わたし、リボン。ありがとう！　……あつっ！　あ、でも、もうひと口。"
    ],
    [
      "ミント",
      "わたしはミント。七歳！　ここのパン屋の娘だよ。お姉ちゃん、口の横に粉のおひげがついてる！"
    ],
    [
      "リボン",
      "うそ、取れた？　……あれ？　水車、止まっちゃった。さっきの水の精は？"
    ],
    [
      "ミント",
      "まただ……。お父さん、明日の朝のパン、今度こそ焼けないかもって。"
    ],
    [
      "ミティ",
      "七つの魔法石の光が、精霊たちの力になるんだ。水の石まで弱ってる。川をたどって、王国の庭へ行こう。"
    ]
  ],
  "ask": 5
},
 "p1-name": {
  "bg": "bg-castle-night",
  "ask": 4,
  "lines": [
    [
      "リボン",
      "セレナイト！　……なんでみんな振り向くのよ！"
    ],
    [
      "ミティ",
      "だって、リボンがその名前を呼ぶときだけ、声がちがうんだもん。"
    ],
    [
      "リボン",
      "この廊下、声が響くの！　ほら、セレナイト！　……二回も返ってきた。"
    ],
    [
      "セレナイト",
      "……最後の一回くらいは、ぼくも振り向いていいのかな？"
    ],
    [
      "リボン",
      "港であなたが背中を向けたとき、引き止めたかった。でも、あのときはまだ、あなたの名前を知らなかったの。"
    ],
    [
      "セレナイト",
      "今は、ちゃんと聞こえたよ。……もう一度だけ、呼んでくれる？"
    ],
    [
      "リボン",
      "セレナイト。"
    ],
    [
      "ミティ",
      "……ぼく、先にミラのところに行ってるね。二人とも、教室で待ってるよ。"
    ],
    [
      "ミラ",
      "リボン、図書室で借りた門の地図、持ってきたよ。……あれ、わたし、もうちょっと遅く来ればよかった？"
    ],
    [
      "リボン",
      "ちょうどよかった！　門の光が途中で切れたの。ほかに渡れる道はある？"
    ],
    [
      "セレナイト",
      "この地図だと、門の手前で道が二つに分かれてる。……こっちの階段も使えるのかな？"
    ],
    [
      "リボン",
      "あっ、そっちはわたしのノート！　その階段を上がって、右に曲がると……食堂です。"
    ],
    [
      "セレナイト",
      "じゃあ、帰ってきたら、そっちにも案内してくれる？　今度は二人で、お昼を食べに。"
    ]
  ],
  "notes": {
    "4": "振り向いた彼の顔に、もう仮面はなかった。",
    "8": "二人が教室に入ると、ミラが地図を広げた。隣にはリボンのノートが開いたままだった。",
    "12": "地図のもう一本の道は、川沿いの石段から影の門へ続いていた。セレナイトは道を指でたどると、もう一度、食堂の絵に目を落とした。"
  },
  "opening": "門を渡る途中で光が消えたら、引き返せない。リボンはミラに古い地図を探してもらい、魔法学校に戻った。廊下の先で、セレナイトが教室を通り過ぎた。"
},
 "p1-letter": {
  "bg": "bg-castle-night",
  "ask": 3,
  "lines": [
   [
    "エクリプス",
    "その引き出し、開けてくれる？　灯りが戻ったら、読めると思って。"
   ],
   [
    "ネージュ",
    "招待状……どれも封がしてない。あ、これ、わたしの名前。"
   ],
   [
    "エクリプス",
    "窓ぎわの席を空けて、お祭りの朝に渡すつもりだったの。"
   ],
   [
    "ネージュ",
    "あの朝、わたし、扉の前で靴を磨いてた。呼ばれたら、すぐ入れるように。"
   ],
   [
    "エクリプス",
    "扉を開けて、会いに行けばよかった。ごめんなさい。"
   ],
   [
    "ネージュ",
    "……いま、いいよって言ったら、あの朝のわたしが、また一人になっちゃう。"
   ],
   [
    "エクリプス",
    "ええ。返事は急がないわ。"
   ],
   [
    "ネージュ",
    "ここ、日付が空いてる。……次は、わたしも一緒に決めていい？"
   ]
  ]
 },
 "p1-reply": {
  "bg": "bg-dream-after",
  "ask": 4,
  "lines": [
   [
    "ミティ",
    "六人であんなに大きな声で歌ったのに、門がびくともしないよ。"
   ],
   [
    "リボン",
    "もう一回、せーの……待って。今、何か聞こえた。"
   ],
   [
    "アクア",
    "波の音？　……ううん。わたしたちが歌うのをやめると、聞こえる。"
   ],
   [
    "リボン",
    "楽譜の最後に、空けておいたところがあるでしょ。そこだけ、みんな、歌わないでみて。"
   ],
   [
    "ミティ",
    "……聞こえた！　ずいぶん遅れて、向こうから。"
   ],
   [
    "ネージュ",
    "あの歌い出し、知ってる。小さい頃、窓にひじをついて、返事が来るのを待ってた。"
   ],
   [
    "リボン",
    "わたし、返事がないって決めつけて、何度も上から歌ってたんだ。"
   ],
   [
    "アクア",
    "リボン、地図を見て。向こうの声が届くたびに、真ん中の影が揺れてるよ。"
   ]
  ]
 },
 "p1-next": {
  "bg": "bg-star-after",
  "ask": 11,
  "lines": [
    [
      "リボン",
      "はい、たまごサンド。どう？　ちゃんと食堂まで案内できたでしょ？"
    ],
    [
      "セレナイト",
      "うん。途中で屋根の上からの景色まで見せてもらったし。"
    ],
    [
      "リボン",
      "……あの階段、昨日まで右だったのに。もう、笑いすぎ！"
    ],
    [
      "セレナイト",
      "ごめん。きみと二人でお昼を食べてるのが、なんだかうれしくて。"
    ],
    [
      "リボン",
      "……わたしも。ねえ、半分こしない？　そっちのいちごサンドも、ちょっと気になってて。"
    ],
    [
      "セレナイト",
      "どうぞ。……あれ、ぼくのほう、いちごが一つもないよ。"
    ],
    [
      "リボン",
      "えっ、ほんとだ！　じゃあ、大きいのひとつ返すね。……また食べに来ようね、二人で。"
    ],
    [
      "セレナイト",
      "うん。次はぼくが道を覚えておくよ。屋根のほうも。"
    ],
    [
      "ミティ",
      "ハンカチはぼくが持ってるよ。楽譜はかばんの中。……リボン、そのかばん開けるの、もう三回目だよ。"
    ],
    [
      "リボン",
      "忘れ物がある気がするの。……ううん。言い忘れたこと。"
    ],
    [
      "セレナイト",
      "よかった。ぼくも一つ、忘れてた。"
    ],
    [
      "セレナイト",
      "次のお祭りの、一曲目を予約してもいいですか？"
    ],
    [
      "リボン",
      "……今度は、わたしの足を踏まない自信、ある？"
    ],
    [
      "セレナイト",
      "ないよ。だから、次のお祭りまでに、何度も練習につきあってほしい。"
    ],
    [
      "リボン",
      "それ、何回会うつもりなのよ。……ねえ、向こうの窓が見える？　あそこまで行ったら、返事するね。"
    ],
    [
      "ナレーション",
      "虹の橋を渡りきったリボンが、窓の前で二度、手を振った。橋の向こうで、月の光が二度またたいた。"
    ],
    [
      "お母さん",
      "リボン……？　玄関の明かりを消さないで、よかった。"
    ],
    [
      "リボン",
      "ただいま、お母さん。……心配かけて、ごめんなさい。"
    ],
    [
      "お母さん",
      "おかえり。……ちょっと、このままでいさせて。ずっと、こうして抱きしめたかったの。"
    ],
    [
      "リボン",
      "お母さん、これ。水車の町で描いたの。覚えてる？　帽子をかぶった岩。"
    ],
    [
      "お母さん",
      "まあ……あの岩、まだあるのね。水車の横で手を振ってるのは、だあれ？"
    ],
    [
      "リボン",
      "ミント。パン屋さんの子だよ。わたしにね、お母さんの町の朝日を見せてくれたの。"
    ],
    [
      "お母さん",
      "今度はあなたが、私にあの町の絵を描いてくれたのね。……ありがとう、リボン。"
    ]
  ],
  "opening": "虹の橋がかかった日の昼。魔法学校に戻った二人は、約束どおり食堂に寄り、庭のベンチに並んで座った。",
  "notes": {
    "2": "食堂に行くはずが、二人は一度、屋根の上に出てしまった。",
    "5": "二人はサンドイッチを半分ずつ取り替えた。切り口を見たセレナイトが、ふと手を止めた。",
    "8": "その夜、虹の橋のたもとで。ミティが帰りの荷物を確かめる間、セレナイトは少し離れて待っていた。",
    "10": "リボンが振り返ると、セレナイトが舞踏会の夜と同じように、片手を差し出した。",
    "16": "窓から離れると、廊下を駆けてくる足音がした。部屋の扉が開いた。",
    "19": "ようやく母の腕の中から顔を上げると、リボンは手紙に挟んでいた絵を取り出した。",
    "22": "母は絵の折り目をそっと伸ばした。幼いリボンに、何度も描いてくれた川の景色だった。"
  }
},
 "p1-library": {
  "opening": "庭の噴水が止まった理由を調べに、二人は魔法学校の図書室へ。本棚の前では、司書が机に顔を伏せて、すやすやと寝息を立てていた。",
  "bg": "magic-library",
  "lines": [
   [
    "リボン",
    "あっ、司書さん、寝てる。起こさないように、そーっと地図を取りに行こう。"
   ],
   [
    "ミティ",
    "リボン、ちょっと待って。さっきから、小さな鳥の声がしない？"
   ],
   [
    "リボン",
    "……それ、わたしの靴。ほら、右足を上げると鳴きやむでしょ？"
   ],
   [
    "ミティ",
    "ほんとだ。……待って、そのまま片足で本棚まで行く気？"
   ],
   [
    "リボン",
    "靴はここでお留守番。ねえ、泉の地図の棚はどっち？"
   ],
   [
    "ミティ",
    "あった！　ずいぶん古い地図だね。あれ、ここだけ濡れてるよ。"
   ],
   [
    "リボン",
    "……これ、涙のあと？　まだ乾いてないよ。"
   ],
   [
    "ミティ",
    "本棚の向こうで、だれか泣いてる。今度は、そっと行こう。"
   ]
  ]
 },
 "p1-lesson": {
  "opening": "翌日、魔法学校の高等部。教室の前で手のひらに何度も名前を書いていたリボンに、アクアがそっと笑いかけた。",
  "bg": "classroom778",
  "lines": [
    [
      "レイディ先生",
      "みんな、おはよう。今日から二人、仲間が増えます。リボンさん、昨日みたいに、私に話すつもりでいいのよ。"
    ],
    [
      "リボン",
      "リボンです！　得意なことは……えっと、今朝だけで、職員室からここまで三回も迷いました！"
    ],
    [
      "リボン",
      "あっ、違う！　それ、苦手なほうです！"
    ],
    [
      "ミラ",
      "じゃあ、お昼はわたしと行こうよ。食堂までに階段が二つあってね、片方は屋根に出るの。"
    ],
    [
      "アクア",
      "アクアです。今までは泉で水門の仕事を習っていました。これからは、水の精が苦しんでいるときに助けられるよう、ここで勉強します。"
    ],
    [
      "ミラ",
      "隣の席のミラだよ。ねえ、リボン。そのノートの端っこ、わたしの似顔絵？"
    ],
    [
      "リボン",
      "ごめん、勝手に描いちゃった。眼鏡の横の星がかわいくて。"
    ],
    [
      "ミラ",
      "これ、切り取ってもいい？　わたしのノートに貼りたい。お礼に、二人のノートに食堂までの地図、描いとくね。"
    ],
    [
      "アクア",
      "昨日の約束、覚えてる？　放課後の教室を借りてきたよ。水路の読み方、今日はわたしが先生ね。"
    ],
    [
      "リボン",
      "はい、先生！　おやつの時間は何時ですか？"
    ],
    [
      "アクア",
      "ふふっ。二つの水路を流れる水の量を足せたらね。こっちの水差しを……あっ！"
    ],
    [
      "ミティ",
      "水差しが倒れた！　黒板の式が、流れて消えちゃったよ！"
    ],
    [
      "アクア",
      "昨日、何度も教え方を練習したのに。……かっこ悪いなあ。"
    ],
    [
      "リボン",
      "大丈夫！　ほら、わたしのノート。先生の似顔絵の下を見て。"
    ],
    [
      "アクア",
      "ほんとだ、式が残ってる！　……わたしの頭の上に、どうしてお魚が？"
    ],
    [
      "リボン",
      "水の先生だから。笑ったところを描きたかったの。今の顔、ちょっとそのまま！"
    ]
  ],
  "notes": {
    "5": "朝の挨拶が終わると、隣の席の子が身を乗り出した。",
    "8": "放課後。ノートの端には「今日の小テスト、欠席。お母さんに手紙、届いたかな」。リボンが水路の地図を広げると、アクアが水差しを抱えて戻ってきた。"
  },
  "ask": 13
},
 "p1-tart": {
  "opening": "翌朝、魔法学校の寄宿舎にあるリボンの部屋にアクアがやってきた。授業のお礼に、三人でタルトを食べる約束だった。",
  "bg": "ribbon-room",
  "lines": [
   [
    "リボン",
    "事件です！　楽しみにしてたいちごタルトが、お皿ごと消えました！"
   ],
   [
    "アクア",
    "その前に、ほっぺのクリームはどうしたの？"
   ],
   [
    "リボン",
    "これは……寝てる間に犯人がつけたとか？"
   ],
   [
    "ミティ",
    "昨日の夜、リボンが目を閉じたまま、台所で何か切ってたよ。"
   ],
   [
    "アクア",
    "お皿なら冷蔵庫の奥にあるよ。食べた分を数えたら、残りがわかるね。"
   ],
   [
    "ミティ",
    "一切れだけ残ってる！　旗に、ぼくの名前が書いてあるよ。"
   ],
   [
    "リボン",
    "あっ、思い出した！　ミティの分、ちゃんと隠したんだった。……わたしから。"
   ],
   [
    "アクア",
    "ふふっ、自分から隠して……ひっく！　やだ、笑いすぎて、ひっく！"
   ]
  ]
 },
 "p1-dress": {
  "notes": {
    "9": "曲が終わると、女王が三人のもとへ歩いてきた。アクアがハンカチを広げ、中の花びらを見せた。",
    "12": "リボンが封筒を受け取ると、フレアが女王の前に進み出た。",
    "14": "窓辺の椅子に腰を下ろし、便箋を開いた。丸い字を目で追ううちに、懐かしい母の声が聞こえる気がした。",
    "18": "手紙を届ける魔法は、一度きり。リボンは便箋の端を指でなぞった。",
    "19": "小さな靴音が近づいてきた。"
  },
  "bg": "bg-ball",
  "lines": [
    [
      "フレア",
      "間に合った！　さあ、ドレスに着替えて。背中のリボン、結んであげる！"
    ],
    [
      "リボン",
      "ありがとう。……ねえ、フレア。息って、どこですればいいの？"
    ],
    [
      "フレア",
      "うそっ、ごめん！　ほどくから、ちょっと待って。……あれ？　結び目が増えた。"
    ],
    [
      "アクア",
      "二人とも動かないで。裾に何か引っかかってる。……小さな靴？"
    ],
    [
      "リボン",
      "広場で抱っこした子のだ！　あの子、片方だけ靴下だったの。どっちの足だっけ？"
    ],
    [
      "フレア",
      "あの子なら階段の下よ。みんなが踊るのを、ずっと見てる。"
    ],
    [
      "リボン",
      "いた！　ねえ、落とし物をお届けに来ました。お姫さま、踊っていただけますか？"
    ],
    [
      "アクア",
      "ふふっ。ドレスの背中、ほどけたままよ。……フレア、追いかけましょ。"
    ],
    [
      "ミント",
      "うん！　あのね、広場で抱っこしてくれて、ありがとう。お姉ちゃん、靴まで見つけてくれたんだね！"
    ],
    [
      "アクア",
      "女王さま、泉とランタンに残っていた花びらです。こんな黒いバラを持っている人をご存じですか？"
    ],
    [
      "クリスタル女王",
      "このバラは夜の城の庭にしか咲きません。誰が持ち出したのか、私が調べましょう。"
    ],
    [
      "クリスタル女王",
      "リボン、アクア。町に水を取り戻してくれて、ありがとう。リボン、あなたのお手紙、私の魔法でお母さまに届けましたよ。たった一度の往復だけれど、お返事を預かっています。"
    ],
    [
      "フレア",
      "女王さま！　ごめんなさい、わたし、舞踏会の灯りを全部消しちゃうところで……。"
    ],
    [
      "クリスタル女王",
      "フレア。あなたが階段であの子の手を取ったところ、見ていましたよ。今夜、あの子がここで踊れるのは、あなたのおかげです。"
    ],
    [
      "お母さんの手紙",
      "リボンへ。朝、あなたのベッドが空っぽで、どれだけ心配したか。学校には欠席の連絡をしました。……無事で、本当によかった。"
    ],
    [
      "リボン",
      "「よかった」のところ、インクがにじんでる。……お母さん、ごめんね。"
    ],
    [
      "お母さんの手紙",
      "あの水車の町は、お母さんのふるさとです。昔、クリスタリアでピンクの光を守っていたのは、私なの。あなたが受け継いだのは、その力よ。"
    ],
    [
      "リボン",
      "あの町で、お母さんも暮らしてたの？　どうして今まで、ひとことも……。"
    ],
    [
      "リボン",
      "もう一度だけ手紙が送れたらな。聞きたいこと、こんなにあるのに。"
    ],
    [
      "ミント",
      "お姉ちゃん、泣いてるの？　……ここ、となりに座ってもいい？"
    ],
    [
      "リボン",
      "うん。ねえ、ミント。今度、水車の町を案内してくれる？　お母さんがどんな景色を見てたのか、知りたいんだ。"
    ],
    [
      "ミント",
      "じゃあ、朝いちばんに来て！　水車の向こうからお日さまが出ると、川が金色になるんだよ。"
    ],
    [
      "リボン",
      "早起きかあ……。目覚まし、三つかけとくね。ありがとう、ミント。……さっきのダンス、続きから踊ろっか？"
    ],
    [
      "ミント",
      "ねえ、フレアお姉ちゃんも一緒に踊ろう！　わたし、三人で踊るステップ、知ってるよ！"
    ]
  ],
  "ask": 5
},
 "p1-steps": {
  "bg": "bg-ball",
  "lines": [
   [
    "フレア",
    "ちょっとリボン！　またわたしの足を踏んだ！　左足がふたつあるの？"
   ],
   [
    "リボン",
    "だって先生、さっきから右って言いながら左に行くんだもん！"
   ],
   [
    "フレア",
    "わたしの右は、向かい合ってるあなたの……あ。ごめん、わたしのせいだ。"
   ],
   [
    "ミント",
    "二人とも、わたしの手を取って。まず前に一歩、それから横に一歩。最後に両足をそろえるの！"
   ],
   [
    "リボン",
    "一歩目で前に出て、二歩目で横に。三歩目で足をそろえるのね。もう一回！"
   ],
   [
    "フレア",
    "できた！　そっか、足ばっかり見てたから、相手が動くのも見えなかったんだね。"
   ],
   [
    "アクア",
    "ところでリボン、さっきから誰を見てるの？　柱のそばの、仮面の人？"
   ],
   [
    "リボン",
    "は、柱よ！　すっごく立派な柱だなあって……。ちょっと、二人とも押さないで！"
   ]
  ],
  "ask": 5
 },
 "p1-dance": {
  "bg": "bg-ball",
  "lines": [
   [
    "リボン",
    "あのっ！　次の曲、わたしと踊ってくれませんか？"
   ],
   [
    "月光の騎士",
    "喜んで。……ごめん、右手はまだ痛むんだ。広場で盾を支えたときに、手首をひねってね。"
   ],
   [
    "リボン",
    "えっ、あのときから？　でも、わたしが振り返ったら、笑って手を振ってくれたよね？"
   ],
   [
    "月光の騎士",
    "きみ、あの子を連れて逃げる途中で、ぼくを心配して立ち止まっただろう？　大丈夫だから先に行って、って伝えたかったんだ。"
   ],
   [
    "リボン",
    "……今度はちゃんと痛いって言ってね。じゃあ、左手を貸して。今日はわたしがリードするね。"
   ],
   [
    "月光の騎士",
    "じゃあ、お願いしようかな。……あっ。ごめん、足を踏んだ。"
   ],
   [
    "リボン",
    "ふふっ。よかった。わたし、今夜ずっと、あなたの前で失敗するのが怖かったの。"
   ],
   [
    "月光の騎士",
    "ぼくもだよ。……今のは、二人だけの秘密にしてくれる？"
   ]
  ],
  "ask": 0
 },
 "p1-quarrel": {
  "bg": "bg-forest",
  "lines": [
   [
    "フレア",
    "その枝、根元まで割れてる。風が来る前に切るよ！"
   ],
   [
    "リボン",
    "待って！　巣があるの、見えないの？"
   ],
   [
    "フレア",
    "見えてるよ！　だから、落ちる前に巣を移すんでしょ！"
   ],
   [
    "リボン",
    "お母さんが帰ってきて、巣がなかったらどうするの！"
   ],
   [
    "フレア",
    "じゃあ、下でずっと受け止めてるつもり？"
   ],
   [
    "リボン",
    "……フレアなんか、大きらい！"
   ],
   [
    "リボン",
    "……なんで、あんなこと言っちゃったんだろ。巣箱、すぐ隣の枝につけたら、見つけてくれるかな。"
   ],
   [
    "フレア",
    "アクア、枝はロープで支えたよ。板、余ってない？　隣の枝に巣箱を作りたいんだ。"
   ]
  ],
  "ask": 7
 },
 "p1-nest": {
  "bg": "bg-forest",
  "lines": [
    [
      "アクア",
      "板ならあるわ。あと、これ。さっきリボンにも同じ便箋を渡したの。"
    ],
    [
      "フレア",
      "手紙かあ。わたし、字まで怒ってるって言われるんだよね。"
    ],
    [
      "アクア",
      "二人とも、巣箱ができたのね。さあ、一緒に巣を移しましょう。手紙はそのあとよ。"
    ],
    [
      "リボン",
      "よし、ひなたちも無事！　……あれ、フレアも同じ便箋？　せーので読もう？"
    ],
    [
      "フレア",
      "せーの！　そっちこそ……"
    ],
    [
      "リボン",
      "そっちこそ……ぷっ！　もう、同じ手紙なら一通でよかったね！"
    ],
    [
      "リボン",
      "……大きらいって言って、ごめん。ほんとは、一緒に巣を守りたかった。"
    ],
    [
      "フレア",
      "わたしも、意地悪な言い方してごめん。……あっ、親鳥が戻ってきた！　ほら、隣の巣箱に！"
    ],
    [
      "ミント",
      "お姉ちゃん、こっち！　……あれ？　もう目、開いてる？"
    ],
    [
      "リボン",
      "開いてるよぉ。目覚まし三つとも、鳴る前に起きたんだから。……楽しみで、ほとんど寝てないけど。"
    ],
    [
      "ミント",
      "ほら、水車のてっぺん！　お日さまが顔を出すよ！"
    ],
    [
      "リボン",
      "わあ……川がほんとに金色だ。……あっ、ここ、知ってる。"
    ],
    [
      "ミント",
      "えっ？　前にもここで朝日を見たの？"
    ],
    [
      "リボン",
      "ううん。小さい頃、お母さんが何度も描いてくれた絵。水車の隣に、帽子をかぶったみたいな岩があって……ほら、あそこ！"
    ],
    [
      "ミント",
      "あの岩、パン屋さんの窓からも見えるよ。お姉ちゃんも、絵を描いてみる？　わたし、色鉛筆持ってる！"
    ],
    [
      "リボン",
      "うん！　ミントもそこに立って。お母さんに、今度はわたしが見せたいんだ。ここに友だちができたよって。"
    ],
    [
      "フレア",
      "隣のクラスに転入したフレアです！　お城の灯りを守るために、火の精ともっと仲良くなりたくて。……どう？"
    ],
    [
      "リボン",
      "ばっちり！　でも、どうしてうちの教室で自己紹介の練習してるの？"
    ],
    [
      "フレア",
      "だって、知らない子ばっかりなんだよ。……笑わないでよ。わたしだって緊張するの！"
    ],
    [
      "ミラ",
      "わたしも初日は自分の名前、黒板に二回書いたよ。お昼、迎えに行くね。四人で食べよ。"
    ],
    [
      "フレア",
      "ほんと？　じゃ、行ってくる！　……リボン、隣まで聞こえるくらい大きな声でやるからね！"
    ],
    [
      "レイディ先生",
      "リボンさん、ミラさん。朝の出席を取りますよ。二人とも、どうして壁に耳を当ててるの？"
    ],
    [
      "リボン",
      "あの、隣で友だちが自己紹介してて。すごく緊張してたから、ちゃんと言えたかなって……。"
    ],
    [
      "レイディ先生",
      "あら。今、フレアですって、廊下の端まで聞こえたわよ。"
    ],
    [
      "リボン",
      "よかったあ！　……先生、もしかして、わたしの自己紹介も隣まで聞こえてました？"
    ],
    [
      "レイディ先生",
      "ええ。あの日から、廊下の角に食堂への矢印が増えたでしょう？　隣のクラスの子が描いてくれたのよ。"
    ]
  ],
  "ask": 2,
  "notes": {
    "8": "仲直りした翌朝。舞踏会で約束した朝日を見に、リボンは登校前にミントの家のパン屋を訪ねた。二人で川岸に並んで座った。",
    "11": "水車の羽からこぼれるしずくが、朝の光を浴びて金色に輝いた。",
    "16": "描き上げた絵を母の手紙と一緒にしまい、リボンは魔法学校へ向かった。席に着くなり、隣の教室からフレアが駆け込んできた。",
    "21": "始業の鐘が鳴った。担任のレイディ先生が出席簿を開くと、窓際の席が二つ空いていた。"
  }
},
 "p1-sleep": {
  "bg": "bg-castle-night",
  "lines": [
   [
    "フローラ",
    "月の門、ここから見えるね。今夜はこの小屋に泊まろうよ。"
   ],
   [
    "アクア",
    "毛布を出すわね。ミティの分も忘れずに。"
   ],
   [
    "フレア",
    "ねえリボン。寝る前にひとつだけ。好きな人、いる？"
   ],
   [
    "リボン",
    "左足！"
   ],
   [
    "フレア",
    "……右足とは、友だち？"
   ],
   [
    "リボン",
    "ちがうの！　踊るとき、どっちの足から出すんだっけって……もう、寝る！"
   ],
   [
    "アクア",
    "ふふ。おやすみ、リボン。……次は、踏まれないといいわね。"
   ],
   [
    "リボン",
    "……みんな寝た？　いち、に、さん。今度は、わたしから手を……あれ？　門のところに、誰かいる。"
   ]
  ],
  "ask": 2,
  "faces": [
   "",
   "",
   "",
   "surprise-strong",
   "",
   "shy",
   "",
   "sleepy"
  ]
 },
 "p1-chair": {
  "bg": "bg-dream-after",
  "lines": [
   [
    "ルーナ",
    "もうすぐ朝だ。ネージュと空を見るなら、あの窓がいいな。"
   ],
   [
    "リボン",
    "あっ、その椅子！　わたしのかばんと、上着と……あれ、こんなにお菓子持ってきたっけ？"
   ],
   [
    "ルーナ",
    "ふふっ。窓ぎわの席、ひとつ空けてもいい？"
   ],
   [
    "リボン",
    "もちろん！　みんなの椅子も並べよう。ミティは、わたしのひざね。"
   ],
   [
    "ルーナ",
    "……椅子を並べる音って、隣の部屋まで聞こえるんだね。"
   ],
   [
    "リボン",
    "ネージュ、あの朝も、この音を聞いてたのかな。"
   ],
   [
    "ルーナ",
    "リボン、ちょっと紐を貸して。ここに、ネージュの名前を書いた札を結びたいの。"
   ],
   [
    "ルーナ",
    "これなら、扉を開けたときにわかるでしょ。自分の場所が、ちゃんとあるって。"
   ]
  ],
  "ask": 4,
  "faces": [
   "",
   "surprise",
   "",
   "smile",
   "",
   "worried",
   "",
   ""
  ]
 },
 "p1-dawn": {
  "bg": "bg-castle-night",
  "lines": [
   [
    "リボン",
    "見張り、代わりに来たよ。六時に交代でしょ？"
   ],
   [
    "月光の騎士",
    "おや、今夜はずいぶん早いね。時計を見てごらん。"
   ],
   [
    "リボン",
    "……五分くらい、早く来ないと。交代したら、あなた、すぐ行っちゃうもの。"
   ],
   [
    "月光の騎士",
    "……ぼくも、ここの時計が少し遅れればいいと思ってた。"
   ],
   [
    "リボン",
    "あっ。……ふふ、二人とも手を引っこめちゃった。"
   ],
   [
    "月光の騎士",
    "では、改めまして。……お嬢さん、一曲いかがですか？"
   ],
   [
    "リボン",
    "そんなに深くお辞儀して……左足、ずいぶん後ろに隠したね。"
   ],
   [
    "リボン",
    "いいよ、踏んでも。……今度は、手を離さないでね。"
   ]
  ],
  "ask": 2,
  "faces": [
   "smile",
   "",
   "shy",
   "",
   "surprise",
   "",
   "joy",
   "shy"
  ]
 },
 "p1-echo": {
  "bg": "bg-star-after",
  "lines": [
   [
    "リボン",
    "歌が上から聞こえる！　灯台のてっぺんまで競争ね！"
   ],
   [
    "リボン",
    "はあ、はあ……うそ。今度は下から？"
   ],
   [
    "ステラ",
    "リボン、もう一度、下で手をたたいてくれる？"
   ],
   [
    "リボン",
    "……わたし、今日だけで灯台三本分は登ってるよ。"
   ],
   [
    "ステラ",
    "ごめん、今度はわたしが走る。上で、音が返ってくるまでの時間を計って。"
   ],
   [
    "リボン",
    "手をたたくと一秒後にもう一度。歌も、同じところが一秒遅れて聞こえるよ。"
   ],
   [
    "ステラ",
    "やっぱり！　上から聞こえたのは、壁に跳ね返った音よ。下の窓を開けてみて。"
   ],
   [
    "リボン",
    "……潮風と一緒に、歌の続きが入ってくる。あそこ！　防波堤に、黒いバラを持った人がいる！"
   ]
  ],
  "ask": 5,
  "faces": [
   "resolve",
   "surprise",
   "",
   "worried",
   "",
   "think",
   "",
   "surprise"
  ]
 },
 "p1-watch": {
  "notes": {
    "6": "親子を見送って、リボンは母の手紙を開いた。便箋の裏には、もう何度も読み返した一行がある。「どんなに遅くなっても、ひとりで急いで帰らないこと。迎えに行けない分、玄関の明かりをつけて待っています。母より」",
    "7": "潮風が吹いた。便箋に挟んでいた絵が舞い上がり、騎士が片手で受け止めた。",
    "10": "騎士が立ち上がりかけた。リボンは思わず、マントの端をつまんだ。",
    "12": "二人でしばらく波の音を聞いた。この絵は、必ず自分の手で母に渡そう。絵をしまおうとしたとき、ポケットから黒い花びらが一枚、膝に落ちた。リボンは風にさらわれる前にそっと手で包んだ。"
  },
  "bg": "bg-star-after",
  "lines": [
    [
      "ナレーション",
      "港に最後の船が着いた。岸で待っていた子が、船長の胸に飛びこんだ。"
    ],
    [
      "リボン",
      "あの子、ずっと海を見てたの。やっと、お父さんに会えたんだね。"
    ],
    [
      "ナレーション",
      "けれど、その子は父親の胸を小さなこぶしで何度もたたいた。"
    ],
    [
      "ナレーション",
      "「明日の朝には帰るって言ったじゃない！　朝、もう三回も来たよ！」"
    ],
    [
      "リボン",
      "……あ、あの子の上着が落ちた。袖に、小さな船の刺しゅうがあったよね。"
    ],
    [
      "ナレーション",
      "騎士は上着の砂を払い、子どもの肩にかけた。何か言いかけて、口を閉じた。"
    ],
    [
      "リボン",
      "お母さん、今夜も玄関の明かりをつけて、わたしの足音を待ってるのかな。"
    ],
    [
      "月光の騎士",
      "……風に飛ばされるところだったよ。これは、水車の町かい？"
    ],
    [
      "リボン",
      "うん。そこに描いたのはミントだよ。お母さんにも見せたくて。……ほんとは今すぐ帰って、ぎゅってしてほしい。"
    ],
    [
      "月光の騎士",
      "少しここにいよう。みんなには、僕から伝えてくるよ。"
    ],
    [
      "リボン",
      "待って。……もうちょっとだけ、隣にいてくれる？"
    ],
    [
      "月光の騎士",
      "うん。ここにいるよ。"
    ],
    [
      "ナレーション",
      "騎士は黙ったまま、リボンの手の中の黒い花びらを見つめていた。"
    ]
  ],
  "ask": 5,
  "faces": [
    "",
    "joy",
    "",
    "",
    "worried",
    "",
    "sad",
    "",
    "sad-strong",
    "",
    "shy",
    "",
    ""
  ]
}
};
 const rows=order.map(([id,title],i)=>({id,title,number:i+1,extra:id.startsWith('p1-')}));
 const base=rows.filter(r=>!r.extra);
 const group=id=>{
  const i=rows.findIndex(r=>r.id===id);
  if(i<0)return [];
  const end=rows.findIndex((r,j)=>j>i&&!r.extra);
  return rows.slice(i+1,end<0?rows.length:end).filter(r=>stories[r.id]);
 };
 const around=id=>{
  const i=rows.findIndex(r=>r.id===id);
  return {prev:rows.slice(0,i).filter(r=>!r.extra).at(-1),next:rows.slice(i+1).find(r=>!r.extra)};
 };
 const read=()=>Array.isArray(s.part1309?.read)?s.part1309.read:[];
 const alreadyReached=(next,n)=>base.some(r=>r.number>=next.number&&(n.completed.includes(r.id)||s.hmStoryResume971?.id===r.id));
 function savedLine(id){
  const line=s.part1309?.positions?.[id];
  return Object.hasOwn(stories,id)&&Number.isInteger(line)&&line>=0&&line<=stories[id].lines.length;
 }
 function pending(id,n){
  const next=base.find(r=>r.id===id);
  if(!next||!n.completed.includes(around(id).prev?.id))return;
  if(alreadyReached(next,n))return;
  const unread=group(around(id).prev.id).filter(r=>!read().includes(r.id));
  // A pre-expansion save can already be halfway through the library.
  if(id==='c1e3'&&!savedLine('p1-school')&&(read().includes('p1-library')||savedLine('p1-library')))
   return unread.find(r=>r.id==='p1-library');
  return unread[0];
 }
 // Prefer the current journey. A saved catch-up in a completed chapter can also resume.
 function resumeExtra(n){
  const positions=s.part1309?.positions;
  if(!positions)return null;
  const valid=id=>Object.hasOwn(stories,id)&&Number.isInteger(positions[id])&&
   positions[id]>=0&&positions[id]<=stories[id].lines.length;
  const next=base.find(r=>!n.completed.includes(r.id));
  const row=next&&pending(next.id,n);
  if(row&&valid(row.id))return {id:row.id,next:next.id,line:positions[row.id]};
  for(const id of Object.keys(positions).reverse()){
   if(!valid(id)||read().includes(id)||!available(id,n))continue;
   const after=around(id).next;
   if(n.completed.includes(after.id))return {id,next:after.id,line:positions[id],catchUp:true};
  }
  return null;
 }
 function saveStep(id,line,done,following){
  const previous=s.part1309;
  const marks=read();
  const state={read:marks,next1380:previous?.next1380||id==='p1-next',nest1375:previous?.nest1375||id==='p1-nest',positions:{...previous?.positions},lesson1370:previous?.lesson1370||id==='p1-lesson'||following?.id==='p1-lesson'&&!previous?.positions?.['p1-lesson']};
  // Keep the most recently visited position last without changing the save schema.
  delete state.positions[id];
  if(done){
   state.read=[...new Set([...marks,id])];
   if(following?.extra&&!state.read.includes(following.id)){
    const cursor=state.positions[following.id];
    delete state.positions[following.id];
    state.positions[following.id]=Number.isInteger(cursor)&&cursor>=0&&cursor<=stories[following.id].lines.length?cursor:0;
   }
  }else state.positions[id]=line;
  s.part1309=state;
  try{if(save()!==false)return true}catch{}
  if(previous===undefined)delete s.part1309;else s.part1309=previous;
  return false;
 }
 const quizzes={
 "p1-school": [
  "水車に水が来ない原因を調べるには、川をどちらへたどる？",
  [
    "海の方",
    "下流",
    "水が来る上流"
  ],
  2,
  "水は上流から下流へ流れるよ。"
],
 "p1-gate": [
  "お母さんへの手紙に「わたしは ぶじです」と書きたい。「ぶじ」に合う漢字は？",
  [
    "無理",
    "無事",
    "用事"
  ],
  1,
  "「無」はないこと。「事」はここでは、けがや事故のことだよ。"
],
 "p1-bread": [
  "パンが6個。ミントがリボンとミティに1個ずつ渡したら、残りは何個？",
  [
    "4個",
    "5個",
    "3個"
  ],
  0,
  "6個から、二人の分を引こう。"
],
  'p1-name':['リボンが一度呼ぶと、こだまが二度返った。最初の声も入れて、名前は何回聞こえた？',['2回','3回','4回'],1,'呼んだ声が1回。そこに、返ってきた声を足そう。'],
  'p1-letter':['ネージュに手渡す封筒を探そう。表に書いてある宛名はどれ？',['ネージュさまへ','ルーナさまへ','エクリプスさまへ'],0,'手紙を受け取る人の名前を探そう。'],
  'p1-reply':['こちらが歌う、向こうの返事を待つ、こちらが歌う。交互に続けるなら、次は？',['もう一度歌う','全員で歌う','返事を待つ'],2,'一つおきに、同じ役目がくるよ。'],
  'p1-next':['楽譜はかばんの中。ミティが持っているのは？',['楽譜','ハンカチ','招待状'],1,'窓から飛びこんだ夜にリボンが貸してくれたものだよ。'],
  'p1-echo':['ステラが手を一度たたいたのは、時計が2秒を指したとき。こだまが返ったのは3秒のとき。音が返るまで何秒？',['3秒','2秒','1秒'],2,'2秒から 3秒まで、何秒 進んだかな？'],
  'p1-watch':['砂浜に上着が何枚か落ちている。船長の子に返すのは、そでにどの印がある上着？',['小さな船','白い星','赤いバラ'],0,'港に 帰ってきた 乗り物だよ。'],
  'p1-sleep':['リボンたち 4人と ミティに 毛布を 1枚ずつ。全部で 何枚？',['4枚','5枚','6枚'],1,'4人の分に ミティの 1枚を 足そう。'],
  'p1-chair':['リボンたち5人の椅子に、ネージュの席を一つ足そう。ミティはひざの上。椅子は全部でいくつ？',['7つ','5つ','6つ'],2,'今の 5人に ネージュを 加えよう。'],
  'p1-dawn':['時計は 5時55分。6時の 交代まで あと 何分？',['5分','10分','55分'],0,'6時は 5時から 60分たった 時刻だよ。'],
  'p1-quarrel':['巣箱の屋根には 20cm 以上の板がいるよ。使えるのはどれ？',['18cm','21cm','19cm'],1,'20cm と同じか、もっと長い板を探そう。'],
  'p1-nest':['リボンとフレアは、別々に同じことを考えていた。ふたりが巣箱を一つずつ作るよ。巣箱一つに板が6枚。全部で何枚いる？',['8枚','10枚','12枚'],2,'ひとつ分の 6枚 に、もうひとつ分を足そう。'],
  'p1-dress':['右足には靴、もう片方には靴下だけ。探していたのは？',['右の靴','左の靴','両方の靴'],1,'靴をはいていないのは右の反対だよ。'],
  'p1-steps':['前、横、そろえる。この順で二回踊ると、全部で何歩？',['5歩','3歩','6歩'],2,'一回で三歩。もう一回ぶんを足そう。'],
  'p1-dance':['柱のそばの騎士まで、8歩。「いち、に……」5歩進んだ。あと何歩で声をかける？',['3歩','2歩','4歩'],0,'8歩のうち、もう5歩進んだよ。'],
  'p1-library':['入口から見て、海の地図は右。泉の地図はその反対。どちらの棚？',['右','左','正面'],1,'右と反対の手を上げてみよう。'],
  'p1-lesson':['ノートのすみに「左の水路は3杯、右は□杯、合わせて7杯」。3 ＋ □ ＝ 7。右は何杯？',['3','5','4'],2,'3から7まで、あといくつ？'],
  'p1-tart':['箱には「4切れ入り」。食べ終えたタルトの包み紙が3枚。1切れに紙は1枚。残りは何切れ？',['1切れ','2切れ','3切れ'],0,'4本の指を立てて、3本おってみよう。']
 };
 function progress(n,chapter){
  const list=rows.filter(r=>!r.extra||stories[r.id]).filter(r=>!chapter||chapter.some(e=>e.id===(r.extra?around(r.id).next.id:r.id)));
  return list.filter(r=>r.extra?read().includes(r.id):n.completed.includes(r.id)).length+' / '+list.length;
 }
 function available(id,n){
  const {prev,next}=around(id);
  if(!prev||!next||!n.completed.includes(prev.id))return false;
  const first=pending(next.id,n);
  // A library save predating the school episode must not lock either story.
  if(id==='p1-school'||(id==='p1-library'&&savedLine(id)))return true;
  return read().includes(id)||!first||first.id===id;
 }
 // Keep story state separate, but use the same scene, speaker, ruby, voice
 // and art-only controls as the original story renderer (dev707–1107).
 function storyPanel(title){
  hmPage(title,'<section class="part1309 story285Frame"></section>');
  const frame=app.querySelector('.part1309'),host=frame.closest('.hmPanel');
  host.classList.add('story285','story707','story719');
  host.replaceChildren(frame);
  return frame;
 }
 function dialogue(frame,portrait,name,text,note,memory='',quiz=false){
  const kind=storyPortrait707(name,portrait.includes('<img')?portrait:'')?' portrait707':'';
  frame.classList.remove('artOnly1107');
  frame.innerHTML='<div class="storyHead707"><nav></nav><h2></h2></div>'+
   '<div class="hmScene'+kind+'">'+portrait+'</div>'+
   '<article class="hmDialog'+(quiz?' quiz1309':'')+'">'+memory+(note?'<aside></aside>':'')+
   '<strong class="story285Name"></strong><p></p><div role="status"></div>'+
   '<footer class="story285Controls dialogControls759"></footer></article>';
  if(note)frame.querySelector('aside').textContent=note;
  frame.querySelector('strong').textContent=name==='リボン'?'ハートミネラルリボンちゃん':name;
  const line=frame.querySelector('p');
  if(quiz)line.textContent=text;else storyText419(line,text);
  HMStudyLayout763.dialogue(frame.querySelector('article'));
 }
 function voiceControls(frame,speak){
  const head=frame.querySelector('.storyHead707');
  head.append(storyVoiceRow611(speak));
  compactStoryVoice707(head);
 }
 function open(id,sequence=false){
  const story=stories[id],owner=s,n=hmState();
  if(!story||!available(id,n))return;
  const {next}=around(id),row=rows.find(r=>r.id===id);
  const replay=read().includes(id);
  const following=sequence?rows[rows.indexOf(row)+1]:null;
  let cursor=s.part1309?.positions?.[id];
  if(id==='p1-next'&&!s.part1309?.next1380&&Number.isInteger(cursor)&&cursor>0&&cursor<=8)cursor+=8;
  if(id==='p1-nest'&&!s.part1309?.nest1375&&Number.isInteger(cursor)&&cursor>=9&&cursor<=18)cursor+=8;
  if(id==='p1-lesson'&&!s.part1309?.lesson1370&&Number.isInteger(cursor)&&cursor>0&&cursor<=8)cursor+=8;
  let i=!replay&&Number.isInteger(cursor)&&cursor>=0&&cursor<=story.lines.length?cursor:0;
  hmRun=null;
  stopStoryVoice611();
  const panel=storyPanel(row.title);
  panel.style.backgroundImage=id==='p1-bread'?'url("assets/bg-watermill.png")':'url("assets/'+story.bg+'.webp")';
  let closed=false;
  const live=()=>!closed&&s===owner&&panel.isConnected;
  function draw(){
   if(!live())return;
   stopStoryVoice611();
   const ask=story.ask??5,quiz=i===ask,at=i>ask?i-1:i;
   if(id==='p1-next')panel.style.backgroundImage='url("assets/'+(at<8?'royal-garden':at>=16?'ribbon-room':story.bg)+'.webp")';
   const mill=id==='p1-nest'&&at>=8&&at<16;
   const inClass=id==='p1-name'&&at>=8||id==='p1-nest'&&at>=16;
   if(id==='p1-name'||id==='p1-nest')panel.style.backgroundImage=mill?'url("assets/bg-watermill.png")':'url("assets/'+(inClass?'classroom778':story.bg)+'.webp")';
   const [who,text]=story.lines[quiz?Math.max(0,ask-1):at];
   let src='';
   if(who==='ミント'){
    src=story.bg==='bg-ball'?'assets/ch-ball-guest.png':
     at===6?'assets/ch-mint-worried.png':'assets/ch-mint-bakery.png';
   }
   if(who==='ミラ'){
    if(id==='p1-name'||(id==='p1-lesson'&&at===5))src='assets/ch-mira-tease.png';
    else if(id==='p1-nest'||(id==='p1-lesson'&&at===7))src='assets/ch-mira-joy.png';
    else src='assets/ch-mira.png';
   }
   if(who==='レイディ先生'){
    if(id==='p1-school'&&at===0)src='assets/ch-teacher-worried.png';
    else if(id==='p1-nest'&&at>=23)src='assets/ch-teacher-smile.png';
    else src=id==='p1-nest'?'assets/npc737-teacher.webp':'assets/npc737-teacher-guide.webp';
   }
   if(who==='リボン')src=id==='p1-gate'?'assets/ribbon-casual-worried.webp':'assets/ch-ribbon-casual.webp';
   if(who==='ミティ')src=HMArt254[hmMityExpression271(text)][0];
   if(who==='アクア')src=HMArt254.aquaCasual[0];
   if(who==='セレナイト')src='assets/ch-selenite-unmasked.webp';
   if(who==='エクリプス')src=at===4||at===6?'assets/ch-eclipse-regret.png':'assets/ch-eclipse.webp';
   if(who==='ネージュ')src='assets/ch-neige.webp';
   if(who==='ステラ')src='assets/ch-stella-casual.webp';
   const knight=who==='ナレーション'&&id==='p1-watch'&&at>=5;
   if(who==='お母さんの手紙'||who==='お母さん')src='assets/ch-mother-letter.png';
   if(knight)src='assets/ch-selenite-mask.webp';
   if(mill&&who==='リボン')src='assets/ribbon-casual-'+({9:'sleepy',11:'surprise',13:'smile',15:'joy'}[at]||'smile')+'.webp';
   if(id==='p1-next'&&who==='リボン')src='assets/ribbon-casual-'+(quiz?'think':({0:'joy',2:'surprise',4:'shy',6:'smile',12:'wink',17:'sad',19:'smile',21:'joy'}[at]||'shy'))+'.webp';
   if(id==='p1-name'&&who==='リボン')src='assets/ribbon-casual-'+(at===0?'surprise':at===4?'worried':'shy')+'.webp';
   if(story.faces){
    if(who==='リボン')src='assets/ribbon-casual-'+(quiz?'think':story.faces[at])+'.webp';
    if(who==='フレア')src='assets/ch-flare-casual-joy.webp';
    if(who==='ルーナ')src='assets/ch-luna-casual.webp';
    if(who==='フローラ')src='assets/ch-flora-casual.webp';
    if(who==='月光の騎士')src='assets/'+(at===5?'selenite951-smile':'ch-selenite-mask')+'.webp';
   }
   if(story.bg==='bg-forest'&&who==='フレア')
    src='assets/ch-flare-casual'+((at===7||inClass&&at!==18)&&id==='p1-nest'?'-joy':'-worried')+'.webp';
   if(story.bg==='bg-ball'){
    if(who==='クリスタル女王')src='assets/ch-queen.webp';
    if(who==='リボン')src='assets/'+(quiz?'ribbon828-ball-think':/息って|盾を|あのときから|インクが|あの町で|手紙が送れたら/.test(text)?'ribbon828-ball-worried':'ribbon827-ball-joy')+'.webp';
    if(who==='フレア')src='assets/ch-flare-casual'+(/ごめん/.test(text)?'-worried':'-joy')+'.webp';
    if(who==='月光の騎士')src='assets/'+(at===3?'ch-selenite-mask':'selenite951-smile')+'.webp';
    if(id==='p1-dance'&&typeof HMMusic!=='undefined'){
     const theme=quiz?'acoustic32':at<2?'ethnic19':HMMusic.trial1304?.()?'piano21':'piano39';
     HMMusic.start(theme,{id,line:i});
    }
   }
   const singer=id==='p1-echo'&&!quiz&&at===story.lines.length-1;
   const portrait=singer?'<img class="singer1350" alt="防波堤の歌い手" src="assets/ch-viola-nocturne.png">':src?'<img alt="'+(knight?'月光の騎士':who)+'" src="'+src+'">':'<div aria-hidden="true"></div>';
   const opening=i===0?story.opening:!quiz&&story.notes?.[at];
   const letter=opening&&id==='p1-watch'&&at===6;
   const memory=letter?'<span class="mother1373"><img src="assets/ch-mother-letter.png" alt="リボンが思い浮かべたお母さん"></span>':'';
   dialogue(panel,portrait,quiz?'一緒に考えよう':who,quiz?quizzes[id][0]:text,opening,memory,quiz);
   const footer=panel.querySelector('footer'),status=panel.querySelector('[role=status]');
   function button(label,fn,parent=footer){
    const b=document.createElement('button');b.type='button';b.textContent=label;
    b.onclick=()=>{if(live()&&b.isConnected&&!b.disabled)fn()};parent.append(b);return b;
   }
   const header=panel.querySelector('h2');
   let discard=null,discardAction;
   function exitButton(label,destination,name){
    button(label,()=>{
     function leave(){
      closed=true;
      stopStoryVoice611();
      destination();
     }
     if(!retry)return leave();
     if(!discard){
      const warning=document.createElement('p');
      warning.textContent='保存していない分は、もう一度やり直すことになるよ。';
      status.append(warning);
      discard=button('',()=>discardAction(),status);
     }
     discard.textContent='保存せずに '+name+'へ';
     discardAction=leave;
     retry.focus?.();
    },panel.querySelector('nav'));
   }
   exitButton('⌂ トップへ',()=>home(),'トップ');
   exitButton('‹ もくじ',()=>hmChapters(),'もくじ');
   header.append('第'+row.number+'話　'+row.title);
   const options=[];
   let forward=null;
   let retry=null,retryTarget=null;
   function move(j){
    const done=j===story.lines.length+1;
    if(retry&&!retry.disabled&&j!==retryTarget){retry.focus?.();return}
    const startsUnread=done&&following?.extra&&!read().includes(following.id);
    if((!replay||startsUnread)&&!saveStep(id,j,done,following)){
     retryTarget=j;
     const answerAccepted=quiz&&j===ask+1;
     for(const option of options)option.disabled=true;
     if(back)back.disabled=i===0||j!==i-1;
     if(forward)forward.disabled=j!==i+1;
     if(discard){discard.disabled=true;discard=null}
     if(retry)retry.disabled=true;
     status.textContent=(answerAccepted?'正解！　':j<i?'戻る位置を ':'')+'保存できませんでした。';
     retry=button('もう一度 保存する',()=>move(j),status);
     retry.focus?.();
     return;
    }
    if(retry)retry.disabled=true;
    if(done){
     stopStoryVoice611();
     closed=true;
     if(following){
      if(following.extra)return open(following.id,true);
      if(window.hmResumeStoryCheckpoint1216?.(next.id))return;
      return hmStart(next.id);
     }
     if(replay||alreadyReached(next,n))return hmChapters();
     return hmStart(next.id);
    }
    i=j;draw();
   }
   const [,answers,correct,hint]=quizzes[id];
   const back=i>0||!quiz?button('‹ もどる',()=>move(i-1)):null;
   if(back&&i===0)back.disabled=true;
   if(quiz){
    if(ask>0){
     const review=document.createElement('details');
     const summary=document.createElement('summary');
     summary.textContent='ここまでの おはなしを 見返す';
     review.append(summary);
     for(const [speaker,line] of story.lines.slice(0,ask)){
      const entry=document.createElement('p');
      entry.textContent=speaker+'　'+line;
      review.append(entry);
     }
     panel.querySelector('article').append(review);
    }
    answers.forEach((a,j)=>options.push(button(a,()=>{
     if(retry){retry.focus?.();return}
     if(j===correct)move(ask+1);
     else status.textContent=hint;
    })));
   }else{
    const speak=()=>{stopStoryVoice611();hmSpeakLines1015([[who,text]])};
    voiceControls(panel,speak);
    button('よみあげ',speak);
    let label='つぎへ ›';
    if(i===story.lines.length){
     const later=group(around(id).prev.id).find(r=>r.number>row.number&&!read().includes(r.id));
     label=following?'つぎへ　'+following.title+' ›':
      replay||alreadyReached(next,n)?'おえて もくじへ':'つぎへ　'+(later||next).title+' ›';
    }
    forward=button(label,()=>move(i+1));
    if(s.storyAutoVoice611!==false&&s.voiceEnabled1107!==false)speak();
   }
  }
  draw();
 }
 function decorate(panel,n){
  const buttons=[...panel.querySelectorAll('button[onclick^="hmStart("]')];
  for(const b of buttons){
   const id=b.getAttribute('onclick').match(/'([^']+)'/)?.[1];
   if(pending(id,n))b.disabled=true;
   const prev=around(id).prev;
   if(!prev)continue;
   for(const row of group(prev.id)){
    const btn=document.createElement('button'),done=read().includes(row.id);
    btn.type='button';btn.disabled=!available(row.id,n);btn.className=b.className;
    btn.textContent=(done?'♡ ':s.part1309?.positions?.[row.id]!=null?'つづき　':alreadyReached(around(row.id).next,n)?'あとから読める　':'')+row.title;
    const owner=s;btn.onclick=()=>{if(owner===s&&btn.isConnected)open(row.id,true)};
    b.before(btn);
   }
  }
 }
 const shadows={
  tree:{
   title:'ほどけない腕',bg:'bg-forest',enemy:'en-tree-shadow679',
   lines:[
    ['フローラ','ここよ。水の通り道が、花時計の真下で途切れてる。……待って。このつる、震えてるわ。'],
    ['森の精霊','離せないよ。風が吹いたら、あの巣、落ちちゃう……。'],
    ['謎の女','そうよ。もっときつく抱いてあげなさい。森じゅうの枝が、二度と揺れないように。'],
    ['リボン','その声……泉でも、広場でも聞いた。あなた、精霊たちに何をさせてるの？'],
    ['謎の女','わたしはノクターンのロゼリア。夜の城に光を運ぶのが、わたしの役目よ。'],
    ['リボン','つるが根っこにまで巻きついた！　あっ、文字盤の光が……黒いバラに吸いこまれてる！'],
    ['フローラ','花時計はね、針がひとまわりする間に、森じゅうの花や木に太陽の光を届けるの。だから、針が止まったままじゃ……。'],
    ['謎の女','そう。やがて、この森は枯れ果てるわ。'],
    ['リボン','そんなこと、させない！'],
    ['謎の女','ふふっ。あの子が巣を守ろうとするほど、つるはきつく針を縛る。行き場をなくした光は、みんなこの黒いバラに集まるの。なんて健気なのかしら。'],
    ['森の精霊','……もう、やめて……。'],
    ['フローラ','お願い、あの子を苦しめないで！'],
    ['フローラ','わたしが昨日、あの巣をお願いしたの。あなた、ひと晩じゅう、こうしてたのね。'],
    ['森の精霊','もう腕が痛いよ。ゆるめたいのに、黒いとげが……あっ、そっちに行っちゃだめ！'],
    ['フレア','危ないっ！　……ふう、ぎりぎり。巣は新しい枝が支えてるよ。ほら、ひなたちの声、聞こえる？'],
    ['アクア','根元まで水を通せば、花時計の歌が戻るかもしれない。リボン、あの黒いとげをお願い！'],
    ['フローラ','今度はわたしがあなたの手を握る番よ。痛かったら、ぎゅっと握り返してね。']
   ],
   ending:'黒いとげが砕けた。フローラの手を、葉っぱのような小さな手が、ぎゅっと握り返した。'
  },
  pond:{
   title:'泉の底の声',bg:'bg-pond-before',enemy:'en-water-shadow',
   lines:[
    ['謎の女','さあ、水の精霊よ。あなたが守ってきた泉を、あなた自身の手で枯らしてしまいなさい。'],
    ['水の精霊','……いや……みんなの、泉を……'],
    ['謎の女','ふふっ。守りたいという気持ちが強いほど、深い影が生まれるのよ。'],
    ['水の精霊','逃げて、アクア！　水が……わたしの言うことを聞かない！'],
    ['アクア','危ない！　……今の波、わたしたちのすぐ手前で二つに分かれた。'],
    ['謎の女','まだ逆らうの？　いいわ。あなたが波を起こすたびに、泉の光はこの黒いバラに集まる。'],
    ['アクア','あの子、毎朝わたしが水門を開けると、手に水をかけてくるの。今も、わたしをかばって……。'],
    ['リボン','アクア、あの子の声が届くところまで案内して。わたしがほどくのは、あの子を縛ってる影だよ！']
   ],
   ending:'黒いバラから光がこぼれ、泉の底が透けて見えた。アクアの手に、ぴしゃりと水が跳ねた。いつもの朝と同じように。'
  },
  lantern:{
   title:'消せない灯り',bg:'bg-ball',enemy:'en-lantern-shadow678',
   lines:[
    ['火の精','あの子、まだ階段にいるよ。暗くなったら、帰れないよ……。'],
    ['謎の女','それなら、もっと明るくしてあげなさい。ほら、隣のランタンの火も使って。'],
    ['火の精','あれ？　ひとつ灯すと、ふたつ消える……。やめて、もう吸い取らないで！'],
    ['ミント','フレアお姉ちゃん！　左の靴がないの。階段が暗くて、こわくて動けないよ……。'],
    ['フレア','階段の子、そこから離れて！　ランタンが割れそうだよ！　わたしの手をつかんで！'],
    ['リボン','ランタンが消えるたびに、あの人の黒いバラが光ってる！　火の精を操って、広場の光を奪ってるんだ！'],
    ['謎の女','今度はどちらを守るの？　その子？　それとも、燃えだしたお城の扉？'],
    ['アクア','扉はわたしに任せて。フレア、その子を安全なところへ！'],
    ['リボン','火の精さん、もうひとりで照らさなくていいよ。今度はわたしたちが、そっちへ行くから！']
   ],
   ending:'黒いバラから光があふれ、広場のランタンに火が戻った。階段の子を送り届けたフレアの手に、小さな火の精が飛び込んだ。'
  }
 };
 function encounter(id,begin){
  const story=shadows[id],owner=s;
  if(!story)return begin();
  stopStoryVoice611();
  const panel=storyPanel(story.title);
  panel.style.backgroundImage='linear-gradient(#170b36aa,#170b3655),url("assets/'+story.bg+'.webp")';
  let current=0,finished=false;
  function draw(i){
   current=i;
   stopStoryVoice611();
   const [who,text]=story.lines[i];
   const art=who==='ミント'?'assets/ch-mint-scared.png':who==='謎の女'?(/抱いてあげなさい|枯らしてしまいなさい|明るくしてあげなさい/.test(text)?'assets/ch-roselia-cast.png':'assets/ch-roselia.png'):
    who==='フローラ'?'assets/ch-flora-casual-think684.webp':
    who==='アクア'?HMArt254.aquaCasual[0]:who==='フレア'?'assets/ch-flare-casual-worried.webp':
    who==='リボン'?'assets/ribbon-casual-worried.webp':'assets/'+story.enemy+'.webp';
   const rose=who==='謎の女';
   const reveal=rose&&text.includes('ノクターンのロゼリア');
   const named=rose&&story.lines.slice(0,i).some(([speaker,line])=>speaker===who&&line.includes('ノクターンのロゼリア'));
   const stage=rose?(named?'known':reveal?'reveal':id):'';
   const first=rose&&!story.lines.slice(0,i).some(([speaker])=>speaker===who);
   const cue=reveal?'木漏れ日の中へ、女が一歩、踏み出した。':first?{
    pond:'水面に、黒いバラを手にした女の影が揺れた。',
    lantern:'広場から逃げたミントが、城の階段で立ちすくんでいた。ランタンの炎が跳ね、その上に黒いバラが浮かんだ。',
    tree:'枝の陰から、聞き覚えのある声がした。'
   }[id]:'';
   const lighting=rose?' data-rose="'+stage+'"':'';
   dialogue(panel,'<img alt=""'+lighting+' src="'+art+'">',named?'ロゼリア':who,text,cue);
   panel.querySelector('h2').textContent=story.title+'　'+(i+1)+' / '+story.lines.length;
   function button(label,action,parent=panel.querySelector('footer')){
    const b=document.createElement('button');b.type='button';b.textContent=label;
    b.onclick=()=>{if(!b.disabled&&!finished&&current===i&&s===owner&&panel.isConnected&&b.isConnected)action()};
    parent.append(b);return b;
   }
   button('⌂ トップへ',()=>{finished=true;stopStoryVoice611();home()},panel.querySelector('nav'));
   button('‹ もくじ',()=>{finished=true;stopStoryVoice611();hmChapters()},panel.querySelector('nav'));
   const speak=()=>{stopStoryVoice611();hmSpeakLines1015([[who,text]])};
   voiceControls(panel,speak);
   button('‹ もどる',()=>draw(i-1)).disabled=i===0;
   button('よみあげ',speak);
   if(i+1<story.lines.length)button('つぎへ ›',()=>draw(i+1));
   else button('精霊を 助けにいく ›',()=>{finished=true;stopStoryVoice611();begin()});
   if(s.storyAutoVoice611!==false&&s.voiceEnabled1107!==false)speak();
  }
  draw(0);
 }
 return {rows,stories,shadows,encounter,group,pending,resumeExtra,saveStep,open,decorate,available,progress};
})();
