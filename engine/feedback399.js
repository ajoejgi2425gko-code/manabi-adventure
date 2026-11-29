function lightDelta399(before,after){return Math.max(0,Math.min(6,before)-Math.max(0,after))}
if(typeof module!=='undefined')module.exports=lightDelta399;
if(typeof answer338!=='undefined'){
const oldAnswer399=answer338;
answer338=function(){const a=hmAdventureRun,z=a?.simple338,before=z?.hp;oldAnswer399();if(a!==hmAdventureRun||!z||!lightDelta399(before,z.hp))return;const gain=lightDelta399(before,z.hp),target=app.querySelector('.battle338art')||app.querySelector('.hmPanel')||app;const banner=document.createElement('div');banner.className='magic399';banner.setAttribute('role','status');banner.textContent=z.hp?'✨ 光 +'+gain+'　💎 +10':'🌈 光が もどったよ！　💎 +10';target.prepend(banner);const stage=app.querySelector('.restore388');if(stage)Array.from(stage.children).slice(6-before,6-z.hp).forEach(el=>el.classList.add('lit399'));};
}
