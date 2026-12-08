/* dev705: one Ribbon wardrobe, friend-only tea entry, window-shaped wallpaper mask. */
(function(){
 const customArt=()=>HMDress644.items.find(d=>d.id===s.hmDressActive644&&HMDress644.read(s.hmDressOwned644).includes(d.id))?.art||HMRoom638.art(s.hmRoomCoord638);
 const clearCustom=()=>{delete s.hmDressActive644;delete s.hmRoomCoord638};
 function correctWall(stage){if(!stage)return;const w=stage.querySelector('.finishWall643');if(!w)return;const pat=stage.style.getPropertyValue('--wallPattern643');const patterned=!w.classList.contains('paint687')&&/wallpattern[1-8]\.webp/.test(pat);w.classList.toggle('pattern705',patterned);if(patterned)stage.style.setProperty('--wall544','transparent');}
 const layer=roomLayer499;roomLayer499=function(edit){const t=document.createElement('template');t.innerHTML=layer(edit);correctWall(t.content.firstElementChild);return t.innerHTML};
 const shop=roomStyle349;roomStyle349=function(...a){shop(...a);correctWall(app.querySelector('.finishPreview547'))};
 const friendRoom=friendRoom551;friendRoom551=function(...a){friendRoom(...a);correctWall(app.querySelector('.friendRoom551'))};
 // All routes enter the same closet. Keep separate preview/purchase mechanics, not separate wardrobes.
 const closet=playRoom;playRoom=function(){closet();const p=app.querySelector('.wardrobe284'),grid=p?.querySelector('.dressGrid284');if(!grid)return;
  const selected=customArt(),owner=s,owned=HMDress644.read(s.hmDressOwned644);
  p.querySelectorAll('button[onclick="roomCoordOpen638()"],button[onclick="dressRoom644()"]').forEach(b=>b.remove());
  const heading=p.querySelector('.section284');if(heading){heading.querySelector('h3').textContent='ドレス・ふだんぎ';heading.querySelector('span')?.remove()}
  const tabs=document.createElement('div');tabs.className='wardrobeTabs705';tabs.innerHTML='<button type="button" aria-pressed="true">ドレス・ふだんぎ</button><button type="button" data-coord705>ふくを くみあわせる</button>';heading?.before(tabs);
  tabs.querySelector('[data-coord705]').onclick=()=>{if(owner!==s||!tabs.isConnected)return;roomCoordOpen638();if(!s.hmRoomCoord638){roomDraft638='shape-p';roomCoordRender638()}};
  for(const d of HMDress644.items){const b=document.createElement('button');const on=d.art===selected;b.setAttribute('aria-pressed',String(on));b.innerHTML=`<img src="${d.art}" alt=""><span>${d.name}</span><small>${on?'きているよ':owned.includes(d.id)?'しちゃく':d.price+' ジュエル'}</small>`;b.onclick=()=>{if(owner!==s||!b.isConnected)return;dressRoom644(d.id)};grid.append(b)}
  if(selected){for(const b of grid.querySelectorAll('button[onclick^="choose240"]')){b.setAttribute('aria-pressed','false');const small=b.querySelector('small');if(small?.textContent==='きているよ')small.textContent='きがえる'}const stage=p.querySelector('.dressStage284');const img=stage?.querySelector('img');if(img){img.src=selected;img.alt='いまの ふく'}stage?.querySelectorAll('.jewel313,[data-room-jewel]').forEach(e=>e.remove());const caption=stage?.querySelector('.dressCaption284');if(caption)caption.innerHTML='<strong>いまの コーデ</strong><span>おへや・おちゃかいで つかえるよ</span>';const accessories=p.querySelector('.accessory312');if(accessories){const note=document.createElement('p');note.className='wardrobeNote705';note.textContent='冒険の かざりは いつもの ドレスで つけられるよ。';accessories.prepend(note)}}
  if(selected){const looks=p.querySelector('.looks355');if(looks){const hint=looks.querySelector('p');if(hint)hint.textContent='いつもの ドレスと かざりを のこせるよ。';looks.querySelectorAll('button[onclick^="saveLook355"]').forEach(b=>{b.disabled=true;b.textContent='いつもの ドレスで のこす'})}const ball=p.querySelector('button[onclick="hmBall316()"]');if(ball)ball.textContent='舞踏会へ';}const note=document.createElement('p');note.className='wardrobeNote705';note.textContent='すきな ふくで おへやや おちゃかいへ。ものがたりと へんしんは おはなしの ふくになるよ。';tabs.after(note);
 };
 roomWardrobe682=function(){playRoom()};
 const choose=choose240;choose240=function(i){if(!Number.isInteger(i)||i<0||i>4||(i===4&&!dressOwned314()))return choose(i);if(!wardrobeCommit815(["outfit240","hmRoomCoord638","hmDressActive644"],()=>{clearCustom();s.outfit240=i}))return;return playRoom()};
 // Saved-look application clears custom clothes within its own atomic transaction.
 // Magic dress purchase clears custom clothing atomically in ui314.js (dev808).
 const wear=dressWear644;dressWear644=function(id){if(!HMDress644.read(s.hmDressOwned644).includes(id))return;const before=app.querySelector('.dress644');if(!before)return;wear(id);if(!before.isConnected)playRoom()};
 const saveCoord=roomCoordSave638;roomCoordSave638=function(){if(!app.querySelector('.roomCoord638')||!HMRoom638.read(roomDraft638))return;const before=app.querySelector('.roomCoord638:not(.dress644)');if(!before)return;saveCoord();if(!before.isConnected)playRoom()};
 const coord=roomCoordRender638;roomCoordRender638=function(){coord();const title=app.querySelector('.hmPanel > h2');if(title)title.textContent='ふくを くみあわせる';const b=app.querySelector('button[onclick="roomCoordSave638()"]');if(b)b.textContent='この コーデを きる';};
 const dress=dressRoom644;dressRoom644=function(...a){dress(...a);const title=app.querySelector('.hmPanel > h2');if(title)title.textContent='ドレスの しちゃく';app.querySelector('.dress644 button[onclick="hmPersonalRoom()"]')?.remove();};
 const room=hmPersonalRoom;hmPersonalRoom=function(){room();const panel=app.querySelector('.room348');panel?.querySelectorAll('button[onclick="teaMenu357()"]').forEach(b=>b.remove());};
 const life=hmRoomMenu301;hmRoomMenu301=function(){life();const b=app.querySelector('button[onclick="playRoom()"] small');if(b)b.textContent='ドレス・ふくの くみあわせ'};
 const play=hmPlay301;hmPlay301=function(){play();const b=app.querySelector('button[onclick="hmFriendClub()"]');if(b){const t=b.querySelector('strong'),d=b.querySelector('small');if(t)t.textContent='仲間と すごす';if(d)d.textContent='おはなし・おちゃかい'}};
 const club=hmFriendClub;hmFriendClub=function(){club();const h=app.querySelector('.hmPanel > h2');if(h)h.textContent='仲間と すごす';const tea=app.querySelector('button[onclick="teaMenu357()"]');if(tea){tea.textContent='おちゃかい';const section=tea.closest('.context385');if(section){const title=section.querySelector('h3');if(title)title.textContent='いっしょに あそぶ';h?.after(section)}}};
 function teaBack(){const buttons=app.querySelectorAll('button[onclick="hmPersonalRoom()"]');for(const b of buttons){b.setAttribute('onclick','hmFriendClub()');b.textContent='仲間と すごすへ もどる'}}
 const teaMenu=teaMenu357;teaMenu357=function(){teaMenu();const scene=app.querySelector('.hmScene');if(scene){scene.style.backgroundImage="url('assets/bg-tea-623.webp')";const img=scene.querySelector('img');if(img)img.src=teaRibbon650()}teaBack()};
 const tea=teaRender357;teaRender357=function(){tea();teaBack()};
 const album=teaAlbum361;teaAlbum361=function(){album();teaBack()};
})();
