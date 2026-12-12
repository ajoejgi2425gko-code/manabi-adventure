/* dev998: independent pilot assessment, no practice reward duplication. */
(()=>{
'use strict';
const E=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const B=(label,fn)=>{const b=E('button','',label);b.type='button';b.onclick=fn;return b};
const bank={add:[[2,4],[3,4],[1,8],[5,3],[4,5],[2,3],[1,6],[3,5],[2,7],[4,2]],sub:[[7,3],[9,2],[8,5],[6,1],[9,4],[8,2],[7,5],[6,3],[5,1],[9,6]],compare:[[2,6],[8,3],[4,7],[9,5],[3,1],[6,2],[1,8],[5,7],[4,2],[9,6]]};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function questions(k){return shuffle(bank[k]||[]).slice(0,5).map(([a,b])=>{const c=k==='add'?a+b:k==='sub'?a-b:Math.max(a,b);return {prompt:k==='compare'?`${a} と ${b}、おおきい かずは？`:`${a} ${k==='add'?'＋':'−'} ${b} は？`,c,opts:shuffle(k==='compare'?[a,b]:[c,c-1,c+1])}})}
const records=()=>Array.isArray(s.assessment998)?s.assessment998:[];
function certified(k){return records().some(r=>r?.k===k&&r.n===5&&r.correct>=4)}
const eligible=(g,t,k)=>String(g)==='1'&&t==='math'&&Object.hasOwn(bank,k)&&HMCourse995.metrics(s,k).state==='ready';
const elapsedBase=elapsed;elapsed=function(){return elapsedBase.apply(this,arguments)+records().filter(r=>r?.date===day()).reduce((a,r)=>a+(Number.isFinite(r.seconds)&&r.seconds>0?r.seconds:0),0)};
function map(g,t){gradeMenu45(g,t);app.querySelector('.academyTabs746 [data-key="quick"]')?.click()}
function open(g,t,k){
 if(!eligible(g,t,k)||session||app.querySelector('.assessment998'))return false;
 if(studyLimitReached709()){studyLimitScreen709();return false}
 const owner=s,qs=questions(k),begin=Date.now();let i=0,correct=0,locked=false,ended=false,timer;
 const panel=E('section','lesson996 assessment998'),live=()=>s===owner&&panel.isConnected;
 const seconds=()=>Math.max(1,Math.ceil((Date.now()-begin)/1000));
 app.replaceChildren(panel);
 function stopIfLimit(){if(!live()||ended)return false;if(studyLimitReached709(seconds())){finish('limit');return true}return false}
 function draw(){if(stopIfLimit())return;panel.replaceChildren();
 panel.append(E('h3','','③ チャレンジ・確認テスト'),E('p','',`${units[k][1]}：${i+1} / 5`),E('p','','ヒントなしで こたえよう。こたえは さいごに わかるよ。'),E('h2','',qs[i].prompt),B('🔊 もんだいを きく',()=>{if(live()&&!ended&&!stopIfLimit())speak(qs[i].prompt)}));
 const current=i,choices=E('div','lessonChoices996');
 for(const v of qs[i].opts)choices.append(B(String(v),()=>{if(!live()||ended||locked||i!==current||stopIfLimit())return;locked=true;correct+=Number(v===qs[i].c);i++;if(i===5)finish('complete');else{locked=false;draw()}}));
 panel.append(choices,B('テストを やめる',()=>{if(live()&&!ended&&!stopIfLimit())finish('abort')}));
 }
 function finish(reason){
  if(!live()||ended)return;ended=true;clearInterval(timer);
  const complete=reason==='complete';
  const row={k,n:complete?5:0,correct:complete?correct:0,date:day(),at:Date.now(),seconds:seconds()};
  if(!complete)row.interrupted=reason;
  panel.replaceChildren(E('h3','',complete?'④ 確認テストの結果':reason==='limit'?'きょうの べんきょうじかんに なったよ':'テストを 中断したよ'));
  if(complete)panel.append(E('p','',`${correct} / 5 もん せいかい`),E('strong','',correct>=4?'合格！ この単元の確認テストに合格したよ。':'もういちど れんしゅうしよう。'));
  else panel.append(E('p','','テストの合格記録はつかないよ。べんきょうした時間は記録するね。'));
  const msg=E('p','','');msg.setAttribute('role','status');let saved=false;
  const leave=B('学習マップへ もどる',()=>{if(live()&&saved)map(g,t)});leave.disabled=true;
  const persist=()=>{if(!live()||saved)return;const old=s.assessment998;s.assessment998=[...records(),row];let ok=false;try{ok=save()!==false}catch(e){}if(!ok){if(old===undefined)delete s.assessment998;else s.assessment998=old;msg.textContent='保存できなかったよ。もういちど 保存してね。';return}saved=true;retry.disabled=true;msg.textContent='保存したよ。';if(reason==='limit')studyLimitScreen709();else if(reason==='abort')map(g,t);else leave.disabled=false;};
  const retry=B('もういちど 保存',persist);panel.append(msg,retry,leave);persist();
 }
 timer=setInterval(()=>{if(!live()){clearInterval(timer);return}stopIfLimit()},250);
 draw();return true
}
function decorate(g,t){const root=app.querySelector('.course995');if(!root||String(g)!=='1'||t!=='math')return;for(const k of Object.keys(bank)){const b=root.querySelector(`[data-unit995="${k}"]`);if(!b)continue;const status=E('small','courseStatus995',certified(k)?'確認テスト合格済み':'確認テスト：練習目標達成後に挑戦');b.append(status);if(eligible(g,t,k)){const test=B('確認テストに ちょうせん',()=>open(g,t,k));test.className='assessmentStart998';test.dataset.test998=k;b.after(test)}}}
const gradeBase=gradeMenu45;gradeMenu45=function(g=s.grade,t='math'){const r=gradeBase.apply(this,arguments);decorate(g,t);return r};
const nextBase=next;next=function(...a){const z=session,owner=s;const r=nextBase.apply(this,a);const ctx=z?.course995;if(ctx?.owner===owner&&s===owner&&!session&&eligible(ctx.g,ctx.t,z.k)){const host=app.querySelector('.courseResult995');if(host)host.append(B('③ 確認テストに ちょうせん',()=>open(ctx.g,ctx.t,z.k)))}return r};
window.HMAssessment998={questions,eligible,certified,open};
})();
