// Shared scene registry. Scene art is independent of cast and UI.
const Scene244 = Object.freeze({room:'assets/ribbon-room.webp',library:'assets/magic-library.webp'});
function scene244(el,key){if(!el||!Scene244[key])return;el.classList.remove('bedroom243');el.classList.add('scene244');el.style.backgroundImage=`url('${Scene244[key]}')`;el.dataset.location=key;}
const libraryBase244=libraryRender55;
libraryRender55=function(){libraryBase244();const panel=app.querySelector('.library55');if(!panel)return;let scene=panel.querySelector('.sceneCard236');if(!scene){scene=document.createElement('div');panel.querySelector('h2').after(scene);}scene.className='libraryArt244';scene.replaceChildren();scene244(scene,'library');scene.setAttribute('role','img');scene.setAttribute('aria-label','星の本がねむる魔法の図書館');};
const storyBase244=storyRender227;
storyRender227=function(){storyBase244();if(story227?.i===3)scene244(app.querySelector('.cast239'),'library');};
 
