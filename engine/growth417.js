function growth417(xp){const x=Math.max(0,Math.min(999999,Math.floor(Number(xp)||0)));return {level:1+Math.floor(x/50),progress:x%50,remaining:50-x%50}}
if(typeof module!=='undefined')module.exports=growth417;
if(typeof hmPractice295!=='undefined'){
function growthCard417(xp){const g=growth417(xp),spell=HMMagic340.spell(xp);return `<section class="growth417"><strong>リボンの 魔法 Lv.${g.level}</strong><p>いまの 魔法：${esc(spell.name)}</p><progress max="50" value="${g.progress}" aria-label="つぎの レベルまで"></progress><p>つぎの レベルまで あと ${g.remaining} EXP</p></section>`}
const practice417=hmPractice295;hmPractice295=function(){practice417();const p=app.querySelector('.school394');if(p)p.insertAdjacentHTML('beforebegin',growthCard417(hmWallet295().xp))};
const render417=renderQ;renderQ=function(){render417();if(session?.school394&&!session.preview&&session.growth417===undefined)session.growth417=hmWallet295().xp};
const next417=next;next=function(){const z=session;const before=z?.growth417;next417();if(z?.school394?.owner!==s||z.preview||session||before===undefined||!z.locked||z.i<4)return;const xp=hmWallet295().xp,a=growth417(before),b=growth417(xp);const p=app.querySelector('.panel')||app;const unlocked=HMMagic340.spell(before).name!==HMMagic340.spell(xp).name;p.insertAdjacentHTML('afterbegin',`<section class="growth417" role="status"><strong>${b.level>a.level?'✨ レベルアップ！':'✨ 魔法の 力が そだったよ！'}</strong><p>Lv.${a.level} → Lv.${b.level}　＋${xp-before} EXP</p>${unlocked?`<p>新しい 魔法：${esc(HMMagic340.spell(xp).name)}</p>`:''}${growthCard417(xp)}</section>`)};
}
