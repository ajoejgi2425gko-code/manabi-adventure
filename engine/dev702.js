/* dev702: existing English activity, wardrobe reset and detached adventure reward guards. */
(function(){
 let owner=null;
 const start=englishStart70;englishStart70=function(n){if(!english70[n])return;owner=s;return start(n)};
 function active(){return owner===s&&!!app.querySelector('button[onclick="englishMenu70()"]')&&!!app.querySelector('button[onclick^="englishPick70("]')}
 const pick=englishPick70,hint=englishHint70,next=englishNext70;
 englishPick70=function(i){if(active())return pick(i)};
 englishHint70=function(){if(active())return hint()};
 englishNext70=function(){if(active())return next()};
 const render=englishRender70;englishRender70=function(){render();const q=eng70?.qs[eng70.i],h=app.querySelector('h3[lang]');if(!q||!h)return;const b=document.createElement('button');b.type='button';b.className='secondary englishListen702';b.textContent='🔊 えいごを きく';const run=eng70,profile=s;b.onclick=()=>{if(!b.isConnected||profile!==s||run!==eng70)return;try{if(!window.speechSynthesis||typeof SpeechSynthesisUtterance==='undefined')return;const u=new SpeechSynthesisUtterance(q[0]);u.lang='en-US';u.rate=.85;window.speechSynthesis.cancel();window.speechSynthesis.speak(u)}catch{}};if(eng70.i%2===0||eng70.ok)h.after(b);};
 // The reset actions are only valid on a screen that actually offers them.
 const reset=roomCoordReset638,dreset=dressReset644;let resetting=false;
 const offered=()=>!!app.querySelector('button[onclick="roomCoordReset638()"],button[onclick="dressReset644()"]');
 roomCoordReset638=function(){if(resetting||offered())return reset()};
 dressReset644=function(){if(!offered())return;resetting=true;try{return dreset()}finally{resetting=false}};
 const finish=hmAdventureFinish;hmAdventureFinish=function(){if(!app.querySelector('button[onclick="hmAdventureFinish()"]'))return;return finish()};
})();
