/* Remove legacy duplicate album navigation only after a modern shell is present. */
(()=>{
 function clean(){if(!app.querySelector(':scope > .screen734'))return;for(const b of app.querySelectorAll(':scope > button[onclick="hmDiary()"]'))b.remove()}
 const dance=hmDanceAlbum319;hmDanceAlbum319=function(...a){const ret=dance.apply(this,a);clean();return ret};
 const mity=hmMityAlbum;hmMityAlbum=function(...a){const ret=mity.apply(this,a);clean();return ret};
})();
