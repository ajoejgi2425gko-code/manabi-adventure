/* Friendship activities. The campaign owns bonds and inventory. Personal messages live with the active profile. */
const HMFriends1423=(()=>{
 const ranks=['おともだち','なかよし','だいのなかよし','しんゆう','ずっとしんゆう','こころの とも','きせきの ふたり'];
 const thresholds=[0,5,10,15,20,50,100];
 const favorites={aqua:'gem',flare:'grab',flora:'maid',luna:'memory',stella:'lights'};
 const chapters=[35,50,75,100];
 // Each pair makes something together. The first choice returns in the ending.
 const projects={
  aqua:[
   ['いずみの がっき','しずくの おとで、きょくを つくりたいな。なにに おとす？','かいがら','カラン！ うみまで きこえそう。','はっぱ','ポン！ かえるが へんじしたよ。'],
   ['あめの リズム','あめが はやくて、ついて いけないよ。','てを たたこう','パン、パン！ わたしにも できた！','ひとやすみ','あっ、あめが やさしく なったよ。'],
   ['ちいさな おきゃくさま','おさかなが あつまってきたよ。どうやって きかせよう？','みずに てを いれる','ゆびさきから おとが つたわるよ！','いっしょに うたう','おくちを パクパク、まねしてる！'],
   ['いずみの おんがくかい','さいごの おと、どうする？','せーので ならす','いずみが まるごと ひびいたね！','そっと ならす','しーっ。みんな めを とじて きいてるよ。']],
  flare:[
   ['ひろばの ぶたい','こんどは ふたりで おどろう！ めじるしは なにがいい？','あかい リボン','くるっと まわると、ほのおみたい！','きんの すず','あしおとまで おんがくに なるね！'],
   ['ふたりの ステップ','わたし、ひとりで はやく なっちゃうんだ。','てを つなごう','きみの テンポが わかったよ！','かけごえを かけよう','いち、に！ ぴったりだね！'],
   ['かぜの いたずら','かぜで ぼうしが とんじゃった！','おどって おいかける','ジャンプで キャッチ！','ポーズを きめる','わあ、ぼうしが あたまに もどってきた！'],
   ['ほのおの カーテンコール','はくしゅが とまらないよ！','もういちど おどる','こんどは みんなも いっしょだ！','おじぎを する','おでこが ごっつん！ ふふっ、これも ぴったり！']],
  flora:[
   ['ひみつの はちうえ','ふたりの おはなを そだてましょう。どの はちに する？','ハートの はち','つたも ハートに まいてみよう。','しろい はち','ふたりの なまえを かきましょう。'],
   ['ねぼすけの め','まだ めが でないの。','うたって みよう','あら、つちが すこし うごいたわ。','そっと まとう','みて！ ちいさな みどりの あたま！'],
   ['ふたつの つぼみ','つぼみが ふたつ、はなれて さいちゃいそう。','はちを まわそう','おひさまを おいかけて ならんだわ。','そのままで いいよ','そうね、べつべつの けしきが みえるね。'],
   ['おそろいの はな','さいたよ！ この おはなを どうする？','おへやに かざる','あさが くるのが たのしみに なるね。','たねを わけよう','らいねんは みんなの おにわで あえるね。']],
  luna:[
   ['ゆめの えほん','ふたりの えほんを かきたいの。しゅじんこうは？','つきの うさぎ','ながい みみで ゆめを あつめるの。','ほしの こねこ','しっぽの さきが きらきらだね。'],
   ['そらの とびら','とびらに かぎが かかってる。どうする？','ノック してみる','むこうからも コンコン！','あいことばを いう','「おやすみ」で ひらいたよ！'],
   ['まっしろな ページ','つづきが おもいうかばないの。','えを かこう','きみの えから おはなしが あふれてくるよ。','よはくを のこそう','よむ ひとが ゆめを かけるね。'],
   ['おやすみの つづき','さいごの ページ、なんて かこう？','また あした','うん。ゆめでも きみに あいたいな。','ここから はじまり','ほんを とじたら わたしたちの ばんだね。']],
  stella:[
   ['ふたりの ほしぞら','まだ なまえの ない ほしを つなぐわよ。どんな かたち？','ほしの ドレス','すそに ぎんがを かざりましょう！','そらの こぶね','つきまで こいで いけそうね！'],
   ['くもの むこう','くもで ほしが みえないわ。','おぼえた ばしょを かく','すごい！ ひとつも わすれてないのね。','かぜを よぼう','くもの すきまに みえたわ！'],
   ['まよいぼし','ひとつだけ はなれた ほしが あるわ。','せんを のばそう','とおくても つながったわ！','めじるしに しよう','これなら すぐに みつかるわね。'],
   ['あたらしい せいざ','はじめて だれに みせようか？','ミティを よぼう','もう そらで まってるわ！','ふたりで みよう','きょうだけは わたしたちの ひみつね。']]
 };
 const cast={
  aqua:['いずみ','bg-pond-after','art729-aqua-cheer','いっしょに あそんだ ひ','なみの おまもり','pond','いっしょに なみの おとを きかない？','ひみつの いりえに、ふたりの なまえを つけたの。','いりえで ひろった かいがらを みせたいな！','どんなに うみが ひろくても、きみの こえは すぐに わかるよ。','なみが ひくと、すなの うえに ちいさな ほしが のこったよ。','こがねいろの さかなに あったよ。つぎは いっしょに さがそうね。','ribbon'],
  flare:['ひろば','bg-ball','art729-flare-joy','リズムダンス','ほのおの リボン','lantern','あたらしい ステップ、いっしょに やろう！','ほんとうは ぶたいに でる まえ、ひざが ふるえるんだ。','ふたりだけの ダンスを つくりに きたよ！','ころんでも わらって おきられるのは、きみが となりに いるからだよ！','あさから くるっと まわったら、ねこも まねしたよ！','あしたは てびょうしに あわせて おどってみようよ。','shell'],
  flora:['はなばたけ','bg-forest','art730-flora-joy','ブーケづくり','はなびらの ブローチ','tree','おはなを いっしょに つみに いかない？','まいあさ、おはなに きみの おはなしを しているの。','ふたりで そだてた おはなが さいたよ！','きみが くれた やさしさ、こんどは わたしが たくさん さかせるね。','つぼみに あさつゆが ひとつ。まるで ほうせきみたい。','ちょうちょが おはなの あいだを おさんぽしていたよ。','page'],
  luna:['つきの にわ','bg-castle-night','art745-luna-cheer','おつきさまの えあわせ','つきの しおり','dream','おつきさまの カード、いっしょに めくろう？','うれしかった ことだけを かく ノートが あるの。きみの ことばも あるよ。','きのうの ゆめの つづき、きいてくれる？','なにも いわなくても、となりに いるだけで ほっとするの。ずっと いっしょね。','こんやの つきは ふねの かたち。どこへ いくのかしら。','ゆめの なかで きみに あったよ。ふたりで そらを とんだの。','seed'],
  stella:['ほしの おか','bg-star-after','art730-stella-joy','せいざつなぎ','ほしくずの ティアラ','star','ふたりで ほしを つないで みましょう！','じつは、いちばんぼしを みるたびに きみの ことを おもうの。','ふたりだけの せいざを みつけたわ！','はなれていても おなじ ほしが みえるわ。これからも ずっと しんゆうね。','ほしの ちずに あたらしい しるしを かいたよ。','おしろの まどから ながれぼしが みえたわ。きみも みた？','amber']
 };
 // Each response is valid and becomes part of the next conversation.
 const chats={
  aqua:[
   ['あめの ひ、なにして あそぶ？','みずたまりを ぴょん！','ちいさな にじが できたね！','まどべで えほん','あめの おとを ききながら よもう。','かさを ならべる','おそろいの しずくが おちてくるよ。'],
   ['すいえいが にがてな こに、どう おしえよう？','てを つなぐ','そばに いると あんしん できるね。','あしから ゆっくり','あせらずに できるね！','みずあそびから','たのしむ ことが いちばんだね。']],
  flare:[
   ['おまつりの いしょう、どれに しよう？','あかい マント','まわると ほのおみたいだね！','きんの くつ','あしもとから きらきらだ！','ピンクの リボン','ふたりで おそろいに しよう！'],
   ['ダンスで しっぱいして、くやしいな。','すこし やすもう','おみずを のんだら ほっとしたよ。','いっしょに れんしゅう','ふたりなら もういちど できそう！','できた ところも あったよ','そうだね。さいしょの ジャンプは だいせいこう！']],
  flora:[
   ['ことりの おうち、どこに おこうかな？','きの えだ','はっぱが やねに なるね。','まどの そば','あさの うたが きこえそう！','おはなの そば','いい かおりで ねむれそうね。'],
   ['おはなに げんきが ないの。どうしよう？','つちを みよう','かわいているね。おみずを あげよう。','ひかげに うつそう','ひざしが つよかったのね。','いっしょに ようすを みよう','ひとりで しんぱいしなくて いいのね。']],
  luna:[
   ['ねむれない よる、どうしてる？','ほしを かぞえる','わたしも いっしょに かぞえるね。','ぬいぐるみを だく','ふわふわで あったかいね。','すきな ほんを よむ','つづきは ゆめで よめるかも。'],
   ['みんなの まえで おはなしするの、きんちょうしちゃう。','わたしも きんちょうするよ','わたしだけじゃ ないのね。','いっしょに れんしゅうしよう','まず きみに きいて ほしいな。','となりに いるよ','きみの かおを みたら おちつきそう。']],
  stella:[
   ['ほしの ちずに、なにを かきこむ？','おしろ','かえる ばしょが すぐ わかるね。','ひみつの みち','ふたりで たんけんしましょう。','ハート','ここを まちあわせに しましょう！'],
   ['みんなの おねがいが ちがうの。どう きめたら いい？','じゅんばんに きこう','だいじな ことが わかりそうね。','まぜて みよう','あたらしい あそびが できそう！','こうたいで えらぼう','みんなの たのしみが ふえるわね。']]
 };
 const tomorrow={
aqua:['いりえに ふねを うかべよう。なにで つくる？','おおきな はっぱ','しずくの おきゃくさんが のったよ！','かいがら','ちいさな カニに ぴったり！','こおり','とける まえに しゅっぱつ！'],
flare:['おどりの さいごの ポーズ、どうする？','てで ハート','ふたりで おおきな ハートに しよう！','ウインク','せえのっ！ あれ、りょうめ とじちゃった！','くるっと おじぎ','スカートが おはなみたいに ひらいたよ！'],
flora:['おはなの みち、どこまで つくる？','いずみまで','アクアを よびに いこう！','おしろまで','まいごに なっても かえられるね。','まあるく ひとまわり','おにわが はなかんむりに なったね！'],
luna:['つきの ふねに のったら どこへ いこう？','くもの うえ','まくらは いらないね。','ほしの うみ','きらきらの さかなが はねたよ。','リボンの おへや','そっと まどを あけておいてね。'],
stella:['あたらしい せいざに なまえを つけましょう。','ミティざ','ほら、みみが ぴょこんと みえるわ！','リボンざ','まんなかの ほしは ピンクね。','しんゆうざ','いちばん ちかい ふたつの ほしが わたしたちね。']
 };
 for(const f of Object.keys(chats))chats[f].push(tomorrow[f]);
 chats.aqua.push(
  ["いずみに ゆびを つけたら？","くすぐったい","おさかなの キスだ！","ひんやり","ほっぺにも つけよう。","ぽかぽか","おひさまの あたった ところだね。"],
  ["うみの いろを ぬるなら？","あお","おひるの うみだね！","ピンク","ゆうやけが うつったね。","むらさき","よぞらが とけてる！"],
  ["かいがらから なにが きこえる？","なみ","ざざあん、もう いちど！","うた","にんぎょかな？","ないしょばなし","そっと みみに あててね。"],
  ["しずくに なまえを つけよう！","ぽちゃん","いずみに とびこんだ！","きらり","ひかりに かざしてみよう。","まる","ころころ はしってるよ。"],
  ["いけに うかぶ はっぱ、だれの ベッド？","かえる","いびきが ケロケロ！","とんぼ","はねは ぬらさないでね。","ようせい","おはなの おふとんを どうぞ。"],
  ["すなで なにを つくる？","おしろ","わたしが おほりを ほるね。","トンネル","むこうで てを つなごう。","ケーキ","かいがらを かざろう！"],
  ["イルカと なにして あそぶ？","ジャンプ","しぶきが にじに なった！","おにごっこ","はやいよ、まって！","うたう","きゅっ、きゅって おへんじした！"],
  ["おみずに なにを いれる？","レモン","すっぱい かおが おそろい！","ミント","すうっと するね。","こおり","からんって いい おと。"],
  ["すいそうの かざりは？","たからばこ","さかなが のぞいてる！","みずくさ","かくれんぼが できるね。","しろい いし","つきみたいだね。"],
  ["あわの なかに なにが みえる？","わたしたち","さかさまに わらってる！","くも","ふわふわが ふたつ！","にじ","さわると きえちゃいそう。"],
  ["みずべで おべんとう、どこに すわる？","きのした","すずしいね。","いわの うえ","あしだけ ちゃぷん！","おはなの そば","ちょうちょも きたよ。"],
  ["みずの がっき、どんな おとに する？","ぽろん","しずくの ハープだね。","しゃらら","あめの ベルだよ。","どどん","たきの たいこだ！"],
  ["あめあがり、なにを さがす？","かたつむり","ゆっくり ついていこう。","にじ","はしっこは どこかな？","しずく","はっぱの うらにも あるよ。"],
  ["おふろで あわを つくったよ。なにに みえる？","ひつじ","もこもこ ふえたよ！","くも","あめが ふりそう。","ひげ","えへへ、おじいさんだ！"],
  ["うみの たからものは？","しんじゅ","つきの しずくみたい。","ガラスの かけら","まるく なったのを みせて！","おもいで","きょうの ことも いれようね。"],
  ["こおりの かたち、どれに する？","ほし","ソーダの よぞらだね。","ハート","ピンクの ジュースに ぴったり！","さかな","コップで およぐよ！"],
  ["かわの むこうに なにが あるかな？","はなばたけ","はなびらが ながれてきた！","みずぐるま","ごとごと きこえるよ。","ひみつきち","あいことばを きめよう。"],
  ["いずみに うつった つき、どうやって つかまえる？","てで すくう","てのひらが ひかった！","コップに いれる","ひとくちの おつきさま！","えに かく","それなら ずっと のこるね。"],
  ["かいがらが ひとつしか ないの。","こうたいで もとう","きょうは きみの ばん！","ふたりの はこに いれよう","いつでも あえるね。","もうひとつ さがそう","わたしも いくよ！"],
  ["あめで ピクニックが できないよ。","おへやで しよう","ゆかに シートを ひこう！","あしたに しよう","おやつを つくって おくね。","あめの うたを うたおう","すこし たのしく なった！"],
  ["さかなが かくれて でてこないの。","しずかに まとう","ひれが みえたよ。","すこし はなれよう","こわかったんだね。","あした また こよう","きょうは おやすみだね。"],
  ["おともだちに みずを かけちゃった。","ごめんねって いおう","すぐに いってくるね。","タオルを わたそう","ふわふわのが あるよ。","だいじょうぶか きこう","いっしょに きてくれる？"],
  ["たきの おとが こわいって いわれたの。","とおくから みよう","ここなら しずかだね。","べつの みちに しよう","いずみを とおろう。","そばに いよう","ひとりに しないよ。"],
  ["ふねが ながれちゃったよ。","おとなを よぼう","ひとりで おわないよ。","ここで みおくろう","いってらっしゃい！","また つくろう","こんどは ひもを つけるね。"],
  ["うたを さかなに とどけたいな。","ちいさく うたおう","そっと みみを すませてね。","みずで リズムを つくろう","ぽちゃんと おへんじ！","えに して みせよう","おんぷを かくね。"],
  ["すきな いしを なくしちゃった。","いっしょに さがそう","あしもとから みるね。","さいごに みたのは？","あっ、ポケットだ！","さみしいね","きいてくれて ありがとう。"],
  ["あめの ひの おむかえ、なにを もっていこう？","おおきな かさ","ふたりで はいれるね。","かわいた タオル","ぬれても あんしん！","ながぐつ","みずたまりも へっちゃら！"]
 );
 chats.flare.push(
  ["ダンスの はじまりは？","てびょうし","パンパン！","あしぶみ","ドンドン！","かけごえ","せえのっ！"],
  ["ぶたいの いろは？","あか","ほのおが ゆれるよ！","きん","みんな まぶしいね！","ピンク","リボンの いろだ！"],
  ["どの どうぶつの まねを する？","うさぎ","ぴょんと とぶよ！","ねこ","しなやかに のびよう！","くま","のっしのっし！"],
  ["ランタンに どんな もようを つける？","ほし","かべが よぞらだ！","ハート","あったかいね！","はな","ひかりの おにわだ！"],
  ["おまつりで たべたいのは？","りんごあめ","ほっぺと おなじ いろ！","わたあめ","くもを ぱくっ！","やきいも","はんぶんこ しよう！"],
  ["おそろいの かみかざりは？","リボン","ながく たらそう！","ピン","おどっても へいき！","はな","いい におい！"],
  ["あさ おきたら なにを する？","のびる","てんじょうまで とどけ！","うたう","ことりと いっしょ！","みずを のむ","しゃきっと した！"],
  ["くつの うらに なにを かく？","にこにこ","あしあとが わらうよ！","おんぷ","あるくと うたに なるね！","ほのお","はやく はしれそう！"],
  ["くるっと まわると なにが みえた？","きみ","めが あったね！","そら","くもも まわった！","ひかり","きんいろの わっかだ！"],
  ["おうえんの ことばは？","いけいけ！","ちからが わく！","だいじょうぶ！","ほっと するよ。","たのしもう！","えがおで いくよ！"],
  ["たいこの かわりに なにを ならす？","ひざ","ぽんぽん！","てのひら","ぱちぱち！","あきばこ","ぽこぽこ！"],
  ["やすみじかんは なにを しよう？","おにごっこ","つかまえて！","かけっこ","あの きまでね！","ひなたぼっこ","ならんで ごろん！"],
  ["おやつを やくなら？","パン","ふっくら ふくらめ！","クッキー","ほしの かたに しよう。","パイ","りんごを いれよう！"],
  ["ふたりの チームの なまえは？","きらきら","ひかりの ダンスだ！","ぽかぽか","てを つなごう！","どきどき","むねが なるね！"],
  ["ゆうやけに にているのは？","オレンジ","まるくて おいしそう！","ほっぺ","わたしの？ てれるなあ。","ほのお","わたしの まほうみたい！"],
  ["まほうで あたためたいのは？","てぶくろ","ゆびまで ぽかぽか！","スープ","ふうふう してね。","もうふ","おひさまの においだ！"],
  ["ダンスの あいずは？","ウインク","みのがさないでね！","ゆびを さす","そらに むけてね！","ベル","ちりんと なったら とぶよ！"],
  ["きょうの いちばんは？","ジャンプ","くもに とどいた？","ターン","スカートが ひらいた！","えがお","きみも まんてん！"],
  ["ふたりの あしが そろわないよ。","ゆっくり やろう","いち、に。","てを つなごう","うごきが わかるね！","こえを あわせよう","せえの！"],
  ["まけて ないちゃった こが いるよ。","そばに いよう","おちつくまで まつね。","きもちを きこう","くやしかったよね。","タオルを わたそう","やわらかいのが あるよ。"],
  ["おおごえで おどろかせちゃった。","あやまろう","ごめんねって いうよ。","こえを ちいさく","これくらいかな？","ようすを きこう","びっくりしたよね。"],
  ["おどりを わすれそう。","えに かこう","やじるしも つけよう！","わたしを みて","まねするね！","すこしずつ やろう","はじめの ところから！"],
  ["リボンが ほどけちゃうよ。","むすびなおそう","かたく むすべた！","みじかく しよう","ふまなくて すむね。","ピンで とめよう","ぴたっと したよ！"],
  ["だれが さいしょに おどる？","じゃんけん","ぽん！","ふたりで","ならんで でよう！","やりたい ひとから","みんなに きくね。"],
  ["れんしゅうで つかれたよ。","すわろう","あしを のばすね。","おみずを のもう","ごくごく！","きょうは おしまい","また あしたね！"],
  ["ともだちと けんかしちゃった。","きもちを きこう","さいごまで きくよ。","すこし まとう","ふかく いきを するね。","てがみを かこう","なかなおり したいって かくよ。"],
  ["はずかしがりやの こも おどれるかな？","みてても いいよ","おさそいだけ するね。","すわって おどろう","てだけでも いいね！","ふたりずつに しよう","ちいさな ぶたいだね。"]
 );
 chats.flora.push(
  ["はなかんむりは なにいろ？","しろ","くもみたいね。","きいろ","おひさまみたい！","ピンク","ほっぺと おそろい！"],
  ["おにわに だれが きたのかな？","うさぎ","ちいさな あしあと！","ちょうちょ","はねが きれい。","はち","みつを どうぞ。"],
  ["たねを まくとき なんて いう？","おはよう","めを さますかな。","おおきく なあれ","わたしも いうね！","また あした","まいにち あえるね。"],
  ["はっぱで なにを つくろう？","かさ","かえるに ぴったり！","おさら","きのみを のせよう。","てがみ","えだで かいてみるね。"],
  ["すきな かおりは？","ばら","おひめさまの きぶん！","ミント","かぜが さわやかね。","ラベンダー","ねむく なっちゃった。"],
  ["おはなの とけい、なんじかな？","あさ","つぼみが ひらいたよ。","おひる","おひさまを みあげてる！","よる","はなびらを とじたね。"],
  ["おはなやさんの かんばんは？","じょうろ","みずを そそぐ えね。","ブーケ","リボンを むすぼう。","たね","ちいさな めも かこう。"],
  ["きのしたで なにを しよう？","ほんを よむ","しおりは はっぱね。","おひるね","ひざを かすよ。","うたう","ことりも いっしょ！"],
  ["たんぽぽの わたげ、どこへ いくの？","おしろ","おにわに さくかな？","やま","くもに ちかいね。","おうち","まどを あけて おこう！"],
  ["あさつゆを あつめて なにに する？","ネックレス","きらきらね！","かがみ","ちいさな かおが みえる！","しずくの ベル","りんって なったよ。"],
  ["おしばなの しおりを つくろう。どの はな？","すみれ","むらさきが すてき。","さくら","はるを はさもう。","わすれなぐさ","ずっと おぼえてるよ。"],
  ["もりの おんがくは？","はっぱの おと","さらさら。","ことりの うた","ぴちち！","きつつき","こんこん！"],
  ["ちいさな はちに えを かこう！","みずたま","あめも よろこぶね。","しましま","はちさんと おそろい！","えがお","みずやりが たのしみ！"],
  ["はなびらが まってるね。どうする？","おいかける","こっちよ！","てを ひらく","ひとつ のったよ。","みあげる","そらが ピンクね。"],
  ["おにわの いりぐちに なにを おく？","ベンチ","おしゃべり しましょう。","アーチ","つるばらを そわせよう。","ベル","おきゃくさんが わかるね。"],
  ["ちょうちょが とまったのは？","かみ","かみかざりみたい！","ゆび","くすぐったいね。","くつ","いっしょに おさんぽね。"],
  ["どんな くだものの ジャムが すき？","いちご","パンに ぬろう！","ブルーベリー","ヨーグルトに のせよう。","きいちご","あまずっぱいね！"],
  ["ひまわりと せいくらべ、どうだった？","まけた","たかいねえ！","おなじ","ならんで しゃしんを とろう。","かった","らいねんも くらべよう！"],
  ["つぼみが なかなか ひらかないの。","まってみよう","その この はやさが あるね。","きろくしよう","きのうより ふっくら！","せんせいに きこう","いっしょに きてね。"],
  ["おはなを つまずに おくりたいな。","えに しよう","いろを まぜてみるね。","みに きてもらおう","しょうたいじょうを かくね！","しゃしんを とろう","きれいに とれたよ！"],
  ["ちいさな めを ふみそうだよ。","しるしを おこう","はたを たてたよ。","みちを かえよう","まわりみちね。","みんなに つたえよう","ここに いるよってね。"],
  ["ことりが おみずを のみたそう。","あさい おさらを おこう","きれいな おみずね。","はなれて みよう","おりてきたよ。","せんせいに そうだん","おせわを おしえてもらおう。"],
  ["かぜが つよくて はなが ゆれるの。","ささえを つけよう","やさしく むすぶね。","はちを うつそう","かべの そばね。","てつだって もらおう","おもいから たすかるわ。"],
  ["ブーケを わたすのが はずかしいの。","いっしょに いこう","ゆうきが でたよ。","カードを そえよう","ありがとうって かくね。","れんしゅうしよう","うけとって くれる？"],
  ["みずやりを わすれそう。","カレンダーに かこう","はなの しるしね。","あさに みよう","おはようの ときね。","ふたりで みよう","かわいたら おしえてね。"],
  ["おはなの なまえが わからないの。","ずかんを みよう","いろから さがそう。","えを かこう","はっぱも かくね。","おにわの ひとに きこう","しゃしんを みせよう！"],
  ["はなびらが ちって さみしいな。","たねを さがそう","つぎの はるが たのしみ。","おもいでを はなそう","あの かおりが すきだったな。","いっしょに いよう","てを つないでね。"]
 );
 chats.luna.push(
  ["ゆめの とびらは どんな かたち？","まる","つきの まどね。","さんかく","テントみたい。","ハート","きみの ゆめに つながるね。"],
  ["まくらの したに なにを おく？","てがみ","ゆめで おへんじするね。","しゃしん","また あえるね。","えほん","おはなしの なかに はいれそう。"],
  ["よるの おともは？","ココア","あたたかいね。","えほん","こうたいで よもう。","こねこ","もう ねちゃった。"],
  ["つきに すんでいるのは？","うさぎ","ながい みみが みえたよ。","ようせい","はねが ひかってる！","わたしたち","ゆめの おうちね。"],
  ["カーテンに ししゅうを するなら？","ほし","あさまで きらきら。","ねこ","しっぽも つけよう。","くも","ふわふわに しよう。"],
  ["よるの おにわの かおりは？","あまい","つきの はなが さいたよ。","すずしい","ミントの かぜね。","あめの におい","つゆが おりたのね。"],
  ["ゆめで とべたら どこへ いく？","うみ","なみを とびこえよう。","もり","ことりに あいさつね。","つき","おみやげは ほしくずよ。"],
  ["ねむそうな くもに なにを かける？","もうふ","あったかいね。","ことば","おやすみなさい。","まほう","いい ゆめを。"],
  ["えほんの しゅじんこうは？","こぐま","はちみつを さがすのね。","まじょ","ほうきで おでかけね。","リボン","わたしも でたいな。"],
  ["つきの かたちで すきなのは？","まんまる","おさらみたいね。","はんぶん","はんぶんこね。","ほそい つき","にっこりの くちだね。"],
  ["よるの おとを きいてみて。","すずむし","りんりん。","かぜ","こずえが ゆれるよ。","ねいき","ミティが ねてるね。"],
  ["ひみつの ノートに なにを はる？","シール","ひかるのが あるよ。","はなびら","かおりも のこるね。","きって","たびの おもいでね。"],
  ["ねるまえの あいさつは？","また あした","あしたが たのしみ。","いい ゆめを","きみもね。","だいすき","わたしも だよ。"],
  ["つきの おかしは？","プリン","ぷるぷるね。","おもち","うさぎが ついたの？","クッキー","ひとくちで みかづき！"],
  ["よぞらの えのぐは？","こんいろ","しずかな よるね。","むらさき","わたしの いろね。","ぎんいろ","つきが でたよ。"],
  ["ゆめの かぎは どこ？","ポケット","あっ、あった！","まくらもと","ねるまで まとう。","こころ","めを とじてみるね。"],
  ["おひるねは どこで する？","ソファ","つめて すわろう。","しばふ","くさの かおりね。","ベッド","まくらを ふたつね。"],
  ["あさに のこしたい ゆめは？","そらの さんぽ","ちずを かこう。","おちゃかい","こんど ほんとうに しよう。","ふたりの ゆめ","ノートに かくね。"],
  ["こわい ゆめを みたの。","てを つなごう","もう だいじょうぶ。","おはなし きくよ","きいてくれるの？","あかりを つけよう","おへやが みえたよ。"],
  ["ほんを よむのが おそいの。","ゆっくりで いいよ","えも たのしめるね。","こうたいで よもう","つぎは わたしね。","いっしょに よもう","こえが かさなったよ。"],
  ["おはなしの おわりが きまらないの。","さいかい する","また あえたね。","たびに でる","つづきが できそう。","ゆめから さめる","まくらに はなが のこるのね。"],
  ["しおりを なくしたの。","ページを めくろう","あいだに あった！","かわりに おりがみ","いっしょに おってね。","かばんを みよう","そこまで さがすね。"],
  ["ともだちが さみしそう。","となりに すわろう","そっと いくね。","あそびに さそおう","カードを もっていくね。","きもちを きこう","はなせるまで まつね。"],
  ["ひみつを うちあけられたの。","たいせつに しよう","いいふらさないよ。","こまったら おとなに そうだん","いっしょに いくね。","どうしたいか きこう","そうだね、きいてみる。"],
  ["くらい みちが こわいな。","おとなと いこう","むかえを たのむね。","あかるい みちに しよう","みせの まえね。","あさに しよう","きょうは おうちね。"],
  ["ゆめを すぐ わすれちゃう。","おきたら かこう","まくらもとに ノートね。","えに しよう","いろだけでも いいね。","わたしに はなして","ひとつ おもいだしたよ。"],
  ["あさが にがてなの。","はやく ねよう","ほんは あしたね。","カーテンを あけよう","あさひが きもちいいね。","あさの やくそくを しよう","きみに あえるなら おきられそう。"]
 );
 chats.stella.push(
  ["ほしに おねがいするなら？","また あいたい","あしたも あいましょう！","そらを とびたい","ほしまで ひとっとびね。","みんなの えがお","すてきな ねがいね。"],
  ["せいざに したい どうぶつは？","ねこ","しっぽを ながくね。","とり","つばさを ひろげて！","いるか","そらを およぐのね。"],
  ["ほしの かけらは なにいろ？","きん","おひさまの こどもね。","あお","いずみの いろね。","ピンク","リボンの ほしね！"],
  ["よぞらの おみやげは？","ひかり","びんに つめましょう。","ちず","しるしを つけましょう。","うた","みんなに きかせたいわ。"],
  ["ながれぼしを みたら？","ゆびを さす","あっちね！","めを とじる","ねがいごとね。","おいかける","めで おいましょう！"],
  ["ほしの かぞえかたは？","ひとつずつ","いちばんぼしからね。","ふたつずつ","ペアを つくるのね。","まとまりで","せいざごとね！"],
  ["ほしの おかへ なにを もっていく？","ぼうえんきょう","つきも みましょう。","もうふ","ふたりで くるまろうね。","おやつ","ほしの クッキーね！"],
  ["うちゅうの たび、どこへ いく？","つき","あしあとを のこしましょう。","わの ある ほし","わを くぐりたいわ。","あおい ほし","うみが あるかしら？"],
  ["ほしの ふねの なまえは？","きらり","まぶしい ふねね。","つばさ","とおくへ いけそう！","ハート","やさしい なまえね。"],
  ["あさの ほしは どこかな？","そら","ひるも そこに いるのね。","ゆめ","あしたの よるに あえるわ。","ひとみ","きみの めも きらきら！"],
  ["おしろの まどから なにが みたい？","ひので","はやおき しましょう。","まちの あかり","ちじょうの ほしね。","はなび","とくとうせきね！"],
  ["ほしの ベルは どんな おと？","ちりん","すんだ おとね。","しゃらん","ながれぼしね！","りりん","ふたごの ほしね。"],
  ["よぞらの ドレスに なにを つける？","ほしの ボタン","まえに ならべよう！","つきの ベルト","きんいろね。","くもの フリル","ふわふわね！"],
  ["ほしを つないで なにを かく？","おうかん","てっぺんに ほうせきね。","はし","そらを わたれそう！","てがみ","きみに とどけるわ。"],
  ["ほしの あめは どんな あじ？","ソーダ","ぱちぱち はじける！","レモン","めが さめるわ！","はちみつ","あまく とけるわね。"],
  ["いちばんぼしを みせたいのは？","ミティ","だっこして あげよう。","ルーナ","つきを さがしてくれそう。","ステラ","わたし？ うれしいわ！"],
  ["よぞらに つづく かいだんは？","ガラス","したも みえるわ！","くも","はずみそうね。","ひかり","ふむと ひかるのね。"],
  ["ほしに おてがみを かくなら？","こんにちは","おへんじ くるかな。","ありがとう","いつも てらしてくれるね。","また あした","またたいて こたえたわ！"],
  ["くもで ほしが みえないわ。","すこし まとう","すきまが できたわ！","ちずを みよう","おへやでも たのしめるね。","また こんど","つぎが たのしみね。"],
  ["ちずを さかさに もっていたわ。","まわそう","ぴったり あったわ。","しるしを つけよう","うえに ほしを かくね。","いっしょに みよう","たすかるわ。"],
  ["ほしを かぞえていたら わからなく なったの。","しるしを つけよう","これで まよわないね。","はんぶんずつ しよう","みぎを まかせるね。","すこし やすもう","めを とじるわ。"],
  ["ねがいごとが ひとつに きまらないわ。","かきだそう","ノートを ひらくね。","いちばん うれしいのは？","みんなに あえること！","あせらなくて いいよ","ゆっくり かんがえるわ。"],
  ["みんなに せいざを おしえたいの。","えを かこう","せんで つなぐね。","おはなしに しよう","ほしの ぼうけんね！","クイズに しよう","ヒントも つくるわ。"],
  ["ぼうえんきょうが ひとつだけなの。","ならぼう","ひとりずつね。","じかんを きめよう","すなどけいを つかうわ。","まつ あいだ えを かこう","みんなで ちずが できるね。"],
  ["ほしの なまえを まちがえたわ。","いいなおそう","いま つたえるね。","いっしょに しらべよう","ずかんを ひらくわ。","わたしも あるよ","ほっと したわ。"],
  ["ちずに あなが あいちゃった。","うらから はろう","じょうぶに なったわ。","ほしの シールを はろう","きれいに なおったね！","うつしなおそう","ふたりで かこうね。"],
  ["おかで みんなが さむそうよ。","おうちへ もどろう","まどから みましょう。","もうふを くばろう","おおきいのが あるわ。","あたたかい おちゃに しよう","ひとやすみね。"]
 );
 // The first three indices remain stable for answers saved in dev1423.
 // Topic numbers stay stable across saves. Each clue belongs to one preferred reply.
 const wishes={
  aqua:[
   [1,'あまおとを ききながら よみたいな。'],
   [0,'てが はなれると こわいんだって。'],
   [1,'カニを のせたいな。'],
   [1,'つめたい おみずだよ。'],
   [0,'おひるの そらと おなじ いろが いいな。'],
   [1,'にんぎょが いるみたい。'],
   [0,'おちた ときの おとが いいな。'],
   [2,'ちいさな はねの まほうつかいかな。'],
   [0,'おひめさまに なりたいな。'],
   [1,'おいかけっこが すき！'],
   [2,'つめたく したいな。'],
   [1,'おさかなが かくれる くさが いいな。'],
   [2,'なないろだよ。'],
   [0,'きの かげが すずしそう。'],
   [1,'すずを ゆらす みたいにね。'],
   [1,'そらに いろの はしが かかったよ。'],
   [0,'メエって なくかな？'],
   [2,'こころに しまって おけるものが いいな。'],
   [2,'およぐ かたちが いいな。'],
   [1,'くるくる まわる おとが するよ。'],
   [0,'どうぐは もってないよ。'],
   [1,'ふたりで しまって おきたいな。'],
   [2,'あまおとに あわせたいな。'],
   [0,'おおきな おとが にがてみたい。'],
   [0,'まず あやまりたいな。'],
   [2,'ひとりに しないでって。'],
   [0,'こどもだけで おいかけるのは あぶないね。'],
   [1,'ちゃぷちゃぷ おとを ならそう。'],
   [0,'ひとりじゃ みつからないよ。'],
   [1,'ぬれた かみを ふきたいよね。']
  ],
  flare:[
   [0,'ほのおの いろが いいな。'],
   [1,'もういちど ふたりで やりたい！'],
   [0,'リボンの まほうみたいに！'],
   [2,'げんきな こえで いこう！'],
   [0,'わたしの いしの いろが いいな。'],
   [1,'にゃあって ないてみたい！'],
   [1,'だいすきって つたえたい！'],
   [0,'あかくて つやつやのが いい！'],
   [2,'いい においが すると いいな。'],
   [1,'こえを だしたい！'],
   [2,'わたしの まほうの しるしだよ。'],
   [0,'いつも となりで おどる ひとだよ。'],
   [2,'にこにこで おどりたい！'],
   [1,'てを たたくと いい おと！'],
   [0,'おいかけるのが すき！'],
   [1,'ほしの かたで ぬきたいな。'],
   [1,'あったかい なまえに しよう。'],
   [2,'わたしの まほうみたい！'],
   [0,'ゆびが つめたいよ。'],
   [1,'ゆびで しらせたいな。'],
   [2,'にっこり できたよ！'],
   [1,'てが つながると あいそう！'],
   [0,'いまは はなしたくないみたい。'],
   [0,'ごめんねって つたえたい。'],
   [1,'きみの うごきが おてほんだよ。'],
   [0,'むすびかたを かえてみたい！'],
   [1,'いっしょに はじめたいな。'],
   [1,'のどが からから。'],
   [0,'あのこの はなしも ききたいな。'],
   [2,'ひとりずつは どきどきするよね。']
  ],
  flora:[
   [0,'たかい ところが すきみたい。'],
   [2,'ふたりで みまもりたいわ。'],
   [2,'さいごは ここに もどりたいの。'],
   [2,'リボンちゃんの いろが いいわ。'],
   [1,'きれいな はねで ひらひら。'],
   [0,'あさの あいさつを したいわ。'],
   [2,'きみに ことばを とどけたいな。'],
   [0,'とげの ある はなよ。'],
   [1,'おべんとうの じかんね。'],
   [1,'わたしの まほうの はなたばよ。'],
   [1,'ふわあ、ねむく なっちゃった。'],
   [2,'ただいまって きこえそう。'],
   [2,'ちりんと ならしたいわ。'],
   [1,'はるの ピンクの きが すき。'],
   [0,'かぜが きの えだを ゆらすの。'],
   [2,'にっこり させたいわ。'],
   [1,'てのひらで うけとめたいな。'],
   [1,'くぐって はいりたいわ。'],
   [0,'あたまが くすぐったい！'],
   [0,'あかくて つぶつぶの くだものよ。'],
   [2,'わたしの ほうが たかかったの！'],
   [0,'このこの ペースで いいよね。'],
   [2,'カメラを もってきたの。'],
   [1,'とおる ばしょを かえたいわ。'],
   [0,'おぼれない うつわが いいわ。'],
   [0,'くきが たおれないように したいの。'],
   [1,'ありがとうって かきたいわ。'],
   [2,'ふたりで たしかめたいな。'],
   [0,'ほんで しらべたいの。'],
   [1,'さいた ひの ことを おぼえてる？']
  ],
  luna:[
   [0,'まどから よぞらが みえるの。'],
   [2,'すぐ そばに いてほしいな。'],
   [1,'きらきらの さかなが みたいな。'],
   [0,'まんげつみたいなのが いいな。'],
   [2,'ねるまえに おはなしを よみたい。'],
   [2,'にゃあって あまえるの。'],
   [0,'ながい おみみが みえたよ。'],
   [1,'にくきゅうも ぬいたいな。'],
   [1,'ひんやりした かぜが ふくの。'],
   [2,'わたしの まほうの ばしょだよ。'],
   [0,'さむそうに してるの。'],
   [2,'ピンクの まほうを つかう あのこ！'],
   [2,'わたしの かみかざりと おなじよ。'],
   [0,'りんりんと むしの こえ。'],
   [0,'ぺたりと はれるのが すき。'],
   [1,'すてきな ゆめを みてほしいな。'],
   [1,'ぺったん ぺったん つこうよ。'],
   [1,'わたしの かみの いろが いいな。'],
   [2,'むねの おくに あるの。'],
   [1,'みどりの じゅうたんが いいな。'],
   [2,'きみと いっしょのが いいな。'],
   [0,'ての ぬくもりが ほしいよ。'],
   [1,'１ページずつ かわらない？'],
   [0,'また ふたりに あってほしいな。'],
   [0,'ほんの なかに あるかも。'],
   [0,'しずかに そばに いたいな。'],
   [2,'あのこの きもちを ききたい。'],
   [0,'おとなの ひとが いると あんしん。'],
   [1,'いろえんぴつなら あるよ。'],
   [1,'おひさまの ひかりで おきたいな。']
  ],
  stella:[
   [2,'リボンの まほうの しるしに したいわ。'],
   [1,'ひとつに あわせたいの。'],
   [2,'ふたりの なかよしの しるしよ。'],
   [2,'みんなに わらってほしいわ。'],
   [2,'うみで はねるのよ。'],
   [0,'わたしの かみの いろよ。'],
   [1,'みちが わかるものが いいわ。'],
   [1,'そっと まぶたを とじるわ。'],
   [2,'いくつかの グループに わけたいの。'],
   [0,'とおくまで みたいわ。'],
   [1,'まわりに リングが あるの。'],
   [0,'ひかる おとが いいわ。'],
   [2,'きみの めの なかで ひかるわ。'],
   [0,'あさ はやく おきたの。'],
   [1,'ほしが ゆれて しゃらっと なるわ。'],
   [0,'ほしで とめたいの。'],
   [1,'きしと きしを つなぎたいわ。'],
   [0,'しゅわしゅわ するわ。'],
   [1,'つきの まほうを つかう あのこよ。'],
   [2,'きらっと ひかる かいだんよ。'],
   [1,'おれいを つたえたいわ。'],
   [1,'ほしの ちずが あるわ。'],
   [0,'むきを かえたいわ。'],
   [2,'ちょっと つかれたわ。'],
   [0,'かみと えんぴつが あるわ。'],
   [2,'あてっこに したいわ。'],
   [1,'ひとり ３ぷんは どうかしら。'],
   [0,'ただしい なまえを もういちど！'],
   [1,'ほしの かたちで かくせそう。'],
   [1,'みんなを くるんで あげたいわ。']
  ]
 };
 const topics={talk:[0,2,...Array.from({length:18},(_,i)=>i+3)],advice:[1,...Array.from({length:9},(_,i)=>i+21)]};
 function topic(f,kind){
  const a=topics[kind],last=data(f)[kind+'Cursor'];
  if(!last)return a[(day()-1)%a.length];
  const ahead=Math.max(0,day()-number(last.day));
  return a[(number(last.at)+1+Math.max(0,ahead-1))%a.length];
 }
 const promises={
  aqua:['かいがらの こえ','この かいがら、ひろった ときは からっぽだったの。','でもね、みみに あてると、ふたりで わらった こえが するんだよ。','かなしい ときも きいてみて。こんどは わたしが きみに あいに いくから。'],
  flare:['ふたりの ステップ','ぶたいに でる とき、いつも そっと きみを さがすんだ！','この リボンを むすぶね。ほら、うごくたびに ちいさな ほのおが おどるよ！','こんど きみが どきどきしたら、わたしが いちばん まえで おうえんするよ！'],
  flora:['かれない はな','この おにわで いちばん すきな はなを、きみに みせたいの。','あのね、いつまでも さいていて ほしくて、ブローチに したの。','きみの えがおを みるたび、わたしの むねにも ひとつずつ はなが さくのよ。'],
  luna:['つづきの ページ','わたしの ノート、きょうは きみに みせたいの。','この しおりの さきは、まだ まっしろ。どうしてだと おもう？','これからは ふたりで かきたいの。あしたの ページも、その つぎも。'],
  stella:['よぞらの ティアラ','おかの うえから みせたい ものが あるの。あの ふたつの ほしよ。','ほしを つないで みて。ほら、よぞらに ティアラが できたわ！','どこに いても あの ほしを みたら、おなじ ときに おたがいを おもいだそうね。']
 };
 const journeys={
  aqua:'みずの せいに また あいに いこうよ。',flare:'アクアにも ふたりの おどりを みせたいな！',flora:'フレアの えがおに にた おはなが さいたの。',luna:'フローラと はなばたけを あるく ゆめを みたよ。',stella:'ルーナと みた つきの となりに、ほしを みつけたわ。'
 };
 function storyLine(f){
  const done=hmState().completed;
  if(done.includes('c7e4'))return 'みんなで ちからを あわせたね。'+journeys[f];
  return done.includes({aqua:'c2e4',flare:'c3e4',flora:'c4e4',luna:'c5e4',stella:'c6e4'}[f])?journeys[f]:'';
 }
 function outfit(record,f){
  const id=record.hmDressActive644;
  return {dress:!record.hmCloset866?.active&&Array.isArray(record.hmDressOwned644)&&record.hmDressOwned644.includes(id)?id:0,friend:record.friendLooks552?.[f]===1?1:0};
 }
 function portraits(f,key){
  const p=data(f),look=key==='best'?s.bestDays1424?.[f]?.look:key==='exchange'?p.exchangeLook:p.playLook;
  const dress=typeof HMDress644!=='undefined'&&HMDress644.items.find(d=>d.id===look?.dress);
  const friend=typeof friendLooks552!=='undefined'&&friendLooks552[f][look?.friend===1?1:0];
  const host=img('ch-ribbon-casual');if(dress)host.src=dress.art;
  const guest=img(key==='game'?cast[f][2]:'ch-'+f+'-casual');
  if(friend&&(look?.friend===1||key!=='game'))guest.src='assets/'+friend;
  return [host,guest];
 }
 function memories(f){
  const p=data(f);
  return [
   ['はじめての '+firstGame(f,p),p.wins>0,p.firstPlay,'game'],
   ['はじめての プレゼントこうかん',!!p.returned,p.firstExchange,'exchange'],
   ['しんゆうに なった ひ',bond(f)>=15,s.bestDays1424?.[f]?.day,'best'],
   ['ずっと しんゆうの やくそく',!!p.badge,p.firstPromise,'forever']
  ];
 }
 // Prepare dates on the pending profile copy only. Saves from tea, gifts and stories share this path.
 function track(record,previous){
  const state=record.hmCampaign,old=previous?.hmCampaign;
  if(!state?.life?.bonds||!old?.life)return;
  for(const f of Object.keys(cast)){
   if(state.life.bonds[f]>=15&&(old.life.bonds?.[f]||0)<15&&!record.bestDays1424?.[f])
    record.bestDays1424={...record.bestDays1424,[f]:{day:state.life.day,look:outfit(record,f)}};
  }
 }
 // A visit and a home invitation each have their own rotation. Ordinary play
 // need not advance the campaign clock, so a new local date also opens a turn.
 function socialPlan(kind){
  const n=hmState(),ids=Object.keys(cast).filter(f=>HMLife.available(n,f)),room=kind==='door',d=n.life.day;
  if(!ids.length||room&&s.roomFriend736)return null;
  const now=new Date(),date=[now.getFullYear(),now.getMonth()+1,now.getDate()].join('-');
  const last=s.social1465?.[kind];
  if(last&&last.day===d&&last.date===date)return null;
  if(!last&&(room?ids.some(k=>data(k).visit===d):s.inviteDay1424===d))return null;
  const eligible=room?ids.filter(k=>HMRoomGuests.available(n,k)):[];
  const pool=eligible.length?eligible:ids;
  const previous=pool.indexOf(last?.friend);
  const index=previous>=0?(previous+1)%pool.length:(d-1+(room?1:0))%pool.length;
  const friend=pool[index];
  const round=number(last?.round)+1;
  return {friend,day:d,date,round};
 }
 function proposal(f){
  const p=data(f),i=pendingChapter(f);
  if(mission(f).ready)return ['quest','おれいが あるよ！','おねがいを かなえてくれて ありがとう！','おれいへ','quest'];
  if(i>=0&&p.lastInvite1465!=='chapter')return ['chapter','つづきを よもう！','「'+projects[f][i][0]+'」の つづき、ふたりで はじめよう！','いっしょに よむ','home'];
  const key=favorites[f],game=key==='memory'?memoryName:tableNames[key];
  const options=[
   ['play','あそぼう！',game+'で しょうぶ しよう！'+(favoriteReady(f)?' きょうは ♡ ボーナスも あるよ！':''),game+'で あそぶ',key]
  ];
  if(typeof teaGuests357==='function'&&teaGuests357().includes(f)){
   const tea={aqua:'いずみを みながら、つめたい おちゃは どう？',flare:'ダンスの あとに、あまい おやつが たべたいな！',flora:'おはなを かざって、おちゃかいに しましょう。',luna:'おちゃを のみながら、ゆめの はなしを しよう？',stella:'ほしを かぞえながら、おちゃを のみましょう！'};
   options.push(['tea','おちゃかい しよう！',tea[f],'おちゃかいを ひらく','tea']);
  }
  if(bond(f)>=15)options.push(['outing',cast[f][0]+'へ いこう！',cast[f][0]+'で ふたりの じかんを すごさない？','いっしょに いく','outing']);
  else if(f!=='aqua')options.push(['local','いっしょに やろう！',cast[f][6],cast[f][3]+'で あそぶ','local']);
  return options[number(p.invites1465)%options.length];
 }
 function invite(root){
  const plan=socialPlan('invite'),owner=s;
  const old=root.querySelector('.invite1424');
  if(old?.isConnected&&old.plan1465?.date===plan?.date&&old.plan1465?.day===plan?.day&&old.plan1465?.friend===plan?.friend)return;
  old?.remove();
  if(!plan)return;
  const f=plan.friend,idea=proposal(f),b=button('',()=>{
   if(s!==owner)return;
   const active=socialPlan('invite');
   if(active?.day!==plan.day||active.friend!==f||active.round!==plan.round)return invite(root);
   open(f,'invite',b);
  });
  b.plan1465=plan;b.idea1465=idea;
  b.className='invite1424';b.append(img(friendLook552(f).replace(/\.webp$/,'')),E('span','',name(f)+'「'+idea[1]+'」'));root.append(b);
 }
 const gifts={shell:'ひかる かいがら',seed:'にじの たね',page:'ほしの がくふ',amber:'きんいろの いし',ribbon:'つきの リボン'};
 const ranksAt=n=>Math.max(0,thresholds.filter(v=>n>=v).length-1);
 const available=f=>Object.hasOwn(cast,f)&&HMLife.available(hmState(),f);
 const bond=f=>hmState().life.bonds[f]||0;
 const day=()=>hmState().life.day;
 const data=f=>s.friends1423?.[f]||{};
 const number=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 const integerPick=n=>n===0||n===1;
 const pendingChapter=f=>chapters.findIndex(mark=>bond(f)>=mark&&!integerPick(data(f).project1463?.[mark]?.choice));
 function progress(f){
  const n=bond(f),level=ranksAt(n),pending=pendingChapter(f);
  if(pending>=0)return ranks[level]+'　✦ おはなしに '+projects[f][pending][0];
  const goal=Math.min(thresholds[level+1]??Infinity,chapters.find(v=>v>n)??Infinity);
  if(!Number.isFinite(goal))return ranks[level]+'　♡ 100 / 100';
  const label=chapters.includes(goal)&&!thresholds.includes(goal)?projects[f][chapters.indexOf(goal)][0]:ranks[level+1];
  return ranks[level]+' ♡ あと '+(goal-n)+' で '+label;
 }
 const favoriteReady=f=>bond(f)>=5&&bond(f)<HMLife.bondMax&&data(f).favoriteDay1463!==day();
 const name=f=>HMKingdomData.friends[f].name;
 const journal=f=>Array.isArray(data(f).mail)?data(f).mail.filter(x=>x&&typeof x.id==='string'&&typeof x.text==='string').slice(0,32):[];
 const stamp=(id,text)=>({id,text});
 function mail(f){
  const row=cast[f],letters=journal(f);
  const base='day'+day(),today=dateKey(),existing=letters.find(x=>x.id===base);
  const id=existing?.date&&existing.date!==today?base+'@'+today:base;
  const seed=day()+friendOrder.indexOf(f)+new Date().getDate();
  if(!letters.some(x=>x.id===id))letters.unshift({...stamp(id,row[10+(day()-1)%2]),date:today,invite:seed%2?'tea':'visit',parcel:seed%3===0});
  return letters.slice(0,32);
 }
 // One shared activity record per friend. Store only recipe IDs, never canvas data.
 const relics={
  aqua:['あわの ランプ','🫧','○','わあ、あわの なかに おさかなが みえるよ！','あおい しずく'],
  flare:['ほのおの だんろ','🔥','♨','ほのおと いっしょに ダンスしよう！','ひだまり'],
  flora:['まほうの うえきばち','🪴','✿','ふたりで そだてた おはな、さいたね！','はなかんむり'],
  luna:['つきの オルゴール','🌙','♫','この おと、ゆめの なかでも きこえるよ。','つきあかり'],
  stella:['ほしぞらの ドーム','🔮','✦','ほら、ふたりの ながれぼし！','ほしくず']
 };
 const frames1473=['ハート','しずく','おはな','ほし'];
 const locations=f=>[['おへや','ribbon-room'],[cast[f][0],cast[f][1]],['つきの にわ','bg-castle-night'],['もり','bg-forest'],['いずみ','bg-pond-after']];
 const season=()=>Math.floor(((new Date().getMonth()+10)%12)/3);
 const festivals=['さくらの ピクニック','なつの ほたるがり','もみじの さんぽ','ゆきの おしろ'];
 const dateKey=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
 const shots=f=>Array.isArray(data(f).shots1473)?data(f).shots1473.filter(x=>x&&typeof x==='object').slice(0,12):[];
 const friendOrder=['aqua','flare','flora','luna','stella'];
 const jobs=[
  ['room','おへやの かぐを うごかして、ダンスの ばしょを つくろう！','もようがえ'],
  ['game','どの あそびでも いいよ。いっかい かってみて！','あそぶ'],
  ['tea','ふたりで おやつを たべたいな。おちゃかいを ひらいてね！','おちゃかい'],
  ['match','ふたりとも まほうの ふくで しゃしんを とりたいな！','しゃしんを とる'],
  ['star','ほしの わくで いっしょに しゃしんを とろう！','しゃしんを とる']
 ];
 function roomMark(){
  return JSON.stringify([s.roomFree499,s.hmCatalog349?.active,s.roomWindow816?.ribbon,s.roomFigures1012?.ribbon]);
 }
 function mission(f){
  const p=data(f),count=number(p.done1473),q=p.task1473;
  const best=bond(f)>=HMLife.bondMax;
  const index=q?.index??(best&&count%2===0?5:(friendOrder.indexOf(f)+count)%5);
  const [kind,request,action]=jobs[index]||['trip','しんゆうの きみと「'+festivals[q?.season??season()]+'」に いきたいな！','ふたりで でかける'];
  const ready=!!q&&(kind==='tea'?number(p.teas1473)>q.base:kind==='game'?number(p.wins)>q.base:kind==='room'?roomMark()!==q.base:!!q.met);
  const wait=!q&&p.last1473===dateKey()&&p.day1473===day();
  return {count,index,kind,request,action,ready,wait,q};
 }
 function accept(f){
  const m=mission(f);if(m.wait||m.q)return false;
  const base=m.kind==='room'?roomMark():m.kind==='game'?number(data(f).wins):number(data(f).teas1473);
  return commit(f,{task1473:{index:m.index,base,season:season()}});
 }
 function collect(f){
  const m=mission(f);if(!m.ready)return false;
  const id='thanks'+(m.count+1),bonus=bond(f)>=HMLife.bondMax;
  const text=['おへや、ひろく なったね！','すごい！ こんどは まけないよ。','おやつ、おいしかったね。','おそろいの ふく、うれしかったよ。','ほしの しゃしん、たからものに するね。','ふたりの おでかけ、わすれないよ。'][m.index];
  const note={id,text:text+' ありがとう！ おれいを いれたよ。',parcel:true,best:bonus};
  return commit(f,{task1473:null,done1473:m.count+1,last1473:dateKey(),day1473:day(),
   mail:[note,...mail(f)].slice(0,32)},bonus?0:1);
 }
 function clothes(f){
  const a=[['いつもの','assets/ch-ribbon-casual.webp'],['まほう','assets/ch-ribbon-magic.webp']];
  if(typeof HMDress644!=='undefined')for(const d of HMDress644.items)if(s.hmDressOwned644?.includes(d.id))a.push([d.name||'ドレス',d.art,d.id]);
  return a;
 }
 const guestClothes=f=>['ch-'+f+'-casual',({aqua:'ch-aqua-magic',flare:'ch-flare-normal',flora:'ch-flora-normal',luna:'ch-luna',stella:'ch-stella'})[f]];
 function printShot(f,x){
  const card=E('div','snap1473 border'+number(x.frame)+(x.special?' shine1473':''));
  const bg=locations(f)[number(x.bg)]||locations(f)[0];
  card.style.backgroundImage='url("assets/'+bg[1]+'.webp")';
  if(x.bg===0&&typeof roomAdapter753==='function'){
   const adapter=roomAdapter753('ribbon'),scene=x.room?adapter.normalize(x.room):adapter.read();
   const t=document.createElement('template');t.innerHTML=roomStage753('ribbon',false,'',scene);
   const layer=t.content.firstElementChild;
   roomPaint753(layer,scene.finish);roomGeometry753(layer,scene.finish);
   layer.inert=true;layer.setAttribute('aria-hidden','true');card.append(layer);
  }
  const a=img('ch-ribbon-casual'),b=img(guestClothes(f)[x.guest===1?1:0]);
  const look=clothes(f).find(v=>x.id!=null&&v[2]===x.id)||clothes(f)[x.magic?1:0];
  a.src=look[1];a.alt='リボン';b.alt=name(f);
  if(x.pose===1){a.src='assets/ribbon-casual-joy.webp';b.src='assets/'+cast[f][2]+'.webp'}
  if(x.pose===2){a.src='assets/ch-ribbon-casual-seat688.webp';b.src='assets/ch-'+f+'-casual-seat'+(f==='aqua'||f==='luna'?692:688)+'.webp'}
  if(x.pose===3){a.src='assets/ribbon-magic-joy.webp';b.src='assets/ch-'+f+'-'+(f==='flare'?'smile':'joy')+'.webp'}
  if(x.pose===4){a.src='assets/ribbon-magic-joy.webp';b.src='assets/'+cast[f][2]+'.webp';card.classList.add('duet1473')}
  if(x.special){a.src='assets/tea1004-ribbon-seat.webp';b.src='assets/exp1178/'+f+'-tea-'+(x.pose===4?'wave':'joy')+'.webp'}
  const mark=['♡','♦','✿','★'][x.frame]||'♡';
  card.append(a,b,E('span','',mark+'　'+(x.special?relics[f][4]:frames1473[x.frame])+'　'+mark));
  return card;
 }
 function relicArt(k){
  const palette={aqua:'#4cbce8',flare:'#fe7947',flora:'#62bc84',luna:'#aa7cec',stella:'#6866cd'};
  const paths={
   aqua:'<path d="M26 18Q4 34 14 48Q32 63 50 48Q60 34 38 18Z"/><g fill="#ecffff" stroke="#5aabcf"><circle cx="27" cy="39" r="6"/><circle cx="38" cy="30" r="4"/><circle cx="39" cy="45" r="3"/></g><path fill="#ffc466" d="M15 20L32 6L49 20Z"/>',
   flare:'<rect x="7" y="18" width="50" height="38" rx="6"/><path fill="#722956" d="M16 53V34Q32 15 48 34V53Z"/><path fill="#ffbd44" d="M24 51Q15 44 27 35L27 42L35 27Q53 46 38 51Z"/><rect x="4" y="12" width="56" height="9" rx="3" fill="#ffdd85"/>',
   flora:'<path d="M32 42Q5 36 10 22Q28 22 32 42Q34 23 55 22Q54 39 32 42"/><path fill="#ff99c6" d="M32 12C10 -2 9 23 22 23Q19 36 32 29Q48 37 43 23C59 15 44 1 32 12"/><circle cx="32" cy="19" r="6" fill="#ffed91"/><path fill="#ffb0bd" d="M14 37H50L43 57H21Z"/>',
   luna:'<path fill="#ffdf75" d="M37 5Q3 15 19 35Q37 53 51 22Q26 33 37 5Z"/><path d="M10 40Q32 32 54 40L49 56H15Z"/><path fill="#fff" d="M46 6L49 13L56 15L49 17L46 24L43 17L36 15L43 13Z"/>',
   stella:'<path d="M6 46C6 -2 58 -2 58 46Z"/><path fill="#fff199" d="M32 10L37 23L51 23L40 32L44 43L32 36L20 43L24 32L13 23L27 23Z"/><rect x="5" y="45" width="54" height="11" rx="5"/>'
  };
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" stroke="#aa6a45" stroke-width="1.6" stroke-linejoin="round" fill="'+palette[k]+'">'+paths[k]+'<rect x="11" y="54" width="42" height="5" rx="2" fill="#ffdc7d"/><path fill="#ff6196" d="M32 49C21 40 19 54 32 59C45 54 43 40 32 49Z"/></svg>';
  return Object.assign(E('img','charm1473'),{alt:relics[k][0],src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
 }
 function roomMagic(stage,live,editor=false){
  if(!stage||typeof HMDisplay==='undefined')return;
  stage.querySelector('.rack1473')?.remove();
  const n=hmState(),list=HMDisplay.read(n.displayKeepsakes,n.keepsakes).filter(available);
  const wall=s.wall1473;
  if(!list.length&&!(wall&&Object.hasOwn(cast,wall.f)&&available(wall.f)))return;
  const rack=E('div','rack1473');
  if(wall&&Object.hasOwn(cast,wall.f)&&available(wall.f)){
   const pic=button('',()=>{if(live())open(wall.f,'studio')});
   pic.className='wall1473';pic.setAttribute('aria-label','かざった しゃしん');pic.append(printShot(wall.f,wall));rack.append(pic);
  }
  for(const k of list){
   const [title,icon,star,comment]=relics[k];
   const b=button(icon,()=>{
    if(!live())return;
    stage.querySelector('.spell1473')?.remove();
    const fx=E('div','spell1473 spell-'+k);
    for(let i=0;i<16;i++){
     const dot=E('i','',star);dot.style.left=(4+i*37%91)+'%';dot.style.animationDelay=(i%6)*.13+'s';fx.append(dot);
    }
    const together=s.roomFriend736===k;
    fx.append(E('strong','',together?name(k)+'「'+comment+'」':title));
    stage.append(fx);
    if(together&&s.storyAutoVoice611!==false)speak(comment,name(k));
    if(typeof HMAudio!=='undefined')HMAudio.play(k==='luna'?'moon':'heart');
    setTimeout(()=>fx.remove(),3200);
   });
   b.textContent='';b.append(relicArt(k));b.title=title;b.setAttribute('aria-label',title);rack.append(b);
  }
  for(const event of ['pointerdown','pointerup','click'])rack.addEventListener(event,e=>e.stopPropagation());
  if(editor)rack.inert=true;stage.append(rack);
 }
 function changes(f,fields){
  return {...s.friends1423,[f]:{...data(f),...fields}};
 }
 function gift(f,item){
  if(!available(f)||!Object.hasOwn(gifts,item))return s.friends1423;
  const n=number(data(f).sent)+1;
  const letter=stamp('gift'+n,gifts[item]+'を ありがとう！ '+(HMKingdomData.friends[f].gift===item?'だいすきな ものを おぼえていて くれたのね！':'たいせつに するね。'));
  letter.present=!data(f).returned;letter.item=item;
  return changes(f,{sent:n,lastGift:item,mail:[letter,...mail(f)].slice(0,32)});
 }
 function sendGift(f,item,next){
  const owner=s,had=Object.hasOwn(owner,'friends1423'),old=owner.friends1423;
  owner.friends1423=gift(f,item);
  if(hmCommit865(next))return true;
  if(had)owner.friends1423=old;else delete owner.friends1423;return false;
 }
 function commit(f,fields,points=0,item=null){
  if(!available(f))return false;
  const n=hmState(),delta={friends1423:changes(f,fields)};
  if(points||item){
   const campaign={...s.hmCampaign};
   if(points)campaign.life={...n.life,bonds:{...n.life.bonds,[f]:Math.min(HMLife.bondMax,bond(f)+points)}};
   if(item){
    const items={...n.kingdom.items};if(!Object.hasOwn(gifts,item)||items[item]>=9999)return false;
    items[item]=(items[item]||0)+1;campaign.kingdom={...n.kingdom,items};
   }
   delta.hmCampaign=campaign;
  }
  return commitFields1399(delta);
 }
 function reply(f,id,i){
  const letters=mail(f),letter=letters.find(x=>x.id===id);
  if(!letter||letter.answer!==undefined||![0,1].includes(i))return false;
  const surprise=id==='play'&&!data(f).surprise;
  const present=letter.present&&!data(f).returned,item=letter.parcel||surprise?HMKingdomData.friends[f].gift:present?cast[f][12]:null;
  return commit(f,{...(letter.best?{best1473:true}:{}),...(letter.invite?{answer1473:{day:day(),date:dateKey(),i,invite:letter.invite}}:{}),...(present?{firstExchange:day(),firstGift:letter.item,exchangeLook:outfit(s,f)}:{}),mail:letters.map(x=>x===letter?{...x,answer:i,got:item}:x),surprise:surprise||!!data(f).surprise,returned:present||!!data(f).returned},0,item);
 }
 function complete(f,kind,choice){
  const row=cast[f],p=data(f),letters=mail(f),points=kind==='game'?2:1;
  const fields={};
  if(kind==='forever'){
   if(bond(f)<20||p.badge)return false;
   fields.badge=true;fields.firstPromise=day();letters.unshift(stamp('forever',row[9]));
  }else if(kind==='game'){
   const memory=choice===6||choice===8;
   const key=choice?.game;
   if(favoriteReady(f)&&(memory?'memory':key)===favorites[f])fields.favoriteDay1463=day();
   if(Object.hasOwn(tableNames,key)){
    fields.tableWins1439={...p.tableWins1439,[key]:number(p.tableWins1439?.[key])+1};
    if(!p.wins)fields.firstGame1439=key;
   }
   if(memory)fields.memoryWins1438=number(p.memoryWins1438)+1;
   fields.wins=number(p.wins)+1;if(!p.wins){if(memory)fields.firstMemory1438=true;fields.firstPlay=day();fields.playLook=outfit(s,f)}
   if(!p.wins)letters.unshift(stamp('play',(memory?memoryName:tableNames[key]||row[3])+'、いっしょに あそべて うれしかったよ！'));
  }else{
   if(!['talk','advice'].includes(kind)||![0,1,2].includes(choice))return false;
   fields.turn=number(p.turn)+1;fields.last=choice;
   if(p.answer1473&&(p.answer1473.day!==day()||p.answer1473.date!==dateKey()))fields.answer1473=null;
   fields.topic=topic(f,kind);
   fields[kind+'Cursor']={day:day(),at:topics[kind].indexOf(fields.topic)};
   if(kind==='advice'&&!p.advised)fields.advised=true;
   if(fields.advised)letters.unshift(stamp('talk','そうだんに のってくれて ありがとう！ '+chats[f][fields.topic][choice*2+2]));
  }
  fields.mail=letters.slice(0,32);
  return commit(f,fields,kind==='game'?points+(fields.favoriteDay1463?1:0):kind==='forever'?0:Number(choice===wishes[f][fields.topic][0]));
 }
 const E=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const img=src=>Object.assign(E('img'),{src:'assets/'+src+'.webp',alt:'',draggable:false});
 function button(t,fn){
  const b=E('button','',t);b.type='button';b.onclick=()=>{if(b.isConnected&&!b.disabled)fn()};return b;
 }
 function hello(f){
  const r=ranksAt(bond(f)),row=cast[f];
  return ['リボン、こんにちは！ '+row[6],'リボンちゃん！ また あえて うれしいな。'+row[6],'リボンちゃん、ふたりだけの ひみつ、きいてくれる？','しんゆうの リボンへ。'+row[8],'ずっと しんゆうの リボン！ '+row[9],'きみを まってたよ！ '+row[8],'ふたりなら きせきも おこせるね！ '+row[9]][r];
 }
 function keepsake(f,n=hmState()){
  if(HMLetters.read(n.letters).includes(f))return 'read';
  return HMLetters.available(n,f)?'ready':'locked';
 }
 function entry(detail,f){
  if(!available(f))return;
  detail.querySelector('.corner1423')?.remove();
  const box=E('section','corner1423'),owner=s;
  const jump=page=>()=>{if(owner===s)open(f,page,null,null,detail)};
  const unanswered=mail(f).filter(x=>x.answer===undefined).length;
  const fresh=keepsake(f)==='ready';

  const n=hmState(),ready=HMKeepsakes.available(n,f)&&!HMKeepsakes.read(n.keepsakes).includes(f);
  box.append(E('strong','',progress(f)),
   button('おはなし',jump('home')),button('あそぶ',jump('game')),
   button('おへや',jump('visit')),
   button('きせかえ',()=>{if(owner===s&&available(f))friendDress552(f)}),
   button('おちゃかい',()=>{if(owner===s&&available(f)&&teaGuests357().includes(f))teaStart357(f)}),
   button('しゃしんを とる',jump('studio')));
  const task=mission(f),inbox=E('div','post1473');
  inbox.append(button(task.ready?'✦ できたよ！':task.wait?'♡ ありがとう':task.q?'♡ つづき':'♡ おねがい',jump('quest')));
  if(fresh||unanswered||ready)inbox.append(button(fresh||unanswered?'✉ おてがみ':'🎁 おくりもの',jump(fresh||unanswered?'mail':'treasure')));
  box.append(inbox);
  const meter=detail.querySelector('.bondPanel896');if(meter)meter.after(box);else detail.prepend(box);
 }
 function door(nav,live,refreshRoom){
  const plan=socialPlan('door'),owner=s;
  const old=nav.querySelector('.knock1423');
  if(plan&&old?.isConnected&&old.plan1465?.day===plan.day&&old.plan1465?.friend===plan.friend)return;
  old?.remove();
  if(!plan)return;
  const f=plan.friend;
  const b=button(name(f)+'が きたよ！',()=>{
   if(owner!==s||!live())return;
   const active=socialPlan('door');
   if(active?.day!==plan.day||active.friend!==f||active.round!==plan.round)return door(nav,live,refreshRoom);
   open(f,'door',b,refreshRoom);
  });
  b.plan1465=plan;b.className='knock1423';nav.prepend(b);
 }
 function openAlbum(preferred,refreshRoom,start='album'){
  const availableIds=Object.keys(cast).filter(available);
  const n=hmState();
  const first=availableIds.includes(preferred)?preferred:availableIds.find(k=>HMKeepsakes.available(n,k)&&!HMKeepsakes.read(n.keepsakes).includes(k))||availableIds[0];
  if(first)open(first,start,null,refreshRoom);else hmFriendClub();
 }
 function open(f,page='home',knock=null,refreshRoom,detail=null){
  const originPage=page;
  const panel=app.querySelector(page==='invite'?'.home719':'.hmPanel')||(page==='album'?app.querySelector('.home719'):null),owner=s;
  if(!panel||!available(f)||panel.querySelector('.buddy1423'))return;
  const row=cast[f],box=E('section','buddy1423'),top=E('div','top1423'),title=E('strong'),stage=E('div','stage1423'),side=E('div','side1423'),line=E('div','line1423'),actions=E('div','actions1423');
  const rest=[...panel.children].filter(x=>!x.inert),origin=document.activeElement;
  const live=()=>owner===s&&box.isConnected&&available(f)&&!document.hidden&&matchMedia('(orientation: landscape)').matches;
  let mailPage=0,serial=0,changed=false,resultFrom='home',albumFrom='home',mailFrom='album';
  function close(refresh=true){
   serial++;stopStoryVoice611();box.remove();rest.forEach(x=>x.inert=false);
   if(owner!==s)return;
   if(refresh&&changed&&refreshRoom)refreshRoom();
   if(refresh&&changed&&panel.querySelector('.friends734')){
    hmFriendClub();app.querySelector('[data-friend734="'+f+'"]')?.click();
   }else origin?.focus();
  }
  const btn=(text,fn)=>button(text,()=>{if(live())fn()});
  const add=(text,fn)=>{const b=btn(text,fn);actions.append(b);return b};
  // Keep variable counters out of clip keys. The replay button uses the same queue.
  let speech1474=null;
  function read1474(){
   const parts=speech1474?.text===line.textContent?speech1474.parts:[line.textContent];
   if(parts.length>1&&typeof hmSpeakLines1015==='function')return hmSpeakLines1015(parts.map(t=>[name(f),t]));
   return speak(parts[0],name(f));
  }
  const say=(text,parts=[text],automatic=true)=>{
   line.textContent=text;line.scrollTop=0;speech1474={text,parts:parts.filter(Boolean)};
   if(automatic&&s.storyAutoVoice611!==false)read1474();
  };
  const warn=()=>say('ほぞん できなかったよ。もういちど おしてね。');
  const go=fn=>{close(false);fn()};
  function albumLinks(check=false){
   if(!detail?.querySelectorAll)return;
   for(const b of detail.querySelectorAll(':scope > button')){
    const code=b.getAttribute('onclick')||'';
    if(/^(friendshipOpen510|hmGiftMenu|hmKingdomAction)\(/.test(code))continue;
    if(!b.hasAttribute('data-memory1004')&&!b.hasAttribute('data-replay914'))continue;
    if(b.hidden||b.disabled)continue;
    if(check)return true;
    add(b.textContent,()=>go(()=>b.click()));
   }
  }
  // Only a saved reply moves the conversation forward. Never spend an item on entry.
  function followUp(answer){
   const turn=number(data(f).turn),step=turn%6,level=ranksAt(bond(f));
   const item=HMKingdomData.friends[f].gift,held=hmState().kingdom?.items?.[item]||0;
   add('もっと はなす',()=>show('home'));
   let extra='';
   if(step===1||(step===4&&held&&!data(f).sent)){
    extra={
     aqua:'ひかる かいがらを みみに あてると、うみの おとが するんだよ。',
     flare:'きんいろの いしって、ちいさな おひさまみたいで すき！',
     flora:'にじの たねを まいたら、なにいろの はなが さくかしら。',
     luna:'つきの リボンを むすんで、おつきさまに あいに いきたいな。',
     stella:'ほしの がくふが あったら、きみに ひいて あげたいわ。'
    }[f];
    if(held)addGift(item,held);
   }else if((step===2||step===5)&&typeof friendship510!=='undefined'){
    const index=friendshipRead510(hmState().friendship510)[f].length;
    if(friendship510[f][index]){
     extra='あのね、もう ひとつ きいてくれる？';
     add('うん、きかせて！',()=>go(()=>friendshipOpen510(f)));
    }
   }else if(step===3&&detail&&bond(f)>=4&&!hmState().kingdom.events.includes(f)){
    extra='ねえ、ふたりで おでかけ しない？';
    add('いっしょに いこう！',()=>go(()=>hmFriendStory(f)));
   }else if(step===0&&level>=3){
    extra=row[0]+'へ あそびに いかない？';
    add('いこう！',()=>show('outing'));
   }
   if(!extra&&step===5&&level>=2){
    extra='ふたりだけの ひみつ、きいてくれる？';
    add('ききたいな',()=>show('secret'));
   }
   if(!extra&&step===4)extra=storyLine(f);
   const task=mission(f);
   if(!task.wait){
    add(task.ready?'おねがい できたよ！':task.q?'おねがいの つづき':'おねがいを きく',quest);
    if(!extra)extra=task.request;
   }
   const message=answer+(extra?'　'+extra:'');
   say(message,extra&&extra===task.request?[answer,extra]:[message]);

   add('またね',()=>close());
  }
  function addGift(item,held){
    const give=add(gifts[item]+'を ひとつ あげる（'+held+'こ）',()=>{
     const before=bond(f),result=HMKingdom.gift(hmState(),f,item);
     if(!result){give.disabled=true;say('また こんどね。');return}
     if(!sendGift(f,item,result.state))return warn();
     give.disabled=true;changed=true;resultFrom='home';page='result';begin('ありがとう！',true);say(result.message);
     const gain=bond(f)-before;
     if(gain>0)actions.append(E('strong','gain1423','♡ なかよし ＋'+gain));
     const id='gift'+data(f).sent;
     add('おへんじを よむ',()=>{mailFrom='home';letter(id)});
     add('おはなしへ',()=>show('home'));
    });
  }
  const back=btn('‹ もどる',()=>{
   if(page==='memory6'||page==='memory8')return show('memory');
   if(Object.hasOwn(tableNames,page))return show('game');
   if(playing(page))return show(page.slice(0,-1));
   if(['memory','memoryResult','local'].includes(page))return show('game');
   if(page==='quest'||page==='studio'&&originPage==='quest')return close();
   if(page==='chapter'&&!chapterFromAlbum)return close();
   if(page===originPage||['home','door','invite','talk','advice','visitReply'].includes(page))return close();
   if(page==='result'&&resultFrom==='home')return close();
   const parents={print:'roll',roll:'studio',studio:'album',trip:'quest',chapter:'stories',photos:'album',photo:'photos',stories:'photos',treasure:originPage==='door'&&knock?.isConnected?'door':'album',gifts:'treasure',letter:'mail',mail:mailFrom,album:albumFrom,result:resultFrom};
   show(parents[page]||'home');
  });
  top.append(back,title,btn('よみあげ',read1474),btn('とじる',()=>close()));
  box.setAttribute('role','dialog');box.setAttribute('aria-label',name(f)+'と すごす');
  box.onkeydown=e=>{if(e.key==='Escape')close()};
  line.setAttribute('role','status');side.append(line,actions);box.append(top,stage,side);rest.forEach(x=>x.inert=true);panel.append(box);back.focus();
  function begin(label,joy=false){
   const scene=['quest','trip','talk','advice','chapter','forever','secret','outing','invite','door','visitReply','letter'].includes(page)||(page==='result'&&resultFrom==='home');
   box.setAttribute('data-dialog1472',String(scene));
   line.setAttribute('data-speaker',name(f));
   actions.className='actions1423';
   serial++;stopStoryVoice611();actions.replaceChildren();actions.scrollTop=0;stage.replaceChildren();stage.className='stage1423';
   stage.style.backgroundImage='url("assets/'+row[1]+'.webp")';
   const art=joy?img(row[2]):img(friendLook552(f).replace(/\.webp$/,''));
   art.className='guest1423';art.alt=name(f);stage.append(art);
   title.textContent=name(f)+'　♡ '+bond(f)+'　'+label;
  }
  function reward(kind,choice,answer){
   const before=bond(f);
   let done=false;
   function saveResult(){
    if(done||!live())return;
    if(!complete(f,kind,choice)){
     begin('もういちど');warn();add('ほぞんする',saveResult);return;
    }
    done=true;changed=true;resultFrom=kind==='game'?'game':'home';page='result';begin(ranks[ranksAt(bond(f))],true);
    const conversation=kind==='talk'||kind==='advice';
    if(conversation){
     const here=data(f).topic,preferred=wishes[f][here][0];
     if(pendingChapter(f)>=0){say(answer);add('つぎへ ›',()=>show('home'))}
     else followUp(answer);
     if(choice!==preferred)actions.append(E('strong','gain1423','わたしは「'+chats[f][here][1+preferred*2]+'」って おもってたよ。'));
     else if(before===HMLife.bondMax)actions.append(E('strong','gain1423','♥ きもちが ぴったり！'));
    }else say(answer);
    const increase=bond(f)-before;
    if(kind==='game'&&increase===3)actions.append(E('strong','gain1423','だいすきな あそび！ ボーナス ♡＋1 を ふくむよ'));
    if(increase)actions.append(E('strong','gain1423','♡ なかよし ＋'+increase));
    if(ranksAt(before)!==ranksAt(bond(f)))actions.append(E('strong','gain1423','✦ '+ranks[ranksAt(bond(f))]+'に なったよ！'));
    if(kind==='forever'){picture('friend1424-'+f+'.png',row[4]);sparkle();actions.append(E('strong','gain1423','♡ '+row[4]));}
    if(kind==='game'&&pendingChapter(f)>=0)add('✦ おはなしへ',()=>show('home'));
    if(mission(f).ready)add('おねがい できたよ！',quest);
    if(kind==='game'||kind==='forever')add('アルバムを みる',()=>show('album'));
    if(kind==='game'){
     add('もういちど あそぶ',()=>show(choice?.game?choice.game+choice.mode:choice?'memory'+choice:'local'));
     add('あそびを えらぶ',()=>show('game'));
    }
    if(bond(f)>=20&&!data(f).badge)add('ずっと しんゆうの あかし',()=>show('forever'));
    if(!conversation){if(kind!=='game'||pendingChapter(f)<0)add('おはなしへ',()=>show('home'));add('おてがみ',()=>show('mail'))}
   }
   saveResult();
  }
  function badge(){
   actions.append(E('strong','gain1423','♡ '+row[4]));
  }
  function letter(id){
   const item=mail(f).find(x=>x.id===id);if(!item)return show('mail');
   page='letter';begin('おてがみ',true);
   const choices=item.invite?['いっしょに あそぼう！','また こんどね！']:item.id==='talk'?['いつでも きくよ！','いっしょに やってみよう！']:item.id.startsWith('day')?['もっと きかせて！','つぎは いっしょに いこうね！']:['わたしも うれしいよ！','また いっしょに あそぼうね！'];
   say(item.text+(item.invite==='tea'?' おちゃかいに こない？':item.invite?' わたしの おへやに こない？':''));
   if(item.answer===undefined){
    if(item.parcel||(item.present&&!data(f).returned)||(id==='play'&&!data(f).surprise))actions.append(E('strong','gain1423','♡ おへんじを すると プレゼントが あるよ！'));
    for(let i=0;i<2;i++)add(choices[i],()=>{
     if(!reply(f,id,i)){warn();return}
     changed=true;letter(id);
    });
   }else{
    actions.append(E('p','answer1423','リボン「'+choices[item.answer]+'」'));
    if(item.invite&&item.answer===0)add(item.invite==='tea'?'おちゃかいへ':'おへやへ',()=>go(()=>item.invite==='tea'?teaStart357(f):roomVisit756(f)));
    if(item.best)add('しんゆうの ドレスと ポーズで さつえい',()=>{draft={bg:1,guest:1,pose:4,frame:3,special:true};studio()});
    if(item.got&&item.id.startsWith('gift'))add('こうかんの しゃしん',()=>show('photos'));
    if(item.got&&Object.hasOwn(gifts,item.got))actions.append(E('strong','gain1423','♡ '+gifts[item.got]+'を もらったよ！'));
   }
   add('ほかの おてがみ',()=>show('mail'));
  }
  function picture(file,label){
   const art=Object.assign(E('img','photo1424'),{src:'assets/'+file,alt:label});
   stage.replaceChildren(art);stage.classList.add('frame1424');
   const zoom=btn('えを おおきく みる',()=>{
    const full=E('div','full1424'),view=E('img'),exit=btn('とじる',()=>{full.remove();zoom.focus()});
    view.src=art.src;view.alt=label;full.append(view,exit);box.append(full);exit.focus();
    full.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();exit.click()}};
   });actions.append(zoom);
  }
  function sparkle(){
   for(let i=0;i<20;i++){
    const star=E('span','spark1424',i%3?'✦':'♥'),a=i*Math.PI/10;
    star.style.setProperty('--x',Math.cos(a)*25+'vw');star.style.setProperty('--y',Math.sin(a)*34+'vh');
    star.style.animationDelay=(i%4)*.13+'s';star.setAttribute('aria-hidden','true');stage.append(star);
   }
  }
  let chapterFromAlbum=false;
  function chapter(i,replay=false){
   chapterFromAlbum=page==='stories';
   const mark=chapters[i],q=projects[f][i],answers=data(f).project1463||{};
   page='chapter';begin('♡ '+mark+'　'+q[0]);
   const ticket=serial;
   function ending(choice){
    begin(q[0],true);
    const first=answers[35]?.choice;
    const recall=i===3&&integerPick(first)?'「'+projects[f][0][2+first*2]+'」って きめた ひを おぼえてる？　':'';
    say(recall+'リボン「'+q[2+choice*2]+'」　'+q[3+choice*2]);
    if(i===3)picture('friend1424-'+f+'.png',q[0]);
    sparkle();
    if(!replay)add('もっと はなす',()=>show('home'));
    add('アルバムへ',()=>show('album'));
   }
   if(replay){
    say(q[1]);
    add('あのときの へんじ',()=>ending(answers[mark].choice));
    return;
   }
   say(q[1]);
   for(const choice of [0,1])add(q[2+choice*2],()=>{
    if(ticket!==serial||pendingChapter(f)!==i)return;
    const project1463={...answers,[mark]:{choice,day:day()}};
    if(!commit(f,{project1463}))return warn();
    changed=true;ending(choice);
   });
  }
  function promise(step){
   page='forever';const lines=promises[f];
   begin(lines[0],true);say(step===3?row[9]:lines[step+1]);
   if(step<3)add(step?'つぎへ':'みせて！',()=>promise(step+1));
   else if(data(f).badge){badge();add('アルバムへ',()=>show('album'))}
   else add('ずっと しんゆうだよ！',()=>reward('forever',null,'やくそくの しるしに、'+row[4]+'を うけとってね。'));
   if(step){picture('friend1424-'+f+'.png',lines[0]);if(step===1)sparkle()}
  }
  function present(n){
   begin('たからもの',true);
   say(treasureHint(f,n));
   const label=relics[f][0],description='おへやで タッチすると まほうが でるよ！';
   const owned=HMKeepsakes.read(n.keepsakes).includes(f);
   const shown=HMDisplay.read(n.displayKeepsakes,n.keepsakes).includes(f);
   const ready=HMKeepsakes.available(n,f);
   function update(){
    const current=hmState();
    if(owned!==HMKeepsakes.read(current.keepsakes).includes(f)||shown!==HMDisplay.read(current.displayKeepsakes,current.keepsakes).includes(f))return show('treasure');
    const next=owned?HMDisplay.toggle(current,f):HMKeepsakes.collect(current,f);
    if(!next)return show('treasure');
    if(!hmCommit865(next))return warn();
    changed=true;show('treasure');
    say(!owned?label+'、たいせつに してね。':shown?'アルバムに しまったよ。':'おへやに かざったよ！');
   }
   if(owned||ready){
    stage.append(relicArt(f));
    actions.append(E('strong','gain1423','🎁 '+label+(shown?'　かざっているよ':'')));
    if(owned)actions.append(E('span','',description));
    add(!owned?'おくりものを うけとる':shown?'おへやから しまう':'おへやに かざる',update);
   }else{
    actions.append(E('span','','なかよし 5 で、ゆうじょうの おてがみを よんでいると もらえるよ。'));
    if(keepsake(f,n)==='ready')add('おてがみを よむ',()=>show('mail'));
    else add('おはなしへ',()=>show('home'));
   }
   if(originPage==='door'&&knock?.isConnected&&shown)add('おへやに どうぞ',()=>respond({visit:day(),welcomed1465:true},()=>close(false),true));
   add('みんなの おくりもの　'+HMKeepsakes.read(n.keepsakes).length+' / 5',()=>show('gifts'));
  }
  function treasureHint(k,n){
   const hearts=n.life.bonds[k]||0;
   if(!available(k))return 'ものがたりで あおう';
   if(HMKeepsakes.read(n.keepsakes).includes(k))return HMDisplay.read(n.displayKeepsakes,n.keepsakes).includes(k)?'おへやに かざっているよ':'もっているよ';
   if(hearts<3)return 'なかよし 3 で おてがみ';
   if(keepsake(k,n)!=='read')return 'ゆうじょうの おてがみを よもう';
   if(hearts<5)return 'なかよし 5 まで あと '+(5-hearts);
   return 'うけとれるよ！';
  }
  let draft=null;
  function quest(){
   page='quest';begin('ふたりの おねがい',true);
   const m=mission(f);
   if(m.wait){say('ありがとう！ また あした、あそぼうね。');add('✉ おれいを よむ',()=>letter('thanks'+m.count));add('しゃしんを とる',()=>show('studio'));return}
   say(m.ready?'やったね！ おれいの おてがみ、うけとってね。':m.request);
   if(m.ready){
    add('✉ おれいを もらう',()=>{
     if(!collect(f))return warn();
     changed=true;letter('thanks'+(m.count+1));
    });
    return;
   }
   add((m.q?'つづき　':'いっしょに　')+m.action,()=>{
    if(!m.q&&!accept(f))return warn();
    changed=true;
    if(m.kind==='room')return go(()=>roomEdit348());
    if(m.kind==='tea')return go(()=>teaStart357(f));
    if(m.kind==='game')return show('game');
    if(m.kind==='trip')return trip();
    draft=null;show('studio');
   });
   if(m.q)add('あとで あそぶ',()=>close());
   else add('また こんど',()=>close());
  }
  function trip(){
   const q=data(f).task1473;if(!q)return;
   page='trip';begin(festivals[q.season],true);
   picture('cg-friend-'+f+'.webp',festivals[q.season]);
   const [msg,a,b,one,two]=[
    ['さくらの はなびら、なにに しよう？','おしばな','かんむり','おてがみに はさんで おくるね。','ふたりとも はるの おひめさまだね！'],
    ['ほたるが ひかったよ！','そっと みまもる','ひかりで おへんじ','てのひらに とまったよ！','ほたると おはなし できたね！'],
    ['もみじが ひらひら。なにを つくる？','しおり','はっぱの ふね','おなじ ページを ひらこうね！','ふたりの ふね、ならんで すすむよ。'],
    ['ゆきの おしろに だれを よぶ？','ミティ','みんな','ちいさな あしあとが つづいてる！','おしろが にぎやかに なったね！']
   ][q.season];
   say(msg);
   [a,b].forEach((label,i)=>add(label,()=>{
    if(data(f).task1473!==q||!commit(f,{task1473:{...q,met:true},outing1473:{season:q.season,choice:i}}))return warn();
    changed=true;begin('しんゆうの おでかけ',true);say(i?two:one);add('おれいへ',quest);
   }));
  }
  function studio(){
   const looks=clothes(f),m=mission(f),best=!!data(f).best1473,entering=page!=='studio'||!draft;
   const active=outfit(s,f);
   draft??={bg:1,guest:active.friend,id:looks.find(x=>x[2]===active.dress)?.[2],magic:false,pose:0,frame:0,special:false};
   const x=draft;
   page='studio';begin('しゃしんを とる');
   stage.replaceChildren(printShot(f,x));actions.className='actions1423 camera1473';
   const need=m.q&&!m.ready&&['star','match'].includes(m.kind);
   const hint=need?m.request:'ふたりの すがたを えらんでね。';
   say(hint+(need?'':' ほぞん '+shots(f).length+' / 12'),[hint],entering);
   function change(label,fn){add(label+' ›',()=>{const y=actions.scrollTop;fn();studio();actions.scrollTop=y})}
   add('✦ この しゃしんを とる',()=>{
    if(page!=='studio')return;
    const all=shots(f),shot={...x,day:day()};
    if(x.bg===0&&typeof roomAdapter753==='function')shot.room=roomAdapter753('ribbon').read();
    function take(replace){
     if(page!=='studio'||shots(f).length!==all.length)return;
     const met=m.q&&((m.kind==='match'&&!x.special&&((!x.pose&&x.magic&&x.guest===1)||x.pose===3||x.pose===4))||(m.kind==='star'&&x.frame===3));
     const next=[shot,...all.filter((_,i)=>i!==replace)];
     if(!commit(f,{shots1473:next,...(met?{task1473:{...m.q,met:true}}:{})}))return warn();
     changed=true;viewShot(0);
    }
    if(all.length<12)return take(-1);
    say('いっぱいだよ。いれかえる しゃしんを えらんでね。');
    actions.replaceChildren();add('やめる',studio);
    all.forEach((t,i)=>add((i+1)+'　'+locations(f)[t.bg][0]+'　'+t.day+'にちめ',()=>{
     stage.replaceChildren(printShot(f,t));actions.replaceChildren();add('この しゃしんと いれかえる',()=>take(i));add('やめる',studio);
    }));
   });
   const at=x.id!=null?Math.max(0,looks.findIndex(v=>v[2]===x.id)):x.magic?1:0;
   change('リボン　'+(x.pose?'ポーズちゅう':looks[at][0]),()=>{const i=(at+1)%looks.length;x.special=false;x.pose=0;x.magic=i===1;x.id=looks[i][2]});
   change(name(f)+'　'+(x.pose?'ポーズちゅう':x.guest?'まほう':'いつもの'),()=>{x.special=false;x.pose=0;x.guest=1-x.guest});
   change('しぐさ　'+['そのまま','にっこり','おすわり','へんしん','しんゆうポーズ'][x.pose],()=>{x.special=false;x.pose=(x.pose+1)%(best?5:4)});
   change('ばしょ　'+locations(f)[x.bg][0],()=>x.bg=(x.bg+1)%locations(f).length);
   change('わく　'+frames1473[x.frame],()=>x.frame=(x.frame+1)%4);
   if(best)change('おちゃかい ドレス　'+(x.special?'きているよ':'きてみる'),()=>{x.special=!x.special;x.pose=x.special?4:0});
   add('とった しゃしん',()=>show('roll'));
   add('ゆうじょう アルバム',()=>show('album'));
  }
  function roll(){
   begin('とった しゃしん');const all=shots(f);
   say(all.length?'しゃしんを えらぶと おへやに かざれるよ。':'はじめの １まいを とろう！');
   if(all.length)stage.replaceChildren(printShot(f,all[0]));
   add('しゃしんを とる',studio);
   all.forEach((x,i)=>add((i+1)+'　'+locations(f)[x.bg][0]+'　'+frames1473[x.frame]+'　'+x.day+'にちめ',()=>viewShot(i)));
  }
  function viewShot(i){
   const x=shots(f)[i];if(!x)return show('roll');
   page='print';begin('きねんしゃしん',true);stage.replaceChildren(printShot(f,x));sparkle();
   const framed=s.wall1473?.f===f&&JSON.stringify({...x,f})===JSON.stringify(s.wall1473);
   say(framed?'おへやに かざっているよ。':'ふたりで ぱちり！');
   if(mission(f).ready)add('✦ おねがい できたよ！',quest);
   add(framed?'おへやから しまう':'おへやに かざる',()=>{
    if(!commitFields1399({wall1473:framed?null:{...x,f}}))return warn();
    changed=true;viewShot(i);
   });
   add('とりなおす',studio);add('とった しゃしん',()=>show('roll'));add('おへやを みる',()=>go(()=>roomVisit756('ribbon')));
  }
  function album(){
   const n=hmState(),p=data(f),photos=memories(f).filter(x=>x[1]).length;

   const waiting=mail(f).filter(item=>item.answer===undefined).length;
   const fresh=keepsake(f,n)==='ready',pending=pendingChapter(f)>=0;
   const owned=HMKeepsakes.read(n.keepsakes).includes(f);
   const ready=!owned&&HMKeepsakes.available(n,f);
   begin('ゆうじょう アルバム',true);
   const host=img('ch-ribbon-casual');host.alt='リボン';stage.classList.add('duo1423');stage.prepend(host);
   say(ready?'おくりものが あるよ！ たからものを ひらいてね。':
    fresh?'ゆうじょうの おてがみが とどいたよ！':
    pending?'「おはなし」で つづきが はじまるよ。':
    !photos?'あそびを クリアすると、しゃしんが もらえるよ。':
    waiting?'おへんじを まってるよ。':'ふたりの おもいで、どれを みようか？');
   actions.className='actions1423 album1464';
   function card(label,status,target,highlight){
    const b=add(label+'\n'+status,()=>show(target));
    b.className='albumCard1464 '+target+'1464'+(highlight?' fresh1464':'');
   }
   card('しゃしんと おもいで',photos+' / 4 まい','photos',false);
   card('おてがみを よむ',fresh?'とどいたよ！':waiting?'おへんじ '+waiting+'つう':'おへんじ ずみ','mail',fresh||waiting>0);
   card('たからもの',ready?'うけとれるよ！':owned?'もっているよ':'あつめかた','treasure',ready);
  }
  function stories(){
   const p=data(f);
   begin('よんだ おはなし',true);
   say('もういちど よみたい おはなしを えらんでね。');
   chapters.forEach((mark,i)=>{
    const done=integerPick(p.project1463?.[mark]?.choice);
    const title=projects[f][i][0];
    if(done)add('♥ '+mark+'　'+title,()=>chapter(i,true));
   });
   if(number(p.turn)&&integerChoice(p.last)&&chats[f][p.topic]){
    const q=chats[f][p.topic];
    add('まえの おはなし',()=>say('「'+q[1+p.last*2]+'」って いってくれたね。'+q[2+p.last*2]));
   }
   albumLinks();
  }
  function photoHint(key){
   if(key==='game')return ['あそびを ひとつ クリアしよう！','あそぶ','game'];
   if(key==='exchange'){
    const item=HMKingdomData.friends[f].gift;
    if(mail(f).some(x=>x.present&&x.answer===undefined))return ['プレゼントの おれいに おへんじしよう！','おてがみを よむ','mail'];
    if(!hmState().kingdom.items?.[item]&&!data(f).surprise)return ['あそびを クリアして「あそんだ きねん」に おへんじすると、'+gifts[item]+'が もらえるよ。',data(f).wins?'おてがみを よむ':'あそぶ',data(f).wins?'mail':'game'];
    return ['おはなしで '+gifts[item]+'を わたして、おれいに おへんじしよう！','おはなしへ','home'];
   }
   const goal=key==='best'?15:20;
   if(bond(f)<goal)return ['なかよし '+goal+' まで あと '+(goal-bond(f))+'。いっしょに あそぼう！','あそぶ','game'];
   return ['ふたりで やくそくを しよう！','ずっと しんゆうの あかし','forever'];
  }
  function photos(){
   const p=data(f),n=hmState(),items=memories(f);
   begin('しゃしん　'+items.filter(x=>x[1]).length+' / 4',true);
   say('♥ は しゃしん。♡ を おすと あつめかたが わかるよ。');
   if(shots(f).length)add('ふたりの しゃしん '+shots(f).length+'まい',()=>show('roll'));
   if((number(p.turn)&&integerChoice(p.last)&&chats[f][p.topic])||chapters.some(mark=>integerPick(p.project1463?.[mark]?.choice))||albumLinks(true))add('よんだ おはなし',()=>show('stories'));
   for(const [label,ready,date,key] of items){
    const caption=label+(date?'　'+date+'にちめ':'');
    if(!ready){
     const [hint,action,next]=photoHint(key);
     add('♡ '+(key==='game'?'はじめての あそび':label),()=>{
      page='photo';begin('しゃしんの あつめかた');say(hint);
      add(action,()=>show(next));add('しゃしんに もどる',()=>show('photos'));
     });
     continue;
    }
    add('♥ '+caption,()=>{
     page='photo';begin(label,true);
     if(key==='forever'){
      say(row[9]);add('やくそくを もういちど',()=>promise(0));picture('friend1424-'+f+'.png',label);
     }else{
      const print=E('div','print1424'),pair=E('div','pair1424');
      const icon=key==='game'&&(p.firstMemory1438||p.firstGame1439)?'✦':key==='game'?{aqua:'🐚',flare:'♫',flora:'💐',luna:'☾',stella:'★'}[f]:key==='exchange'?'🎁':'♡';
      pair.append(...portraits(f,key));
      print.classList.add(key);print.append(pair,E('strong','',icon+' '+caption+' ✦'));stage.replaceChildren(print);sparkle();
      say(key==='game'?firstGame(f,p)+'、また ふたりで やりたいな！':key==='exchange'?(gifts[p.firstGift]||'おくりもの')+'を ありがとう。おかえし、よろこんで くれたかな？':row[8]);
     }
     add('アルバムへ',()=>show('album'));
    });

   }
   if(n.kingdom.events.includes(f)||(typeof friendshipRead510==='function'&&friendshipRead510(n.friendship510)[f].length>friendCG538[f].i))
    add('おでかけの え',()=>{page='photo';begin('おでかけ');say('この ひの こと、おぼえてる？');picture('cg-friend-'+f+'.webp','おでかけ');add('アルバムへ',()=>show('album'))});
  }
  function respond(fields,fn,enter=false){
   const plan=knock?.plan1465,current=socialPlan(originPage);
   if(!plan||!current||!knock.isConnected||plan.round!==current.round||plan.day!==current.day||plan.friend!==f)return close();
   const changes1465={
    social1465:{...owner.social1465,[originPage]:{...plan,date:current.date}},
    friends1423:changes(f,fields)
   };
   if(originPage==='invite')changes1465.inviteDay1424=plan.day;
   if(enter){
    if(!HMRoomGuests.available(hmState(),f)||owner.roomFriend736)return;
    // hmGuestVisit saves the visitor, room memory and these fields together.
    const previous=Object.fromEntries(Object.keys(changes1465).filter(k=>Object.hasOwn(owner,k)).map(k=>[k,owner[k]]));
    Object.assign(owner,changes1465);
    if(hmGuestVisit(f)!==true){
     for(const key of Object.keys(changes1465)){
      if(Object.hasOwn(previous,key))owner[key]=previous[key];else delete owner[key];
     }
     return warn();
    }
   }else if(!commitFields1399(changes1465))return warn();
   knock.remove();fn();
  }
  function invitation(){
   const [kind,,lineText,label,next]=knock.idea1465;
   begin('おさそい',true);say('リボンちゃん！ '+lineText);
   const answer=target=>{
    const p=data(f);
    respond({lastInvite1465:kind,invites1465:number(p.invites1465)+(kind==='chapter'?0:1)},()=>{
     if(!target)return close();
     if(target==='tea')return go(()=>teaStart357(f));
     show(target);
    });
   };
   add(label,()=>answer(next));
   add('おしゃべり しよう',()=>answer(next==='home'?'talk':'home'));
   add('また こんど',()=>answer(null));
  }
  function welcome(){
   const canEnter=HMRoomGuests.available(hmState(),f),p=data(f);
   begin('こんこん！',true);
   const messages={
    aqua:['しずくを ならすと、どんな おとに なるかな？','ぽちゃん！ おおきな わっかが できたよ。','きらん！ いずみの ほしが うたったよ。','ぽちゃん！','きらん！'],
    flare:['あたらしい ダンス、さいごの ポーズを きめて！','ぴょん！ ふたりで とぶと たのしいね！','きまった！ きみと おそろいの ハートだよ！','ジャンプ！','てで ハート！'],
    flora:['おはなの かんむり、なにいろに しましょう？','ほっぺも ももいろ。よく にあうわ！','しろい はなびら、ゆきみたいに ふわふわね。','ももいろ','しろ'],
    luna:['ゆめの なかで、どこへ いってみたい？','くもの ベッドで おひるね しようね。','おつきさまの ブランコ、ふたりで のろう！','くもの うえ','おつきさま'],
    stella:['ながれぼしよ！ なにを おねがいする？','かなったわ。ほら、いま ふたりで いるでしょう？','きっと きこえたわ。ほしが ウインクしたもの。','ずっと いっしょ','みんなの えがお']
   };
   const q=messages[f];
   const recall=integerPick(p.doorChoice1465)?'このまえは「'+q[3+p.doorChoice1465]+'」だったね。':'リボンちゃん、あそびに きたよ！ ';
   say(bond(f)>=100?'しんゆうの リボンに あいたくて きちゃった！ '+row[8]:canEnter?'リボンちゃん！ '+(p.welcomed1465?row[8]:'おへやの '+relics[f][0]+'を みせて！'):recall+q[0]);
   if(canEnter)add('おへやに どうぞ',()=>respond({visit:day(),welcomed1465:true},()=>close(false),true));
   else{
    for(const choice of [0,1])add(q[3+choice],()=>respond({visit:day(),doorChoice1465:choice},()=>{
     page='visitReply';begin('ふたりの おはなし',true);say(q[1+choice]);sparkle();
     add('いっしょに あそぶ',()=>show(favorites[f]));
     add('またね',()=>close());
    }));
    add('おへやに よぶには？',()=>show('treasure'));
   }
   if(bond(f)>=100&&!mission(f).wait)add('しんゆうの おねがい',()=>respond({visit:day()},quest));
   if(canEnter)add('いっしょに あそぶ',()=>respond({visit:day()},()=>show(favorites[f])));
   add('また こんど',()=>respond({visit:day()},()=>close()));
  }
  function show(next){
   // Return to a menu, never replay a completed activity or its reward.
   if(next==='album'&&page==='result')albumFrom=resultFrom;
   if(next==='mail'&&!['letter','mail'].includes(page)){mailPage=0;mailFrom=page==='result'?resultFrom:page==='photo'?'photos':page;}
   if(next==='local'&&f==='aqua')next='memory';
   if(next==='home'&&mission(f).ready&&pendingChapter(f)<0)return quest();
   if(next==='home'){
    const pending=pendingChapter(f);
    if(pending>=0)return chapter(pending);
    next=number(data(f).turn)%3===1?'advice':'talk';
   }
   page=next;const p=data(f),level=ranksAt(bond(f));
   begin(ranks[level]);
   if(page==='visit'){
    begin('おへや');say('どっちの おへやで あそぶ？');
    add(name(f)+'の おへやへ',()=>go(()=>roomVisit756(f)));
    const invite=Array.from(detail?.querySelectorAll?.(':scope > button')||[]).find(b=>b.classList.contains('inviteRoom734'));
    if(invite)add('リボンの おへやに よぶ',()=>go(()=>invite.click()));
    return;
   }
   if(page==='invite')return invitation();
   if(page==='quest')return quest();
   if(page==='studio')return studio();
   if(page==='roll')return roll();
   if(page==='album')return album();
   if(page==='photos')return photos();
   if(page==='treasure')return present(hmState());
   if(page==='stories')return stories();
   if(page==='gifts'){
    begin('みんなの おくりもの');
    const n=hmState(),owned=HMKeepsakes.read(n.keepsakes),display=HMDisplay.read(n.displayKeepsakes,n.keepsakes);
    say('なかまを えらぶと、そのこの アルバムが ひらくよ。');
    for(const k of Object.keys(cast)){
     const status=owned.includes(k)?relics[k][0]+(display.includes(k)?'　かざっているよ':''):treasureHint(k,n);
     const tile=add(name(k)+'　'+status,()=>{
      if(k===f)return show('album');
      close();
      const card=detail&&app.querySelector('[data-friend734="'+k+'"]');
      card?.click?.();
      open(k,'album',null,refreshRoom,card?app.querySelector('.friendDetail734'):null);
     });
     tile.disabled=!available(k);
    }
    return;
   }
   if(page==='door')return welcome();
   if(page==='mail'){
    begin('おてがみ');say('よみたい おてがみを えらんでね。');
    const status=keepsake(f);
    add(status==='locked'?'なかよし 3 で おてがみ':(status==='read'?'✓ ':'♡ ')+'ゆうじょうの おてがみ',()=>{
     const n=hmState();
     if(keepsake(f,n)==='locked'){say('なかよし 3 に なったら、おてがみを おくるね。');return}
     const updated=HMLetters.collect(n,f);
     if(updated){
      if(!hmCommit865(updated)){warn();return}
      changed=true;
     }
     page='letter';begin('ゆうじょうの おてがみ',true);say(HMLetters.messages[f]);
     if(HMKeepsakes.available(hmState(),f))add('たからものへ',()=>show('treasure'));
     add('おてがみに もどる',()=>show('mail'));
    });
    const allMail=mail(f).sort((a,b)=>Number(a.answer!==undefined)-Number(b.answer!==undefined));
    const pages=Math.ceil(allMail.length/4);
    mailPage=Math.min(mailPage,pages-1);
    const letters=allMail.slice(mailPage*4,mailPage*4+4);
    if(pages>1){
     title.textContent+='　'+(mailPage+1)+' / '+pages;
     if(mailPage)add('‹ まえの ４つ',()=>{mailPage--;show('mail')});
     if(mailPage+1<pages)add('つぎの おてがみ ›',()=>{mailPage++;show('mail')});
    }
    for(const answered of [false,true]){
     const group=letters.filter(item=>(item.answer!==undefined)===answered);
     if(!group.length)continue;
     actions.append(E('strong','gain1423',answered?'おへんじ したよ':'おへんじを かこう'));
     for(const item of group){
      const id=item.id;
      const label=id.startsWith('thanks')?'おねがいの おれい #'+id.slice(6):id.startsWith('gift')?(gifts[item.item]||'おくりもの')+'の おれい　#'+id.slice(4):
       id.startsWith('day')?id.includes('@')?id.split('@')[1]+'の おてがみ':id.slice(3)+'にちめの おてがみ':id==='play'?'あそんだ きねん':id==='talk'?'そうだんの おれい':'しんゆうの やくそく';
      add((answered?'✓ ':'♡ ')+label,()=>letter(id));
     }
    }
    return;
   }
   if(page==='talk'||page==='advice'){
    const i=topic(f,page),q=chats[f][i];
    const greeting=['','リボンちゃん、','ねえ、ふたりで かんがえよう。','しんゆうの きみに きいてほしいな。','リボンちゃんと はなすと ほっとするよ。','きみになら いえるよ。','ふたりなら きっと できるね！'][level];
    const kind=page,ticket=serial;
    const last=p.answer1473;
    const after=last&&((last.day!==day()||last.date!==dateKey()))?(last.i?'おへんじ ありがとう！ また こんど あそぼうね。':last.invite==='tea'?'おちゃかいの おやつ、なにに しよう？':'おへやで あそぶの、たのしみ！'):'';
    const question=greeting+q[0]+'　'+wishes[f][i][1];
    say(after+question,[after,question]);
    for(let j=0;j<3;j++)add(q[1+j*2],()=>{if(serial===ticket)reward(kind,j,q[2+j*2])});
    return;
   }
   if(page==='game'){
    actions.className='actions1423 games1440';
    title.textContent=name(f)+'と あそぶ';
    const favorite=favorites[f],label=favorite==='memory'?memoryName:tableNames[favorite];
    say(bond(f)<5?'どれで あそぶ？':label+'が だいすき！'+(favoriteReady(f)?' きょうの はじめての クリアで ♡＋1！':''));
    const heart=key=>bond(f)>=5&&key===favorite?'♥ ':'';
    add(heart('memory')+'✦ '+memoryName+(number(p.memoryWins1438)?'　★ '+p.memoryWins1438:''),()=>show('memory'));
    for(const [key,label] of Object.entries(tableNames)){
     const wins=number(p.tableWins1439?.[key]);
     add(heart(key)+tables[key][1]+' '+label+(wins?'　★ '+wins:''),()=>show(key));
    }
    if(f!=='aqua')add(row[3],()=>show('local'));
    if(number(p.memoryWins1438)||p.tableWins1439)actions.append(E('small','','★ は クリアした かず'));
    return;
   }
   if(Object.hasOwn(tableNames,page)){
    const key=page,[label,,instructions,easy,hard]=tables[key];
    title.textContent=label;say(instructions);
    add(easy,()=>show(key+'0'));
    add(hard,()=>show(key+'1'));
    return;
   }
   if(playing(page)){
    const key=page.slice(0,-1),mode=page.slice(-1),ticket=serial;
    title.textContent=tableNames[key];
    tableGame(f,key,mode==='1',stage,actions,line,btn,live,()=>serial===ticket,(won,message)=>{
     if(won)return reward('game',{game:key,mode},message);
     begin(key==='maid'||key==='grab'?name(f)+'の かち':'おしい！',true);say(message);
     add('もういちど あそぶ',()=>show(key+mode));
     add('あそびを えらぶ',()=>show('game'));
    });
    return;
   }
   if(page==='memory'){
    title.textContent=memoryName;
    say('２まい めくって、おなじ えを さがそう。ふたりで しょうぶだよ！');
    add('やさしい　12まい',()=>show('memory6'));
    add('チャレンジ　16まい',()=>show('memory8'));
    return;
   }
   if(page==='memory6'||page==='memory8'){
    const pairs=page==='memory6'?6:8,ticket=serial;
    title.textContent=memoryName;
    memoryGame(f,pairs,stage,actions,line,btn,live,()=>serial===ticket,([mine,theirs])=>{
     const score=mine+' たい '+theirs+'。';
     if(mine>theirs){
      reward('game',pairs,score+'あなたの かち！ '+memoryFriends[f][3]);return;
     }
     const draw=mine===theirs;
     page='memoryResult';begin(draw?'ひきわけ':name(f)+'の かち',true);
     say(score+(draw?'ひきわけ！ いい しょうぶだったね。':memoryFriends[f][4]));
     add('もういちど あそぶ',()=>show('memory'+pairs));
     add('つよさを えらぶ',()=>show('memory'));
     add('あそびを えらぶ',()=>show('game'));
    });
    return;
   }
   if(page==='local'){
    stage.classList.add('play1423');
    const ticket=serial;
    game(f,stage,actions,line,btn,()=>live()&&serial===ticket,()=>reward('game',null,['また あそぼうね！','ふたりの ステップ、ぴったりだったよ！','ふたりの ブーケ、きみの おへやに かざりたいな。','おつきさまも わらっているね。','ふたりの せいざが できたわ！'][Object.keys(cast).indexOf(f)]));return;
   }
   if(page==='secret'&&level>=2){
    say(row[7]);add('おしえてくれて ありがとう',()=>{begin('ひみつ',true);say('リボンちゃんに はなせて よかった。');add('いっしょに あそぶ',()=>show('game'))});return;
   }
   if(page==='outing'&&level>=3){
    begin(row[0],true);say(row[8]);
    const ribbon=img('ch-ribbon-casual');ribbon.className='host1423';stage.classList.add('duo1423');stage.prepend(ribbon);
    add('あそびを えらぶ',()=>show('game'));
    add('ふたりで おちゃかい',()=>go(()=>teaStart357(f)));
    add('また こんど',()=>show('home'));return;
   }
   if(page==='forever'&&level>=4)return promise(0);
   show('home');
  }
  show(page);
 }
 const integerChoice=i=>[0,1,2].includes(i);
 function shuffle(a){
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a;
 }
 // The opponent can only consult the recently revealed cards in seen.
 const memoryName='きらきら しんけいすいじゃく';
 const memoryFriends={
  aqua:[4,'なみの ように、ゆっくり おぼえよう！','あっ、そこに あったんだね！','しずくみたいに きらきらの ペアだね！','つぎは なみの りずむで さがそう！'],
  flare:[5,'よーし、まけないよ！','すごい！ その ちょうし！','リボンの いきおい、すごかったよ！','もう いっかい しょうぶしようよ！'],
  flora:[4,'ふたつ そろえて おはなを さかせよう。','おはなが さいたみたい！','えがおも ふたつ そろったね！','ふたりで いっぱい そろえたね。'],
  luna:[6,'めくった ばしょを そっと おぼえてね。','よく おぼえていたのね。','つきの ひかりも おいわい しているわ。','こんどは すみの カードから どうかしら？'],
  stella:[7,'ほしを つなぐように さがしましょう。','きらり！ みつけたわね。','あなたが きょうの いちばんぼしね！','また いっしょに ほしを さがしましょう。']
 };
 const jewels=[
  ['ハート','#d91d69','M50 88 L13 50 C-6 21 28 2 50 26 C72 2 106 21 87 50Z'],
  ['しずく','#108ad6','M50 5Q86 47 82 65A33 33 0 0 1 18 65Q14 47 50 5Z'],
  ['ほし','#ec9100','M50 4L63 34L96 38L71 60L78 93L50 76L22 93L29 60L4 38L37 34Z'],
  ['おはな','#c055c8','M35 31C29 1 71 1 65 31C93 13 106 53 75 58C100 81 64 101 50 72C36 101 0 81 25 58C-6 53 7 13 35 31Z'],
  ['はっぱ','#089e76','M18 80Q-5 15 90 10Q86 104 18 80L67 32Z'],
  ['つき','#7355c4','M67 8A43 43 0 1 0 91 70A39 39 0 0 1 67 8Z'],
  ['リボン','#e25339','M46 40Q1 1 9 50Q1 99 46 60L54 60Q99 99 91 50Q99 1 54 40Z'],
  ['ダイヤ','#198ba2','M5 36L25 12H75L95 36L50 91Z']
 ];
 function jewelArt(i){
  const [,color,path]=jewels[i];
  const svg=(tag,attrs)=>{
   const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
   for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
   return node;
  };
  const icon=svg('svg',{viewBox:'0 0 100 100','aria-hidden':'true'});
  icon.append(svg('path',{d:path,fill:color,stroke:'#ffcf63','stroke-width':4,'stroke-linejoin':'round'}),
   svg('path',{d:'M31 30L34 40L44 43L34 46L31 56L28 46L18 43L28 40Z',fill:'white'}));
  return icon;
 }
 const tables={
  maid:['ババぬき','♡','こうたいで １まい ひこう。ペアを すてて、さきに なくなったら かち！','おてがる　９まい','じっくり　15まい',oldMaid],
  gem:['ほうせき えあわせ','◆','となりの ほうせきを いれかえて、３つ そろえよう。れんさも ねらってね！','やさしい　20こ','チャレンジ　32こ',gemSwap],
  lights:['ひかりの きおく','★','ひかった ほしの ばしょを おぼえよう。３かい まちがえたら おしまいだよ。','やさしい　９マス','チャレンジ　16マス',lights],
  grab:['おかし はやどり','♬','おてほんと おなじ おかしを さきに とれるかな？','やさしい　３こ さきどり','チャレンジ　５こ さきどり',grab]
 };
 const tableNames=Object.fromEntries(Object.entries(tables).map(([key,row])=>[key,row[0]]));
 const playing=page=>/[01]$/.test(page)&&Object.hasOwn(tables,page.slice(0,-1));
 function firstGame(f,p){
  return p.firstMemory1438?memoryName:Object.hasOwn(tableNames,p.firstGame1439)?tableNames[p.firstGame1439]:cast[f][3];
 }
 // Pause between reveals, including while the landscape screen is hidden.
 function playClock(field,live,current){
  const owner=s,wide=matchMedia('(orientation: landscape)');
  let ended=false;
  const active=()=>!ended&&current()&&field.isConnected&&live();
  function later(ms,fn,progress){
   let elapsed=0,last=null;
   function tick(now){
    if(ended||owner!==s||!current()||!field.isConnected)return;
    if(document.hidden||!wide.matches){last=null;requestAnimationFrame(tick);return}
    if(last!==null)elapsed+=Math.min(100,now-last);
    last=now;
    if(progress&&progress(Math.min(1,elapsed/ms))===false)return;
    if(elapsed<ms)requestAnimationFrame(tick);else if(active())fn();
   }
   requestAnimationFrame(tick);
  }
  return {active,later,stop(){ended=true}};
 }
 function tableGame(f,key,hard,stage,actions,line,btn,live,current,finish){
  const field=E('div',key+'1439'),status=E('strong','turn1438'),score=E('strong','gain1423');
  const player=E('div','player1438'),portrait=img(cast[f][2]);
  portrait.alt=name(f);player.append(portrait,status);
  status.setAttribute('role','status');
  stage.replaceChildren(field);actions.append(player,score);
  const clock=playClock(field,live,current);
  const end=(win,text)=>{if(clock.active()){clock.stop();finish(win,text)}};
  const cheer=()=>{if(typeof HMAudio!=='undefined')HMAudio.play('heart')};
  const ui={field,actions,line,status,score,btn,clock,end,cheer};
  tables[key][5](f,hard,ui);
 }
 function lights(f,hard,{field,actions,line,status,score,btn,clock,end,cheer}){
  const side=hard?4:3,rounds=hard?5:4,tiles=[];
  let round=0,lives=3,replays=hard?1:2,pattern,waiting=true;
  const found=new Set(),missed=new Set();
  field.style.setProperty('--side',side);
  const replay=btn('',()=>{
   if(!clock.active()||waiting||!replays)return;
   replays--;reveal();
  });
  actions.append(replay,E('span','rule1438','ひかった ばしょを ぜんぶ タッチ！ じゅんばんは じゆうだよ。'));
  function paint(show=false){
   status.textContent=(round+1)+' / '+rounds+'　'+'♥'.repeat(lives)+'♡'.repeat(3-lives);
   score.textContent=show?'ひかりを おぼえてね！':'あと '+(pattern.size-found.size)+'こ';
   replay.textContent='もういちど みる　あと '+replays+'かい';replay.disabled=waiting||!replays;
   tiles.forEach((b,i)=>{
    const lit=show&&pattern.has(i),hit=found.has(i),wrong=missed.has(i);
    b.disabled=waiting||hit||wrong;
    b.className='light1440 '+(hit?'found1440':wrong?'miss1440':lit?'lit1440':'');
    b.textContent=hit?'♥':wrong?'×':lit?'★':'✧';
    b.setAttribute('aria-label',(Math.floor(i/side)+1)+'だんめ '+(i%side+1)+'ばん '+(hit?'みつけた':wrong?'はずれ':lit?'ひかり':''));
   });
  }
  function reveal(){
   waiting=true;paint(true);
   line.textContent='ほしの ばしょを おぼえてね！';
   clock.later((hard?1600:2400)-round*(hard?140:200),()=>{
    waiting=false;paint();line.textContent='どこが ひかったかな？';
   });
  }
  function next(){
   found.clear();missed.clear();
   pattern=new Set(shuffle(tiles.map((_,i)=>i)).slice(0,round+(hard?4:3)));
   reveal();
  }
  function select(i){
   if(!clock.active()||waiting||found.has(i)||missed.has(i))return;
   if(pattern.has(i)){
    found.add(i);cheer();line.textContent=memoryFriends[f][2];
   }else{
    missed.add(i);lives--;line.textContent='おしい！ ほかの ばしょを さがそう。';
   }
   if(!lives||found.size===pattern.size){
    waiting=true;
    const won=round+1===rounds;
    paint(!lives);
    if(!lives)score.textContent='★ が ひかった ばしょだよ';
    else score.textContent='ぜんぶ みつけたね！';
    clock.later(lives?950:1700,()=>{
     if(!lives)return end(false,round+'かい クリア。'+memoryFriends[f][4]);
     if(won)return end(true,'ひかりを ぜんぶ あつめたよ！ '+memoryFriends[f][3]);
     round++;next();
    });
   }else paint();
  }
  for(let i=0;i<side*side;i++){const b=btn('',()=>select(i));tiles.push(b);field.append(b)}
  next();
 }
 // Each candy has a distinct silhouette, so the game does not depend on color.
 const sweets=[
  ['キャンディ','#ed5c97','M6 25L32 42Q50 21 68 42L94 25L89 50L94 75L68 58Q50 79 32 58L6 75L11 50Z','M38 37L32 63M62 37L56 65M51 36L45 64'],
  ['ドーナツ','#bb70c8','M50 10A40 40 0 1 1 49.9 10M50 36A14 14 0 1 0 50.1 36','M31 29L38 34M62 22L68 27M73 50L80 47M54 72L59 79M22 58L28 62'],
  ['クッキー','#dc9136','M50 8Q63 6 68 19Q82 18 82 32Q98 44 87 57Q94 74 74 78Q65 95 50 87Q33 96 25 79Q6 77 13 58Q1 44 18 32Q17 20 32 19Q38 6 50 8Z','M32 36h3M59 29h3M47 51h3M67 61h3M30 65h3'],
  ['アイス','#2ebfa7','M20 48Q14 13 50 10Q86 13 80 48L53 93H47Z','M22 48H78M36 55L55 76M64 55L48 72M31 32Q35 22 44 22'],
  ['ケーキ','#eb5362','M12 42L45 27Q33 7 53 9Q71 11 63 30L89 42V82H12Z','M16 47H85M16 65H85M44 29H65'],
  ['プリン','#e69f22','M14 77L29 21Q50 10 71 21L86 77Q50 96 14 77Z','M29 30Q48 40 71 30M34 46L29 67']
 ];
 function sweetArt(i){
  const [,fill,d,detail]=sweets[i];
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('aria-hidden','true');
  for(const [path,color,edge,width] of [[d,fill,'#8a4361',3],[detail,'none',i===2||i===5?'#82412d':'#fff8cc',i===2?9:5]]){
   const p=document.createElementNS('http://www.w3.org/2000/svg','path');
   for(const [k,v] of Object.entries({d:path,fill:color,stroke:edge,'stroke-width':width,'stroke-linecap':'round','fill-rule':'evenodd'}))p.setAttribute(k,v);
   svg.append(p);
  }
  return svg;
 }
 function grab(f,hard,{field,actions,line,status,score,btn,clock,end,cheer}){
  const count=hard?6:4,goal=hard?5:3,plates=[],points=[0,0];
  const sample=E('div','sample1440'),tray=E('div','sweets1440'),bar=E('div','time1440');
  sample.setAttribute('aria-live','polite');
  tray.style.setProperty('--cols',count/2);
  field.append(sample,bar,tray);
  actions.append(E('span','rule1438','おてほんと おなじ おかしを さきに とろう。まちがえると あいての てんだよ！'));
  let target,last=-1,open=false,turn=0,layout;
  const speed={aqua:70,flare:-90,flora:150,luna:0,stella:-50}[f];
  function update(){
   score.textContent='リボン '+points[0]+'　たい　'+name(f)+' '+points[1];
  }
  function settle(i){
   if(!open||!clock.active())return;
   open=false;
   const won=i===target;
   points[won?0:1]++;update();
   plates.forEach((b,j)=>{b.disabled=true;b.className='sweet1440 '+(j===target?'right1440':j===i?'miss1440':'')});
   if(won)cheer();
   status.textContent=(won?'あなた':name(f))+'が とった！';
   line.textContent=won?memoryFriends[f][2]:i<0?'ひとあし おさきに！':'おしい！ '+sweets[layout[target]][0]+' だよ。';
   clock.later(1050,()=>{
    if(points.includes(goal))return end(won,points[0]+' たい '+points[1]+'。'+(won?'あなたの かち！ '+memoryFriends[f][3]:memoryFriends[f][4]));
    ready();
   });
  }
  function ready(){
   const ticket=++turn;
   status.textContent=goal+'こ さきに とろう';line.textContent='おてほんが でたら タッチ！';
   sample.replaceChildren(E('strong','','ようい…'));bar.style.setProperty('--left','100%');
   layout=shuffle(sweets.map((_,i)=>i)).slice(0,count);
   target=shuffle(layout.map((_,i)=>i)).find(i=>layout[i]!==last);
   last=layout[target];
   plates.forEach((b,i)=>{
    b.disabled=true;b.className='sweet1440';b.replaceChildren(sweetArt(layout[i]));
    b.setAttribute('aria-label',sweets[layout[i]][0]);
   });
   clock.later(850+Math.random()*650,()=>{
    sample.replaceChildren(sweetArt(last),E('strong','',sweets[last][0]));
    status.textContent='いま！';line.textContent=sweets[last][0]+'を とろう！';open=true;
    plates.forEach(b=>b.disabled=false);
    const ms=(hard?1500:2500)+speed-(turn-1)*(hard?70:140)+Math.floor(Math.random()*200);
    clock.later(ms,()=>settle(-1),fraction=>{
     if(!open||ticket!==turn)return false;
     bar.style.setProperty('--left',(100*(1-fraction))+'%');
    });
   });
  }
  for(let i=0;i<count;i++){const b=btn('',()=>settle(i));plates.push(b);tray.append(b)}
  update();ready();
 }
 function oldMaid(f,hard,{field,actions,line,status,score,btn,clock,end,cheer}){
  const size=hard?7:4,faces=shuffle(jewels.map((_,i)=>i)).slice(0,size);
  // After initial pairs are discarded, each remaining design occurs in both hands.
  const hands=[faces.slice(),faces.slice()];
  hands[Math.floor(Math.random()*2)].push(-1);
  hands.forEach(shuffle);
  const top=E('div','hand1439'),middle=E('strong','draw1439'),bottom=E('div','hand1439');
  field.append(top,middle,bottom);
  actions.append(E('span','rule1438','ペアは すてよう。ババが のこったら まけだよ。'));
  let busy=false;
  const face=id=>id===-1?E('span','joker1439','☾ ババ'):jewelArt(id);
  function draw(){
   top.replaceChildren();bottom.replaceChildren();
   hands[1].forEach((_,i)=>{
    const b=btn('',()=>{if(!busy&&clock.active())take(0,i)});
    b.className='back1439';b.append(E('span','','✦'));b.disabled=busy;
    b.setAttribute('aria-label',(i+1)+'ばんの ふだを ひく');top.append(b);
   });
   for(const id of hands[0]){
    const card=E('div','palm1439');card.append(face(id));
    card.setAttribute('aria-label',id===-1?'ババ':jewels[id][0]);bottom.append(card);
   }
   score.textContent='あなた '+hands[0].length+'まい　'+name(f)+' '+hands[1].length+'まい';
  }
  function take(who,index){
   busy=true;
   const from=hands[1-who],to=hands[who],id=from[index],match=to.indexOf(id);
   const card=(who?bottom:top).children[index];
   card.replaceChildren(face(id));card.className='palm1439 picked1439';
   for(const b of top.children)b.disabled=true;
   middle.textContent=id===-1?'ババが うつった！':jewels[id][0]+'の ペア！';
   status.textContent=(who?name(f):'あなた')+'が ひいたよ';
   line.textContent=id===-1?'どきどき！ ババは どこへ いくかな？':who?'そろったよ！':memoryFriends[f][2];
   if(match>=0){
    const twin=(who?top:bottom).children[match];
    twin.replaceChildren(face(id));twin.className='palm1439 picked1439';cheer();
   }
   clock.later(930,()=>{
    from.splice(index,1);
    if(match>=0)to.splice(match,1);else to.splice(Math.floor(Math.random()*(to.length+1)),0,id);
    if(!from.length||!to.length){
     const won=!hands[0].length;
     end(won,won?'あなたの かち！ '+memoryFriends[f][3]:name(f)+'の かち！ '+memoryFriends[f][4]);return;
    }
    if(!who){
     draw();status.textContent=name(f)+'の ばん';middle.textContent='どれに しようかな？';
     clock.later(800,()=>take(1,Math.floor(Math.random()*hands[0].length)));
    }else prompt();
   });
  }
  function prompt(){
   busy=false;status.textContent='あなたの ばん';middle.textContent='↑ １まい えらんでね';
   line.textContent=name(f)+'の ふだを １まい ひこう。';draw();
  }
  prompt();
 }
 function gemLines(a){
  const matched=new Set();
  for(let i=0;i<25;i++)for(const step of [1,5]){
   if((step===1?i%5:Math.floor(i/5))>2)continue;
   if(a[i]===a[i+step]&&a[i]===a[i+step*2])for(let j=0;j<3;j++)matched.add(i+step*j);
  }
  return matched;
 }
 function swap(a,i,j){[a[i],a[j]]=[a[j],a[i]]}
 function gemHint(a){
  let best=null,max=0;
  for(let i=0;i<25;i++)for(const j of [i+1,i+5]){
   if(j>=25||j===i+1&&i%5===4||a[i]===a[j])continue;
   swap(a,i,j);const n=gemLines(a).size;swap(a,i,j);
   if(n>max){best=[i,j];max=n}
  }
  return best;
 }
 function gemBoard(colors){
  // Start without free triples. Keep a guaranteed move even with a fixed random source.
  const a=[];
  for(let i=0;i<25;i++){
   const pool=colors.filter(v=>!(i%5>=2&&a[i-2]===v&&a[i-1]===v)&&!(i>=10&&a[i-10]===v&&a[i-5]===v));
   a.push(pool[Math.floor(Math.random()*pool.length)]);
  }
  if(!gemHint(a)){
   for(let i=0;i<25;i++)a[i]=colors[(i+Math.floor(i/5))%colors.length];
   a[0]=a[2]=a[6]=colors[0];a[1]=colors[1];
  }
  return a;
 }
 function gemSwap(f,hard,{field,actions,line,status,score,btn,clock,end,cheer}){
  const colors=shuffle([0,1,2,3,4,5,6,7]).slice(0,hard?5:4);
  const goal=hard?32:20,cells=[];
  let board=gemBoard(colors),remaining=hard?8:7,hints=hard?2:4,collected=0,first=null,busy=false,chain=0;
  const help=btn('',()=>{
   if(!clock.active()||busy||!hints)return;
   first=null;hints--;paint();
   for(const i of gemHint(board))cells[i].classList.add('tip1439');
   line.textContent='ひかる ２つを いれかえてね！';
  });
  actions.append(help,E('span','rule1438','となりの ２つを タッチ。たてか よこに ３つ そろえよう！'));
  function paint(){
   board.forEach((v,i)=>{
    const b=cells[i];b.disabled=busy;b.className='stone1439';
    b.setAttribute('aria-pressed',String(i===first));
    b.setAttribute('aria-label',(Math.floor(i/5)+1)+'だんめ '+(i%5+1)+'ばん '+jewels[v][0]);
    if(b.gem1439!==v){b.gem1439=v;b.replaceChildren(jewelArt(v))}
   });
   status.textContent='あと '+remaining+'かい';score.textContent='✦ '+collected+' / '+goal+' こ';
   help.disabled=busy||!hints;help.textContent=name(f)+'の ヒント　'+hints;
  }
  function resolve(){
   const hits=gemLines(board);
   if(hits.size){
    chain++;collected+=hits.size;paint();cheer();
    for(const i of hits)cells[i].classList.add('shine1439');
    line.textContent=(chain>1?chain+' れんさ！ ':memoryFriends[f][2]+' ')+hits.size+'こ とれたよ！';
    clock.later(570,()=>{
     if(collected>=goal){end(true,collected+'こ！ '+memoryFriends[f][3]);return}
     for(let x=0;x<5;x++){
      let dst=20+x;
      for(let i=dst;i>=0;i-=5)if(!hits.has(i)){board[dst]=board[i];dst-=5}
      for(;dst>=0;dst-=5)board[dst]=colors[Math.floor(Math.random()*colors.length)];
     }
     paint();clock.later(300,resolve);
    });
    return;
   }
   if(!remaining){end(false,'あと '+(goal-collected)+'こだったね。'+memoryFriends[f][4]);return}
   if(!gemHint(board)){board=gemBoard(colors);line.textContent='ほうせきを ならべなおしたよ！'}
   busy=false;paint();
  }
  function choose(i){
   if(busy||!clock.active())return;
   const j=first;
   if(j===null||j===i||Math.abs(j%5-i%5)+Math.abs(Math.floor(j/5)-Math.floor(i/5))!==1){
    first=j===i?null:i;
    cells.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===first)));
    line.textContent=first===null?'どれを うごかす？':'となりを えらんでね。';return;
   }
   first=null;swap(board,i,j);
   if(!gemLines(board).size){swap(board,i,j);line.textContent='そろわないね。もういちど！';paint();return}
   busy=true;remaining--;chain=0;resolve();
  }
  for(let i=0;i<25;i++){const b=btn('',()=>choose(i));cells.push(b);field.append(b)}
  line.textContent='ふたりで ほうせきを '+goal+'こ あつめよう！';paint();
 }
 function memoryGame(f,pairs,stage,actions,line,btn,live,current,finish){
  const [base,intro,cheer]=memoryFriends[f],limit=base+(pairs===8?4:0);
  const faces=shuffle(jewels.map((_,i)=>i)).slice(0,pairs);
  const deck=shuffle([...faces,...faces]),seen=new Map(),taken=new Set(),cards=[];
  const field=E('div','cards1438'),score=E('strong','gain1423'),turn=E('strong','turn1438');
  field.style.setProperty('--rows',pairs/2);
  const points=[0,0];
  let who=0,first=null,busy=false;
  const {active,later,stop}=playClock(field,live,current);
  function paint(i,state){
   const b=cards[i],hidden=state==='back';
   b.className='card1438 '+state;
   b.disabled=!hidden;
   b.setAttribute('aria-label',(i+1)+'ばん　'+(hidden?'うら':jewels[deck[i]][0]+(taken.has(i)?'　そろった':'')));
   b.replaceChildren(hidden?E('span','','✦'):jewelArt(deck[i]));
  }
  function update(){
   score.textContent='リボン '+points[0]+'　たい　'+name(f)+' '+points[1];
   turn.textContent=(who?name(f):'あなた')+'の ばん';
   cards.forEach((b,i)=>b.disabled=busy||!!who||taken.has(i)||first===i);
  }
  function opponent(){
   const open=cards.map((_,i)=>i).filter(i=>i!==first&&!taken.has(i));
   const known=open.filter(i=>seen.has(i));
   const match=known.find(i=>first===null?known.some(j=>i!==j&&seen.get(i)===seen.get(j)):seen.get(i)===seen.get(first));
   const unknown=open.filter(i=>!seen.has(i));
   flip(match??shuffle(unknown.length?unknown:open)[0]);
  }
  function flip(i){
   if(!active()||busy||taken.has(i)||i===first)return;
   paint(i,'face');
   seen.delete(i);seen.set(i,deck[i]);
   if(seen.size>limit)seen.delete(seen.keys().next().value);
   if(first===null){
    first=i;line.textContent=who?name(f)+'が さがしているよ。':'おなじ えは どこかな？';update();
    if(who)later(720,opponent);
    else if(document.activeElement===document.body)cards.find(b=>!b.disabled)?.focus();
    return;
   }
   const a=first,hit=deck[a]===deck[i];
   busy=true;update();
   if(hit){
    points[who]++;
    for(const j of [a,i]){taken.add(j);seen.delete(j);paint(j,who?'friend':'mine')}
    line.textContent=who?'やった！ そろったよ！':cheer;
    if(typeof HMAudio!=='undefined')HMAudio.play('heart');
    update();
   }else line.textContent='ちがったね。ばしょを おぼえてね！';
   later(hit?760:1150,()=>{
    if(!hit){paint(a,'back');paint(i,'back');who=1-who}
    first=null;busy=false;
    if(taken.size===deck.length){stop();finish(points);return}
    update();
    if(who)later(690,opponent);
    else line.textContent=hit?'もう いちど めくれるよ！':'あなたの ばん！ ２まい めくろう。';
   });
  }
  stage.replaceChildren(field);
  line.textContent=intro;
  const player=E('div','player1438'),portrait=img(cast[f][2]);
  portrait.alt=name(f);
  turn.setAttribute('role','status');
  player.append(portrait,turn);
  actions.append(player,score,E('span','rule1438','そろったら もう１かい！ たくさん とった ほうが かち。'));
  deck.forEach((_,i)=>{
   const b=btn('',()=>{if(!who)flip(i)});
   cards.push(b);field.append(b);paint(i,'back');
  });
  update();cards[0].focus();
 }
 function game(f,stage,actions,line,btn,live,finish){
  if(f==='aqua')return;
  const field=E('div','field1423 '+f),progress=E('strong','gain1423'),tray=E('div','tray1423');
  stage.append(field);actions.append(progress,tray);
  const tell=t=>line.textContent=t;
  const control=(t,fn)=>{const b=btn(t,fn);tray.append(b);return b};
  const point=(text,x,y,fn)=>{
   const b=btn(text,fn);b.style.left=x+'%';b.style.top=y+'%';field.append(b);return b;
  };
  let ended=false;
  const end=()=>{if(ended||!live())return;ended=true;finish()};
  const score=(i,n)=>progress.textContent='♡ '+i+' / '+n;
  function after(ms,fn){
   if(!live())return;
   let last=0,total=0;
   function frame(time){
    if(!field.isConnected||ended)return;
    if(live()){
     if(last)total+=Math.min(90,time-last);
     last=time;
     if(total>=ms){fn();return}
    }else last=0;
    requestAnimationFrame(frame);
   }
   requestAnimationFrame(frame);
  }
  if(f==='flare'){
   const steps=['ひだり','ジャンプ','みぎ'],icons=['◀','★','▶'];
   const moves=shuffle([0,1,2]);let at=0,watching=false;
   const dancer=stage.querySelector('.guest1423');
   function flash(i){
    pads.forEach((b,j)=>b.classList.toggle('lit1423',j===i));
    dancer.style.transform=['translateX(-8%) rotate(-6deg)','translateY(-10%)','translateX(8%) rotate(6deg)',''][i];
   }
   function demo(){
    if(watching)return;watching=true;at=0;score(0,moves.length);tell('フレアの おてほんを みてね！');
    let i=0;
    function beat(){
     if(i===moves.length){watching=false;tell('こんどは リボン！ '+moves.map(x=>icons[x]).join(' '));return}
     flash(moves[i++]);after(440,()=>{flash(3);after(150,beat)});
    }
    beat();
   }
   const pads=steps.map((t,i)=>{
    const b=point(icons[i],18+i*32,53,()=>{
     if(watching)return;
     if(moves[at]!==i){tell('つぎは '+steps[moves[at]]+' だよ！');return}
     flash(i);after(220,()=>{if(!watching)flash(3)});score(++at,moves.length);
     if(at===moves.length){if(at===5)return end();moves.push(Math.floor(Math.random()*3));demo()}
    });
    b.setAttribute('aria-label',t);return b;
   });
   control('もういちど みる',demo);demo();return;
  }
  if(f==='flora'){
   const flowers=['✿','❀','✾','✽'],ink=['#d33c75','#74479d','#d48719','#138675'];
   const pos=[[49,26],[28,41],[69,42],[50,55],[16,64],[82,66]];
   const bunch=[];
   function plant(i){
    const [x,y]=pos[bunch.length],stem=E('i','stem1423'),petal=E('span','petal1423',flowers[i]);
    stem.style.transform='rotate('+Math.atan2(x-50,92-y)+'rad)';
    petal.style.left=x+'%';petal.style.top=y+'%';petal.style.color=ink[i];
    field.append(stem,petal);bunch.push(i);score(bunch.length,6);
   }
   function choose(){
    tray.replaceChildren();tell('フローラと こうたいで おはなを えらぼう！');
    flowers.forEach((t,i)=>{
     const b=control(t,()=>{
      plant(i);plant((i+1+bunch.length)%4);
      if(bunch.length===6){
       tray.replaceChildren();tell('リボンを むすんで できあがり！');
       for(const col of ['ピンク','みずいろ'])control(col,()=>{
        tray.replaceChildren();const bow=E('b','bow1423','🎀');if(col==='みずいろ')bow.style.filter='hue-rotate(230deg)';field.append(bow);control('フローラに わたす',end);
       });
      }
     });
     b.style.setProperty('--petal',ink[i]);b.setAttribute('aria-label',['ばら','すみれ','たんぽぽ','ミント'][i]);
    });
   }
   score(0,6);choose();return;
  }
  if(f==='luna'){
   const deck=shuffle(['☾','★','♥','☾','★','♥']);let first=-1,done=0,busy=false;
   score(0,3);tell('おなじ えを ２まい めくろう！');
   const cards=deck.map((mark,i)=>{
    const b=point('？',18+i%3*32,28+Math.floor(i/3)*45,()=>{
     if(busy||first===i)return;
     b.textContent=mark;
     if(first<0){first=i;return}
     const other=cards[first];first=-1;
     if(other.textContent===mark){
      b.disabled=other.disabled=true;score(++done,3);tell('ルーナ「ぴったりね！」');if(done===3)end();
     }else{busy=true;after(820,()=>{other.textContent=b.textContent='？';busy=false})}
    });return b;
   });
   control('ルーナの ヒント',()=>{
    if(busy)return;
    const i=deck.findIndex((v,j)=>!cards[j].disabled&&j!==first&&(first<0||v===deck[first]));
    if(i<0)return;busy=true;cards[i].textContent=deck[i];after(950,()=>{cards[i].textContent='？';busy=false});
   });return;
  }
  const points=shuffle([[[17,38],[37,19],[59,39],[81,20],[79,65],[50,82],[17,70]],[[15,65],[34,38],[53,64],[81,35],[82,77],[46,85],[18,28]]])[0];
  let i=0;score(0,points.length);tell('１から じゅんばんに。ステラと こうたいだよ！');
  const sky=E('canvas','sky1423');sky.width=600;sky.height=440;field.append(sky);const c=sky.getContext('2d');
  function link(j){
   if(j!==i){tell('つぎは '+(i+1)+' の ほしだよ！');return}
   const [x,y]=points[i];c.strokeStyle='#ffefa1';c.lineWidth=6;c.shadowBlur=14;c.shadowColor='#ffe991';
   if(i){c.beginPath();c.moveTo(points[i-1][0]*6,points[i-1][1]*4.4);c.lineTo(x*6,y*4.4);c.stroke()}
   stars[i].disabled=true;stars[i].textContent='★';score(++i,points.length);
   if(i===points.length){tell('ふたりの せいざが ひかったよ！');control('ステラと みる',end)}
   else if(i%2===1){tell('ステラが '+(i+1)+' を つなぐよ！');after(500,()=>link(i))}
   else tell('つぎは '+(i+1)+' の ほしを タッチ！');
  }
  const stars=points.map(([x,y],j)=>point(String(j+1),x,y,()=>{if(i%2===0)link(j)}));
 }
 return {relics,relicArt,roomMagic,mission,accept,collect,shots,printShot,wishes,track,invite,topic,topics,memories,storyLine,entry,door,open,openAlbum,sendGift,ranksAt,mail,reply,complete,game,cast,chats,hello};
})();
