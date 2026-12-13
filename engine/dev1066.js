/* dev1066: migrate remaining reachable legacy activity screens without replacing controls. */
(()=>{
 const shell=window.HMShell1047;
 const melody=mityRender334;
 mityRender334=function(...a){const ret=melody.apply(this,a);if(app.querySelector('.melody335'))shell('ミティの メロディ','ribbon-room.webp',()=>hmMityLife(),'‹ ミティへ');return ret};
 const tap=mityTap334;
 mityTap334=function(...a){const ret=tap.apply(this,a);if(!mityRun334&&app.querySelector('.hmPanel > h2')?.textContent==='できたね！')shell('できたね！','ribbon-room.webp',()=>hmMityLife(),'‹ ミティへ');return ret};
 const collection=dressCollection376;
 dressCollection376=function(...a){const ret=collection.apply(this,a);if(app.querySelector('.collection376'))shell('ドレスの コレクション','ribbon-room.webp',()=>playRoom(),'‹ クローゼットへ');return ret};
})();
