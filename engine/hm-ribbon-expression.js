// Expression registry: only approved, installed assets may be registered here.
const HMRibbonExpression=Object.freeze({
 moods:{"normal": "通常の笑顔", "smile": "満面の笑顔", "wink": "ウインク", "shy": "照れ", "surprise": "驚き", "worried": "困り", "sad": "涙", "angry": "怒り", "frustrated": "悔しさ", "think": "考え中", "relief": "安心", "plead": "お願い", "resolve": "決意", "joy": "大喜び", "sleepy": "眠そう", "cheer":"応援", "excited":"わくわく", "hug":"抱擁", "sad-strong":"大泣き", "surprise-strong":"大きな驚き"},
 assets:Object.freeze({casual:Object.freeze({"normal": "assets/ch-ribbon-casual.webp", "shy": "assets/ribbon-casual-shy.webp", "cheer": "assets/ribbon-casual-cheer.webp", "sleepy": "assets/ribbon-casual-sleepy.webp", "worried": "assets/ribbon-casual-worried.webp", "smile": "assets/ribbon-casual-smile.webp", "wink": "assets/ribbon-casual-wink.webp", "surprise": "assets/ribbon-casual-surprise.webp", "hug": "assets/ribbon-casual-hug.webp", "think": "assets/ribbon-casual-think.webp", "sad": "assets/ribbon-casual-sad.webp", "joy": "assets/ribbon-casual-joy.webp", "excited": "assets/ribbon-casual-excited.webp", "relief": "assets/ribbon-casual-smile.webp", "resolve": "assets/ribbon-casual-resolve.webp", "plead": "assets/ribbon-casual-plead.webp", "surprise-strong": "assets/ribbon-casual-surprise-strong.webp", "sad-strong": "assets/ribbon-casual-sad-strong.webp"}),magic:Object.freeze({"hug": "assets/ribbon-magic-hug.webp", "resolve": "assets/ribbon-magic-resolve.webp", "wink": "assets/ribbon-magic-wink.webp", "cheer": "assets/ribbon-magic-cheer.webp", "sad-strong": "assets/ribbon-magic-sad-strong.webp", "think": "assets/ribbon-magic-think.webp", "smile": "assets/ribbon-magic-smile.webp", "relief": "assets/ribbon-magic-smile.webp", "plead": "assets/ribbon-magic-worried.webp", "surprise": "assets/ribbon-magic-surprise.webp", "worried": "assets/ribbon-magic-worried.webp", "surprise-strong": "assets/ribbon-magic-surprise-strong.webp", "shy": "assets/ribbon-magic-shy.webp", "joy": "assets/ribbon-magic-joy.webp", "excited": "assets/ribbon-magic-excited.webp", "sad": "assets/ribbon-magic-sad.webp", "normal": "assets/ch-ribbon-magic.webp"})}),
 detect(text){const t=String(text||'');for(const [m,r] of [['sad',/涙|泣い|かなしい|悲し/],['worried',/こわい|怖い|どうしよう|心配|だいじょうぶかな/],['surprise',/びっくり|なんて|えっ/],['relief',/よかった|安心|ほっと/],['joy',/やった|うれしい|大好き/],['resolve',/守ろう|たすけよう|助けよう|あきらめ|力を あわせ/],['plead',/お願い/],['think',/どうしたら|考え/],['smile',/ありがとう|たのしい|楽しい/]])if(r.test(t))return m;return 'normal'},
 resolve(costume,mood,base){const group=this.assets[costume];return group&&Object.hasOwn(group,mood)?group[mood]:base},
 key(costume,mood){return 'ribbonExpr:'+costume+':'+(Object.hasOwn(this.moods,mood)?mood:'normal')}
});
const hmExpressionScene=hmScene;
hmScene=function(scene,cast=''){const list=Array.isArray(cast)?cast:[cast];return hmExpressionScene(scene,list.map(k=>{if(typeof k!=='string'||! /^(?:ribbonExpr|storyRibbon):/.test(k))return k;const fixed=k.startsWith('storyRibbon:');const [,costume,mood]=k.split(':');const base=costume==='magic'?'ribbonMagic':'ribbon';const original=HMArt254[base];const fallback=fixed&&costume==='casual'?'assets/ch-ribbon-casual.webp':original[0];const path=!fixed&&costume==='casual'&&outfit240()!==0?fallback:HMRibbonExpression.resolve(costume,mood,fallback);if(!fixed&&path===original[0])return base;const id=(fixed?'storyRibbonResolved':'ribbonResolved')+costume+mood;HMArt254[id]=[path,'リボン'];return id}))};
function hmRibbonStoryKey(line,id,index){
 const casual=['c1e1','c1e5','c4e5','c5e3','c5e4'].includes(id)||(id==='c1e2'&&index<2)||(id==='c2e1'&&index===0)||(id==='c3e2'&&index<=6)||(id==='c7e3'&&index<2);
 const mood=Number.isInteger(index)&&hmRibbonDirectedMood(id,index);
 if(id==='c2e5'){
  const pose=/worried|sad|surprise/.test(mood||HMRibbonExpression.detect(line))?'worried':'joy';
  const key='storyBall'+pose;
  HMArt254[key]=[pose==='joy'?'assets/ribbon827-ball-joy.webp':'assets/ribbon828-ball-worried.webp','リボン'];
  return key;
 }
 return 'storyRibbon:'+(casual?'casual:':'magic:')+(mood||HMRibbonExpression.detect(line));
}

const HMRibbonStoryMoods=Object.freeze({"c1e1": ["surprise", "resolve"], "c1e2": ["think", "resolve"], "c1e3": ["smile", "resolve"], "c1e4": ["resolve"], "c1e5": ["joy"], "c2e1": ["resolve", "think"], "c2e2": ["smile", "relief"], "c2e3": ["relief", "resolve"], "c2e4": ["resolve", "think"], "c2e5": ["joy"], "c3e1": ["resolve", "worried"], "c3e2": ["smile", "resolve"], "c3e3": ["think", "think"], "c3e4": ["resolve", "resolve"], "c3e5": ["joy"], "c4e1": ["resolve", "worried"], "c4e2": ["smile", "relief"], "c4e3": ["resolve", "resolve"], "c4e4": ["plead", "relief"], "c4e5": ["relief"], "c5e1": ["resolve", "resolve"], "c5e2": ["smile", "resolve"], "c5e3": ["resolve", "think"], "c5e4": ["plead", "smile"], "c5e5": ["relief"], "c6e1": ["think"], "c6e2": ["resolve"], "c6e3": ["resolve"], "c6e4": ["relief"], "c6e5": ["relief", "resolve"], "c7e1": ["joy"], "c7e2": ["surprise"], "c7e3": ["joy"], "c7e4": ["smile"], "c7e5": ["joy"]});
// Explicit dialogue cues do not consume the original ordinal cues.
const ribbonCues1256 = {
  "c1e2": {
    "うん。なのに、まだ むねが どきどき してるの。": "shy",
    "……うん。こんどは ちゃんと 顔を 見て、おれいを 言うの。": "smile"
  },
  "c2e1": {
    "わあ、会えた！ ……あのね、庭では ありがとう。": "joy",
    "暗くても わたしが わかるように、手を 二回 ふるね。": "smile"
  },
  "c3e1": {
    "あっ。木の あいだから、ぴかっ、ぴかっ！": "surprise",
    "ふふっ。わたしも 指だけで、ちょん、ちょん。見えた？": "wink"
  },
  "c4e1": {
    "帰り道が 見つかったら、わたしを よんでね。": "shy",
    "きっとだよ。手を ふって、いっしょに 帰ろうね。": "resolve"
  },
  "c5e5": {
    "ぴかっ……あれ？ 一回だけ？": "surprise",
    "いっしょに 帰るって、やくそく したのに。": "worried",
    "わたしだって、あなたが 帰って こなかったら かなしいよ。": "sad"
  },
  "c6e1": {
    "わたしは、もう 会いたくないって 言われた 気が したよ。": "sad",
    "うん。ほら、わたしも。いち、にっ！": "relief"
  },
  "c7e3": {
    "まって、セレナイト。手が ふるえてる。わたしの 光も 半分、門に 送るね。": "worried",
    "じゃあ、わたしの 手に 合わせてね。いち、にっ！": "resolve"
  }
};
function hmRibbonDirectedMood(id,index){
 const lines=HMCore.episodes.find(e=>e.id===id)?.lines;
 if(lines?.[index]?.[0]!=='リボン')return null;
 const cues=ribbonCues1256[id]||{};
 const text=lines[index][1];
 if(Object.hasOwn(cues,text))return cues[text];
 const ordinal=lines.slice(0,index).filter(([speaker,t])=>speaker==='リボン'&&!Object.hasOwn(cues,t)).length;
 return HMRibbonStoryMoods[id]?.[ordinal]||null;
}
