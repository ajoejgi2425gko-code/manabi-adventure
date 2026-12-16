// Persist only validated pose keys in the game's active family profile.
const HMPoses1242=(()=>{
 function read(owner,id,assets){
  const key=owner?.roomPoses1242?.[id];
  return typeof key==='string'&&!key.startsWith('walk-')&&Object.hasOwn(assets,key)?key:null;
 }
 function commit(owner,id,key,assets){
  if(!owner||owner!==s||key!==null&&(typeof key!=='string'||key.startsWith('walk-')||!Object.hasOwn(assets,key)))return false;
  if(read(owner,id,assets)===key)return true;
  const had=Object.hasOwn(owner,'roomPoses1242'),old=owner.roomPoses1242,next={...old};
  if(key===null)delete next[id];else next[id]=key;
  owner.roomPoses1242=next;
  try{if(save()!==false)return true}catch{}
  if(had)owner.roomPoses1242=old;else delete owner.roomPoses1242;
  return false;
 }
 return Object.freeze({read,commit});
})();
