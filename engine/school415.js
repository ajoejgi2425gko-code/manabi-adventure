// Connect existing grade-specific kanji and upper-grade practice to the common reward loop.
const HMSchool415={keys(g){return /^[2-6]$/.test(String(g))?['kanji47_'+g,'reverse48_'+g]:[]}};
if(typeof module!=='undefined')module.exports=HMSchool415;
if(typeof hmPractice295!=='undefined'){
const prior415=hmPractice295;
hmPractice295=function(){prior415();const p=app.querySelector('.school394'),g=String(s.grade);if(!p)return;const goal=!!goal352Item();if(['4','5','6'].includes(g)){const b=p.querySelector('button[onclick="gradeMenu45(s.grade)"]');if(b){b.outerHTML=gradeKeys45(g).filter(k=>!HMSchool415.keys(g).includes(k)).map(k=>`<button onclick="school415Start('${k}')">${esc(units[k][1])}</button>`).join('')}}
for(const k of HMSchool415.keys(g)){if(!units[k])continue;p.insertAdjacentHTML('beforeend',`<button onclick="school415Start('${k}')">${k.startsWith('reverse')?'漢字を えらぶ':'漢字の 読み'}</button>`)}
if(dressGoal315()&&!goal){const c=app.querySelector('.dressGoal315');if(c)c.insertAdjacentHTML('beforeend','<button onclick="dressPreview346(4)">ほしい ドレスを みる</button>')}
};
function school415Start(k){const g=String(s.grade);if(!units[k]||!([...HMSchool415.keys(g),...(['4','5','6'].includes(g)?gradeKeys45(g):[])].includes(k)))return;const before=hmWallet295().jewels;start(k);if(!session)return;session.school394={owner:s,before};if(goal352Item())session.goal352={owner:s,id:s.hmGoal349};renderQ()}
const next415=next;next=function(){const z=session;next415();if(z?.school394?.owner===s&&!session&&dressGoal315()){const p=app.querySelector('.dressGoal315');if(p)p.insertAdjacentHTML('beforeend','<button onclick="dressPreview346(4)">ほしい ドレスを みる</button>')}};
}
