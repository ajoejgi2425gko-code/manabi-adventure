// Part I: display order is separate from the original 35 reward-bearing IDs.
const HMPart1309=(()=>{
 const order=[
 [
  "c1e1",
  "窓辺の星"
 ],
 [
  "c1e2",
  "色をなくした庭"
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
 "p1-library": {
  "bg": "magic-library",
  "lines": [
   [
    "リボン",
    "図書室では、お静かに。うん、まかせて。わたし、忍び足は得意なの。"
   ],
   [
    "ミティ",
    "きゅっ、きゅっ、きゅっ。……リボン、その音、止められる？"
   ],
   [
    "リボン",
    "止めたいよ！　さっき庭で、靴に水が入っちゃったんだもん。"
   ],
   [
    "ミティ",
    "しーっ！　……だめだ。ぼくのほうが、笑い声を止められない。"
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
    "わ、わたしの靴じゃないよ。……このしずく、まだあったかい。"
   ],
   [
    "ミティ",
    "本棚の向こうで、だれか泣いてる。今度は、そっと行こう。"
   ]
  ]
 },
 "p1-lesson": {
  "bg": "classroom778",
  "lines": [
   [
    "アクア",
    "ここの教室、放課後は使っていいんだって。今日はわたしが先生ね。"
   ],
   [
    "リボン",
    "はい、先生！　おやつの時間は何時ですか？"
   ],
   [
    "アクア",
    "最初の問題が解けたらです。……あっ、ひじが！"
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
  ]
 },
 "p1-tart": {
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
 function pending(id,n){
  const next=base.find(r=>r.id===id);
  if(!next||!n.completed.includes(around(id).prev?.id))return;
  if(base.some(r=>r.number>=next.number&&(n.completed.includes(r.id)||s.hmStoryResume971?.id===r.id)))return;
  return group(around(id).prev.id).find(r=>!read().includes(r.id));
 }
 function saveStep(id,line,done){
  const previous=s.part1309;
  const marks=read();
  const state={read:marks,positions:{...previous?.positions}};
  if(done){
   state.read=[...new Set([...marks,id])];delete state.positions[id];
  }else state.positions[id]=line;
  s.part1309=state;
  try{if(save()!==false)return true}catch{}
  if(previous===undefined)delete s.part1309;else s.part1309=previous;
  return false;
 }
 const quizzes={
  'p1-library':['入口から見て、海の地図は右。泉の地図はその反対。どちらの棚？',['右','左','正面'],1,'右と反対の手を上げてみよう。'],
  'p1-lesson':['ノートには「3 ＋ □ ＝ 7」。消えた数は？',['3','5','4'],2,'3から7まで、あといくつ？'],
  'p1-tart':['タルトは4切れ。3切れ食べたら、残りは？',['1切れ','2切れ','3切れ'],0,'4本の指を立てて、3本おってみよう。']
 };
 function progress(n,chapter){
  const list=rows.filter(r=>!r.extra||stories[r.id]).filter(r=>!chapter||chapter.some(e=>e.id===(r.extra?around(r.id).prev.id:r.id)));
  return list.filter(r=>r.extra?read().includes(r.id):n.completed.includes(r.id)).length+' / '+list.length;
 }
 function available(id,n){
  const {prev,next}=around(id);
  if(!prev||!next||!n.completed.includes(prev.id))return false;
  const first=pending(next.id,n);
  return read().includes(id)||!first||first.id===id;
 }
 function open(id){
  const story=stories[id],owner=s,n=hmState();
  if(!story||!available(id,n))return;
  const {next}=around(id),row=rows.find(r=>r.id===id);
  const replay=read().includes(id);
  const cursor=s.part1309?.positions?.[id];
  let i=!replay&&Number.isInteger(cursor)&&cursor>=0&&cursor<=8?cursor:0;
  hmRun=null;
  stopStoryVoice611();
  hmPage(row.title,'<section class="part1309"></section>');
  const panel=app.querySelector('.part1309');
  panel.style.backgroundImage='url("assets/'+story.bg+'.webp")';
  const live=()=>s===owner&&panel.isConnected;
  function draw(){
   if(!live())return;
   stopStoryVoice611();
   const quiz=i===5,[who,text]=story.lines[i>5?i-1:Math.min(i,4)];
   const cast=who==='ミティ'?hmMityExpression271(text):'aquaCasual';
   const src=who==='リボン'?'assets/ch-ribbon-casual.webp':HMArt254[cast][0];
   panel.innerHTML='<header></header><img alt="'+who+'" src="'+src+'"><article><strong></strong><p></p><div role="status"></div><footer></footer></article>';
   const footer=panel.querySelector('footer'),status=panel.querySelector('[role=status]');
   function button(label,fn,parent=footer){
    const b=document.createElement('button');b.type='button';b.textContent=label;
    b.onclick=()=>{if(live()&&b.isConnected)fn()};parent.append(b);
   }
   const header=panel.querySelector('header');
   button('‹ もくじ',()=>{stopStoryVoice611();hmChapters()},header);
   header.append('第'+row.number+'話　'+row.title);
   function move(j){
    const done=j===9;
    if(!replay&&!saveStep(id,j,done)){status.textContent='保存できませんでした。もう一度ためしてね。';return}
    if(done){
     stopStoryVoice611();
     if(replay||n.completed.includes(next.id)||s.hmStoryResume971?.id===next.id)return hmChapters();
     return hmStart(next.id);
    }
    i=j;draw();
   }
   const [question,answers,correct,hint]=quizzes[id];
   panel.querySelector('strong').textContent=quiz?'一緒に考えよう':who;
   panel.querySelector('p').textContent=quiz?question:text;
   if(i>0)button('‹ もどる',()=>move(i-1));
   if(quiz){
    answers.forEach((a,j)=>button(a,()=>{if(j===correct)move(6);else status.textContent=hint}));
   }else{
    const speak=()=>{stopStoryVoice611();hmSpeakLines1015([[who,text]])};
    button('よみあげ',speak);
    let label='つぎへ ›';
    if(i===8){
     const later=group(around(id).prev.id).find(r=>r.number>row.number&&!read().includes(r.id));
     label=replay||n.completed.includes(next.id)||s.hmStoryResume971?.id===next.id?'おえて もくじへ':'つぎへ　'+(later||next).title+' ›';
    }
    button(label,()=>move(i+1));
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
   let anchor=b;
   for(const row of group(id)){
    const btn=document.createElement('button'),done=read().includes(row.id);
    btn.type='button';btn.disabled=!available(row.id,n);btn.className=b.className;
    btn.textContent=(done?'♡ ':s.part1309?.positions?.[row.id]!=null?'つづき　':n.completed.includes(around(row.id).next.id)?'あとから読める　':'')+row.title;
    const owner=s;btn.onclick=()=>{if(owner===s&&btn.isConnected)open(row.id)};
    anchor.after(btn);anchor=btn;
   }
  }
 }
 return {rows,stories,group,pending,saveStep,open,decorate,available,progress};
})();
