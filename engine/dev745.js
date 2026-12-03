/* Use the new open-eyed cheering pose only for Luna's standard private outfit after a treat. */
(()=>{
 const guest=teaGuest650;
 teaGuest650=function(f,happy=false){const base=guest(f,happy),r=teaRun357;if(f==='luna'&&happy&&r?.friend===f&&r.served.length>0&&!r.finished&&friendLookIndex681(f)===0)return 'assets/art745-luna-cheer.webp';return base};
 /* Preserve gallery context when entering from the story or another facility. */
 const album=hmDiary;let returnTo=()=>hmChapters();
 hmDiary=function(...a){if(app.querySelector('.sceneHome714'))returnTo=()=>home();else if(app.querySelector('.roster734'))returnTo=()=>hmFriendClub();else if(!app.querySelector('.gallery739,.intro740'))returnTo=()=>hmChapters();album(...a);const head=app.querySelector('.galleryHead739');const close=head&&[...head.querySelectorAll('button')].find(b=>b.textContent==='×');if(close&&!app.querySelector('.galleryFull739'))close.onclick=()=>returnTo()};
 cgAlbum710=hmDiary;
 new MutationObserver(()=>{const grid=app.querySelector(".galleryGrid739"),head=app.querySelector(".galleryHead739");if(head&&app.querySelector(".galleryFull739")){const close=[...head.querySelectorAll("button")].find(b=>b.textContent==="×");if(close)close.onclick=()=>hmDiary()}if(grid&&head){const close=[...head.querySelectorAll("button")].find(b=>b.textContent==="×");if(close)close.onclick=()=>returnTo()}}).observe(app,{childList:true,subtree:true});
})();
