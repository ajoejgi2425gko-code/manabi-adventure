const HMMity333={read(r){return {treats:Math.min(9999,Math.max(0,Math.floor(Number(r)||0))) }},level(r){return 1+Math.floor(Math.sqrt(this.read(r).treats))},next(r){const n=this.read(r).treats;return this.level(n)**2-n}};
if(typeof module!=='undefined')module.exports=HMMity333;
