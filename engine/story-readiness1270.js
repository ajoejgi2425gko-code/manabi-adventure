/* dev1270: dependency/readiness audit; does not mutate story, save or wardrobe. */
(()=>{'use strict';
const required=Object.freeze(['data/campaign.js','engine/story342.js','engine/story401.js','engine/hm-friend-story.js','engine/hm-audio.js']);
const checks=Object.freeze({
 ribbonPrototype:()=>!!window.HMFirstTransform1268?.createSession,
 otherAwakenings:()=>!!window.HMAwakening1269?.createSession,
 transformationPhrases:()=>!!window.HMTransform1266,
 campaignRuntime:()=>!!window.HMCampaign,
});
function inspect(){const features={};for(const [key,fn] of Object.entries(checks)){try{features[key]=!!fn()}catch{features[key]=false}}return Object.freeze({version:'dev1270',features:Object.freeze(features),requiredFiles:required,productionIntegration:false,reason:'正式章データ・CG・セーブ仕様の照合が必要',qa:'静的検査のみ'});}
window.HMStoryReadiness1270=Object.freeze({inspect,requiredFiles:required});
})();
