const assert=require('assert');const document={createElementNS(ns,tag){return {tag,attrs:{},children:[],style:{},setAttribute(k,v){this.attrs[k]=v},appendChild(n){this.children.push(n)}}}};
function visual1031(k){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 240 120');svg.setAttribute('role','img');svg.style.cssText='display:block;width:100%;max-width:300px;margin:8px auto;background:#fff;border-radius:12px';
 const draw=(tag,attrs,text)=>{const n=document.createElementNS(ns,tag);for(const a in attrs)n.setAttribute(a,attrs[a]);if(text)n.textContent=text;svg.appendChild(n)};
 const line=(x1,y1,x2,y2)=>draw('line',{x1,y1,x2,y2,stroke:'#674879','stroke-width':3});const label=(x,y,text)=>draw('text',{x,y,'text-anchor':'middle',fill:'#50365e','font-size':12},text);
 if(k==='clock46'){svg.setAttribute('aria-label','9時から10時へ、1時間');for(const [cx,h] of [[60,9],[180,10]]){draw('circle',{cx,cy:55,r:42,fill:'#fff4dc',stroke:'#674879'});for(let i=1;i<=12;i++){const a=i*Math.PI/6;label(cx+32*Math.sin(a),59-32*Math.cos(a),String(i))}line(cx,55,cx,29);line(cx,55,cx+20*Math.sin(h*Math.PI/6),55-20*Math.cos(h*Math.PI/6));label(cx,112,h+'時')}}
 else if(k==='shape'){svg.setAttribute('aria-label','丸、三角、四角');draw('circle',{cx:40,cy:50,r:25,fill:'#f5c9df'});draw('polygon',{points:'120,22 90,78 150,78',fill:'#b9dcef'});draw('rect',{x:175,y:25,width:50,height:50,fill:'#d9c5f1'});label(40,105,'かど 0');label(120,105,'かど 3');label(200,105,'かど 4')}
 else if(k==='bar990'){svg.setAttribute('aria-label','1目盛り2人、棒は3目盛りで6人');for(let i=0;i<=3;i++){label(30,100-i*25,String(i*2));line(45,96-i*25,205,96-i*25)}draw('rect',{x:90,y:21,width:55,height:75,fill:'#b9dcef',stroke:'#674879'});label(118,113,'6人')}
 else if(k==='line990'){svg.setAttribute('aria-label','10度から14度へ上昇');line(35,95,210,95);line(35,95,35,15);line(65,80,180,30);label(65,105,'10度');label(180,20,'14度')}
 else if(k==='parallel992'){svg.setAttribute('aria-label','長方形の向かい合う辺が平行');draw('rect',{x:45,y:25,width:150,height:65,fill:'#fff4dc',stroke:'#674879','stroke-width':3});for(const y of [25,90])draw('line',{x1:45,y1:y,x2:195,y2:y,stroke:'#a43d78','stroke-width':5});label(120,110,'平行な辺')}
 else if(['book1','book3','book4','book6','book10','book11','book13'].includes(k)){
 const groups={book1:[3,2,'りんご','みかん'],book3:[2,3,'2こ','3こ'],book4:[3,2,'のこり','とる'],book6:[3,2,'赤','青'],book10:[5,3,'5こ','3こ'],book11:[8,5,'8こ','5こ'],book13:[10,3,'10こ','3こ']};
 const [a,b,la,lb]=groups[k];svg.setAttribute('aria-label',la+' と '+lb);
 for(const [n,y,c,l] of [[a,30,'#d67ca8',la],[b,77,'#72b3d3',lb]]){label(30,y+4,l);for(let i=0;i<n;i++)draw('circle',{cx:65+i*16,cy:y,r:6,fill:c,stroke:'#674879'})}
 if(k==='book4')for(let i=0;i<b;i++){line(59+i*16,71,71+i*16,83);line(71+i*16,71,59+i*16,83)}
 if(k==='book13'){svg.setAttribute('aria-label','13は10と3。10から8をとる');for(let i=0;i<8;i++)line(59+i*16,24,71+i*16,36)}
 }
 else if(k==='book5'){svg.setAttribute('aria-label','同じ始点から5cmと3cmを比較');line(35,15,35,100);for(const [n,y,c] of [[5,30,'#d67ca8'],[3,75,'#72b3d3']]){draw('rect',{x:35,y,width:n*30,height:16,fill:c});label(35+n*15,y+30,n+'cm')}}
 else if(k==='book7'||k==='book14'){const tens=k==='book7'?1:3,ones=k==='book7'?3:4;svg.setAttribute('aria-label',tens+'個の10と'+ones+'個の1');for(let j=0;j<tens;j++){draw('rect',{x:20+j*35,y:15,width:24,height:85,rx:4,fill:'#d9c5f1',stroke:'#674879'});for(let i=0;i<10;i++)draw('circle',{cx:32+j*35,cy:20+i*8,r:2.5,fill:'#674879'})}for(let i=0;i<ones;i++)draw('circle',{cx:150+i*19,cy:58,r:7,fill:'#d67ca8'});label(120,114,(tens*10+ones)+' = '+tens*10+' + '+ones)}
 else if(k==='book15'){svg.setAttribute('aria-label','同じ大きさの4ますと6ます');for(const [n,x] of [[4,25],[6,135]]){for(let i=0;i<n;i++)draw('rect',{x:x+(i%3)*25,y:20+Math.floor(i/3)*25,width:25,height:25,fill:'#d9c5f1',stroke:'#674879'});label(x+35,100,n+'ます')}}
 else return null;return svg;
}

for(const k of ['book1','book3','book4','book5','book6','book7','book10','book11','book13','book14','book15']){const v=visual1031(k);assert(v.attrs['aria-label']);assert(v.children.length>2)}assert.equal(visual1031('unknown'),null);assert.equal(visual1031('book7').children.at(-1).textContent,'13 = 10 + 3');assert.equal(visual1031('book14').children.at(-1).textContent,'34 = 30 + 4');console.log('11 diagrams + fallback + 2 place-value checks passed');