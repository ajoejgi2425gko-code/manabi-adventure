/* Flat room: existing art derivatives, one movable window per resident, atomic legacy migration. */
const HMRoom816=Object.freeze({
 basic:'window816-basic',sea:'window816-sea',
 isWindow:id=>['window816-basic','window816-sea','window825-starry'].includes(id),
 link(list){const windows=list.filter(v=>this.isWindow(v.id)),w=windows.at(-1),c=list.filter(v=>HMRoomWindow772.isCurtain(v.id)).at(-1);return [...list.filter(v=>!this.isWindow(v.id)&&!HMRoomWindow772.isCurtain(v.id)),...(w?[w]:[]),...(w&&c?[{...c,x:w.x,y:w.y,scale:w.scale}]:[])]},
 migrate(list,initialized){if(initialized||list.some(v=>this.isWindow(v.id)))return this.link(list);return this.link([...list,roomFit511({id:this.basic,x:25,y:28,scale:1})])},
 place(list,id,point){const old=list.find(v=>this.isWindow(v.id));return this.link([...list.filter(v=>!this.isWindow(v.id)),roomFit511({id,x:point?.x??old?.x??25,y:point?.y??old?.y??28,scale:old?.scale??1})])},
 curtain(list,id){if(!list.some(v=>this.isWindow(v.id)))return list;return this.link([...list.filter(v=>!HMRoomWindow772.isCurtain(v.id)),{id,x:25,y:28,scale:1}])}
});
(()=>{
 HMCatalog349.items['window816-sea']={id:'window816-sea',slot:'window',name:'うみの まど',price:100,color:'#b0d8f4',image:'assets/window816-sea.webp'};
 HMCatalog349.items['window825-starry']={id:'window825-starry',slot:'window',name:'星空の まど',price:120,color:'#c1a5ed',image:'assets/window825-starry.webp'};
 HMCatalog349.items['curtain826-lavender']={id:'curtain826-lavender',slot:'curtain',name:'月と 星の カーテン',price:120,color:'#c1a5ed',image:'assets/window775-curtain826-lavender.webp'};
 furnitureSlots501.window='まど';
 const catalog=roomCatalog499;roomCatalog499=function(){return [...catalog(),{id:HMRoom816.basic,slot:'window',name:'はじめの まど',owned:true,art:'assets/window816-basic.webp'}]};
 const size=roomSize526;roomSize526=function(id){return HMRoom816.isWindow(id)||HMRoomWindow772.isCurtain(id)?[39,44]:({d9:[20,22],d10:[20,22],d11:[29,29],d12:[18,18],d15:[18,18]})[id]||size(id)};
 const wall=roomWall534;roomWall534=function(id){return HMRoom816.isWindow(id)||wall(id)};
 const fit=roomFit511;roomFit511=function(v){if(!HMRoom816.isWindow(v.id))return fit(v);// All flat rooms and previews are at least 16:9; account for the visible curtain overhang.
 const scale=Math.max(.5,Math.min(1.15,Number.isFinite(v.scale)?v.scale:1)),mx=39*941/1672*1.09*scale/2,my=44*1.04*scale/2;return {...v,scale,x:Math.max(mx,Math.min(100-mx,v.x)),y:Math.max(my,Math.min(55-my,v.y))}};
 // dev1201: the swatch and the actual room must use the identical front-facing finish.
 window.roomFinishArt1201=(slot,id='original')=>{const pattern=new RegExp('^'+slot+'pattern[1-8]$').test(id);return id==='original'?(slot==='wall'?'assets/room819-heart-wall.webp':'assets/room819-pink-floor.webp'):pattern?`assets/${id}.webp`:slot==='wall'&&['lavender','lemon','moon','peach','pearl'].includes(id)?`assets/flat951-wall-${id}.webp`:slot==='wall'&&['aqua','rose','mint'].includes(id)?`assets/flat945-wall-${id}.webp`:`assets/flat816-${slot}-${id}.webp`};
 const paint=roomPaint753;roomPaint753=function(stage,active){paint(stage,active);if(!stage?.dataset.room753)return;stage.classList.add('flat816');for(const slot of ['wall','floor']){const id=active[slot]||'original',pattern=new RegExp('^'+slot+'pattern[1-8]$').test(id),path=window.roomFinishArt1201(slot,id);stage.style.setProperty('--flat'+slot+'816',`url('${new URL(path,document.baseURI).href}')`);stage.dataset['flat'+slot+'816']=slot==='wall'&&['aqua','rose','mint','lavender','lemon','peach','pearl'].includes(id)?'wide947':pattern?'pattern':id==='original'?'original':'paint'}};
 const geometry=roomGeometry753;roomGeometry753=function(stage,active){if(!stage)return false;geometry(stage,{});stage.classList.add('flat816');delete stage.dataset.wideWall725;delete stage.dataset.wideFloor725;return true};
 const curtains=window.roomWindow772;window.roomWindow772=function(stage,selected){if(!stage?.classList.contains('flat816'))return curtains(stage,selected);for(const el of stage.querySelectorAll('[data-room-item]')){const id=el.dataset.roomItem;if(HMRoom816.isWindow(id))el.classList.add('windowPiece816');if(HMRoomWindow772.isCurtain(id)){el.classList.add('linkedCurtain816');const im=el.querySelector('img');if(im)im.src=`assets/window775-${id}.webp`;}}};
 // Flat rooms have no side-wall perspective. Keep the saved scale identical during dragging and on redraw.
 const perspective=window.roomPerspective769;window.roomPerspective769=function(el,v){if(!el?.closest('.flat816'))return perspective?.(el,v);el.style.setProperty('--roomScale769',String(v.scale||1));el.style.setProperty('--roomPerspective769','1');el.dataset.roomPerspective769='1'};
 // Successful retry clears only the exact stale storage error left by a prior furniture purchase.
 const purchase=buy349;buy349=function(id){const before=HMCatalog349.read(s.hmCatalog349).owned.includes(id),result=purchase(id);if(!before&&HMCatalog349.read(s.hmCatalog349).owned.includes(id)){const n=document.getElementById('notice');if(n?.textContent==='プロフィールを保存できません。保護者画面からバックアップしてください。'){n.textContent='';n.classList.remove('roomSaveNotice811')}}return result};
 const style=roomStyle349;roomStyle349=function(id='rose'){const result=style(id);const item=HMCatalog349.items[id],panel=app.querySelector('.style349');if(!item||!panel)return result;
  // Use the new flat surface for wall/floor/window preview, keeping existing purchase handlers.
  if(['wall','floor','window','curtain'].includes(item.slot)){const old=panel.querySelector('.finishPreview547,.stage349,.roomFree499');if(old){const f=friendShop556&&friendAllowed552(friendShop556)?friendShop556:'ribbon',state=roomAdapter753(f).read(),tmp=document.createElement('template');tmp.innerHTML=roomStage753(f,false);const stage=tmp.content.firstElementChild;stage.classList.add('flatPreview816');roomPaint753(stage,{...state.finish,...(['wall','floor'].includes(item.slot)?{[item.slot]:id}:{})});roomGeometry753(stage,state.finish);window.roomWindow772(stage);if(item.slot==='window'){const current=stage.querySelector('.windowPiece816 img');if(current)current.src=item.image;else{const pic=document.createElement('img');pic.className='previewWindow816';pic.src=item.image;pic.alt=item.name;stage.append(pic)}}if(item.slot==='curtain'){
   stage.querySelectorAll('.linkedCurtain816').forEach(el=>el.remove());
   let win=stage.querySelector('.windowPiece816');
   if(!win){const caption=panel.querySelector(':scope > small');if(caption)caption.textContent='まどを おいた ときの おためし。さきに まどを おいてね。';win=document.createElement('span');win.className='roomPiece499 windowPiece816';win.style.cssText='width:39%;height:44%;left:25%;top:28%;transform:translate(-50%,-50%)';const pic=document.createElement('img');pic.src='assets/window816-basic.webp';pic.alt='はじめの まど';win.append(pic);stage.append(win);}
   const c=win.cloneNode(true);c.classList.remove('windowPiece816');c.classList.add('linkedCurtain816');c.dataset.roomItem=id;c.querySelector('img').src=`assets/window775-${id}.webp`;c.querySelector('img').alt=item.name;stage.append(c);
   }old.replaceWith(stage)}}
  if(['window','curtain'].includes(item.slot)){panel.classList.add('windowShop826');const action=panel.querySelector(`button[onclick="equip349('${id}')"]`);if(action){action.textContent=item.slot==='window'?'おへやで まどを おく':'おへやで カーテンを おく';action.onclick=()=>{const f=friendShop556||'ribbon';friendShop556=null;if(f==='ribbon'){roomEdit348();roomPick499=id;roomOpen61()}else friendRoom551(f,'',id)}}}
  return result;
 };
})();
