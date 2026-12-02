/* dev697: close outstanding review-loop and stale activity defects, preserve economy. */
(function(){
 const DAY=86400000;
 function reviewResult(old,correct,now,date){const d=old||{};const stage=Number.isInteger(d.stage)?Math.max(0,Math.min(3,d.stage)):0;
  if(!correct)return {stage:0,at:now+DAY,last:date};
  if(d.last===date||Number.isFinite(d.at)&&d.at>now)return d;
  const n=d.last?Math.min(3,stage+1):0;return {stage:n,at:now+[1,3,7,14][n]*DAY,last:date};}
 // Mixed sessions must update each unit's own review record. Wrong-first answers reset it;
 // a later correct question on the same day cannot advance it again.
 const answerBase=answer;answer=function(i){const z=session,owner=s,was=z?.locked,key=z?.k;answerBase(i);if(!z||session!==z||owner!==s||was||!z.locked||!z.mix691||z.preview||z.q.game||z.q.gamePractice)return;
  s.due=s.due||{};s.due[key]=reviewResult(s.due[key],!z.miss,Date.now(),today());save();};
 // Guard the entire baking lifecycle, including callbacks invoked after navigation.
 function activeBake(){return !!(bakeValid359()&&teaMemory361?.owner===s&&app.querySelector('button[onclick="bake359=null;teaRender357()"]'));}
 const add=bakeAdd359,finish=bakeFinish359,serve=bakeServe359;
 bakeAdd359=function(k){if(activeBake())return add(k)};
 bakeFinish359=function(){if(activeBake())return finish()};
 bakeServe359=function(){if(activeBake())return serve()};
 const menu=teaMenu357;teaMenu357=function(){bake359=null;teaMemory361=null;return menu()};
 const start=teaStart357;teaStart357=function(f){if(!teaGuests357().includes(f))return;bake359=null;return start(f)};
 const switchBase=switchProfile;switchProfile=function(id){const old=s;const out=switchBase(id);if(s!==old){bake359=null;teaRun357=null;teaMemory361=null;}return out};
 // A completed adventure should not show an estimate based on a minimum of one answer.
 const battle=hmAdventureRender;hmAdventureRender=function(...args){battle(...args);const a=hmAdventureRun;if(a?.owner!==s)return;const b=app.querySelector('.battle338');if(!b)return;const guide=b.querySelector('.battleGuide568');if(guide&&a.simple338?.hp===0)guide.textContent='クリア！ おもいでを のこそう。';};
 // State values appear on the buttons; leave one status message and prioritise actually missing care.
 const care=hmMityLife;hmMityLife=function(...a){care(...a);const p=app.querySelector('.care512');if(!p)return;const counts=careRead512(s.care512).counts,needs=careState513(s.careNeed513),level=careLevel518();const keys=Object.keys(counts);const target=Math.ceil(level*level/4);const missing=keys.filter(k=>counts[k]<target);const candidates=keys.filter(k=>needs[k]<100).sort((a,b)=>Number(missing.includes(b))-Number(missing.includes(a))||needs[a]-needs[b]||counts[a]-counts[b]);for(const k of keys){const btn=p.querySelector(`button[onclick="careAct512('${k}')"]`);if(!btn)continue;btn.querySelectorAll('.careTag692').forEach(e=>e.remove());btn.classList.toggle('careRecommend692',k===candidates[0]);if(k===candidates[0]||needs[k]>=100){const t=document.createElement('small');t.className='careTag692';t.textContent=needs[k]>=100?'ばっちり':'おすすめ';btn.append(t)}}};
 // In the unsupported grades, distinguish self-comparison from actual stroke checking.
 const writing=writingOpen59;writingOpen59=function(g,i=0){writing(g,i);const st=$('wholeStatus683');if(st&&g!=='1'){st.textContent='おてほんと くらべよう。 かきじゅん・せいかいの はんていは まだ ないよ。';}};
})();
