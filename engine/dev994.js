(()=>{
const rows=[[4,'drawAngle994','指定の角度を作ろう'],[6,'prism994','角柱の体積を図で考えよう']];for(const [g,k,n] of rows){units[k]=['📐',n];grades45[g].push(k)}
const old=question;question=k=>{if(k==='drawAngle994'){
 const target=r(2,16)*10;const q=make(`角を${target}度にしよう。目盛りを動かして、できたら決定！`,target,[target-10,target+10],'','右の水平な辺が0度。目盛りを動かすと角が広がるよ。');
 const ticks=Array.from({length:37},(_,i)=>{let a=i*Math.PI/36,x=160+120*Math.cos(a),y=145-120*Math.sin(a),len=i%2?115:110,u=160+len*Math.cos(a),v=145-len*Math.sin(a);return `<path d="M${x} ${y}L${u} ${v}" stroke="#795e8d"/>`+(i%6===0?`<text x="${160+98*Math.cos(a)}" y="${149-98*Math.sin(a)}" text-anchor="middle" font-size="10" fill="#49345e" stroke="#f5eafa" stroke-width="3" paint-order="stroke">${i*5}</text>`:'')}).join('');
 q.v=`<div class="hmDraw994" data-target="${target}" style="max-width:360px;margin:auto;color:#49345e;background:#fffafc;padding:8px;border-radius:12px"><svg viewBox="0 0 320 160" width="100%" aria-label="角度を作る分度器"><path d="M40 145A120 120 0 0 1 280 145Z" fill="#f5eafa" stroke="#795e8d"/><path d="M280 145H160L244.85 60.15" class="hmArm994" fill="none" stroke="#a73c78" stroke-width="4"/>${ticks}<circle cx="160" cy="145" r="4" fill="#49345e"/></svg><p style="margin:4px 0">右の 0°から、ひと目盛り 5°ずつ 動かせるよ。</p><label style="display:block">角度 <output class="hmValue994">45</output>° <input aria-label="角度を動かす" type="range" min="0" max="180" step="5" value="45" style="width:100%;min-height:44px" oninput="HMDraw994.update(this)"></label><button type="button" style="min-height:44px" onclick="HMDraw994.submit(this)">この角度で決定</button><p role="status" class="hmFeedback994" style="margin:4px 0"></p></div>`;return q;
 }if(k==='prism994'){const a=r(2,8),b=r(2,9),h=r(2,9),base=a*b;const q=make(`底面がたて${a}cm、横${b}cm、高さ${h}cmの直方体の体積は何cm³？`,base*h,[base,base*h+h],'','底面積はたて×横。底面積に高さをかけよう。');q.v=`<svg class="hmPrism994" data-a="${a}" data-b="${b}" data-h="${h}" viewBox="0 0 320 210" role="img" aria-label="直方体の底面と高さ" style="display:block;width:min(100%,340px);margin:auto;background:#fffafc;border-radius:12px"><path d="M70 65H205L250 32H115Z" fill="#eedcf4" stroke="#7953a1"/><path d="M70 65H205V164H70Z" fill="#f5eafa" stroke="#7953a1"/><path d="M205 65L250 32V131L205 164Z" fill="#d7c1e8" stroke="#7953a1"/><path d="M70 164H205L250 131H115Z" fill="#edaccf" fill-opacity=".75" stroke="#a73c78" stroke-dasharray="4 3"/><g fill="#49345e" font-size="13" text-anchor="middle"><text x="138" y="184">横 ${b}cm</text><text x="255" y="153">たて ${a}cm</text><text x="40" y="115">${h}cm</text><text x="160" y="201">色の部分が底面</text></g></svg>`;return q;}return old(k)};
// dev1234: the generated target must be set on the dial, not selected from ordinary answers.
const render994=renderQ;renderQ=function(...a){const ret=render994.apply(this,a);if(session?.k==='drawAngle994'&&app.querySelector('.hmDraw994')){const choices=app.querySelector('.choices');if(choices){choices.hidden=true;choices.style.display='none';choices.setAttribute('aria-hidden','true')}}return ret};
function liveDraw1234(el){
 const box=el?.closest('.hmDraw994'),z=session;
 return box&&box.isConnected&&app.contains(box)&&z?.k==='drawAngle994'&&!z.locked&&Number(box.dataset.target)===z.q.c?box:null;
}
window.HMDraw994={
 update(el){const box=liveDraw1234(el);if(!box)return;const n=Number(el.value);if(!Number.isFinite(n)||n<0||n>180)return;const a=n*Math.PI/180;box.querySelector('.hmArm994').setAttribute('d',`M280 145H160L${160+120*Math.cos(a)} ${145-120*Math.sin(a)}`);box.querySelector('.hmValue994').textContent=el.value;box.querySelector('.hmFeedback994').textContent=''},
 submit(el){const box=liveDraw1234(el);if(!box)return;const z=session,input=box.querySelector('input'),n=Number(input.value),q=z.q;
 if(n!==q.c){z.miss=true;box.querySelector('.hmFeedback994').textContent='いまは '+n+'°。'+(n<q.c?'もっと 広げよう。':'もう少し せばめよう。');return}
 const b=document.getElementById('choice'+q.opts.indexOf(q.c));if(!b||!app.contains(b)||b.disabled)return;b.click();
 if(session===z&&z.locked){input.disabled=true;el.disabled=true;box.querySelector('.hmFeedback994').textContent='できたね！'}
 }
};
})();
