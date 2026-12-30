/* dev1012: free room play, layers, second decorations and movable residents. */
const roomRepeat1038=d=>d.owned&& !['wall','floor','window','curtain'].includes(HMRoom754.slot(d));
const roomInstances1038=(catalog,id)=>catalog.filter(d=>roomOriginal1012(d.id)===id);
const roomNext1038=(catalog,list,id)=>roomInstances1038(catalog,id).find(d=>!list.some(v=>v.id===d.id));
const roomOriginal1012=id=>String(id).replace(/-copy1012(?:-[3-6])?$/,'');
const roomClamp1012=(v,l,r)=>Math.max(l,Math.min(r,v));
const roomLayerAllowed1012=id=>!!id&&!roomWall534(id)&&!HMRoom816.isWindow(id)&&!HMRoomWindow772.isCurtain(id)&&id!=='rug565';
function roomLayer1012(list,id,front){if(!roomLayerAllowed1012(id))return list;return list.map(v=>!roomLayerAllowed1012(v.id)?v:v.id===id?{...v,layer1012:front?109:6}:front&&roomDepth565(v)>=109?{...v,layer1012:108}:!front&&roomDepth565(v)<=6?{...v,layer1012:7}:v)}
function roomDisplayX1012(v,ratio=1672/941){
 if(!roomLayerAllowed1012(v.id)||!(ratio>0))return v.x;
 const id=roomOriginal1012(v.id),[w,h]=roomSize526(id),k=v.scale||1,a=HMRoom901.alpha932[id];
 let left=w*k/(2*ratio),right=left;
 if(a){const u=Math.min(w/a[0],h/a[1])*k/ratio;left=(a[0]/2-a[2])*u;right=(a[4]-a[0]/2)*u;}
 // A narrow stage may not fit a magnified piece. Balance its visible edges.
 if(left+right>100)return roomClamp1012((100+left-right)/2,0,100);
 return roomClamp1012(v.x,Math.max(0,left),Math.min(100,100-right));
}
(()=>{
 const catalog=roomCatalog499;roomCatalog499=function(){const a=catalog();return [...a,...a.filter(roomRepeat1038).flatMap(d=>Array.from({length:5},(_,i)=>({...d,id:d.id+'-copy1012'+(i?'-'+(i+2):''),slot:HMRoom754.slot(d),copy1012:true})))]};
 const size=roomSize526;roomSize526=id=>size(roomOriginal1012(id));
 const wall=roomWall534;roomWall534=id=>wall(roomOriginal1012(id));
 const fit=roomFit511;roomFit511=function(v){const id=roomOriginal1012(v.id),out=fit({...v,id});out.id=v.id;if(roomLayerAllowed1012(v.id))out.x=roomClamp1012(v.x,0,100);
  const alpha=HMRoom901.alpha932[id];if(alpha&&HMRoom901.eligible(id,roomWall534)){const [w,h]=roomSize526(id),u=Math.min(w/alpha[0],h/alpha[1])*out.scale,top=(alpha[1]/2-alpha[3])*u,bottom=(alpha[5]-alpha[1]/2)*u;out.y=roomClamp1012(v.y,Math.max(top,57-bottom),100-bottom)}
  // Small decorations may be placed on a table, shelf, sofa or bed, not just on the floor.
  if(['d2','lamp','d0','d4','d8','d9','d10','d12','d13','d14','d15','d16','crown','pettoy'].includes(id)||/^tea(?!table$)/.test(id)){const half=roomSize526(id)[1]*out.scale/2;out.y=roomClamp1012(v.y,half,100-half)}
  if(Number.isFinite(v.layer1012))out.layer1012=roomClamp1012(Math.round(v.layer1012),6,109);else delete out.layer1012;
  return out;
 };
 const depth=roomDepth565;roomDepth565=v=>roomLayerAllowed1012(v.id)&&Number.isFinite(v.layer1012)?roomClamp1012(v.layer1012,6,109):depth({...v,id:roomOriginal1012(v.id)});
 const geometry=roomGeometry753;roomGeometry753=function(stage,active){const ret=geometry(stage,active);if(!stage?.dataset.room753)return ret;const f=stage.dataset.room753;const update=()=>{if(!stage.isConnected)return;const r=stage.getBoundingClientRect();if(!(r.height>0&&r.width>0))return;const list=roomAdapter753(f).read().positions;for(const node of stage.querySelectorAll(':scope > [data-room-item]')){const v=list.find(x=>x.id===node.dataset.roomItem);if(v&&roomLayerAllowed1012(v.id)){if(stage.classList.contains('flat816'))node.style.setProperty('width',roomSize526(v.id)[0]*r.height/r.width+'%','important');node.style.left=roomDisplayX1012(v,r.width/r.height)+'%'}}};
  // Before connection use the native ratio; after layout use the real aspect ratio.
  const list=roomAdapter753(f).read().positions;for(const node of stage.querySelectorAll(':scope > [data-room-item]')){const v=list.find(x=>x.id===node.dataset.roomItem);if(v&&roomLayerAllowed1012(v.id))node.style.left=roomDisplayX1012(v)+'%'}
  requestAnimationFrame(update);if(typeof ResizeObserver!=='undefined'){const ro=new ResizeObserver(()=>{if(!stage.isConnected){ro.disconnect();return}update();roomApplyFigures1012(stage,f)});ro.observe(stage)}return ret;
 };
 const normalizeFigures=value=>{const out={};for(const id of ['ribbon','aqua','flare','flora','luna','stella','mity']){const v=value?.[id];if(v&&Number.isFinite(v.x)&&Number.isFinite(v.foot))out[id]={x:roomClamp1012(v.x,0,100),foot:roomClamp1012(v.foot,45,100),layer:["front","back"].includes(v.layer)?v.layer:"auto"}}return out};
 const oldAdapter=roomAdapter753;roomAdapter753=function(f='ribbon'){
  const a=oldAdapter(f),read=a.read,normalize=a.normalize,write=a.write,owner=a.owner;
  a.read=()=>({...read(),figures:normalizeFigures(owner.roomFigures1012?.[f])});a.normalize=v=>({...normalize(v),figures:normalizeFigures(v.figures)});
  a.write=v=>{if(owner!==s)return false;const had=Object.prototype.hasOwnProperty.call(owner,'roomFigures1012'),old=owner.roomFigures1012;owner.roomFigures1012={...old,[f]:normalizeFigures(v.figures)};if(write(v)===false){if(had)owner.roomFigures1012=old;else delete owner.roomFigures1012;return false}return true};return a;
 };
})();
function roomFigureKey1012(node){return node.dataset.roomResident755||'mity'}
function roomPositionFigure1012(stage,node,position){const r=stage.getBoundingClientRect(),b=node.getBoundingClientRect();const half=r.width?Math.min(50,b.width/r.width*50):8;const height=r.height?Math.min(100,b.height/r.height*100):42;if(roomFigureKey1012(node)==='mity')node.style.setProperty('transform','translateX(-50%)','important');node.style.setProperty('left',roomClamp1012(position.x,half,100-half)+'%','important');node.style.setProperty('bottom',(100-roomClamp1012(position.foot,height,100))+'%','important');}
function roomApplyFigures1012(stage,f){const v=roomAdapter753(f).read().figures;for(const node of stage.querySelectorAll(':scope > .roomFigure755,:scope > .roomMity755')){const id=roomFigureKey1012(node);if(v[id])roomPositionFigure1012(stage,node,v[id]);node.dataset.figureLayer1061=v[id]?.layer||"auto";}}
// Both drag handlers listen in capture order. Reserve a single pointer across
// furniture, people and tap-to-place, releasing it even if the OS cancels.
function roomPointer1418(stage){
 let active=null;
 stage.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  if(e.isPrimary===false||(active!==null&&stage.hasPointerCapture?.(active))){
   e.stopImmediatePropagation();e.preventDefault();return;
  }
  active=e.pointerId;
 },true);
 for(const name of ['pointerup','pointercancel','lostpointercapture']){
  stage.addEventListener(name,e=>{if(active===e.pointerId)active=null},true);
 }
}
function roomBindFigures1012(stage,a,valid,redraw,fail,select){
 let drag=null;
 const stop=e=>{e.preventDefault();e.stopImmediatePropagation()};
 const release=()=>{
  const d=drag;drag=null;
  if(d)delete d.node.dataset.dragging1418;
  return d;
 };
 const move=e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  stop(e);
  if(!valid()){release();return}
  const r=stage.getBoundingClientRect();
  if(['left','top','width','height'].some(k=>r[k]!==drag.bounds[k])){release();redraw();return}
  const dx=e.clientX-drag.startX,dy=e.clientY-drag.startY;
  if(Math.hypot(dx,dy)<5&&!drag.moved)return;
  drag.moved=true;drag.node.dataset.dragging1418='true';
  // The renderer may clamp one axis. Keep the untouched stored coordinate.
  drag.position={
   x:Math.abs(dx)<0.5&&drag.saved?drag.saved.x:roomClamp1012(drag.x+dx/r.width*100,0,100),
   foot:Math.abs(dy)<0.5&&drag.saved?drag.saved.foot:roomClamp1012(drag.foot+dy/r.height*100,45,100)
  };
  roomPositionFigure1012(stage,drag.node,drag.position);
 };
 stage.addEventListener('pointerdown',e=>{
  const node=e.target.closest('.roomFigure755,.roomMity755');
  if(!node||e.button!==0||e.isPrimary===false||!valid()||drag)return;
  stop(e);
  const {left,top,width,height}=stage.getBoundingClientRect(),b=node.getBoundingClientRect();
  if(!width||!height)return;
  drag={node,bounds:{left,top,width,height},saved:a.read().figures[roomFigureKey1012(node)],
   pointer:e.pointerId,startX:e.clientX,startY:e.clientY,x:(b.left+b.width/2-left)/width*100,
   foot:(b.bottom-top)/height*100,moved:false};
  try{stage.setPointerCapture(e.pointerId)}catch{release()}
 },true);
 stage.addEventListener('pointermove',move,true);
 stage.addEventListener('pointerup',e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  move(e);if(!drag)return;
  const d=release(),key=roomFigureKey1012(d.node);
  if(!d.moved){select?.(key);return}
  if(Math.hypot(e.clientX-d.startX,e.clientY-d.startY)<.5){redraw();return}
  const before=a.read(),next=a.normalize({...before,figures:{...before.figures,
   [key]:{...d.position,layer:before.figures[key]?.layer||'auto'}}});
  if(JSON.stringify(before)===JSON.stringify(next)){redraw();return}
  if(!HMRoom753.change(a,()=>next)){redraw();fail?.();return}
  redraw(key);
 },true);
 const cancel=e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  stop(e);release();if(valid())redraw();
 };
 stage.addEventListener('pointercancel',cancel,true);
 stage.addEventListener('lostpointercapture',cancel,true);
}

/* Voice samples in the ordinary sound menu, not just the parent menu. */
(()=>{
 const old=hmAudioSettings;
 hmAudioSettings=function(){const ret=old.apply(this,arguments),p=app.querySelector('.hmPanel');if(!p)return ret;
  const el=(tag,txt='')=>Object.assign(document.createElement(tag),{textContent:txt}),section=el('section'),title=el('h3','こえを ききくらべよう'),voice=el('select'),style=el('select'),status=el('p'),cast=el('select'),volume=el('select'),sample=el('button','リボンの こえを きく'),mity=el('button','ミティの こえを きく');section.className='voice1012';voice.setAttribute('aria-label','日本語の こえ');style.setAttribute('aria-label','こえの ふんいき');status.setAttribute('role','status');sample.type=mity.type='button';cast.setAttribute('aria-label','こえを えらぶ キャラクター');cast.add(new Option('みんなの 基本の こえ',''));for(const who of ['リボン','ミティ','アクア','フレア','フローラ','ルーナ','ステラ'])cast.add(new Option(who,who));volume.setAttribute('aria-label','BGMの おおきさ');for(const [v,l] of [['35','ちいさく'],['65','ふつう'],['100','おおきく']])volume.add(new Option(l,v));volume.value=String(HMMusic.level1015());
  for(const [key,name] of [['cute','かわいらしく'],['soft','やさしく'],['bright','明るく'],['calm','おだやか'],['natural','もとの こえ']])style.add(new Option(name,key));style.value=s.voiceStyle519||'cute';
  function refresh(){if(!section.isConnected)return;voice.replaceChildren(new Option(cast.value?'みんなの 基本の こえ':'おすすめ（自動）',''));const voices=voices519();for(const v of voices)voice.add(new Option(v.name,v.voiceURI));voice.value=cast.value?(s.voiceCast1015?.[cast.value]||''):(s.voiceURI519||'');if(voice.selectedIndex<0)voice.selectedIndex=0;status.textContent=voices.length?'こえは たんまつに よって ちがうよ。':'日本語の こえが みつからないよ。おうちの 人に きいてね。'}
  function change(key,value){const owner=s,had=Object.prototype.hasOwnProperty.call(owner,key),before=owner[key];owner[key]=value;if(!roomSave1318()){if(had)owner[key]=before;else delete owner[key];refresh();style.value=owner.voiceStyle519||'cute';status.textContent='ほぞん できなかったよ。もういちど ためしてね。';return false}return true}
  function hear(who,text){refresh();const failed=()=>{if(section.isConnected)status.textContent='こえが きけなかったよ。たんまつの 音を かくにんしてね。'};if(!hmSpeakLines1015([[who,text]],failed))failed()}
  cast.onchange=refresh;voice.onchange=()=>{if(!cast.value)return change('voiceURI519',voice.value);const next={...s.voiceCast1015};if(voice.value)next[cast.value]=voice.value;else delete next[cast.value];return change('voiceCast1015',next)};volume.onchange=()=>{change('musicLevel1015',Number(volume.value));volume.value=String(HMMusic.level1015());HMMusic.syncGain1015()};style.onchange=()=>change('voiceStyle519',style.value);sample.onclick=()=>hear('リボン','こんにちは！ いっしょに、まほうの せかいで あそぼうね！');mity.onclick=()=>hear('ミティ','ミティだよ！ きょうも いっしょに あそぼう！');
  section.append(title,el('p','キャラクターごとに こえを えらべるよ。'),cast,voice,style,el('p','BGMの おおきさ（おはなし中は ちいさくなるよ）'),volume,sample,mity);for(const [who,text] of [['アクア','いっしょに、きれいな 音を さがそうね。'],['フレア','さあ、げんきに あそぼう！'],['フローラ','お花が きれいだね。'],['ルーナ','ゆっくり おはなし しようね。'],['ステラ','きらきらの 星を みに いこう！']]){const b=el('button',who+'の こえを きく');b.type='button';b.onclick=()=>hear(who,text);section.append(b)}const stop=el('button','こえを とめる');stop.type='button';stop.onclick=()=>{try{window.speechSynthesis?.cancel()}catch{}};section.append(stop,status);p.insertBefore(section,p.lastElementChild);refresh();window.speechSynthesis?.addEventListener?.('voiceschanged',refresh,{once:true});return ret;
 };
})();

/* dev1013: room presets preserve figure positions and save atomically. */
(()=>{
 const clone=v=>JSON.parse(JSON.stringify(v));
 const slots=v=>Array.from({length:3},(_,i)=>v?.[i]??null);
 let failed=false;
 roomSet356=function(i,action,fromFavorites=false){
  failed=false;if(!Number.isInteger(i)||i<0||i>2||!['save','wear','clear'].includes(action))return false;
  const owner=s,a=roomSets356(),n=HMCatalog349.read(owner.hmCatalog349);if(action==='wear'&&!a[i])return false;
  const keys=['hmRoomSets356','roomLayouts523','roomPresetFigures1013','hmCatalog349','roomFree499','roomFurniture501','roomWindow816','roomFigures1012'];
  const before=keys.map(k=>[k,Object.prototype.hasOwnProperty.call(owner,k),owner[k]]);
  const layouts=slots(owner.roomLayouts523),figures=slots(owner.roomPresetFigures1013);
  if(action==='save'){
   const state=roomAdapter753().read();a[i]={...n.active};layouts[i]=clone(state.positions);figures[i]=clone(state.figures);
  }else if(action==='clear'){a[i]=null;layouts[i]=null;figures[i]=null;}
  else{
   owner.hmCatalog349={owned:n.owned,active:{...a[i]}};
   if(Array.isArray(layouts[i])){owner.roomFree499=roomAdapter753().normalize({positions:layouts[i],finish:a[i]}).positions;owner.roomFurniture501=true;owner.roomWindow816={...owner.roomWindow816,ribbon:true};}
   // Old presets did not store figure positions: retain the current positions in that case.
   if(figures[i]!==null){const normalized=roomAdapter753().normalize({positions:[],finish:{},figures:figures[i]}).figures;owner.roomFigures1012={...owner.roomFigures1012,ribbon:normalized};}
  }
  owner.hmRoomSets356=a;owner.roomLayouts523=layouts;owner.roomPresetFigures1013=figures;
  if(!roomSave1318()){for(const [k,had,v] of before){if(had)owner[k]=v;else delete owner[k];}failed=true;return false;}
  if(!fromFavorites)hmPersonalRoom();return true;
 };
 roomSet385=function(i,action){const result=roomSet356(i,action,true);roomFavorites385();if(failed){const message=document.createElement('p');message.setAttribute('role','alert');message.textContent='ほぞん できなかったよ。もういちど ためしてね。';(app.querySelector('.roomListContent1009')||app.querySelector('.context385')||app.querySelector('.hmPanel')||app).prepend(message);}return result;};
})();
