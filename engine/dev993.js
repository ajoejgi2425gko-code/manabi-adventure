(()=>{
const key='protractor993';units[key]=['📐','分度器で角度をはかろう'];grades45[4].push(key);
const point=(a,r)=>[160+r*Math.cos(a*Math.PI/180),145-r*Math.sin(a*Math.PI/180)];
const old=question;
question=k=>{if(k!==key)return old(k);
 const angle=r(1,17)*10, left=r(0,1)===1, bearing=left?180-angle:angle;
 const distract=[angle<=90?angle+10:angle-10,180-angle,angle<=90?angle+20:angle-20].filter(x=>x!==angle);
 const q=make('分度器の目盛りを読もう。色のついた角は何度？',angle,distract,'','色のついた水平な辺が0度になる目盛りを読もう。内側と外側の数字に注意。');
 let ticks='';for(let a=0;a<=180;a+=5){const [x,y]=point(a,120),[x2,y2]=point(a,a%10===0?110:115);ticks+=`<path d="M${x} ${y}L${x2} ${y2}" stroke="#795e8d"/>`;if(a%30===0){for(const [rr,n] of [[99,a],[83,180-a]]){const [tx,ty]=point(a,rr);ticks+=`<text x="${tx}" y="${ty+4}" text-anchor="middle" font-size="10" fill="#49345e" stroke="#fffafc" stroke-width="3" paint-order="stroke">${n}</text>`}}}
 const [x,y]=point(bearing,120),[sx,sy]=point(left?180:0,120),[ax,ay]=point(bearing,35),[bx,by]=point(left?180:0,35);
 q.v=`<div class="hmAngle993" style="max-width:360px;margin:auto"><svg viewBox="0 0 320 170" width="100%" role="img" aria-label="分度器。色のついた水平な辺と斜めの辺の角度を読む図" data-bearing="${bearing}" data-left="${left}"><path d="M40 145 A120 120 0 0 1 280 145Z" fill="#fffafc" stroke="#795e8d"/><path d="M160 145L${bx} ${by} A35 35 0 0 ${left?1:0} ${ax} ${ay}Z" fill="#f2c6dd"/><path d="M${sx} ${sy}L160 145L${x} ${y}" stroke="#a73c78" stroke-width="3" fill="none"/>${ticks}<circle cx="160" cy="145" r="3" fill="#49345e"/></svg><p style="font-size:.85em;margin:4px 0">水平な色つきの辺から、もう一方の辺までを読もう。</p></div>`;
 return q;};
})();
