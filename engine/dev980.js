/* dev980: extend existing grade practice; no new reward system. */
(()=>{
 const entries={
 '3':[
 ['subdec980','小数のひき算',()=>{let a=r(12,99),b=r(1,a-1);return num(`${a/10} − ${b/10} = ?`,(a-b)/10,'小数点をそろえて ひこう。',.1)}],
 ['mul3digit980','3けた×1けた',()=>{let a=r(100,999),b=r(2,9);return num(`${a} × ${b} = ?`,a*b,'一の位から 順に かけよう。')}],
 ['length980','長さ km・m',()=>{let a=r(1,9),b=r(1,999);return num(`${a}km ${b}m は 何m？`,a*1000+b,'1km = 1000m')}],
 ['time980','時刻と時間',()=>{let a=r(1,4),b=r(1,59);return num(`${a}時間 ${b}分は 何分？`,a*60+b,'1時間は60分。')}],
 ['table980','表の数を読み取る',()=>{let a=r(2,9),b=r(2,9);return num(`赤 ${a}人、青 ${b}人。合わせて何人？`,a+b,'2つの数を たそう。')}],
 ['big3digit980','万までの位',()=>{let a=r(1,9),b=r(0,9);return num(`10000が${a}こ、1000が${b}こ。いくつ？`,a*10000+b*1000,'位ごとに 数を合わせよう。',1000)}]],
 '4':[
 ['adddec980','小数のたし算・百分の一',()=>{let a=r(11,99),b=r(11,99);return num(`${a/100} ＋ ${b/100} = ?`,(a+b)/100,'小数点をそろえよう。',.01)}],
 ['frac4sub980','分数のひき算',()=>{let d=r(3,9),a=r(2,d),b=r(1,a-1);let c=fraction46(a-b,d);return make(`${a}/${d} − ${b}/${d} = ?`,c,fractionChoices(c,[0,a-b-1,a-b-2,a-b+1,a-b+2,a,b+a].filter(n=>n>=0).map(n=>fraction46(n,d))),'','分母はそのまま、分子をひこう。')}],
 ['round980','がい数・四捨五入',()=>{let a=r(101,9999);return num(`${a}を百の位までの がい数にすると？`,Math.round(a/100)*100,'十の位が5以上なら切り上げる。',100)}],
 ['areaunit980','面積の単位',()=>{let a=r(1,9);return num(`${a}m² は 何cm²？`,a*10000,'1m = 100cm。100×100 = 10000。',10000)}],
 ['angletri980','三角形の角（直角三角形）',()=>{let a=r(15,75);return num(`直角三角形の 1つの鋭角は${a}°。もう1つは？`,90-a,'2つの鋭角を合わせると90°。')}]],
 '5':[
 ['decdiv980','小数÷小数',()=>{let a=r(2,9),b=r(2,9);return num(`${a*b/10} ÷ ${b/10} = ?`,a,'わる数と わられる数を10倍しよう。')}],
 ['frac5sub980','異分母の分数のひき算',()=>{let a=r(2,5);let c=fraction46(1,a*2);return make(`1/${a} − 1/${a*2} = ?`,c,fractionChoices(c,['0',fraction46(1,a),fraction46(1,a*4),fraction46(3,a*2)]),'','分母をそろえて ひこう。')}],
 ['multiple980','公倍数・最小公倍数',()=>{let a=r(2,9),b=r(2,9);return num(`${a}と${b}の 最小公倍数は？`,a*b/gcd46(a,b),'両方の倍数のうち 一番小さい数。')}],
 ['divisor980','公約数・最大公約数',()=>{let a=r(2,9),b=r(2,9);return num(`${a*2}と${b*2}の 最大公約数は？`,gcd46(a*2,b*2),'両方をわり切れる 一番大きい数。')}],
 ['para980','平行四辺形の面積',()=>{let a=r(2,12),b=r(2,12);return num(`底辺${a}cm、高さ${b}cmの平行四辺形の面積は何cm²？`,a*b,'底辺×高さ。')}],
 ['trap980','台形の面積',()=>{let a=r(2,8),b=r(2,8),h=r(2,8)*2;return num(`上底${a}cm、下底${b}cm、高さ${h}cmの台形の面積は？`,(a+b)*h/2,'（上底＋下底）×高さ÷2。')}]],
 '6':[
 ['inverse980','反比例',()=>{let a=r(2,9),b=r(2,9);return num(`x×y=${a*b}。x=${a}のとき yは？`,b,'積が一定になるよ。')}],
 ['ratio6part980','比と割合',()=>{let a=r(2,5),b=r(2,5),n=r(2,9);return num(`${(a+b)*n}こを ${a}:${b} に分ける。前の人は何こ？`,a*n,'全体を比の合計でわろう。')}],
 ['scale980','拡大図と縮図',()=>{let a=r(2,15),b=r(2,5);return num(`${a}cmの辺を${b}倍に拡大すると何cm？`,a*b,'対応する辺の長さを同じ倍率にする。')}],
 ['mean6data980','データの代表値・中央値',()=>{let a=r(2,9),b=a+r(1,4),c=b+r(1,4);return num(`${c}、${a}、${b}の中央値は？`,b,'小さい順に並べた真ん中の値。')}],
 ['order6data980','場合の数',()=>{let a=r(2,5),b=r(2,5);return num(`上着${a}種類、スカート${b}種類。組み合わせは何通り？`,a*b,'1つの上着ごとにスカートを組み合わせよう。')}]]};
 // dev1232: vary the numeric rank of the correct option, not only its button position.
 function rankedChoices(c,pool,value=Number){
  const v=value(c),distinct=[...new Set(pool)].filter(x=>value(x)!==v);
  const lower=distinct.filter(x=>value(x)<v),upper=distinct.filter(x=>value(x)>v);
  const ranks=[0,1,2].filter(n=>lower.length>=n&&upper.length>=2-n);
  const n=ranks[Math.floor(Math.random()*ranks.length)];
  return [...shuffle(lower).slice(0,n),...shuffle(upper).slice(0,2-n)];
 }
 function numericChoices(c,step=1,min=0,max=Infinity){
  const round=x=>Number(x.toFixed(2)),v=round(c);
  const pool=[-2,-1,1,2].map(i=>round(v+i*step)).filter(x=>x>=min&&x<=max&&x!==v);
  return rankedChoices(v,pool);
 }
 function fractionChoices(c,pool){return rankedChoices(c,pool,x=>{const [a,b='1']=String(x).split('/');return Number(a)/Number(b)})}
 function num(t,c,h,step=1){const v=Number(c.toFixed(2));return make(t,v,numericChoices(v,step),'',h)}
 const map={};for(const [g,rows] of Object.entries(entries))for(const [k,n,f] of rows){units[k]=['📚',n];grades45[g].push(k);map[k]=f}
 // dev1233: repair rank bias and lost/duplicate options in existing numeric practice.
 const legacySteps1233={
  add43:1,sub43:1,carry43:1,borrow43:1,
  mul44:1,word44:1,add344:1,sub344:1,length44:1,time44:1,volume44:10,
  div45:1,area45:1,angle45:1,avg45:1,volume45:1,circle45:3.14,
  place46:1,mul46:1,dec46:.1,weight46:100,div46:1,decmul46:.1,decdiv46:.1,big46:1,perim46:1,percent46:10,tri46:.5,unit46:10,decprod46:.01,prop46:1,speed46:10,cyl46:3.14,
  num79:10,half79:1,table79:1,elapsed93:5,
  book1:1,book2:1,book3:1,book4:1,book7:1,book9:1,book11:1,book13:1,book14:1,book17:1
 };
 const legacyMax1233={add43:99,sub43:99,carry43:99,borrow43:99,add344:999,sub344:999,angle45:90,percent46:100,book1:10,book2:5,book3:10,book4:10,book7:40,book9:22,book11:18,book13:9,book14:120,book17:15};
 const smallDecimal1233=new Set(['dec46','decmul46','decdiv46','decprod46']);
 function improveLegacy1233(k,q){
  if(!Object.prototype.hasOwnProperty.call(legacySteps1233,k)||!q||q.game||q.gamePractice||!Array.isArray(q.opts)||typeof q.c!=='number'||!Number.isFinite(q.c)||q.c<0)return q;
  // Preserve any direct-choice HTML callbacks (special activities own their options).
  if(typeof q.v==='string'&&/\bonclick\s*=|\bdata-choice\s*=/i.test(q.v))return q;
  const step=k==='volume44'&&q.t.includes('何mL')?100:legacySteps1233[k],max=legacyMax1233[k]??Infinity,min=k==='book2'?1:0;
  const round=x=>Number(x.toFixed(2));
  // Retain misconception-based choices where suitable, but old decimal +1/+10 distractors are too coarse.
  const original=smallDecimal1233.has(k)?[]:q.opts.filter(x=>typeof x==='number'&&Number.isFinite(x));
  const pool=[...original,...[-2,-1,1,2].map(i=>round(q.c+i*step))].filter(x=>x>=min&&x<=max&&x!==q.c);
  const unique=[...new Set(pool)];
  if(unique.length<2)return q;
  const opts=rankedChoices(q.c,unique);
  return {...q,opts:shuffle([q.c,...opts])};
 }
 // dev1234: structured answer formats (fraction, simplest ratio, clock, remainder).
 const structuredKeys1234=['frac45','fracsub46','unlike46','fm46','fd46','ratio45','clock46','rem46'];
 function improveStructured1234(k,q){
  if(!structuredKeys1234.includes(k)||!q||q.game||q.gamePractice||!Array.isArray(q.opts)||typeof q.c!=='string')return q;
  if(typeof q.v==='string'&&/\bonclick\s*=|\bdata-choice\s*=/i.test(q.v))return q;
  let pool=[],score;
  if(k==='clock46'){
   score=x=>{const m=String(x).match(/^(\d+)時(\d+)分$/);return m&&+m[2]<60?+m[1]*60+ +m[2]:NaN};
   const n=score(q.c);if(!Number.isFinite(n))return q;
   pool=[...q.opts,...[-20,-10,10,20].map(d=>n+d).filter(v=>v>=0&&v<1440).map(v=>`${Math.floor(v/60)}時${v%60}分`)];
  }else if(k==='rem46'){
   const divisor=Number(q.t.match(/÷\s*(\d+)/)?.[1]);if(!Number.isInteger(divisor)||divisor<2)return q;
   const parse=x=>String(x).match(/^(\d+)\s*あまり\s*(\d+)$/);
   score=x=>{const m=parse(x);return m&&+m[2]<divisor?+m[1]*divisor+ +m[2]:NaN};
   const m=parse(q.c);if(!m||!Number.isFinite(score(q.c)))return q;
   const [a,b]=m.slice(1).map(Number),fmt=(x,y)=>`${x} あまり ${y}`;
   pool=[...q.opts,...[-2,-1,1,2].filter(d=>a+d>=0).map(d=>fmt(a+d,b)),...[-1,1].filter(d=>b+d>=0&&b+d<divisor).map(d=>fmt(a,b+d))];
  }else if(k==='ratio45'){
   const parse=x=>String(x).match(/^(\d+)：([1-9]\d*)$/);
   score=x=>{const m=parse(x);return m&&+m[1]>0?+m[1]/+m[2]:NaN};
   const m=parse(q.c);if(!m||!Number.isFinite(score(q.c)))return q;
   const [a,b]=m.slice(1).map(Number),normalize=(x,y)=>{const g=gcd46(x,y);return `${x/g}：${y/g}`};
   pool=[...q.opts.filter(x=>parse(x)).map(x=>normalize(...parse(x).slice(1).map(Number))),...[1,2,-1,-2].filter(d=>b+d>0).map(d=>normalize(a,b+d)),...[1,2,-1,-2].filter(d=>a+d>0).map(d=>normalize(a+d,b))];
  }else{
   const parse=x=>String(x).match(/^(\d+)(?:\/([1-9]\d*))?$/);
   score=x=>{const m=parse(x);return m?+m[1]/Number(m[2]||1):NaN};
   const m=parse(q.c);if(!m)return q;
   const a=+m[1],b=Number(m[2]||1),fmt=(n,d)=>k==='frac45'?`${n}/${d}`:fraction46(n,d);
   pool=[...q.opts,...[-2,-1,1,2].filter(d=>a+d>=0).map(d=>fmt(a+d,b)),fmt(a,b+1),fmt(a,b+2)];
  }
  // Deduplicate by mathematical meaning, not merely display text.
  const v=score(q.c),seen=new Set([v]),unique=[];
  for(const x of pool){const n=score(x);if(!Number.isFinite(n)||seen.has(n))continue;seen.add(n);unique.push(x)}
  if(unique.length<2)return q;
  return {...q,opts:shuffle([q.c,...rankedChoices(q.c,unique,score)])};
 }
 function practiceGuide1402(k,q){
  if(!q||!['clock46','weight46','length980','areaunit980'].includes(k))return q;
  const [a,b]=q.t.match(/\d+/g)?.map(Number)||[];
  let detail;
  if(k==='clock46'&&/^\d+時\d+分の20分後は？$/.test(q.t)){
   detail=b+20<60?b+' ＋ 20 で、分の ところを もとめよう。':
    (a+1)+'時まで '+(60-b)+'分。'+(b===40?'ちょうど 20分で、分の ところは 0だよ。':'のこりの '+(b+20-60)+'分だけ すすもう。');
  }
  if(k==='weight46'&&/^\d+kg \d+g は何g？$/.test(q.t))detail='kgを gに なおそう。'+a+' × 1000 に '+b+' を たそう。';
  if(k==='length980')detail='kmを mに なおそう。'+a+' × 1000 に '+b+' を たそう。';
  if(k==='areaunit980')detail='1m²は 100cm × 100cm で 10000cm²。'+a+' × 10000 を 計算しよう。';
  return detail?{...q,detail}:q;
 }
 const old=question;question=function(k){return practiceGuide1402(k,map[k]?map[k]():improveStructured1234(k,improveLegacy1233(k,old(k))))};
 // Existing costume-specific art: use a same-costume reaction when the exact hint/practice pose is absent.
 const portrait=learningPortrait292;learningPortrait292=function(i,mode){if([2,3,4].includes(i)){if(mode==='hint')mode='ready';if(mode==='practice')mode='success'}return portrait(i,mode)};
 window.HMDev980={numericChoices,rankedChoices,improveStructured1234,structuredKeys1234,improveLegacy1233,legacyKeys1233:Object.keys(legacySteps1233),entries:Object.fromEntries(Object.entries(entries).map(([g,a])=>[g,a.map(x=>x[0])]))};
})();
