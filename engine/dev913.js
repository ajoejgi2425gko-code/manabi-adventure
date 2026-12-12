/* dev913: growth milestones derived from existing balanced care; no new save fields. */
const HMMityGrowth913=Object.freeze({
 stage(c){const n=Math.min(...['feed','wash','play','sleep'].map(k=>Math.max(0,Number(c?.counts?.[k])||0)));return n>=12?2:n>=4?1:0},
 next(c){const stage=this.stage(c),goal=stage===0?4:12;return {stage,goal,remaining:stage===2?0:['feed','wash','play','sleep'].reduce((n,k)=>n+Math.max(0,goal-(Number(c?.counts?.[k])||0)),0)}}
});
if(typeof module!=='undefined')module.exports=HMMityGrowth913;
if(typeof hmMityLife==='function'){
 const mityGrowthView913=hmMityLife;
 hmMityLife=function(){const ret=mityGrowthView913.apply(this,arguments),p=app.querySelector('.care512');if(!p)return ret;const c=careRead512(s.care512),g=HMMityGrowth913.next(c),box=document.createElement('section');box.className='mityGrowth913';box.innerHTML='<h3>ミティの せいちょう</h3><p></p><progress></progress><small></small>';box.querySelector('p').textContent=['ちいさな ミティ','まほうの つぼみ','ようせいの ちから'][g.stage];const bar=box.querySelector('progress');bar.max=g.goal*4;bar.value=bar.max-g.remaining;bar.setAttribute('aria-label','せいちょうの めやす');box.querySelector('small').textContent=g.stage===2?'ようせいの ちからが そだったよ。すがたは まだ いつもの ミティだよ。':`ごはん・おふろ・あそぶ・ねんねを それぞれ ${g.goal}かい。あと ${g.remaining}かいで つぎの せいちょう。`;p.append(box);return ret};
}
