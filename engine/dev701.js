/* dev701: approved water cup art, preserve fallback; guard stale friendship and wardrobe actions. */
(function(){
 const render=renderQ;renderQ=function(){render();if(session?.k!=='book10')return;for(const tile of app.querySelectorAll('.cup693')){const fallback=tile.querySelector('svg');if(!fallback)continue;const im=document.createElement('img');im.className='waterCup701';im.alt='';im.hidden=true;im.onload=()=>{if(tile.isConnected){im.hidden=false;fallback.hidden=true;fallback.style.display='none'}};im.onerror=()=>im.remove();tile.append(im);im.src='assets/study701-water-cup.webp'}};
 // An old callback after leaving the friendship scene must never resume it or award a bond.
 const pick=friendshipPick510,finish=friendshipFinish510;
 friendshipPick510=function(i){if(friendshipRun510?.owner!==s||!app.querySelector('button[onclick="friendshipPick510('+i+')"]'))return;return pick(i)};
 friendshipFinish510=function(){if(friendshipRun510?.owner!==s||!app.querySelector('button[onclick="friendshipFinish510()"]'))return;return finish()};
 // Do not let an old coordinate selection or save act on a different profile or screen.
 let coordOwner=null;const open=roomCoordOpen638,choose=roomCoordPick638,saveCoord=roomCoordSave638;
 roomCoordOpen638=function(){coordOwner=s;return open()};
 function activeCoord(){return coordOwner===s&&!!app.querySelector('.roomCoord638:not(.dress644)')}
 roomCoordPick638=function(i,c){if(activeCoord())return choose(i,c)};
 roomCoordSave638=function(){if(activeCoord())return saveCoord()};
 // Prevent purchase from a detached wardrobe; the normal buy calls wear while the screen is active.
 let dressOwner=null;const dressOpen=dressRoom644,buy=dressBuy644,wear=dressWear644;
 dressRoom644=function(...a){dressOwner=s;return dressOpen(...a)};
 function activeDress(){return dressOwner===s&&!!app.querySelector('.dress644')}
 dressBuy644=function(id){if(activeDress())return buy(id)};
 dressWear644=function(id){if(activeDress())return wear(id)};
})();
