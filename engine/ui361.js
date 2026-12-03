let teaMemory361=null;
const start361=teaStart357;teaStart357=function(f){teaMemory361={owner:s,baked:false,saved:false,outfit:outfit240()};start361(f)};
const bake361=bakeServe359;bakeServe359=function(){if(bakeValid359()&&bake359.recipe.done&&teaMemory361?.owner===s)teaMemory361.baked=true;bake361()};
const render361=teaRender357;teaRender357=function(){render361();const r=teaRun357,m=teaMemory361;if(!r?.finished||m?.owner!==s)return;if(!m.saved){s.hmTeaMemory361=HMMemory361.add(s.hmTeaMemory361,{friend:r.friend,outfit:m.outfit,baked:m.baked});m.saved=true;save()}};
function teaAlbum361(){return hmDiary()}
const menu361=teaMenu357;teaMenu357=function(){menu361();};
