/* dev719: landscape presentation only, plus reversible furniture resizing. */
(()=>{
 const make=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls});
 const homeOld=home;home=function(...a){homeOld(...a);const p=app.querySelector('.home718');if(!p)return;p.classList.add('home719');const actions=p.querySelector('.homeActions718');if(!actions)return;
 const school=actions.querySelector('button[onclick="hmPractice295()"]');if(school){school.classList.add('schoolLaunch719');actions.prepend(school)}
 const dock=p.querySelector('.dock231'),intro=dock?.querySelector('.intro370'),story=dock?.querySelector('.journey330');if(intro)intro.classList.add('intro719');if(story){story.classList.add('chapter719');const idx=story.querySelector('button');if(idx){idx.textContent='もくじ';idx.classList.add('chapterIndex719')}}
 };
 const storyOld=hmRender;hmRender=function(...a){storyOld(...a);const p=app.querySelector('.story707'),dialog=p?.querySelector('.hmDialog'),head=p?.querySelector('.storyHead707');if(!dialog||!head)return;p.classList.add('story719');const voice=dialog.querySelector('.voiceRow611');if(voice)head.append(voice);const stage=p.querySelector('.hmScene');if(stage&&stage.querySelectorAll('img').length>1)stage.classList.add('ensemble719');};
 let part719=0;const coord=roomCoordRender638;roomCoordRender638=function(...a){coord(...a);const p=app.querySelector('.coordScene715');if(!p)return;p.classList.add('coord719');for(const b of p.querySelectorAll('[data-part704][data-color704]')){const i=+b.dataset.part704,c=b.dataset.color704;if(![0,1,2].includes(i)||!['p','b','l'].includes(c))continue;const im=make('img','partThumb719');im.src=`assets/coord719-${i}-${c}.webp`;im.alt='';b.prepend(im)} const rows=[...p.querySelectorAll('.coordRow704')];if(rows.length!==3)return;const tabs=make('div','partTabs719');const activate=i=>{part719=i;p.dataset.part719=i;for(const [j,b] of [...tabs.children].entries())b.setAttribute('aria-pressed',String(i===j));for(const [j,row] of rows.entries())row.classList.toggle('partActive719',i===j)};for(const [i,n] of ['トップス','スカート','くつ'].entries()){const b=make('button','secondary');b.type='button';b.textContent=n;b.onclick=()=>activate(i);tabs.append(b)}rows[0].before(tabs);activate(part719);
 const controls=p.querySelector('.sceneControls715'),preview=p.querySelector('.coordPreview638'),commit=controls?.querySelector('.coordCommit715');
 if(!controls||!preview||!commit)return;
 const owner=s,history=[];const tools=make('div','coordTools795'),undo=make('button','secondary');undo.type='button';undo.textContent='ひとつ もどす';undo.disabled=true;
 const random=p.querySelector('[data-random704]');const refresh=()=>{undo.disabled=!history.length;commit.disabled=!(preview.complete&&preview.naturalWidth>0);};
 const restore=v=>{const key=HMCoord704.decode(v);if(!key)return;roomDraft638=v;preview.src=HMCoord704.art(v);const names={p:'ピンク',b:'みずいろ',l:'むらさき'};p.querySelector('.coordCaption704').textContent=[...key].map(c=>names[c]).join('・');for(const b of p.querySelectorAll('[data-part704]'))b.setAttribute('aria-pressed',String(key[+b.dataset.part704]===b.dataset.color704));};
 for(const b of [...p.querySelectorAll('[data-part704]'),...(random?[random]:[])]){const old=b.onclick;b.onclick=e=>{if(owner!==s||!p.isConnected)return;const prev=roomDraft638;old?.call(b,e);if(prev!==roomDraft638){history.push(prev);if(history.length>20)history.shift();}refresh();};}
 undo.onclick=()=>{if(owner!==s||!p.isConnected||!history.length)return;restore(history.pop());refresh();};
 tools.append(undo);if(random)tools.append(random);tabs.after(tools);
 controls.querySelectorAll('button[onclick="roomWardrobe682()"]').forEach(b=>b.remove());
 preview.addEventListener('load',refresh);preview.addEventListener('error',refresh);
 commit.removeAttribute('onclick');commit.onclick=()=>{if(owner===s&&commit.isConnected&&!commit.disabled&&preview.complete&&preview.naturalWidth)roomCoordSave638();};
 p.classList.add('coord795');refresh();
 };
 const closet=playRoom;playRoom=function(...a){closet(...a);app.querySelector('.closetScene715')?.classList.add('closet719');};
 const edit=roomOpen61;roomOpen61=function(...a){edit(...a);const p=app.querySelector('.roomEditScene715'),controls=p?.querySelector('.sceneControls715');if(!controls)return;const owner=s;const row=make('div','roomSpace719');const fit=make('button','secondary');fit.type='button';fit.textContent='家具を ちいさく まとめる';fit.disabled=!roomPositions499().some(v=>v.scale>.5);fit.onclick=()=>{if(!fit.isConnected||s!==owner)return;const list=roomPositions499();if(!list.some(v=>v.scale>.5))return;roomCommit499(list.map(v=>({...v,scale:Math.max(.5,v.scale*.75)})));roomPick499=null;roomSelected499=-1;roomOpen61()};const note=make('small','');note.textContent='もっと かざれるよ。ひとつ もどす で もとに もどせるよ。';row.append(fit,note);controls.prepend(row);};
})();
