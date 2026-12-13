/* dev998: independent pilot assessment, no practice reward duplication. */
(()=>{
'use strict';
const E=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const B=(label,fn)=>{const b=E('button','',label);b.type='button';b.onclick=fn;return b};
const bank={add:[[2,4],[3,4],[1,8],[5,3],[4,5],[2,3],[1,6],[3,5],[2,7],[4,2]],sub:[[7,3],[9,2],[8,5],[6,1],[9,4],[8,2],[7,5],[6,3],[5,1],[9,6]],compare:[[2,6],[8,3],[4,7],[9,5],[3,1],[6,2],[1,8],[5,7],[4,2],[9,6]]};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// dev1001: independent question sets for additional curriculum units.
const extra={
big46:i=>({prompt:`${i+2}億は 何万？`,c:(i+2)*10000,opts:[(i+2)*1000,(i+2)*100000]}),
unlike46:i=>({prompt:`1/${i+3} ＋ 1/${(i+3)*2} は？`,c:`3/${(i+3)*2}`,opts:[`2/${(i+3)*2}`,`4/${(i+3)*2}`]}),
decprod46:i=>({prompt:`${(i+2)/10} × 0.5 は？`,c:(i+2)/20,decimal:true}),
ratio45:i=>({prompt:`${(i+2)*2} : ${(i+2)*3} を最も簡単な整数の比にすると？`,c:'2 : 3',opts:['3 : 2','1 : 3']}),
circle45:i=>({prompt:`半径${i+2}cmの円の面積は？ 円周率は3.14`,c:Number(((i+2)**2*3.14).toFixed(2)),decimal:true}),
fm46:i=>({prompt:`1/${i+2} × 1/3 は？`,c:`1/${(i+2)*3}`,opts:[`1/${i+5}`,`3/${i+2}`]}),
fd46:i=>({prompt:`1/${i+3} ÷ 2 は？`,c:`1/${(i+3)*2}`,opts:[`2/${i+3}`,`1/${i+4}`]}),
prism994:i=>({prompt:`底面積${i+4}cm²、高さ5cmの角柱の体積は何cm³？`,c:(i+4)*5}),

fraction93:i=>({prompt:`${(i+3)*4}この ${i%2?2:4}分の1は 何こ？`,c:(i+3)*4/(i%2?2:4)}),
frac45:i=>({prompt:`1/${i+5} ＋ 2/${i+5} は？`,c:`3/${i+5}`,opts:[`2/${i+5}`,`3/${(i+5)*2}`]}),
fracsub46:i=>({prompt:`4/${i+6} − 1/${i+6} は？`,c:`3/${i+6}`,opts:[`2/${i+6}`,`4/${i+6}`]}),
rem46:i=>({prompt:`${(i+3)*4+1} ÷ 4 の あまりは？`,c:1,opts:[0,2]}),
dec46:i=>({prompt:`${(i+1)/10} ＋ 0.2 は？`,c:(i+3)/10,decimal:true}),
div46:i=>({prompt:`${(i+12)*12} ÷ 12 は？`,c:i+12}),
decmul46:i=>({prompt:`${(i+2)/10} × 3 は？`,c:(i+2)*3/10,decimal:true}),
decdiv46:i=>({prompt:`${(i+2)*2/10} ÷ 2 は？`,c:(i+2)/10,decimal:true}),
tri46:i=>({prompt:`底辺 ${i+4}cm、高さ 6cm の三角形の面積は 何cm²？`,c:(i+4)*3}),
unit46:i=>({prompt:`${(i+3)*5}円で5本のえんぴつ。1本は何円？`,c:i+3}),
prop46:i=>({prompt:`yはxに比例し、y＝3×x。x＝${i+2}のときyは？`,c:(i+2)*3}),
speed46:i=>({prompt:`${(i+3)*2}kmを2時間で進む速さは 時速何km？`,c:i+3}),

add344:i=>({prompt:`${123+i*11}＋${234+i*7} は？`,c:357+i*18}),
sub344:i=>({prompt:`${789-i*11}−${234+i*7} は？`,c:555-i*18}),
length44:i=>({prompt:`${i+2}cm は 何mm？`,c:(i+2)*10,opts:[i+2,(i+2)*100]}),
time44:i=>({prompt:`${i+1}時間は 何分？`,c:(i+1)*60,opts:[(i+1)*10,(i+1)*100]}),
volume44:i=>({prompt:`${i+1}L は 何dL？`,c:(i+1)*10,opts:[i+1,(i+1)*100]}),
word44:i=>({prompt:`1箱に ${i+2}こ。3箱では 何こ？`,c:(i+2)*3}),
place46:i=>({prompt:`100が ${i%9+1}こ、10が ${i%8+1}こ、1が 3こ。いくつ？`,c:(i%9+1)*100+(i%8+1)*10+3}),
clock46:i=>({prompt:`8時${i+10}分から8時${2*i+20}分までは 何分？`,c:10+i,opts:[9+i,11+i]}),
num79:i=>({prompt:`1000が ${i%9+1}こ、100が ${i%8+1}こ。いくつ？`,c:(i%9+1)*1000+(i%8+1)*100}),
mul46:i=>({prompt:`${12+i}×3 は？`,c:(12+i)*3}),
weight46:i=>({prompt:`${i+1}kg は 何g？`,c:(i+1)*1000,opts:[(i+1)*100,(i+1)*10]}),
perim46:i=>({prompt:`たて ${i+2}cm、横 ${i+5}cm の長方形の周りは 何cm？`,c:4*i+14}),

half79:i=>({prompt:`${(i+2)*4}この ${i%2?2:4}分の1は 何こ？`,c:(i+2)*(i%2?2:1),opts:[(i+2)*(i%2?1:2),(i+2)*4]}),
elapsed93:i=>({prompt:`9時${i+10}分から9時${i+20+i}分までは 何分？`,c:10+i}),
mulrev986:i=>({prompt:`${i%4+2} × □ ＝ ${(i%4+2)*(i+2)}。□は？`,c:i+2}),
mul223986:i=>({prompt:`${12+i} × ${13+i%3} は？`,c:(12+i)*(13+i%3)}),
circle3986:i=>({prompt:`半径 ${i+3}cm の円の直径は 何cm？`,c:2*(i+3),opts:[i+3,3*(i+3)]}),
areaL986:i=>({prompt:`重ならない ${i+2}×3cm と 2×4cm の長方形の面積の合計は 何cm²？`,c:(i+2)*3+8}),
fracmixed986:i=>({prompt:`${i+2}と1/3 を仮分数にすると？`,c:`${(i+2)*3+1}/3`,opts:[`${(i+2)*3}/3`,`${(i+2)*3+2}/3`]}),
poly986:i=>({prompt:`${i+4}角形の内角の和は 何度？`,c:(i+2)*180,opts:[(i+1)*180,(i+3)*180]}),
rhombus986:i=>({prompt:`対角線 ${i+4}cm と 6cm のひし形の面積は 何cm²？`,c:(i+4)*3}),
percentback986:i=>({prompt:`全体の25%が ${i+5}人なら全体は 何人？`,c:(i+5)*4,opts:[(i+5)*2,(i+5)*5]}),
prism986:i=>({prompt:`底面積 ${i+4}cm²、高さ 5cm の角柱の体積は 何cm³？`,c:(i+4)*5}),
circlelen986:i=>({prompt:`直径 ${i+3}cm の円周は 何cm？（円周率3.14）`,c:Number(((i+3)*3.14).toFixed(2)),decimal:true}),
mode986:i=>({prompt:`${i+1}、${i+2}、${i+2}、${i+3}、${i+4} の最頻値は？`,c:i+2}),

book1:i=>({prompt:`${i+2}この りんごと 2この みかん。りんごは なんこ？`,c:i+2}),
book2:i=>({prompt:`左から ${i+3}人 ならんでいます。いちばん 右の 人は 左から なんばんめ？`,c:i+3}),
book3:i=>({prompt:`${i%5+1}こと ${Math.floor(i/5)+2}こを あわせると？`,c:i%5+3+Math.floor(i/5)}),
book4:i=>({prompt:`${i+3}こから 2こ とると？`,c:i+1}),
book5:i=>({prompt:`はしを そろえた ${i+2}cm と ${i+4}cm。ながいのは 何cm？`,c:i+4,opts:[i+2,i+3]}),
book6:i=>({prompt:`赤 ${i+2}こ、青 ${i+3+i%4}こ。青は 赤より 何こ おおい？`,c:1+i%4}),
book7:i=>({prompt:`${10+i}は 10と いくつ？`,c:i,opts:[i+1,i+2]}),
book8:i=>({prompt:`みじかい はりが ${i+1}と${i+2}の あいだ、ながい はりが 6。なんじはん？`,c:`${i+1}じはん`,opts:[`${i+2}じはん`,`${i+1}じ`]}),
book9:i=>({prompt:`${i%5+1}＋2＋${Math.floor(i/5)+1} は？`,c:i%5+4+Math.floor(i/5)}),
book10:i=>({prompt:`${i+4+i%3}こと ${i+1}こでは いくつ ちがう？`,c:3+i%3}),
book11:i=>({prompt:`${i%5+6}＋${Math.floor(i/5)+5} は？`,c:i%5+11+Math.floor(i/5)}),
book13:i=>({prompt:`${i%5+11}−${Math.floor(i/5)+8} は？`,c:i%5+3-Math.floor(i/5)}),
book14:i=>({prompt:`10が ${i+1}つ、ばらが 3つ。いくつ？`,c:(i+1)*10+3}),
book15:i=>({prompt:`おなじ 大きさの ますが ${i+2}こ と ${i+5}こ。ひろいほうは 何ます？`,c:i+5,opts:[i+2,i+3]}),
book16:i=>({prompt:`ながい はりが ${i+1}を さしています。なんぷん？`,c:(i+1)*5,opts:[(i+1)*5+5,(i+1)*5-5]}),
book17:i=>({prompt:`${i+3}こに 2こ たして 1こ へると？`,c:i+4}),

 // dev1022: complete assessment coverage for the 22 preview units added in dev1020.
 table980:i=>({prompt:`表：赤 ${3+i}人、青 ${5+i%3}人。合計は何人？`,c:8+i+i%3}),
 big3digit980:i=>({prompt:`1万が ${1+i%5}こ、千が ${i+1}こ。数はいくつ？`,c:(1+i%5)*10000+(i+1)*1000}),
 frac4sub980:i=>({prompt:`${i+5}/${i+7} − 2/${i+7} は？（分母はそのまま）`,c:`${i+3}/${i+7}`,opts:[`${i+7}/${i+7}`,`${i+3}/${i+6}`]}),
 decdiv980:i=>({prompt:`${(i+3)*6/10} ÷ 0.6 は？`,c:i+3,opts:[(i+3)/10,(i+3)*10]}),
 frac5sub980:i=>({prompt:`1/${i+2} − 1/${(i+2)*2} は？`,c:`1/${(i+2)*2}`,opts:[`1/${i+2}`,`3/${(i+2)*2}`]}),
 multiple980:i=>({prompt:`${2*(i+1)} と ${3*(i+1)} の最小公倍数は？`,c:6*(i+1),opts:[3*(i+1),12*(i+1)]}),
 divisor980:i=>({prompt:`${4*(i+1)} と ${6*(i+1)} の最大公約数は？`,c:2*(i+1),opts:[4*(i+1),6*(i+1)]}),
 inverse980:i=>({prompt:`x × y = ${(i+3)*4}。x = 4 のとき y は？`,c:i+3}),
 ratio6part980:i=>({prompt:`${(i+3)*5}個を 2:3 に分けると、比の2にあたる数は？`,c:(i+3)*2,opts:[(i+3)*3,i+3]}),
 scale980:i=>({prompt:`${i+3}cmの辺を3倍に拡大すると何cm？`,c:(i+3)*3,opts:[i+3,(i+3)*2]}),
 mean6data980:i=>({prompt:`${i+8}、${i+2}、${i+5} の中央値は？`,c:i+5,opts:[i+8,i+2]}),
 order6data980:i=>({prompt:`上着 ${i+2}種類、スカート 3種類。組み合わせは何通り？`,c:(i+2)*3,opts:[(i+2)*3+1,(i+2)*2]}),
 // dev1021: ten further math units, separate five-question practice and certification sets.
 subdec980:i=>({prompt:`${(80+i)/10} − 1.2 は？`,c:(68+i)/10,decimal:true}),
 mul3digit980:i=>({prompt:`${123+i*7} × 3 は？`,c:(123+i*7)*3}),
 length980:i=>({prompt:`${2+i%4}km ${120+i*30}m は 何m？`,c:(2+i%4)*1000+120+i*30}),
 time980:i=>({prompt:`${1+i%3}時間 ${10+i*4}分 は 何分？`,c:(1+i%3)*60+10+i*4}),
 adddec980:i=>({prompt:`${(21+i)/100} ＋ 0.34 は？`,c:(55+i)/100,decimal:true}),
 round980:i=>({prompt:`${243+i*57} を 百の位までの概数にすると？`,c:Math.round((243+i*57)/100)*100}),
 areaunit980:i=>({prompt:`${2+i}m² は 何cm²？`,c:(2+i)*10000}),
 angletri980:i=>({prompt:`直角三角形の 一つの鋭角が ${21+i*5}°。もう一つは 何度？`,c:69-i*5}),
 para980:i=>({prompt:`底辺 ${4+i}cm、高さ ${3+i%4}cm の平行四辺形の面積は 何cm²？`,c:(4+i)*(3+i%4)}),
 trap980:i=>({prompt:`上底 ${2+i}cm、下底 ${6+i}cm、高さ ${2+i%4}cm の台形の面積は 何cm²？`,c:(4+i)*(2+i%4)}),
 count:i=>({prompt:`${'● '.repeat(i+2).trim()} は なんこ？`,c:i+2}),
 add43:i=>({prompt:`${21+10*Math.floor(i/5)+i%5} ＋ ${12+i%3} は？`,c:33+10*Math.floor(i/5)+i%5+i%3}),
 carry43:i=>({prompt:`${18+10*(i%5)} ＋ ${15+Math.floor(i/5)} は？`,c:33+10*(i%5)+Math.floor(i/5)}),
 sub43:i=>({prompt:`${55+10*Math.floor(i/5)+i%5} − ${21+i%3} は？`,c:34+10*Math.floor(i/5)+i%5-i%3}),
 borrow43:i=>({prompt:`${42+i*10%50} − ${17+i%3} は？`,c:25+i*10%50-i%3}),
 mul44:i=>({prompt:`${2+i%8} × ${3+Math.floor(i/8)} は？`,c:(2+i%8)*(3+Math.floor(i/8))}),
 div45:i=>({prompt:`${(2+i%5)*(3+Math.floor(i/5))} ÷ ${2+i%5} は？`,c:3+Math.floor(i/5)}),
 area45:i=>({prompt:`たて ${3+i%5}cm、横 ${4+Math.floor(i/5)}cm の長方形の面積は 何cm²？`,c:(3+i%5)*(4+Math.floor(i/5))}),
 avg45:i=>({prompt:`${2+i}、${4+i}、${6+i} の平均は？`,c:4+i}),
 volume45:i=>({prompt:`たて ${2+i%5}cm、横 3cm、高さ ${4+Math.floor(i/5)}cm の直方体の体積は 何cm³？`,c:(2+i%5)*3*(4+Math.floor(i/5))}),
 cyl46:i=>({prompt:`底面積 ${5+i}cm²、高さ ${2+i%3}cm の円柱の体積は 何cm³？`,c:(5+i)*(2+i%3)}),
 percent46:i=>({prompt:`${10+i*5}% は 小数でいくつ？`,c:(10+i*5)/100,decimal:true})
};
const langBank={"predicate988": [["「犬が 庭で 走る。」の述語は？", "走る", "犬が", "庭で"], ["「兄が 手紙を 書く。」の述語は？", "書く", "兄が", "手紙を"], ["「星が 空で 光る。」の述語は？", "光る", "星が", "空で"], ["「母が ごはんを 作る。」の述語は？", "作る", "母が", "ごはんを"], ["「雨が 静かに 降る。」の述語は？", "降る", "雨が", "静かに"], ["「鳥が 木に とまる。」の述語は？", "とまる", "鳥が", "木に"], ["「妹が 絵を かく。」の述語は？", "かく", "妹が", "絵を"], ["「魚が 海で 泳ぐ。」の述語は？", "泳ぐ", "魚が", "海で"], ["「風が 強く 吹く。」の述語は？", "吹く", "風が", "強く"], ["「父が 本を 読む。」の述語は？", "読む", "父が", "本を"]], "refer988": [["「本を借りた。それを読んだ。」の「それ」は何？", "本", "図書室", "机"], ["「りんごを買った。それを食べた。」の「それ」は何？", "りんご", "店", "かご"], ["「手紙を受け取った。それを開いた。」の「それ」は何？", "手紙", "郵便局", "切手"], ["「花を摘んだ。それを飾った。」の「それ」は何？", "花", "庭", "花びん"], ["「帽子を見つけた。それをかぶった。」の「それ」は何？", "帽子", "公園", "靴"], ["「写真を撮った。それを見せた。」の「それ」は何？", "写真", "山", "カメラ"], ["「鉛筆を買った。それを使った。」の「それ」は何？", "鉛筆", "店", "消しゴム"], ["「箱をもらった。それを開けた。」の「それ」は何？", "箱", "机", "紙"], ["「地図を広げた。それを見た。」の「それ」は何？", "地図", "道", "駅"], ["「絵を描いた。それを見せた。」の「それ」は何？", "絵", "筆", "画用紙"]], "modifier981_4": [["「赤い 花が 咲く。」の「花」を詳しく説明する言葉は？", "赤い", "花が", "咲く"], ["「小さな 鳥が 飛ぶ。」の「鳥」を詳しく説明する言葉は？", "小さな", "鳥が", "飛ぶ"], ["「白い 雲が 浮かぶ。」の「雲」を詳しく説明する言葉は？", "白い", "雲が", "浮かぶ"], ["「大きな 犬が 走る。」の「犬」を詳しく説明する言葉は？", "大きな", "犬が", "走る"], ["「古い 時計が 動く。」の「時計」を詳しく説明する言葉は？", "古い", "時計が", "動く"], ["「丸い 月が 見える。」の「月」を詳しく説明する言葉は？", "丸い", "月が", "見える"], ["「長い 列が できる。」の「列」を詳しく説明する言葉は？", "長い", "列が", "できる"], ["「黄色い 葉が 落ちる。」の「葉」を詳しく説明する言葉は？", "黄色い", "葉が", "落ちる"], ["「冷たい 風が 吹く。」の「風」を詳しく説明する言葉は？", "冷たい", "風が", "吹く"], ["「細い 道が 続く。」の「道」を詳しく説明する言葉は？", "細い", "道が", "続く"]], "idiom988": [["慣用句「手を貸す」の意味は？", "助ける", "手を洗う", "手を振る"], ["慣用句「耳を傾ける」の意味は？", "よく聞く", "耳をかく", "走る"], ["慣用句「目を丸くする」の意味は？", "驚く", "眠る", "笑う"], ["慣用句「口がかたい」の意味は？", "秘密を守る", "大声を出す", "食べない"], ["慣用句「足が棒になる」の意味は？", "歩き疲れる", "棒を持つ", "速く走る"], ["慣用句「胸を張る」の意味は？", "誇らしく思う", "泣く", "隠れる"], ["慣用句「頭が下がる」の意味は？", "感心する", "眠くなる", "忘れる"], ["慣用句「肩の荷が下りる」の意味は？", "気が楽になる", "荷物を買う", "肩を痛める"], ["慣用句「顔が広い」の意味は？", "知り合いが多い", "顔が大きい", "遠くを見る"], ["慣用句「息をのむ」の意味は？", "驚いて息が止まるように感じる", "水を飲む", "歌う"]], "connect981_5": [["雨が強くなった。（　）、試合が中止になった。最も適切な接続語は？", "そのため", "しかし", "たとえば"], ["何度も練習した。（　）、うまくいかなかった。最も適切な接続語は？", "しかし", "だから", "また"], ["果物が好きだ。（　）、りんごや桃が好きだ。最も適切な接続語は？", "たとえば", "しかし", "そのため"], ["まず米を洗う。（　）、水を入れる。最も適切な接続語は？", "次に", "しかし", "なぜなら"], ["参加できない。（　）、熱があるからだ。最も適切な接続語は？", "なぜなら", "しかし", "また"], ["この本は面白い。（　）、絵も美しい。最も適切な接続語は？", "また", "しかし", "なぜなら"], ["道が暗い。（　）、足元に注意する。最も適切な接続語は？", "そのため", "しかし", "たとえば"], ["気温は低い。（　）、日差しは暖かい。最も適切な接続語は？", "しかし", "だから", "そのため"], ["三角形は辺が三つある。（　）、三本の直線で囲まれた図形だ。最も適切な接続語は？", "つまり", "しかし", "そのため"], ["今日は休む。（　）、体調が悪いからだ。最も適切な接続語は？", "なぜなら", "また", "しかし"]], "summary981_6": [["朝は雨だった。昼には雲が消え、晴れた。 要点として最も適切なのは？", "昼には晴れた", "一日中雨だった", "夜に雪が降った"], ["犬も猫も、水を飲まないと元気に過ごせない。 要点として最も適切なのは？", "動物には水が必要", "犬だけ水が必要", "猫は水が不要"], ["図書室では静かに話し、本を丁寧に扱う。 要点として最も適切なのは？", "図書室ではマナーを守る", "本を捨てる", "大声を出す"], ["毎日少しずつ練習すると、前より上手になった。 要点として最も適切なのは？", "継続した練習で上達した", "練習をやめた", "最初から上手だった"], ["朝ごはんを食べると、午前中に元気に活動できる。 要点として最も適切なのは？", "朝食は活動の力になる", "昼食を抜く", "朝は寝るだけ"], ["公園のごみを拾うと、みんなが気持ちよく使える。 要点として最も適切なのは？", "ごみ拾いで公園をきれいにする", "公園を閉める", "ごみを増やす"], ["暑い日は水分をとり、日陰で休むことが大切だ。 要点として最も適切なのは？", "暑い日は水分と休憩が大切", "休まず走る", "水を飲まない"], ["友だちが困っていたので、二人で考えて解決した。 要点として最も適切なのは？", "協力して問題を解決した", "一人で帰った", "問題を増やした"], ["苗に水をやり、日当たりを考えたら葉が増えた。 要点として最も適切なのは？", "世話をして苗が育った", "苗が枯れた", "水をやめた"], ["読みたい本を決め、毎晩少しずつ読んで読み終えた。 要点として最も適切なのは？", "計画的に本を読み終えた", "本をなくした", "毎晩テレビを見た"]], "structure988": [["文章の構成を考えよう。「これから、町の公園について説明します。」はどの役割？", "話題の提示", "具体例", "結論"], ["文章の構成を考えよう。「例えば、東公園には大きな滑り台があります。」はどの役割？", "具体例", "話題の提示", "結論"], ["文章の構成を考えよう。「以上から、公園を大切に使うことが必要です。」はどの役割？", "結論", "話題の提示", "具体例"], ["文章の構成を考えよう。「なぜ早寝が大切なのでしょうか。」はどの役割？", "問いの提示", "答え", "具体例"], ["文章の構成を考えよう。「早寝をすると十分に休めるからです。」はどの役割？", "理由", "話題の提示", "問いの提示"], ["文章の構成を考えよう。「私が伝えたいのは、協力の大切さです。」はどの役割？", "主張", "具体例", "理由"], ["文章の構成を考えよう。「その理由は、一人では難しいこともできるからです。」はどの役割？", "理由", "主張", "問いの提示"], ["文章の構成を考えよう。「例えば、二人で重い箱を運ぶことができます。」はどの役割？", "具体例", "問いの提示", "結論"], ["文章の構成を考えよう。「このように、協力には大きな力があります。」はどの役割？", "結論", "具体例", "問いの提示"], ["文章の構成を考えよう。「まず、植物の育ち方について考えます。」はどの役割？", "話題の提示", "結論", "具体例"]],"book12":[["ボールのように まるい ものは？", "ビー玉", "本", "つみき"], ["たいらな めんが あり、つみやすい ものは？", "箱", "ビー玉", "ボール"], ["缶のような かたちは？", "円柱", "球", "立方体"], ["さいころのような かたちは？", "立方体", "球", "円柱"], ["まるい ボールを 床に おくと？", "ころがる", "四角い あとが つく", "つみかさなる"], ["みかんに にている かたちは？", "球", "立方体", "直方体"], ["ティッシュ箱に にている かたちは？", "直方体", "球", "円柱"], ["円柱の 缶を 横に たおすと？", "ころがる", "三角に なる", "平らに なる"], ["角が ない ものは？", "ボール", "さいころ", "箱"], ["箱を つみかさねやすい わけは？", "たいらな めんが ある", "ぜんぶ まるい", "角が ない"]],"book18":[["三角形の へんは いくつ？", "3", "4", "2"], ["四角形の かどは いくつ？", "4", "3", "5"], ["正方形の へんは いくつ？", "4", "2", "3"], ["丸には かどが いくつ ある？", "0", "1", "2"], ["直角二等辺三角形2つを 長いへんで 合わせると？", "正方形", "丸", "五角形"], ["長方形を 対角線で 切ると 何が 2つ できる？", "三角形", "丸", "五角形"], ["三角形を つくるには まっすぐな 棒が 何本 いる？", "3", "2", "4"], ["四角形を つくるには まっすぐな 棒が 何本 いる？", "4", "3", "5"], ["同じ 大きさの 正方形2つを へんで つなぐと？", "長方形", "三角形", "丸"], ["三角形の かどは いくつ？", "3", "4", "5"]],"hira":[["「カメ」を ひらがなで かくと？","かめ","かね","かぬ"],["「トリ」を ひらがなで かくと？","とり","たり","とる"],["「ハナ」を ひらがなで かくと？","はな","はね","ほな"],["「ミミ」を ひらがなで かくと？","みみ","まみ","みめ"],["「クツ」を ひらがなで かくと？","くつ","くち","けつ"],["「ホシ」を ひらがなで かくと？","ほし","はし","ほち"],["「ユキ」を ひらがなで かくと？","ゆき","よき","ゆけ"],["「ソラ」を ひらがなで かくと？","そら","さら","そる"],["「イシ」を ひらがなで かくと？","いし","いち","うし"],["「フネ」を ひらがなで かくと？","ふね","ふぬ","ほね"]],"kata":[["「め」を カタカナで かくと？","メ","ヌ","ネ"],["「ぬ」を カタカナで かくと？","ヌ","ス","メ"],["「れ」を カタカナで かくと？","レ","ル","ワ"],["「せ」を カタカナで かくと？","セ","サ","ヒ"],["「ふ」を カタカナで かくと？","フ","ワ","ウ"],["「も」を カタカナで かくと？","モ","テ","ミ"],["「へ」を カタカナで かくと？","ヘ","ハ","ニ"],["「つ」を カタカナで かくと？","ツ","シ","ソ"],["「そ」を カタカナで かくと？","ソ","ン","ツ"],["「き」を カタカナで かくと？","キ","チ","ギ"]],"word":[["あめの ひに さす もの は どれ？","かさ","くつ","さら"],["てがみを いれる もの は どれ？","ふうとう","まくら","ぼうし"],["じかんを しらべる もの は どれ？","とけい","はさみ","つくえ"],["みずを のむ ときに つかう もの は どれ？","コップ","くし","えんぴつ"],["かみを きる もの は どれ？","はさみ","けしごむ","ほん"],["よる そらに みえる もの は どれ？","ほし","いす","くつ"],["あしに はく もの は どれ？","くつ","てぶくろ","ぼうし"],["ねる ときに あたまを のせる もの は どれ？","まくら","さら","かぎ"],["ドアを あける ための もの は どれ？","かぎ","スプーン","ノート"],["えを かく ときに つかう もの は どれ？","クレヨン","おさら","かばん"]],"kanji":[["「雨」の よみかたは？","あめ","ゆき","そら"],["「耳」の よみかたは？","みみ","め","くち"],["「花」の よみかたは？","はな","くさ","き"],["「石」の よみかたは？","いし","つち","すな"],["「空」の よみかたは？","そら","うみ","やま"],["「手」の よみかたは？","て","あし","め"],["「虫」の よみかたは？","むし","とり","さかな"],["「糸」の よみかたは？","いと","ぬの","かみ"],["「犬」の よみかたは？","いぬ","ねこ","うし"],["「貝」の よみかたは？","かい","いし","はな"]],"particles":[["わたし（　） うたを うたう。","は","を","へ"],["パン（　） たべます。 目的を表す助詞は？","を","は","へ"],["えき（　） むかう。","へ","を","が"],["ぼく（　） えを かく。","は","を","へ"],["くつ（　） はきます。 動作の対象を表す助詞は？","を","へ","は"],["みなみ（　） すすむ。","へ","を","が"],["いもうと（　） ほんを よむ。","は","を","へ"],["おちゃ（　） のみます。 動作の対象を表す助詞は？","を","へ","は"],["こうえん（　） でかける。","へ","を","が"],["わたし（　） はなを かざる。","は","へ","を"]],"smallkana":[["「がつこう」を ただしく かくと？","がっこう","がつこう","がこう"],["「らつぱ」を ただしく かくと？","らっぱ","らつぱ","らぱ"],["「きゆうり」を ただしく かくと？","きゅうり","きゆうり","きょうり"],["「ちよきん」を ただしく かくと？","ちょきん","ちよきん","ちゅきん"],["「おちや」を ただしく かくと？","おちゃ","おちや","おちゅ"],["「しゆくだい」を ただしく かくと？","しゅくだい","しゆくだい","しょくだい"],["「につき」を ただしく かくと？","にっき","につき","にき"],["「いつしよ」を ただしく かくと？","いっしょ","いつしよ","いしょ"],["「きやく」を ただしく かくと？","きゃく","きやく","きょく"],["「ちゆうい」を ただしく かくと？","ちゅうい","ちゆうい","ちょうい"]],"subject981_3":[["「鳥が 空を 飛ぶ。」の主語は？","鳥が","空を","飛ぶ"],["「弟が 牛乳を 飲む。」の主語は？","弟が","牛乳を","飲む"],["「花が 庭で 咲く。」の主語は？","花が","庭で","咲く"],["「母が 台所で 料理する。」の主語は？","母が","台所で","料理する"],["「風が 強く 吹く。」の主語は？","風が","強く","吹く"],["「魚が 海で 泳ぐ。」の主語は？","魚が","海で","泳ぐ"],["「先生が 本を 読む。」の主語は？","先生が","本を","読む"],["「雨が 静かに 降る。」の主語は？","雨が","静かに","降る"],["「猫が いすで 眠る。」の主語は？","猫が","いすで","眠る"],["「友だちが 手紙を 書く。」の主語は？","友だちが","手紙を","書く"]],"connect981_4":[["雨が降った。（　）、試合は中止になった。","だから","しかし","たとえば"],["急いだ。（　）、電車に間に合わなかった。","しかし","だから","つまり"],["果物が好きだ。（　）、りんごが好きだ。","たとえば","しかし","だから"],["朝食を食べた。（　）、歯をみがいた。","そのあと","しかし","なぜなら"],["道が凍っていた。（　）、ゆっくり歩いた。","だから","しかし","たとえば"],["晴れていた。（　）、風は冷たかった。","しかし","だから","そのため"],["赤い花もある。（　）、白い花もある。","また","しかし","だから"],["明日は休みだ。（　）、学校へは行かない。","だから","しかし","たとえば"],["練習した。（　）、本番では失敗した。","しかし","だから","つまり"],["水を入れる。（　）、粉を加える。","次に","しかし","なぜなら"]],"respect981_5":[["先生の行動を表す尊敬語は？「言う」","おっしゃる","申す","申し上げる"],["先生の行動を表す尊敬語は？「見る」","ご覧になる","拝見する","見る"],["先生の行動を表す尊敬語は？「食べる」","召し上がる","いただく","食べる"],["先生の行動を表す尊敬語は？「来る」","いらっしゃる","参る","来る"],["先生の行動を表す尊敬語は？「する」","なさる","いたす","する"],["先生の行動を表す尊敬語は？「いる」","いらっしゃる","おる","いる"],["自分の行動をへりくだって表す謙譲語は？「言う」","申す","おっしゃる","言う"],["自分の行動をへりくだって表す謙譲語は？「見る」","拝見する","ご覧になる","見る"],["自分の行動をへりくだって表す謙譲語は？「聞く」","うかがう","お聞きになる","聞く"],["自分の行動をへりくだって表す謙譲語は？「行く」","参る","いらっしゃる","行く"]],"evidence988":[["主張「図書室の開館時間を延ばしたい」を支える根拠として最も適切なのは？","放課後に利用したい児童が多数いる","図書室の壁は白い","校庭には木がある"],["主張「通学路に街灯を増やしたい」を支える根拠として最も適切なのは？","夕方は暗く足元が見えにくい場所がある","学校の屋根は赤い","昼食はパンだった"],["主張「水道の水を節約したい」を支える根拠として最も適切なのは？","水を出し続けると多くの水が使われる","水道の横に花がある","今日は月曜日だ"],["主張「給食の残りを減らしたい」を支える根拠として最も適切なのは？","毎日多くの食べ残しが出ている","食堂の時計は丸い","校歌を歌った"],["主張「校庭に日陰を増やしたい」を支える根拠として最も適切なのは？","夏は日差しが強く休む場所が少ない","校庭の門は青い","冬に雪が降った"],["主張「本の貸出冊数を増やしたい」を支える根拠として最も適切なのは？","読みたい本が同時に何冊もあるという声が多い","本棚は木でできている","図書室には窓がある"],["主張「廊下は歩こう」を支える根拠として最も適切なのは？","走ると曲がり角で人とぶつかる危険がある","廊下の壁は白い","教室には黒板がある"],["主張「地域のごみ拾いを続けたい」を支える根拠として最も適切なのは？","活動後に道のごみが減った","公園に時計がある","今日は晴れている"],["主張「朝食をとる習慣を大切にしたい」を支える根拠として最も適切なのは？","朝食は午前中の活動に必要なエネルギーを補う","茶わんは丸い","机は木でできている"],["主張「花壇に水やりの当番を作りたい」を支える根拠として最も適切なのは？","水やりを忘れる日があり植物がしおれた","花壇の近くに門がある","校庭に砂がある"]]};
/* dev1035: fixed geometry question banks for existing course IDs. */
Object.assign(langBank,{"shape":[["○ は どんな かたち？","まる","さんかく","しかく"],["△ は どんな かたち？","さんかく","まる","しかく"],["□ は どんな かたち？","しかく","さんかく","まる"],["かどが ない かたちは？","○","△","□"],["かどが 3つ ある かたちは？","△","○","□"],["しかくを えらぼう。","□","○","△"],["まるを えらぼう。","○","□","△"],["さんかくを えらぼう。","△","□","○"],["□ の かどは いくつ？","4つ","3つ","0こ"],["○ △ ○ の なかで、ひとつだけ ちがう かたちは？","△","○","□"]],"shape79":[["三角形は 何本の 直線で かこまれている？","3本","4本","5本"],["四角形の ちょう点は いくつ？","4つ","3つ","5つ"],["△ の へんは 何本？","3本","2本","4本"],["□ と △ の うち、へんが 多いのは？","□","△","同じ"],["4本の 直線で かこまれた かたちは？","四角形","三角形","円"],["三角形の ちょう点は いくつ？","3つ","2つ","4つ"],["四角形は 何本の 直線で かこまれている？","4本","3本","6本"],["△ と □ の ちょう点は 合わせて いくつ？","7つ","6つ","8つ"],["3本の 直線で かこまれた かたちは？","三角形","四角形","円"],["へんが 3本の 図形と 4本の 図形は、どちらが へんが 少ない？","3本の 図形","4本の 図形","同じ"]],"right93":[["直角の 形に いちばん近いのは？","本の かど","ボールの まわり","ななめの 線"],["長方形の 4つの 角は どんな 角？","すべて直角","すべて鋭い角","直角はない"],["正方形の 4つの へんの 長さは？","すべて同じ","すべてちがう","3本だけ同じ"],["長方形の 向かい合う へんの 長さは？","同じ","必ずちがう","決まらない"],["角が すべて直角で、4辺が すべて5cmの 図形の 最も具体的な 名前は？","正方形","三角形","円"],["正方形には 直角が いくつある？","4つ","2つ","0こ"],["長方形には ちょう点が いくつある？","4つ","3つ","5つ"],["長方形の 角の 大きさは、正方形の 角と くらべて？","同じ","必ず小さい","必ず大きい"],["たて3cm、横5cmの 長方形で、横の 向かい側の へんは 何cm？","5cm","3cm","8cm"],["1辺が 4cmの 正方形で、ほかの へんは 何cm？","4cm","2cm","8cm"]],"angle45":[["直角の 大きさは 何度？","90度","45度","180度"],["30度と40度を 合わせると 何度？","70度","60度","80度"],["180度から50度を 引くと 何度？","130度","120度","140度"],["一周の 角度は 何度？","360度","180度","90度"],["90度より 小さい 角は どれ？","60度","100度","180度"],["直角2つ分の 大きさは 何度？","180度","90度","270度"],["45度と25度を 合わせると 何度？","70度","60度","75度"],["90度から35度を 引くと 何度？","55度","45度","65度"],["半周の 角度は 何度？","180度","90度","360度"],["90度より 大きく180度より 小さい 角は？","120度","80度","200度"]]});
const separate1021=new Set(["big46", "unlike46", "decprod46", "ratio45", "circle45", "fm46", "fd46", "prism994","fraction93", "frac45", "fracsub46", "rem46", "dec46", "div46", "decmul46", "decdiv46", "tri46", "unit46", "prop46", "speed46","add344","sub344","length44","time44","volume44","word44","place46","clock46","num79","mul46","weight46","perim46","half79","elapsed93","mulrev986","mul223986","circle3986","areaL986","fracmixed986","poly986","rhombus986","percentback986","prism986","circlelen986","mode986","book1","book2","book3","book4","book5","book6","book7","book8","book9","book10","book11","book13","book14","book15","book16","book17","table980","big3digit980","frac4sub980","decdiv980","frac5sub980","multiple980","divisor980","inverse980","ratio6part980","scale980","mean6data980","order6data980","subdec980", "mul3digit980", "length980", "time980", "adddec980", "round980", "areaunit980", "angletri980", "para980", "trap980"]);
function questions(k,challenge=false){if(separate1021.has(k))return shuffle(Array.from({length:5},(_,i)=>extra[k](i+(challenge?0:5)))).map(q=>({prompt:q.prompt,c:q.c,opts:shuffle(q.opts?[q.c,...q.opts]:q.decimal?[q.c,Number((q.c+.2).toFixed(2)),Number((q.c-.1).toFixed(2))]:k==='round980'?[q.c,q.c-100,q.c+100]:k==='areaunit980'?[q.c,q.c/10,q.c/100]:[q.c,q.c-1,q.c+1])}));if(Object.hasOwn(langBank,k))return shuffle(langBank[k].slice(challenge?0:5,challenge?5:10)).map(([prompt,c,...opts])=>({prompt,c,opts:shuffle([c,...opts])}));if(Object.hasOwn(extra,k))return shuffle(Array.from({length:5},(_,i)=>extra[k](i+(challenge?0:5)))).map(q=>({prompt:q.prompt,c:q.c,opts:shuffle(q.decimal?[q.c,Number((q.c+.1).toFixed(2)),Number((q.c/10).toFixed(3))]:[q.c,q.c-1,q.c+1])}));return shuffle((bank[k]||[]).slice(challenge?0:5,challenge?5:10)).map(([a,b])=>{const c=k==='add'?a+b:k==='sub'?a-b:Math.max(a,b);return {prompt:k==='compare'?`${a} と ${b}、おおきい かずは？`:`${a} ${k==='add'?'＋':'−'} ${b} は？`,c,opts:shuffle(k==='compare'?[a,b]:[c,c-1,c+1])}})}
const supported=k=>Object.hasOwn(bank,k)||Object.hasOwn(extra,k)||Object.hasOwn(langBank,k);
const records=()=>Array.isArray(s.assessment998)?s.assessment998:[];
function certified(k){return records().some(r=>r?.k===k&&r.n===5&&r.correct>=4)}
const eligible=(g,t,k)=>['math','lang'].includes(t)&&/^[1-6]$/.test(String(g))&&HMCourse995.keys(g,t).includes(k)&&supported(k)&&HMCourse995.metrics(s,k).state==='ready';
const elapsedBase=elapsed;elapsed=function(){return elapsedBase.apply(this,arguments)+records().filter(r=>r?.date===day()).reduce((a,r)=>a+(Number.isFinite(r.seconds)&&r.seconds>0?r.seconds:0),0)};
function map(g,t){gradeMenu45(g,t);app.querySelector('.academyTabs746 [data-key="quick"]')?.click()}
function open(g,t,k,challenge=false){
 if(!eligible(g,t,k)||session||app.querySelector('.assessment998'))return false;
 if(studyLimitReached709()){studyLimitScreen709();return false}
 const owner=s,qs=questions(k,challenge),begin=Date.now();let i=0,correct=0,locked=false,ended=false,timer;const answers=[];
 const panel=E('section','lesson996 assessment998'),live=()=>s===owner&&panel.isConnected;
 const seconds=()=>Math.max(1,Math.ceil((Date.now()-begin)/1000));
 app.replaceChildren(panel);
 function stopIfLimit(){if(!live()||ended)return false;if(studyLimitReached709(seconds())){finish('limit');return true}return false}
 function draw(){if(stopIfLimit())return;panel.replaceChildren();
 panel.append(E('h3','',challenge?'③ チャレンジ':'④ 確認テスト'));
 const progress=E('div','assessmentProgress1022');progress.append(E('span','',`${units[k][1]}：${i+1} / 5`));const bar=E('progress');bar.max=5;bar.value=i;bar.setAttribute('aria-label','回答済みの問題数');progress.append(bar);panel.append(progress);
 const guide=E('div','assessmentGuide1022');const portrait=E('img');portrait.src='assets/npc737-teacher-guide.webp';portrait.alt='';guide.append(portrait,E('p','',challenge?'ヒントなしで こたえよう。1もんずつ こたえを たしかめるよ。':'ヒントなしで こたえよう。こたえは さいごに わかるよ。'));panel.append(guide,E('h2','assessmentQuestion1022',qs[i].prompt));
 // dev1028: countable visual examples, with textual questions kept for read-aloud.
 const visualCounts=k==='book1'?[{n:qs[i].c,symbol:'🍎',label:'りんご'},{n:2,symbol:'🍊',label:'みかん'}]:null;
 if(visualCounts){const visual=E('div','assessmentVisual1028');visual.setAttribute('aria-hidden','true');visual.style.cssText='display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:8px 0';for(const group of visualCounts){const row=E('div');row.style.cssText='display:flex;flex-wrap:wrap;max-width:240px;gap:4px;justify-content:center;padding:8px;border:1px solid #e0b5ca;border-radius:12px;background:#fff9f2';for(let j=0;j<group.n;j++){const item=E('span','',group.symbol);item.style.fontSize='24px';row.append(item)}visual.append(row)}panel.append(visual)}
 if(k!=='kanji')panel.append(B('🔊 もんだいを きく',()=>{if(live()&&!ended&&!stopIfLimit())speak(qs[i].prompt)}));
 const current=i,choices=E('div','lessonChoices996');
 for(const v of qs[i].opts)choices.append(B(String(v),()=>{if(!live()||ended||locked||i!==current||stopIfLimit())return;locked=true;answers.push({prompt:qs[i].prompt,chosen:v,correct:qs[i].c});correct+=Number(v===qs[i].c);if(challenge){choices.querySelectorAll('button').forEach(b=>b.disabled=true);panel.append(E('p','',v===qs[i].c?'せいかい！':'こたえは '+qs[i].c+' だよ。'),B(i===4?'結果を みる':'つぎの もんだい',()=>{if(!live()||ended||i!==current||stopIfLimit())return;i++;if(i===5)finish('complete');else{locked=false;draw()}}));}else{i++;if(i===5)finish('complete');else{locked=false;draw()}}}));
 panel.append(choices,B(challenge?'チャレンジを やめる':'テストを やめる',()=>{if(live()&&!ended&&!stopIfLimit())finish('abort')}));
 }
 function finish(reason){
  if(!live()||ended)return;ended=true;clearInterval(timer);
  const complete=reason==='complete';
  const row={k,n:complete&&!challenge?5:0,correct:complete&&!challenge?correct:0,date:day(),at:Date.now(),seconds:seconds()};if(challenge){row.mode='challenge';row.challengeCorrect=correct;row.challengeAnswered=complete?5:i+Number(locked);}
  if(!complete)row.interrupted=reason;
  panel.replaceChildren(E('h3','',complete?(challenge?'チャレンジの結果':'④ 確認テストの結果'):reason==='limit'?'きょうの べんきょうじかんに なったよ':'テストを 中断したよ'));
  if(complete)panel.append(E('p','',`${correct} / 5 もん せいかい`),E('strong','',challenge?(correct>=4?'確認テストに すすんでみよう！':'もういちど れんしゅうしよう。'):correct>=4?'合格！ この単元の確認テストに合格したよ。':'もういちど れんしゅうしよう。'));
  else panel.append(E('p','','テストの合格記録はつかないよ。べんきょうした時間は記録するね。'));
  // dev1025: reveal incorrect answers only after a completed test, without changing its record or rewards.
  if(complete&&!challenge){
   const missed=answers.filter(a=>a.chosen!==a.correct);
   if(missed.length){
    const review=E('details','assessmentReview1025');review.append(E('summary','','まちがえた もんだいを ふりかえる'));
    const list=E('ol','');for(const a of missed){const item=E('li','');item.append(E('strong','',a.prompt),E('p','','えらんだ こたえ：'+a.chosen),E('p','','せいかい：'+a.correct));list.append(item)}review.append(list);panel.append(review);
   }else panel.append(E('p','assessmentReview1025','ぜんもん せいかい！'));
  }

  const msg=E('p','','');msg.setAttribute('role','status');let saved=false;
  const leave=B('学習マップへ もどる',()=>{if(live()&&saved)map(g,t)});leave.disabled=true;
  const persist=()=>{if(!live()||saved)return;const old=s.assessment998;s.assessment998=[...records(),row];let ok=false;try{ok=save()!==false}catch(e){}if(!ok){if(old===undefined)delete s.assessment998;else s.assessment998=old;msg.textContent='保存できなかったよ。もういちど 保存してね。';return}saved=true;retry.disabled=true;msg.textContent='保存したよ。';if(reason==='limit')studyLimitScreen709();else if(reason==='abort')map(g,t);else {leave.disabled=false;if(challenge){panel.append(B('④ 確認テストへ',()=>{if(!live()||!saved)return;map(g,t);open(g,t,k)}));}}};
  const retry=B('もういちど 保存',persist);panel.append(msg,retry,leave);persist();
 }
 timer=setInterval(()=>{if(!live()){clearInterval(timer);return}stopIfLimit()},250);
 draw();return true
}
function decorate(g,t){const root=app.querySelector('.course995');if(!root||!['math','lang'].includes(t))return;const available=HMCourse995.keys(g,t).filter(supported);const summary=root.querySelector('.courseSummary995');if(summary)summary.append(E('span','assessmentSummary1022',`確認テスト合格 ${available.filter(certified).length} / ${available.length} 単元（テスト整備済み）`));for(const k of [...Object.keys(bank),...Object.keys(extra),...Object.keys(langBank)]){const b=root.querySelector(`[data-unit995="${k}"]`);if(!b)continue;const status=E('small','courseStatus995',certified(k)?'確認テスト合格済み':'確認テスト：練習目標達成後に挑戦');b.append(status);if(eligible(g,t,k)){const test=B('確認テストに ちょうせん',()=>open(g,t,k));test.className='assessmentStart998';test.dataset.test998=k;const ch=B('③ チャレンジ',()=>open(g,t,k,true));ch.dataset.challenge1003=k;b.after(ch,test)}}}
const gradeBase=gradeMenu45;gradeMenu45=function(g=s.grade,t='math'){const r=gradeBase.apply(this,arguments);decorate(g,t);return r};
const nextBase=next;next=function(...a){const z=session,owner=s;const r=nextBase.apply(this,a);const ctx=z?.course995;if(ctx?.owner===owner&&s===owner&&!session&&eligible(ctx.g,ctx.t,z.k)){const host=app.querySelector('.courseResult995');if(host)host.append(B('③ チャレンジ',()=>open(ctx.g,ctx.t,z.k,true)),B('④ 確認テストに ちょうせん',()=>open(ctx.g,ctx.t,z.k)))}return r};
window.HMAssessment998={questions,eligible,certified,open,keys:()=>[...Object.keys(bank),...Object.keys(extra),...Object.keys(langBank)]};
})();
