function magicStyle418(xp){return xp>=500?'rainbow':xp>=200?'star':'heart'}
if(typeof module!=='undefined')module.exports=magicStyle418;
if(typeof answer338!=='undefined'){
const answer418=answer338;answer338=function(){const a=hmAdventureRun,z=a?.simple338,hp=z?.hp;answer418();if(a!==hmAdventureRun||!z||!(z.hp<hp))return;const banner=app.querySelector('.magic399');if(!banner)return;const xp=magicXP339(),kind=magicStyle418(xp);banner.dataset.magic=kind;const label=document.createElement('strong');label.className='spell418';label.textContent=HMMagic340.spell(xp).name;banner.prepend(label);const fx=document.createElement('span');fx.className='fx418';fx.setAttribute('aria-hidden','true');for(let i=0;i<7;i++){const p=document.createElement('span');p.textContent=kind==='heart'?'♥':kind==='star'?'✦':'✧';p.style.setProperty('--i',i);fx.append(p)}banner.append(fx);};
}
