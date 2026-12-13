/* Keep legacy story puzzle controls and save handlers; normalize navigation. */
(()=>{
 const button=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b};
 function legacy(){const p=app.querySelector(':scope > .story227');if(!p){const h=app.querySelector('.vn239 > header');if(h&&!h.querySelector('.home1051')){const b=button('⌂ トップへ',()=>home());b.className='home1051';h.prepend(b)}return}p.classList.add('hmPanel');HMShell1047('七色の魔法石','bg-castle-night.webp',()=>story227?storyOpen227():hmChapters(),story227?'‹ 物語の一覧へ':'‹ ものがたりへ')}
 const open=storyOpen227;storyOpen227=function(...a){const ret=open.apply(this,a);legacy();return ret};
 const render=storyRender227;storyRender227=function(...a){const ret=render.apply(this,a);legacy();return ret};
 const battle=hmBattleRender;hmBattleRender=function(...a){const ret=battle.apply(this,a);if(hmBattle?.owner===s)HMShell1047('光を とどけよう','royal-garden.webp',()=>hmBattle?.back?hmRender():hmTraining(),'‹ もどる');return ret};
 const hub=hmAdventureHub;hmAdventureHub=function(...a){const ret=hub.apply(this,a),h=app.querySelector('.adventureHub777 > .sceneHead777');if(h&&!h.querySelector('.home1051')){const b=button('⌂ トップへ',()=>home());b.className='home1051';h.prepend(b)}return ret};
})();
