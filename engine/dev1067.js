/* dev1067: legacy Mity study and optional introduction navigation. */
(()=>{
 const shell=window.HMShell1047;
 const study=hmMityPractice330;
 hmMityPractice330=function(...a){const ret=study.apply(this,a);if(app.querySelector('.hmPanel .journey330'))shell('ミティと べんきょう','magic-library.webp',()=>hmMityLife(),'‹ ミティへ');return ret};
 const intro=hmIntro302;
 hmIntro302=function(...a){const ret=intro.apply(this,a);if(app.querySelector(':scope > .hmPanel'))shell('はじめての あそび方','ribbon-room.webp',()=>home(),'⌂ トップへ');return ret};
})();

function hmGuide1472(){
 hmPage('はじめての あそび方',hmScene('room',['mity'])+'<section class="guide1472"><p>ミティと あそんだり、ごはんを あげたり できるよ。</p><button onclick="hmMityLife()">ミティと いっしょに ›</button><button onclick="hmChapters()">ものがたりを よむ</button></section>');
 window.HMShell1047('はじめての あそび方','ribbon-room.webp',()=>home(),'⌂ トップへ');
}
