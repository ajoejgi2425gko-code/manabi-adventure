const tale20=[
 {scene:'🌷',line:'ルル：きょうは おともだちの おいわい！ どこから じゅんびしよう？',choices:[['おはなを つむ',1],['おやつを つくる',2]]},
 {scene:'🌼 🌼 🌼',line:'おはなが ３ほん。あと １ほん つむと、なんぼん？',choices:[['４ほん',3],['２ほん',1]],hint:'３の つぎの かずを かぞえてみよう。'},
 {scene:'🧁 🧁 🧁 🧁',line:'ケーキが ４こ。１こを ルルに わたすと、のこりは？',choices:[['２こ',2],['３こ',4]],hint:'４こから １こを とってみよう。'},
 {scene:'💐',line:'すてきな はなたば！ おともだちに なんて いう？',choices:[['おめでとう',5],['おやすみ',3]],hint:'おいわいの ことばを えらぼう。'},
 {scene:'🍰',line:'ケーキが できた！ おともだちに なんて いう？',choices:[['いただきます',4],['どうぞ',5]],hint:'わたす ときの ことばを えらぼう。'},
 {scene:'🎉',line:'ありがとう！ みんなで おいわい できたね。',choices:[]}
];
const party21=[{line:'おしろの パーティーへ ようこそ！ どんな おてつだいを する？',items:'🎈 🎁',choices:[['かざりつけ',1],['プレゼント',2]]},{line:'あかい ふうせんが ２こ、あおい ふうせんが ３こ。ぜんぶで いくつ？',items:'🔴 🔴 ＋ 🔵 🔵 🔵',choices:[['５こ',3],['４こ',1]],hint:'あかと あおを あわせて かぞえよう。'},{line:'プレゼントが ３こ。ひとつ わたしたよ。のこりは？',items:'🎁 🎁 🎁',choices:[['２こ',3],['３こ',2]],hint:'ひとつを とって かぞえよう。'},{line:'おともだちが きたよ。むかえる ことばは？',items:'🐻 🐱',choices:[['おやすみ',3],['ようこそ',4]],hint:'きてくれた ひとを むかえる ことばだよ。'},{line:'みんなで パーティー！ おてつだい ありがとう。',items:'🎉 🎂 🎈',choices:[]}];

const guests23=['くまさん','ねこさん','りすさん'];
function partyOrder23(a,b,total,give,guest){return {a,b,total,give,guest}}
let order23=partyOrder23(2,3,3,1,0);
function partyLine23(step){return step===1?`あかい ふうせんが ${order23.a}こ、あおい ふうせんが ${order23.b}こ。あわせて かざろう！`:step===2?`${guests23[order23.guest]}に ${order23.total}この プレゼントから ${order23.give}こ わたそう！`:party21[step].line}
function partyPrompt36(step,phase){if(step===1&&phase===1)return 'ふうせんは ぜんぶで なんこ？';if(step===1&&phase===2)return `${order23.a} たす ${order23.b} は ${order23.a+order23.b}。できたね！`;if(step===2&&phase===1)return 'ルルの プレゼントは のこり なんこ？';if(step===2&&phase===2)return `${order23.total} ひく ${order23.give} は ${order23.total-order23.give}。できたね！`;return partyLine23(step)}
const lines=new Set(tale20.map(t=>t.line.replace(/^ルル：/,'')));for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let total=3;total<=6;total++)for(let give=1;give<=2;give++)for(let guest=0;guest<3;guest++){order23=partyOrder23(a,b,total,give,guest);for(let step=0;step<5;step++)for(let phase=0;phase<3;phase++)lines.add(partyPrompt36(step,phase));}console.log(JSON.stringify([...lines]));