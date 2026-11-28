const HMHome=(()=>{
 const slots=['lamp','crown','music'];
 function read(r){return {display:slots.filter(k=>Array.isArray(r?.display)&&r.display.includes(k))}}
 function toggle(raw,id){const n=HMCore.read(raw);if(!slots.includes(id)||!n.kingdom.owned.includes(id))return null;const a=n.home.display;n.home.display=a.includes(id)?a.filter(k=>k!==id):[...a,id];return n}
 return {read,toggle};
})();
