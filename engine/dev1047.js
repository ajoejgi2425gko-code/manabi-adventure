/* Targeted migration: preserve existing DOM controls, handlers and state. */
(()=>{
 const E=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const B=(text,fn)=>Object.assign(E('button','',text),{type:'button',onclick:fn});
 function shell(title,bg,back,label='‹ もどる'){
  const p=app.querySelector(':scope > .hmPanel');if(!p||p.classList.contains('screen734')||p.classList.contains('screen1047'))return;
  const status=p.querySelector(':scope > .status299'),heading=p.querySelector(':scope > h2');
  const nodes=[...p.children].filter(n=>n!==status&&n!==heading&&!n.matches('.hmNav,.nav301,.nav299'));
  const top=E('header','top734 top1047');top.append(B(label,back));if(label!=='⌂ トップへ')top.append(B('⌂ トップへ',()=>home()));top.append(heading||E('h2','',title));if(status)top.append(status);
  const body=E('div','body734 body1047'),list=E('div','list734 list1047');list.append(...nodes);body.append(list);p.classList.add('screen734','screen1047');p.style.setProperty('--bg734',`url('assets/${bg}')`);p.replaceChildren(top,body);
 }
 window.HMShell1047=shell;
 const sound=hmAudioSettings;hmAudioSettings=function(...a){const ret=sound.apply(this,a);shell('魔法の 音','magic-library.webp',()=>home(),'⌂ トップへ');return ret};
 const dance=hmDanceAlbum319;hmDanceAlbum319=function(...a){const ret=dance.apply(this,a);shell('舞踏会の 思い出','bg-castle-night.webp',()=>hmBall316(),'‹ 舞踏会へ');return ret};
 const album=hmMityAlbum;hmMityAlbum=function(...a){const ret=album.apply(this,a);shell('ミティとの 思い出','ribbon-room.webp',()=>hmMityLife(),'‹ ミティへ');return ret};
 const hide=hmHideRender;hmHideRender=function(...a){const ret=hide.apply(this,a);if(hmHideRound)shell('星の かくれんぼ','ribbon-room.webp',()=>hmMityLife(),'‹ ミティへ');return ret};
 const training=hmTraining;hmTraining=function(...a){const ret=training.apply(this,a);shell('魔法の れんしゅう','royal-garden.webp',()=>home(),'⌂ トップへ');return ret};
 const practice=hmPractice;hmPractice=function(...a){const ret=practice.apply(this,a);if(app.querySelector('.hmPanel > .hmGlow'))shell('変身！','royal-garden.webp',()=>hmTraining(),'‹ れんしゅうへ');return ret};
 const garden=hmGarden;hmGarden=function(back=false){const ret=garden.call(this,back);shell('お花の おてつだい','royal-garden.webp',()=>back?hmRender():home(),back?'‹ おはなしへ':'⌂ トップへ');return ret};
 const water=hmWater;hmWater=function(back=false){const ret=water.call(this,back);if(ret===false)return false;shell('お花が さいたよ！','royal-garden.webp',()=>back?hmRender():home(),back?'‹ おはなしへ':'⌂ トップへ');return ret};
 function parentShell(){if(app.querySelector('.parent1047'))return;const panels=[...app.children];if(!panels.length||!panels.every(p=>p.classList.contains('panel')))return;const root=E('section','parent1047'),top=E('header','top734 top1047'),body=E('div','parentBody1047');top.append(B('⌂ トップへ',()=>home()),E('h2','','保護者メニュー'));body.append(...panels);root.append(top,body);app.replaceChildren(root)}
 const oldParent=parent;parent=function(...a){const ret=oldParent.apply(this,a);parentShell();if(typeof HMStudy1425!=="undefined")HMStudy1425.goalSettings(app.querySelector(".parentBody1047"));return ret};
 const gate=parentGate;parentGate=function(...a){const ret=gate.apply(this,a);parentShell();return ret};
})();
