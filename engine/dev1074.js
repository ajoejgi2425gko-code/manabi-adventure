/* Retire legacy friend directory and make home-bound hub navigation explicit. */
(()=>{
 hmFriends=function(){return hmFriendClub()};
 function label(){const h=app.querySelector(':scope > .screen734 > .top734');if(!h)return;const b=h.querySelector('button');if(b&&b.textContent.trim()==='‹ もどる'){b.textContent='⌂ トップへ';b.style.minHeight='44px'}}
 const friends=hmFriendClub;hmFriendClub=function(...a){const r=friends.apply(this,a);label();return r};
 const life=hmRoomMenu301;hmRoomMenu301=function(...a){const r=life.apply(this,a);label();return r};
 const chapters=hmChapters;hmChapters=function(...a){const r=chapters.apply(this,a);label();return r};
})();
