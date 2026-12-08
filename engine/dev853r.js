/* dev853r: reconstructed animal-bus illustration from the v851 original.
   Preserve all existing problem, movement, feedback, navigation and save logic. */
(()=>{
 const prev=busRender157;
 busRender157=function(...args){
  const result=prev.apply(this,args);
  const stage=app.querySelector('.hands-bus763');
  if(!stage||!bus157.tasks?.[bus157.i])return result;
  const card=[...stage.querySelectorAll('div')].find(e=>e.firstElementChild?.tagName==='P'&&e.firstElementChild.textContent.includes('バスの なか')&&e.children[1]?.children.length===10);
  if(!card)return result;
  const seats=card.children[1];
  const holder=document.createElement('div');holder.className='busArt853';
  const art=document.createElement('img');art.alt='';art.setAttribute('aria-hidden','true');art.className='busFrame853';
  const fallback=()=>{if(!holder.isConnected)return;holder.before(seats);holder.remove();seats.classList.remove('busSeats853')};
  art.addEventListener('error',fallback,{once:true});
  const q=bus157.tasks[bus157.i],count=q[0]+(bus157.step>=1?q[1]:0)+(bus157.step>=2?q[2]:0)+Math.sign(q[bus157.step+1]||0)*bus157.moved;
  seats.classList.add('busSeats853');seats.setAttribute('role','img');seats.setAttribute('aria-label',`${count}ひき、あき ${10-count}せき`);
  [...seats.children].forEach((e,i)=>{e.classList.toggle('occupied853',i<count);e.setAttribute('aria-hidden','true')});
  card.append(holder);holder.append(seats,art);art.src='assets/bus853-princess.webp';
  return result;
 };
})();
