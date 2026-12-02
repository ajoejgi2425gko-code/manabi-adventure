/* Grade-specific ranges for existing units; no new unit or reward. */
const HMStudy693=(()=>{
 const groups={'2':['mul44','add344','sub344'],'3':['div45','mul46','frac45'],'4':['area45','angle45'],'5':['avg45','volume45'],'6':['ratio45','circle45']};
 function supported(g,k){return (groups[g]||[]).includes(k)}
 function problem(k,l,r){let a,b,op,c; l=[0,1,2].includes(l)?l:1;
 switch(k){
 case 'mul44':a=l===0?[2,5][r(0,1)]:l===1?r(2,9):r(6,9);b=l===2?r(6,9):r(1,9);op='×';c=a*b;break;
 case 'div45':a=l===0?[2,5][r(0,1)]:l===1?r(2,9):r(6,9);b=l===2?r(6,9):r(1,9);c=b; b=a;a=b*c;op='÷';break;
 case 'mul46':a=l===0?r(10,19):l===1?r(20,59):r(60,99);b=l===0?r(2,3):l===1?r(3,6):r(7,9);op='×';c=a*b;break;
 case 'add344':a=l===0?r(1,4)*100+r(1,4)*10+r(0,4):l===1?r(100,499):r(350,499);b=l===0?r(1,4)*100+r(1,4)*10+r(0,4):l===1?r(100,499):r(450,500);op='＋';c=a+b;break;
 case 'sub344':a=l===0?r(5,9)*100+r(5,9)*10+r(5,9):l===1?r(200,999):r(4,9)*100+r(0,4)*10+r(0,4);b=l===0?r(1,4)*100+r(0,4)*10+r(0,4):l===1?r(100,a):r(1,3)*100+r(5,9)*10+r(5,9);op='−';c=a-b;break;
 case 'frac45':{const n=l===0?5:l===1?r(5,9):r(10,15);a=r(1,n-2);b=r(1,n-a-1);return {text:`${a}/${n} ＋ ${b}/${n} は？（分母はそのまま）`,c:`${a+b}/${n}`,opts:[`${a+b}/${n*2}`,`${a+b+1}/${n}`],hint:'分子だけを 足そう。'};}
 case 'area45':a=l===0?r(2,5):l===1?r(6,12):r(13,25);b=l===0?r(2,5):l===1?r(3,9):r(10,19);return {text:`たて ${a}cm、横 ${b}cm の長方形の面積は何cm²？`,c:a*b,opts:[a*b+1,a*b+2],hint:'たて × 横'};
 case 'angle45':a=l===0?r(1,8)*10:l===1?r(1,17)*5:r(1,89);return {text:`直角のうち ${a}度を使うと、残りは何度？`,c:90-a,opts:[180-a,100-a],hint:'直角は90度'};
 case 'avg45':{const m=l===0?r(2,10):l===1?r(10,30):r(30,80),d=l===0?1:r(2,5),f=l===2?r(6,9):d;return {text:`${m-d}、${m-f}、${m+d+f} の平均は？`,c:m,opts:[m-1,m+1],hint:'合計 ÷ 個数'};}
 case 'volume45':a=l===0?r(2,4):l===1?r(3,9):r(10,20);b=l===0?r(2,4):l===1?r(3,9):r(5,15);{const h=l===0?r(2,4):l===1?r(3,9):r(5,15);return {text:`たて ${a}cm、横 ${b}cm、高さ ${h}cm の直方体の体積は何cm³？`,c:a*b*h,opts:[a*b,a*b*h+1],hint:'たて × 横 × 高さ'};}
 case 'ratio45':{const [x,y]=l===0?[1,r(2,5)]:l===1?[[2,3],[3,4],[2,5]][r(0,2)]:[[3,7],[5,8],[7,9]][r(0,2)];const f=l===0?r(2,4):l===1?r(3,7):r(8,15);return {text:`${x*f}：${y*f} を最も簡単な整数の比にすると？`,c:`${x}：${y}`,opts:[`${y}：${x}`,`${x}：${y+1}`],hint:'両方を同じ数で割ろう'};}
 case 'circle45':{const rad=l===0?r(2,5):l===1?r(6,12):r(13,25);const c=Number((rad*rad*3.14).toFixed(2));return {text:`半径 ${rad}cm の円の面積は何cm²？ 円周率は3.14`,c,opts:[Number((rad*3.14).toFixed(2)),Number((c+1).toFixed(2))],hint:'半径 × 半径 × 3.14'};}
 default:return null;
 }return {a,b,op,c,text:`${a} ${op} ${b} は？`};}
 function order(pool,count,due,now,shuffle){if(!pool.length)return [];const sorted=shuffle([...new Set(pool)]),late=sorted.filter(k=>Number.isFinite(due?.[k]?.at)&&due[k].at<=now).sort((a,b)=>due[a].at-due[b].at);const first=[...late,...sorted.filter(k=>!late.includes(k))];const out=first.slice(0,count);while(out.length<count){const batch=shuffle([...sorted]);if(batch.length>1&&batch[0]===out.at(-1))batch.push(batch.shift());out.push(...batch.slice(0,count-out.length));}return out;}
 function adapt(a,miss){a={...a};if(miss){a.run=0;a.miss++;if(a.miss>=2){a.level=Math.max(0,a.level-1);a.miss=0}}else{a.miss=0;a.run++;if(a.run>=3){a.level=Math.min(2,a.level+1);a.run=0}}return a;}
 return {groups,supported,problem,order,adapt};})();
if(typeof module!=='undefined')module.exports=HMStudy693;
