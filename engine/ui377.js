// Tea preparation only offers outfits with matching seated artwork.
function teaSeatedOutfit1223(){return !s.hmCloset866?.active&&teaRibbon650()==='assets/dress644-5.webp'?'tea':'casual'}
function teaDress377(f){
 if(!teaGuests357().includes(f))return;
 const current=teaSeatedOutfit1223(),owned=HMDress644.read(s.hmDressOwned644).includes(5);
 const options=[['casual','ふだんぎ','ch-ribbon-casual-seat688.webp'],...(owned?[['tea','おちゃかい服','tea1004-ribbon-seat.webp']]:[])];
 hmPage('おちゃかいの したく',`<section class="preview346 teaPrep1223"><h3>${teaName357(f)}と おちゃかい</h3><p>すわって あそべる ふくを えらぼう！</p><div class="previewChoices346">${options.map(([id,name,art])=>`<button aria-pressed="${current===id}" onclick="teaWear377('${f}','${id}')"><img src="assets/${art}" alt=""><span>${name}</span><small>${current===id?'おちゃかいで きる':'きがえる'}</small></button>`).join('')}</div><p>ほかの ドレスは クローゼットで たのしめるよ。</p><button onclick="teaStart357('${f}')">おちゃかいを はじめる</button><button class="secondary" onclick="teaMenu357()">もどる</button></section>`);
}
function teaWear377(f,i){
 if(!teaGuests357().includes(f)||!app.querySelector('.teaPrep1223'))return;
 if(i!=='casual'&&i!=='tea')return;
 if(i==='tea'&&!HMDress644.read(s.hmDressOwned644).includes(5))return;
 if(!wardrobeCommit815(['outfit240','hmRoomCoord638','hmDressActive644','hmCloset866'],()=>{if(s.hmCloset866)s.hmCloset866={...s.hmCloset866,active:false};delete s.hmRoomCoord638;delete s.hmDressActive644;if(i==='tea')s.hmDressActive644=5;else s.outfit240=0}))return;
 teaDress377(f);
}
const teaMenuBase377=teaMenu357;teaMenu357=function(){teaMenuBase377();for(const b of app.querySelectorAll('.teaGuests357 button')){const a=b.getAttribute('onclick');if(a?.startsWith('teaStart357('))b.setAttribute('onclick',a.replace('teaStart357','teaDress377'))}};
