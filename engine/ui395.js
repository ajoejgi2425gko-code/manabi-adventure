const letterQuestion395=question;question=function(k){if(k!=='read'||!letterMode395)return letterQuestion395(k);const q=HMLetter395.question(letterOrder395[letterIndex395++%letterOrder395.length]);q.opts=shuffle(q.opts);return q};
let letterMode395=false,letterOrder395=[],letterIndex395=0;
const letterStartBase395=start;start=function(k){letterMode395=false;return letterStartBase395(k)};
function letterStart395(){letterOrder395=shuffle(HMLetter395.rows.map((_,i)=>i));letterIndex395=0;letterMode395=true;letterStartBase395('read');if(session)session.school394={owner:s,before:hmWallet295().jewels};}
const letterSchool395=hmPractice295;hmPractice295=function(){letterSchool395();app.querySelector('.school394')?.insertAdjacentHTML('beforeend','<button onclick="letterStart395()">💌 おてがみを よむ</button>')};
const letterNext395=next;next=function(){letterNext395();if(!session)letterMode395=false};
