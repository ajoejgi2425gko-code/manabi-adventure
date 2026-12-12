(()=>{
const frame=(body,label)=>`<svg role="img" aria-label="${label}" viewBox="0 0 320 210" style="display:block;width:min(100%,340px);height:auto;margin:8px auto;background:#fffafc;border-radius:12px;font:14px sans-serif;color:#49345e">${body}</svg>`;
const label=(x,y,t)=>`<text x="${x}" y="${y}" fill="#49345e" text-anchor="middle">${t}</text>`;
const prev=question;
question=k=>{
 const q=prev(k);let a,b,c,d,m;
 if(k==='circle3986'&&(m=q.t.match(/半径(\d+)cm/))){a=+m[1];q.v=frame(`<circle cx="160" cy="100" r="76" fill="#e9dcf7" stroke="#7953a1" stroke-width="2"/><path d="M84 100H236" stroke="#7953a1" stroke-dasharray="5 4"/><path d="M160 100H236" stroke="#7953a1" stroke-width="4"/><circle cx="160" cy="100" r="4" fill="#7953a1"/>${label(198,89,a+'cm')}`,`半径${a}cmの円`);}
 if(k==='areaL986'&&(m=q.t.match(/たて(\d+)cm、横(\d+)cm.*たて(\d+)cm、横(\d+)cm/))){[a,b,c,d]=m.slice(1).map(Number);const u=Math.min(230/b,145/a),x=45,y=25,w=b*u,h=a*u,cut=d*u,depth=c*u;q.v=frame(`<path d="M${x+cut} ${y}H${x+w}V${y+h}H${x}V${y+depth}H${x+cut}Z" fill="#e9dcf7" stroke="#7953a1" stroke-width="2"/><rect x="${x}" y="${y}" width="${cut}" height="${depth}" fill="none" stroke="#aa86b6" stroke-dasharray="4 3"/>${label(x+w/2,y+h+20,b+'cm')}${label(x+w+23,y+h/2,a+'cm')}${label(x+cut/2,y-6,d+'cm')}${label(x-22,y+depth/2,c+'cm')}`,`長方形 ${a}×${b}cm、角の${c}×${d}cmを除く`);}
 if(k==='rhombus986'&&(m=q.t.match(/対角線が(\d+)cmと(\d+)cm/))){[a,b]=m.slice(1).map(Number);const u=Math.min(220/a,145/b),w=a*u/2,h=b*u/2;q.v=frame(`<path d="M160 ${100-h}L${160+w} 100 160 ${100+h} ${160-w} 100Z" fill="#e9dcf7" stroke="#7953a1" stroke-width="2"/><path d="M${160-w} 100H${160+w}M160 ${100-h}V${100+h}" stroke="#7953a1" stroke-dasharray="4 3"/>${label(160,88,a+'cm')}${label(190,120,b+'cm')}`,`対角線${a}cmと${b}cmのひし形`);}
 return q;
};
const old=question;const key='parallel992';units[key]=['📐','平行な直線を見つけよう'];grades45[4].push(key);
question=k=>{if(k!==key)return old(k);const names=['A','B','C'],correct=r(0,2);const q=make('平行な2本の直線はどれ？ 図をタッチして選ぼう。',names[correct],names.filter((_,i)=>i!==correct),'','どこまでのばしても交わらない2本の直線を見つけよう。');q.v=`<div class="hmShape992" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px">${names.map((n,i)=>`<button type="button" aria-label="図${n}" style="min-width:0;min-height:80px;padding:4px;background:#fffafc;color:#49345e;border:1px solid #b79aca;border-radius:10px" onclick="document.getElementById('choice${q.opts.indexOf(n)}').click()"><svg viewBox="0 0 90 78" width="100%" aria-hidden="true"><path d="${i===correct?'M12 20L78 20M12 52L78 52':i===(correct+1)%3?'M12 14L78 58M12 58L78 14':'M12 16L78 16M12 56L78 35'}" stroke="#7953a1" stroke-width="4" fill="none"/></svg>${n}</button>`).join('')}</div>`;return q};
})();
