/* dev706: use the original, aligned casual silhouette for all colour combinations. */
const HMCoord706=(()=>{
 const decode=v=>v==='shape-p'?'pbb':v==='shape-b'?'bbb':typeof v==='string'&&/^(?:shape-)?[pbl]{3}$/.test(v)?v.slice(-3):null;
 const art=v=>{const k=decode(v);return !k?null:k==='ppp'?'assets/ch-ribbon-casual.webp':`assets/room-coord${k.includes('l')?'706':'638'}-${k}.webp`};
 return {decode,art};
})();
if(typeof module!=='undefined')module.exports=HMCoord706;
if(typeof HMCoord704!=='undefined'&&typeof HMRoom638!=='undefined'){
 HMCoord704.art=HMCoord706.art;
 const art=HMRoom638.art;
 HMRoom638.art=v=>HMCoord706.art(v)||art(v);
 const render=roomCoordRender638;
 roomCoordRender638=function(){const k=HMCoord706.decode(roomDraft638);if(k)roomDraft638=HMCoord704.encode(k);render();app.querySelector('[data-old703]')?.remove();const p=app.querySelector('.coord704');if(p){const label=p.querySelector('.coordRow704:last-of-type strong');if(label)label.textContent='くつ・くつした';}};
}
