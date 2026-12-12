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
 ['frac4sub980','分数のひき算',()=>{let d=r(3,9),a=r(2,d),b=r(1,a-1);return make(`${a}/${d} − ${b}/${d} = ?`,fraction46(a-b,d),[fraction46(a,d),fraction46(b+a,d)],'','分母はそのまま、分子をひこう。')}],
 ['round980','がい数・四捨五入',()=>{let a=r(101,9999);return num(`${a}を百の位までの がい数にすると？`,Math.round(a/100)*100,'十の位が5以上なら切り上げる。',100)}],
 ['areaunit980','面積の単位',()=>{let a=r(1,9);return num(`${a}m² は 何cm²？`,a*10000,'1m = 100cm。100×100 = 10000。',10000)}],
 ['angletri980','三角形の角（直角三角形）',()=>{let a=r(15,75);return num(`直角三角形の 1つの鋭角は${a}°。もう1つは？`,90-a,'2つの鋭角を合わせると90°。')}]],
 '5':[
 ['decdiv980','小数÷小数',()=>{let a=r(2,9),b=r(2,9);return num(`${a*b/10} ÷ ${b/10} = ?`,a,'わる数と わられる数を10倍しよう。')}],
 ['frac5sub980','異分母の分数のひき算',()=>{let a=r(2,5);return make(`1/${a} − 1/${a*2} = ?`,fraction46(1,a*2),[fraction46(1,a),fraction46(3,a*2)],'','分母をそろえて ひこう。')}],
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
 function num(t,c,h,step=1){const round=x=>Number(x.toFixed(2));return make(t,round(c),[round(c+step),round(c+2*step)],'',h)}
 const map={};for(const [g,rows] of Object.entries(entries))for(const [k,n,f] of rows){units[k]=['📚',n];grades45[g].push(k);map[k]=f}
 const old=question;question=function(k){return map[k]?map[k]():old(k)};
 // Existing costume-specific art: use a same-costume reaction when the exact hint/practice pose is absent.
 const portrait=learningPortrait292;learningPortrait292=function(i,mode){if([2,3,4].includes(i)){if(mode==='hint')mode='ready';if(mode==='practice')mode='success'}return portrait(i,mode)};
 window.HMDev980={entries:Object.fromEntries(Object.entries(entries).map(([g,a])=>[g,a.map(x=>x[0])]))};
})();
