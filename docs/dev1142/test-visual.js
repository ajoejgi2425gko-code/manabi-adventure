const assert=require('assert');const gen={book11:i=>({prompt:`${i%5+6}＋${Math.floor(i/5)+5} は？`,c:i%5+11+Math.floor(i/5)}),
book13:i=>({prompt:`${i%5+11}−${Math.floor(i/5)+8} は？`,c:i%5+3-Math.floor(i/5)}),
};
function E(tag,cls,text){return {tag,text,children:[],style:{},dataset:{},setAttribute(){},append(...x){this.children.push(...x)}}}let count=0;for(const k of ['book11','book13'])for(let i=0;i<10;i++){const qs=Array.from({length:10},(_,j)=>gen[k](j));const panel=E('div');
 if(['book3','book4','book7','book9','book11','book13','book17'].includes(k)){
 const nums=qs[i].prompt.match(/\d+/g).map(Number);
 const groups=k==='book3'||k==='book9'||k==='book11'?nums:k==='book4'||k==='book13'?[nums[0]]:k==='book17'?[nums[0],nums[1]]:[10,nums[0]-10];
 const visual=E('div','assessmentVisual1028');visual.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:8px auto;max-width:320px';visual.setAttribute('aria-hidden','true');
 for(const [j,n] of groups.entries()){const row=E('div');row.dataset.dots1078=String(j);row.style.cssText='display:grid;grid-template-columns:repeat(5,18px);gap:4px;padding:6px;border:1px solid #81669a;border-radius:8px';
 for(let a=0;a<n;a++){const removed=(k==='book4'||k==='book13')&&a>=n-nums[1]||k==='book17'&&(j===1?nums[0]+a:a)>=nums[0]+nums[1]-nums[2];const dot=E('span','',removed?'×':'●');dot.style.cssText='text-align:center;font-size:18px;color:'+(j?'#3578b8':'#b54d68');row.append(dot)}visual.append(row)}panel.append(visual);
 }

const rows=panel.children[0].children;const nums=qs[i].prompt.match(/\d+/g).map(Number);assert.equal(rows.length,k==='book11'?2:1);assert.equal(rows.flatMap(r=>r.children).filter(x=>x.text==='●').length,qs[i].c);assert.equal(rows.flatMap(r=>r.children).filter(x=>x.text==='×').length,k==='book13'?nums[1]:0);count++}console.log(count+' PASS');