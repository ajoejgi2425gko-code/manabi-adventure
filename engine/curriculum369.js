// Original practice aligned to existing unit labels, not publisher-certified.
const curriculum369Base=question;
question=function(k){
 if(k==='book10'||k==='book15'){
  const a=r(2,8),b=r(1,a-1),flip=pick([true,false]),x=flip?a:b,y=flip?b:a,water=k==='book10',symbol=water?'🥛':'🟪';
  return make(water?'おなじ コップで はかりました。みずが おおいのは？':'おなじ おおきさの ますで くらべよう。ひろいのは？',flip?'A':'B',['A','B'],'A：'+symbol.repeat(x)+' ／ B：'+symbol.repeat(y),water?'コップの かずを くらべよう':'ますの かずを くらべよう');
 }
 if(k==='book17'){
  const a=r(2,8),b=r(1,a-1),add=pick([true,false]),c=add?a+b:a-b;
  return make(add?`あめが ${a}こ。 ${b}こ もらいました。ぜんぶで？`:`あめが ${a}こ。 ${b}こ あげました。のこりは？`,c,[c+1,c+2], '🍬'.repeat(a)+' '+(add?'＋':'−')+' '+'🍬'.repeat(b),add?'ふえたときは たしざん':'へったときは ひきざん');
 }
 const q=curriculum369Base(k),max={book1:10,book3:10,book4:10,book7:40,book14:120}[k];
 if(max!==undefined){const candidates=[q.c,...q.opts.filter(x=>Number.isInteger(x)&&x>=0&&x<=max),q.c-1,q.c-2,q.c+1,q.c+2].filter(x=>Number.isInteger(x)&&x>=0&&x<=max);q.opts=shuffle([...new Set(candidates)].slice(0,3));}
 return q;
};
