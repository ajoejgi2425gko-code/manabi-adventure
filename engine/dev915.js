/* dev915: grown Mity portrait, derived from existing successful-care milestones. */
(()=>{
 const life=hmMityLife;
 hmMityLife=function(...args){
  const ret=life.apply(this,args),box=app.querySelector('.mityGrowth913');
  if(!box||HMMityGrowth913.stage(careRead512(s.care512))!==2)return ret;
  const figure=document.createElement('figure');figure.className='mityFairy915';
  const img=document.createElement('img');img.src='assets/mity913-fairy.webp';img.alt='成長した ミティの ようせい姿';img.width=1103;img.height=1426;
  const caption=document.createElement('figcaption');caption.textContent='おせわ ありがとう！ ようせいの すがたに なったよ。';
  figure.append(img,caption);box.prepend(figure);
  const note=box.querySelector('small');if(note)note.textContent='いままでの おせわが まほうの ちからに なったよ。';
  return ret;
 };
})();
