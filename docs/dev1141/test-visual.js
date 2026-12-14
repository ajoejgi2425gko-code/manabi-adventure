const assert=require('assert');const gen={book5:i=>({prompt:`はしを そろえた ${i+2}cm と ${i+4}cm。${i%2?"みじかい":"ながい"}のは 何cm？`,c:i+(i%2?2:4),opts:[i+(i%2?4:2),i+3]}),
book6:i=>({prompt:`赤 ${i+2}こ、青 ${i+3+i%4}こ。青は 赤より 何こ おおい？`,c:1+i%4}),
book15:i=>({prompt:`おなじ 大きさの ますが ${i+2}こ と ${i+5}こ。${i%2?"せまい":"ひろい"}ほうは 何ます？`,c:i+(i%2?2:5),opts:[i+(i%2?5:2),i+3]}),
};
function E(tag,cls,text){return {tag,text,children:[],style:{},dataset:{},setAttribute(){},append(...x){this.children.push(...x)}}}let count=0;for(const k of ['book5','book6','book15'])for(let i=0;i<10;i++){const qs=Array.from({length:10},(_,j)=>gen[k](j));const panel=E('div');
 if(k==='book5'||k==='book15'){
  const m=qs[i].prompt.match(k==='book5'?/(\d+)cm と (\d+)cm/:/ますが (\d+)こ と (\d+)こ/);
  if(m){const visual=E('div','assessmentVisual1028');visual.setAttribute('aria-hidden','true');visual.style.cssText='margin:8px auto;width:min(100%,280px);display:grid;gap:8px';for(const [j,v] of [Number(m[1]),Number(m[2])].entries()){
   const line=E('div');line.dataset.compare1075=String(j);line.style.cssText='display:flex;align-items:center;gap:3px;flex-wrap:nowrap';const label=E('span','',j?'B':'A');label.style.cssText='width:24px;flex:none;font-weight:bold';line.append(label);
   const strip=E('div');strip.style.cssText='display:grid;grid-template-columns:repeat('+Math.max(Number(m[1]),Number(m[2]))+',minmax(0,1fr));gap:2px;flex:1';
   for(let a=0;a<v;a++){const tile=E('span','');tile.dataset.tile1075='';tile.style.cssText='display:block;aspect-ratio:1;min-height:10px;border:1px solid #81669a;border-radius:2px;background:'+(j?'#b9d9f0':'#f3bcd1');strip.append(tile)}
   line.append(strip);visual.append(line)
  }panel.append(visual)}
 }
 if(k==='book6'){
 const m=qs[i].prompt.match(/赤 (\d+)こ、青 (\d+)こ/);if(m){const visual=E('div','assessmentVisual1028');visual.setAttribute('aria-hidden','true');visual.style.cssText='display:grid;gap:6px;margin:8px auto;max-width:320px';for(const [j,n] of [Number(m[1]),Number(m[2])].entries()){const line=E('div');line.style.cssText='display:grid;grid-template-columns:24px repeat('+Math.max(Number(m[1]),Number(m[2]))+',minmax(0,1fr));gap:2px;align-items:center';line.append(E('span','',j?'青':'赤'));for(let a=0;a<n;a++){const dot=E('span','','●');dot.style.cssText='text-align:center;font-size:clamp(9px,2.5vw,16px);color:'+(j?'#3578b8':'#b54d68')+';background:'+(j&&a>=Number(m[1])?'#f0d394':'transparent');line.append(dot)}visual.append(line)}panel.append(visual)}
 }

const rows=panel.children[0].children;assert.equal(rows.length,2);const nums=qs[i].prompt.match(/\d+/g).map(Number);if(k==='book6'){assert.equal(rows[0].children.length-1,nums[0]);assert.equal(rows[1].children.length-1,nums[1]);assert.equal(qs[i].c,nums[1]-nums[0]);assert.equal(rows[1].children.filter(x=>x.style.cssText?.includes('#f0d394')).length,qs[i].c)}else{for(let j=0;j<2;j++){const strip=rows[j].children[1];assert.equal(strip.children.length,nums[j]);assert(strip.style.cssText.includes('repeat('+Math.max(...nums)+','))}}count++}console.log(count+' PASS');