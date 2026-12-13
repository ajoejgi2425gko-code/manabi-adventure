/* Complete navigation on existing modern friend and room collection screens. */
(()=>{
 function top(){const h=app.querySelector(':scope > .screen734 > .top734');if(!h||[...h.querySelectorAll('button')].some(b=>/トップへ|ホームへ/.test(b.textContent)))return;const b=document.createElement('button');b.type='button';b.className='home1053';b.textContent='⌂ トップへ';b.onclick=()=>{if(typeof hmFriendRun!=='undefined'&&app.querySelector('.outing924'))hmFriendRun=null;home()};h.prepend(b);h.classList.add('nav1053')}
 const letter=hmLetterBox;hmLetterBox=function(...a){const r=letter.apply(this,a);top();return r};
 const treasure=hmTreasure505;hmTreasure505=hmTreasure310=hmTreasure311=hmKeepsakeBox=function(...a){const r=treasure.apply(this,a);top();return r};
 for(const key of ['hmGiftDisplay505','hmKeepsakeCollect','hmDisplayToggle311']){const old=window[key];if(typeof old==='function')window[key]=function(...a){const r=old.apply(this,a);top();return r}}
 const story=hmFriendStoryRender;hmFriendStoryRender=function(...a){const r=story.apply(this,a);if(app.querySelector('.outing924'))top();return r};
 const visit=hmGuestVisit;hmGuestVisit=function(...a){const r=visit.apply(this,a);if(r===true)top();return r};
 const page=hmPage;hmPage=function(title,...a){const r=page.call(this,title,...a);if(['おへやに よぼう','おへやの コレクション','おきにいりの おへや'].includes(title))top();return r};
})();
