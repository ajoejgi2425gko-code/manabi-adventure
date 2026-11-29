const HMQuest307=(()=>{
const themes={water:['水のしずく','あつめる'],fire:['ランタン','ともす'],flower:['花のたね','まく'],moon:['月の光','あつめる'],star:['星のかけら','あつめる'],team:['魔法の光','あわせる']};
const words=[['心','こころ',['こころ','からだ','ちから']],['友','とも',['そら','とも','はな']],['光','ひかり',['みず','ほし','ひかり']]];
function question(spell,seed){seed=Math.abs(Math.trunc(seed)||0);if(spell==='heart'){const [word,answer,options]=words[seed%3];return {text:`心を つなぐ ことば。「${word}」の よみかたは？`,answer,options,hint:`「${word}」を よんでみよう。`}}const [item,verb]=themes[spell]||themes.team;const a=5+seed%9,b=2+seed%5,sub=spell==='water'||spell==='moon';return {text:sub?`${item}が ${a+b}こ ひつよう。${a}こ あるよ。あと なんこ？`:`${item}を ${a}こ と ${b}こ ${verb}よ。ぜんぶで なんこ？`,answer:String(sub?b:a+b),options:[],hint:sub?`${a+b} − ${a}`:`${a} ＋ ${b}`}}
return {question};})();if(typeof module!=='undefined')module.exports=HMQuest307;
