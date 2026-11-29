const HMDress314=(()=>{const price=120;const owned=r=>r===true;function buy(r,w){if(owned(r)||!Number.isFinite(w?.jewels)||w.jewels<price)return null;return {owned:true,wallet:{...w,jewels:w.jewels-price}}}return {price,owned,buy}})();
if(typeof module!=='undefined')module.exports=HMDress314;
