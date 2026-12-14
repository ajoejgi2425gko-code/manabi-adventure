const assert=require("assert");
const pretend=[{key:'tea14',name:'おしろの おちゃかい',icon:'🫖',color:'#fce4ed',intro:'ルルと おちゃかいを ひらこう。おさらや おかしを じゅんびしてね！'},{key:'shop14',name:'まほうの おみせ',icon:'🛍️',color:'#fff0cf',intro:'いらっしゃいませ！ おきゃくさんの おねがいを きいてね。'},{key:'animal14',name:'どうぶつの おせわ',icon:'🐰',color:'#dff2d7',intro:'もりの なかまたちが まっているよ。ごはんを とどけよう！'}];
const handsScenes=[{name:'おちゃかい',items:['🍰','🍓','🍪'],words:['ケーキ','いちご','クッキー'],guest:'👸',target:'🍽️'},{name:'おみせ',items:['🍎','🍊','🍞'],words:['りんご','みかん','パン'],guest:'🐻',target:'🧺'},{name:'どうぶつのおせわ',items:['🥕','🥬','🍎'],words:['にんじん','はっぱ','りんご'],guest:'🐰',target:'🥣'}];
assert.equal(pretend.length,3);assert.equal(handsScenes.flatMap(s=>s.words.flatMap(w=>[1,2,3,4].map(n=>`${w}を ${n}こ おねがい！`))).length,36);console.log("data OK");
