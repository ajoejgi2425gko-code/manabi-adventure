const assert=require('node:assert/strict');let s={},hmAdventureRun,answer338,spoken=[],document={hidden:false},app={querySelector:()=>null},specs={},stop=()=>{};function speak(t,w){spoken.push([t,w])}function run(hp,next,off=false,hidden=false,swap=false){s={storyAutoVoice611:!off};document.hidden=hidden;hmAdventureRun={owner:s,simple338:{hp},run:{phase:'cast'}};spoken=[];answer338=()=>{hmAdventureRun.simple338.hp=next;if(swap)hmAdventureRun={owner:s,simple338:{hp:next}}};install();answer338();return spoken}function install(){
 const old=answer338;
 answer338=function(...args){
  const a=hmAdventureRun,owner=s,hp=a?.simple338?.hp,spec=specs[a?.run?.friend];
  const panel=app.querySelector('.combat708 .battle338');
  const eligible=!!(spec&&panel&&!panel.hidden&&a?.owner===owner&&a.run.phase==='cast');
  stop();
  const ret=old.apply(this,args);
  if(ret!==false&&s===owner&&a?.owner===owner&&a===hmAdventureRun&&a.simple338?.hp<hp&&!document.hidden&&s.storyAutoVoice611!==false){
   const line=a.simple338.hp===0?'やったね！ かげが きえたよ！':'せいかい！';
   speak(line,'リボン');
  }
  if(!eligible||ret===false||s!==owner||a!==hmAdventureRun||!(a.simple338?.hp<hp)||document.hidden)return ret;
  const stage=app.querySelector('.combat708 .battle338art')||app.querySelector('.victory708 .lastArt708');
  const im=[...(stage?.querySelectorAll('.hmScene img')||[])].find(e=>e.getAttribute('src')===spec.base);
  if(im)show(im,a,owner,spec);
  return ret;
 };

}assert.deepEqual(run(6,4),[['せいかい！','リボン']]);assert.deepEqual(run(2,0),[['やったね！ かげが きえたよ！','リボン']]);for(const args of [[6,6],[6,4,true],[6,4,false,true],[6,4,false,false,true]])assert.deepEqual(run(...args),[]);console.log('6 cases passed');