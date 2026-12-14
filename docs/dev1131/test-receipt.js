const assert=require('assert'),fs=require('fs'),vm=require('vm');
const source=fs.readFileSync('engine/hm-kingdom-ui.js','utf8');
const data=fs.readFileSync('data/kingdom.js','utf8');
let html='',calls=[];const ctx={hmState:()=>({}),hmCommit865:()=>true,HMKingdom:Object.fromEntries(['talk','gift','event','buy'].map(a=>[a,()=>({state:{},message:'テスト'})])),HMFriendCG:{},HMArt254:{},hmScene:()=>'',hmPage:(t,h)=>html=h,speak:(...a)=>calls.push(a)};vm.createContext(ctx);vm.runInContext(data+'\n'+source,ctx);
for(const [action,id,who] of [['gift','aqua','アクア'],['talk','flare','フレア'],['event','flora','ナレーション'],['buy','lamp','ナレーション']]){assert.equal(ctx.hmKingdomAction(action,id),true);const handler=html.match(/onclick="(speak[^"]+)"/)[1];vm.runInContext('(function(){'+handler+'}).call({parentElement:{querySelector:()=>({textContent:"テスト"})}})',ctx);assert.deepEqual(calls.pop(),['テスト',who]);}
ctx.hmCommit865=()=>false;assert.equal(ctx.hmKingdomAction('gift','aqua'),false);console.log('5 receipt cases passed');
