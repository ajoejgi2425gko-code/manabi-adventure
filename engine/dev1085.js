/* Preserve album content and return to the album instead of legacy kingdom navigation. */
(()=>{
 const story=storyDiary362;
 storyDiary362=function(...a){const ret=story.apply(this,a);HMShell1047('思い出ノート','magic-library.webp',()=>hmDiary(),'‹ アルバムへ');const b=app.querySelector(':scope > button[onclick="hmDiary()"]');if(b)b.remove();return ret};
})();
