// Original practice aligned to existing unit labels, not publisher-certified.
// dev1236: original geometry exercises, formed from two congruent triangles.
const shapePrompt1236='おなじ おおきさの さんかくを 2まい、てんせんで あわせると どんな かたち？';
const shapeRows1236=(()=>{
 const rows=[],center=(x,y)=>[100+x,80+y],rotate=([x,y],turn)=>turn?[-y,x]:[x,y];
 const add=(kind,poly,seam,a,b)=>rows.push({kind,poly,seam,a,b,id:'shape1236-'+rows.length});
 // Four orientations and both diagonals: all square sides remain equal.
 for(const [x,y] of [[60,0],[48,36],[42,42],[36,48]]){
  const q=[center((-x+y)/2,(-y-x)/2),center((x+y)/2,(y-x)/2),center((x-y)/2,(y+x)/2),center((-x-y)/2,(-y+x)/2)];
  add('ましかく',q,[q[0],q[2]],[q[0],q[1],q[2]],[q[0],q[2],q[3]]);
  add('ましかく',q,[q[1],q[3]],[q[0],q[1],q[3]],[q[1],q[2],q[3]]);
 }
 // Four rectangle proportions in both landscape and portrait orientations.
 for(const [w,h] of [[110,60],[125,55],[90,65],[100,45]])for(const turn of [false,true]){
  const q=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>center(...rotate(p,turn)));
  add('ながしかく',q,[q[0],q[2]],[q[0],q[1],q[2]],[q[0],q[2],q[3]]);
 }
 // Mirror congruent right triangles across their common leg.
 for(const [w,h] of [[55,70],[65,55],[35,95],[50,100]])for(const turn of [false,true]){
  const [a,b,c,m]=[[-w,h/2],[w,h/2],[0,-h/2],[0,h/2]].map(p=>center(...rotate(p,turn)));
  add('さんかく',[a,b,c],[c,m],[a,m,c],[m,b,c]);
 }
 return rows;
})();
function shapePractice1236(seen=[],last=null){
 const key=row=>practiceKey430({t:shapePrompt1236,c:row.kind,practiceVisual1235:row.id});
 const fresh=shapeRows1236.filter(row=>!seen.includes(key(row)));
 const pool=fresh.length?fresh:shapeRows1236.filter(row=>key(row)!==seen[seen.length-1]);
 // Prefer a different answer from the preceding question when unused variants permit.
 const varied=pool.filter(row=>row.kind!==last),row=pick(varied.length?varied:pool);
 const pts=p=>p.map(x=>x.join(',')).join(' '),[a,b]=row.seam;
 const desc=row.kind==='さんかく'?'そとの へんは 3ほん。':row.kind==='ましかく'?'そとの へんは 4ほんで おなじ ながさ。':'そとの へんは 4ほんで むかいあう へんが おなじ ながさ。';
 const svg='<svg viewBox="0 0 200 160" width="220" style="max-width:100%;height:auto" role="img" aria-label="さんかく 2まい。'+desc+'"><polygon points="'+pts(row.a)+'" fill="#c4a7e5"/><polygon points="'+pts(row.b)+'" fill="#f1b7cc"/><polygon points="'+pts(row.poly)+'" fill="none" stroke="#674879" stroke-width="2" stroke-linejoin="round"/><line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#674879" stroke-width="2" stroke-dasharray="5 4"/></svg>';
 const q=make(shapePrompt1236,row.kind,['ましかく','ながしかく','さんかく'],svg,'そとの へんの かずと ながさを みよう');
 return {...q,practiceVisual1235:row.id};
}
function clockPractice1236(k,q){
 const match=q.c.match(/^(\d+)じ(?: はん| (\d+)(?:ふん|ぷん))?$/);
 if(!match)return q;
 const hour=+match[1],minute=q.c.includes('はん')?30:Number(match[2]||0);
 const label=n=>{n=(n+720)%720;return clockLabel(Math.floor(n/60)||12,n%60)};
 const time=(hour%12)*60+minute;
 const hourError=pick([-60,60]),minuteError=k==='book8'?pick([-30,30]):pick([-10,-5,5,10]);
 return {...q,opts:shuffle([q.c,label(time+hourError),label(time+minuteError)])};
}

const curriculum369Base=question;
question=function(k){
 if(k==='book18'){
  const active=typeof session!=='undefined'&&session?.k===k&&session.locked&&session.i>0;
  return shapePractice1236(active?session.seen:[],active?session.q?.c:null);
 }
 if(k==='book10'||k==='book15'){
  // dev1235: keep all three meaningful relationships and retain the approved same-unit rendering path.
  const mode=r(0,2),a=r(2,8),b=mode===2?a:r(1,a-1),x=mode===1?b:a,y=mode===1?a:b,water=k==='book10',symbol=water?'🥛':'🟪';
  const q=make(water?'おなじ コップで はかりました。みずが おおいのは？':'おなじ おおきさの ますで くらべよう。ひろいのは？',relation26(x,y),['A','B','おなじ'],'A：'+symbol.repeat(x)+' ／ B：'+symbol.repeat(y),water?'コップの かずを くらべよう':'ますの かずを くらべよう');
  return {...q,practiceVisual1235:q.v};
 }
 if(k==='book17'){
  const a=r(2,8),b=r(1,a-1),add=pick([true,false]),c=add?a+b:a-b;
  return make(add?`あめが ${a}こ。 ${b}こ もらいました。ぜんぶで？`:`あめが ${a}こ。 ${b}こ あげました。のこりは？`,c,[c+1,c+2], '🍬'.repeat(a)+' '+(add?'＋':'−')+' '+'🍬'.repeat(b),add?'ふえたときは たしざん':'へったときは ひきざん');
 }
 const q=curriculum369Base(k);
 if(['book8','book16','clockread'].includes(k)&&typeof q.c==='string')return clockPractice1236(k,q);
 const max={book1:10,book3:10,book4:10,book7:40,book14:120}[k];
 if(max!==undefined){const candidates=[q.c,...q.opts.filter(x=>Number.isInteger(x)&&x>=0&&x<=max),q.c-1,q.c-2,q.c+1,q.c+2].filter(x=>Number.isInteger(x)&&x>=0&&x<=max);q.opts=shuffle([...new Set(candidates)].slice(0,3));}
 // A diagram with different quantities or positions is a different practice problem.
 if(['book2','book5','book6','book12'].includes(k)&&typeof q.v==='string')q.practiceVisual1235=q.v;
 return q;
};
