// Non-blocking transformation: the existing state transition remains authoritative.
const ui294Transform=hmAdventureTransform;
hmAdventureTransform=function(){const before=hmAdventureRun?.run;if(before?.phase!=='transform')return;ui294Transform();if(hmAdventureRun?.run.phase!=='choose')return;const scene=app.querySelector('.quest286Frame .hmScene');if(!scene)return;scene.classList.add('transform294');scene.insertAdjacentHTML('beforeend','<div class="transform294Aura" aria-hidden="true"><i></i><i></i><i></i><b>✦</b><span>ハートミネラル</span></div>');};
