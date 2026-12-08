/* dev855: visible weight comparison and readable animal counters. Keep question and save IDs. */
(()=>{
 const NS='http://www.w3.org/2000/svg';
 const el=(tag,attrs={},text)=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!==undefined)e.textContent=text;return e};
 const old=weighRender111;
 weighRender111=function(...args){
  const result=old.apply(this,args),stage=app.querySelector('.hands-weigh111763'),q=weighTasks111[weigh111.i];
  if(!stage||!q)return result;
  const svg=stage.querySelector('svg:has([data-weight840])');if(!svg)return result;
  const current=weigh111.n,target=q[0],sign=Math.sign(current-target);
  // Equal-arm schematic: the heavier pan is lower. Original illustration remains a small reference.
  const art=svg.querySelector('image');if(art){art.setAttribute('x',3);art.setAttribute('y',2);art.setAttribute('width',26);art.setAttribute('height',26)}
  const caption=[...svg.querySelectorAll('text')].find(t=>t.textContent.includes('てんびん'));if(caption)caption.remove();
  const g=el('g',{'data-balance855':sign,'aria-hidden':'true'}),left=58,right=140,center=99,base=55,dy=sign*12;
  g.append(el('path',{d:`M${center} 36V105 M${center-19} 108H${center+19}`,stroke:'#b58445','stroke-width':6,'stroke-linecap':'round',fill:'none'}));
  g.append(el('path',{d:`M${left} ${base+dy}L${right} ${base-dy}`,stroke:'#b58445','stroke-width':5,'stroke-linecap':'round'}));
  g.append(el('circle',{cx:center,cy:base,r:5,fill:'#d85399',stroke:'#9b5a43'}));
  for(const [x,y,c,label] of [[left,base+dy,'#eac57a','いま'],[right,base-dy,'#b9b1e9','もくひょう']]){
   g.append(el('path',{d:`M${x} ${y}L${x-18} ${y+29}H${x+18}Z`,fill:'none',stroke:'#b58445','stroke-width':1.5}));
   const val=x===left?current:target;const h=val===0?0:Math.max(3,val/1500*12);
   if(h)g.append(el('rect',{x:x-12,y:y+29-h,width:24,height:h,rx:2,fill:c}));
   g.append(el('path',{d:`M${x-20} ${y+29}Q${x} ${y+45} ${x+20} ${y+29}Z`,fill:'#fff0c7',stroke:'#b58445','stroke-width':1.5}));
   g.append(el('text',{x,y:16,'text-anchor':'middle','font-size':10,fill:'#643655'},label));
   g.append(el('text',{x,y:29,'text-anchor':'middle','font-size':12,'font-weight':700,fill:'#643655'},`${val}g`));
  }
  svg.append(g);svg.setAttribute('aria-label',`いま ${current}グラム、もくひょう ${target}グラム。${sign===0?'つりあっている':sign<0?'いまのほうが軽い':'いまのほうが重い'}。目盛りは50グラム。`);
  const status=document.createElement('p');status.className='balanceStatus855';status.setAttribute('role','status');status.textContent=sign===0?'ぴったり！ てんびんが つりあったよ。':sign<0?'いまの ほうが かるいよ。':'いまの ほうが おもいよ。';svg.after(status);
  return result;
 };
 const bus=busRender157;
 busRender157=function(...args){const result=bus.apply(this,args),holder=app.querySelector('.busArt853');if(!holder)return result;
  // The count in the window is tiny on mobile. Repeat the same ten-seat model as a readable counting strip.
  const seats=[...holder.querySelectorAll('.busSeats853>span')];if(seats.length!==10)return result;
  const strip=document.createElement('div');strip.className='busCount855';strip.setAttribute('role','img');strip.setAttribute('aria-label',holder.querySelector('.busSeats853').getAttribute('aria-label')||'10せき');
  for(const seat of seats){const filled=seat.classList.contains('occupied853'),cell=document.createElement('span');cell.className=filled?'filled855':'';cell.setAttribute('aria-hidden','true');if(filled){const im=document.createElement('img');im.alt='';im.addEventListener('error',()=>{cell.textContent='🐰'},{once:true});im.src='assets/study694-rabbit.webp';cell.append(im)}else cell.textContent='・';strip.append(cell)}
  holder.after(strip);return result;
 };
})();
