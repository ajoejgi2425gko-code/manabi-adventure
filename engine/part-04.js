// Independent learning rules, also loaded by the regression test.
const Learning={
 minute(h,m){return h+'じ'+(m===0?'':m===30?' はん':' '+m+([0,1,3,4,6,8].includes(m%10)?'ぷん':'ふん'))},
 level(u){return !u||u.n<5?1:u.c/u.n<.65?0:u.c/u.n>=.85?2:1},
 validRecord(x,keys,goodsCount){const nat=n=>Number.isSafeInteger(n)&&n>=0;return !!x&&['prep','1','2','3','4','5','6'].includes(x.grade)&&nat(x.stars)&&nat(x.xp)&&Array.isArray(x.items)&&x.items.every(i=>nat(i)&&i<goodsCount)&&Array.isArray(x.logs)&&x.logs.length<=100000&&x.logs.every(l=>l&&keys.includes(l.k)&&typeof l.date==='string'&&nat(l.n)&&nat(l.c)&&l.c<=l.n&&Number.isFinite(l.seconds)&&l.seconds>=0)&&x.units&&typeof x.units==='object'&&!Array.isArray(x.units)&&Object.entries(x.units).every(([k,u])=>keys.includes(k)&&u&&nat(u.n)&&nat(u.c)&&u.c<=u.n)},
};
if(typeof module!=='undefined')module.exports=Learning;
