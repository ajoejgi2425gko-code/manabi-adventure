/* dev995: learning path on existing academy; no new save schema or rewards. */
(()=>{
'use strict';
const E=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const button=(label,fn,cls='')=>{const b=E('button',cls,label);b.type='button';b.onclick=fn;return b};
const valid=(g,t)=>/^[1-6]$/.test(String(g))&&['math','lang'].includes(t);
const keys=(g,t)=>valid(g,t)?[...new Set(gradeGroups100(String(g))[t])].filter(k=>units[k]&&!['trace','clock','listenread','order'].includes(k)):[];
function metrics(record,k,now=Date.now()){
 const logs=(Array.isArray(record.logs)?record.logs:[]).filter(l=>l&&l.k===k&&!l.preview&&l.n===1&&(l.c===0||l.c===1));
 const recent=logs.slice(-10),n=recent.length,c=recent.filter(l=>l.c===1&&!l.hints).length;
 const old=record.units?.[k],historical=Number(old?.n)>0;
 const state=n===0?(historical?'history':'new'):n>=5&&c/n>=.8?'ready':'practice';
 const due=Number.isFinite(record.due?.[k]?.at)&&record.due[k].at<=now&&n>0;
 return {n,c,state,due,total:logs.length};
}
function plan(record,g,t,now=Date.now()){
 const rows=keys(g,t).map(k=>({k,name:units[k][1],...metrics(record,k,now)}));
 const due=rows.filter(x=>x.due).sort((a,b)=>record.due[a.k].at-record.due[b.k].at);
 const fresh=rows.find(x=>x.state==='new'||x.state==='history');
 const practicing=rows.find(x=>x.state==='practice');
 const choice=due[0]||practicing||fresh||rows[0];
 return {rows,ready:rows.filter(x=>x.state==='ready').length,choice,reason:due.length?'復習の時期だよ':practicing?'れんしゅうの つづき':fresh?'つぎの たんげん':'もういちど ふくしゅう'};
}
const stateLabel=x=>x.due?'復習おすすめ':({new:'これから',history:'以前の学習記録あり',practice:'れんしゅう中',ready:'練習の目標達成'}[x.state]);
function launch(g,t,k,album=false){if(window.HMLesson996?.open(g,t,k,()=>beginPractice(g,t,k,album),album))return;beginPractice(g,t,k,album)}
function beginPractice(g,t,k,album){if(!keys(g,t).includes(k))return;const owner=s;start(k);if(s===owner&&session?.k===k&&app.querySelector('.study687'))session.course995={g,t,owner,album}}
function draw(g,t){const p=plan(s,g,t),root=E('section','course995');root.setAttribute('aria-label','学習コース');root.append(E('h3','','まなびの コース'));
 const summary=E('div','courseSummary995');summary.append(E('strong','',`小学${g}年・${t==='math'?'算数':'国語'}`),E('span','',`練習の目標 ${p.ready} / ${p.rows.length}`));const bar=E('progress');bar.max=Math.max(1,p.rows.length);bar.value=p.ready;bar.setAttribute('aria-label','練習の目標達成数');summary.append(bar);root.append(summary);const coverage=E('p','courseNote995',`予習 ${p.rows.filter(x=>window.HMLesson996?.keys().includes(x.k)).length} / ${p.rows.length}・確認テスト ${p.rows.filter(x=>window.HMAssessment998?.keys().includes(x.k)).length} / ${p.rows.length}`);root.append(coverage);
 if(p.choice){const hero=E('div','courseRecommend995');hero.append(E('small','',p.reason),E('strong','',p.choice.name),button('ここから はじめる',()=>launch(g,t,p.choice.k),'courseStart995'));root.append(hero)}
 const details=E('details','courseMap995');details.append(E('summary','','すべての たんげんを みる（'+p.rows.length+'）'));const ol=E('ol','');for(const x of p.rows){const li=E('li','');const b=button('',()=>launch(g,t,x.k));b.append(E('span','courseName995',x.name),E('small','courseStatus995',stateLabel(x)+(x.n?`・${x.c}/${x.n}`:'')+(window.HMLesson996?.keys().includes(x.k)?'・予習あり':'')));b.dataset.unit995=x.k;li.append(b);ol.append(li)}details.append(ol);root.append(details,E('p','courseNote995','直近10問のうち、5問以上に取り組み、ヒントなしの初回正答率8割以上を練習の目標とします。教科書全体の修了や習熟認定ではありません。体験ゲームは別集計です。'));return root;
}
const base=gradeMenu45;gradeMenu45=function(g=s.grade,t='math'){const ret=base.apply(this,arguments);g=String(g);if(!valid(g,t))return ret;const quick=app.querySelector('[data-view746="quick"]');if(quick&&!quick.querySelector('.course995')){const course=draw(g,t),bar=quick.querySelector('.school1425');if(bar)bar.after(course);else quick.prepend(course)}return ret};
// Put the next suggested lesson on the existing successful completion screen, without changing save/reward transactions.
const nextBase=next;next=function(...a){const z=session,owner=s,done=z?.locked&&!z.preview&&!z.mix691&&z.i===(z.count610||5)-1;const ret=nextBase.apply(this,a);if(!done||session||owner!==s)return ret;const host=app.querySelector('.sceneResultControls714');const ctx=z.course995?.owner===s?z.course995:null;const g=String(ctx?.g||z.studyGrade691||s.grade),t=ctx?.t||z.studyTab691||s.subject100||'math';if(!host||!keys(g,t).includes(z.k))return ret;const p=plan(s,g,t),row=p.rows.find(x=>x.k===z.k);if(!row)return ret;const canReturn=()=>owner===s&&!session&&host.isConnected;
 const n=E('section','courseResult995');n.append(E('strong','',stateLabel(row)),E('p','',`練習の目標 ${p.ready} / ${p.rows.length} 単元`),button(ctx?.album?'ずかんへ もどる':'学習コースへ もどる',()=>{if(!canReturn())return;gradeMenu45(g,t);if(ctx?.album)return HMStudy1425.album(g,z.k);app.querySelector('.academyTabs746 [data-key="quick"]')?.click()}));if(p.choice&&p.choice.k!==z.k)n.append(button('つぎの おすすめ：'+p.choice.name,()=>{if(!canReturn())return;gradeMenu45(g,t);if(owner===s&&!session&&app.querySelector('.academyTabs746'))launch(g,t,p.choice.k)}));host.prepend(n);return ret};
window.HMCourse995={launch,keys,metrics,plan};
})();
