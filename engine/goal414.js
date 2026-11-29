// Keep purchase practice on the selected grade, with the existing reward and return route.
const HMGoal414={subjects(g){return HMGrade401.school(String(g))},allowed(g,k){return this.subjects(g).some(x=>x[0]===k)}};
if(typeof module!=='undefined')module.exports=HMGoal414;
if(typeof hmPractice295!=='undefined'){
const practice414=hmPractice295;
hmPractice295=function(){if(!goal352Item())return practice414();const g=String(s.grade);const subjects=HMGoal414.subjects(g);hmPage('ほしいものの ために',goal352Card()+`<label>れんしゅうの 学年 <select aria-label="れんしゅうの 学年" onchange="grade401(this.value)">${['1','2','3','4','5','6'].map(x=>`<option value="${x}" ${x===g?'selected':''}>小学${x}年</option>`).join('')}</select></label><p>5もん できたら 70ジュエル！</p><div class="school394">${['4','5','6'].includes(g)?'<button onclick="gradeMenu45(s.grade)">学年の 練習を えらぶ</button>':subjects.map(([k,n])=>`<button onclick="goal352Start('${k}')">${n}</button>`).join('')}<button onclick="goalLetter414()">💌 おてがみを よむ</button></div>`)};
goal352Start=function(k){if(!goal352Item()||!HMGoal414.allowed(s.grade,k))return;start(k);if(session){session.goal352={owner:s,id:s.hmGoal349};session.school394={owner:s,before:hmWallet295().jewels};renderQ()}};
function goalLetter414(){if(!goal352Item())return;letterStart395();if(session)session.goal352={owner:s,id:s.hmGoal349}}
}
