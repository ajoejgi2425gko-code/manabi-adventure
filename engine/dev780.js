/* One optional story choice: use existing authored choices, never grant a reward from replay. */
const HMBranch780=(()=>{
 const file='cg780-c5e4.webp',make=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const btn=(label,fn)=>Object.assign(make('button','',label),{type:'button',onclick:fn});
 function show({e,owner,mode,choice,back,next,pick}){
  if(owner!==s||e.id!=='c5e4')return;
  stopStoryVoice611();const panel=app.querySelector('.hmPanel');if(!panel)return;
  panel.className='hmPanel branch780';panel.replaceChildren();
  const stage=make('div','branchStage780');stage.style.backgroundImage=`url('${HMAssets.scene(e.scene)}')`;stage.innerHTML=hmScene(e.scene,['storyRibbon:casual:normal','violaSong','stellaCasual'],{episode:e,index:e.lines.length});panel.append(stage);
  const head=make('header','branchHead780');head.append(btn('‹ もどる',()=>{if(owner===s&&panel.isConnected)back()}),make('h2','',e.title));panel.append(head);
  const box=make('section','branchBox780 dialog759'),controls=make('div','branchControls780');box.append(make('strong','dialogName759',choice===null?'リボン':'ものがたり'),make('p','',choice===null?'どうする？':e.choices[choice][1]));
  if(choice===null){for(let i=0;i<e.choices.length;i++)controls.append(btn(e.choices[i][0],()=>{if(owner!==s||!panel.isConnected)return;if(mode==='replay')show({e,owner,mode,choice:i,back:()=>show({e,owner,mode,choice:null,back,next}),next});else pick(i)}))}
  else {controls.append(btn('よみあげ',()=>{if(owner===s&&panel.isConnected)speak(e.choices[choice][1],'ナレーション')}),btn(mode==='replay'?'おしまい':'つぎへ',()=>{if(owner===s&&panel.isConnected)next()}));}
  box.append(controls);panel.append(box);
  if(choice===1){
   const img=new Image();
   img.alt=HMCG710[file][0];img.className='branchCG780';
   const current=()=>s===owner&&panel===app.firstElementChild&&stage.isConnected;
   img.src='assets/'+file;
   cgPresent959(img,stage,file,owner,current,()=>{
    HMCurtain1430.previewArt(panel,img.src,false,current);
   });
  }
  window.scrollTo(0,0);
 }
 return Object.freeze({show});
})();
(()=>{
 const render=hmRender;
 hmRender=function(...args){const result=render.apply(this,args),r=hmRun,e=HMCore.episodes.find(x=>x.id===r?.id);if(!r||r.owner!==s||e?.id!=='c5e4'||r.line<e.lines.length||r.branchDone780)return result;
  HMBranch780.show({e,owner:s,mode:'story',choice:r.choice,back:()=>{r.branchDone780=false;if(r.choice!==null){r.choice=null;hmRender()}else hmNext(-1)},next:()=>{r.branchDone780=true;hmRender()},pick:i=>{r.choice=i;hmRender()}});return result;
 };
 const next=hmNext;hmNext=function(d){if(hmRun?.owner===s&&hmRun.id==='c5e4')hmRun.branchDone780=false;return next(d)};
})();
