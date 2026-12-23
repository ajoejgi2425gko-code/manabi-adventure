/* dev1285: match approved expression portraits to rewritten chapter dialogue. */
(()=>{'use strict';
if(typeof hmFlareStoryKey!=='function'||typeof hmFloraStoryKey!=='function'){
 window.HMStoryExpressions1285={integrated:false,reason:'original expression selectors unavailable'};return;
}
const flareOriginal=hmFlareStoryKey,floraOriginal=hmFloraStoryKey;
hmFlareStoryKey=function(text){
 if(typeof text!=='string')return flareOriginal(text);
 if(/火の魔法は強すぎると危ない|失敗したら、みんなを傷つける|わたし一人だったら、きっと助けられなかった|勝手に決めてた|泣き声を聞き逃した|できるはずなのに/.test(text))return 'flareWorried';
 if(/放っておけない|力を貸して|赤い魔法石よ|一人で全部やらなくていい|わたしの魔法で、誰かを笑顔に/.test(text))return 'flareDetermined';
 if(/火の精が笑った|火の精が笑ってくれて|ランタンにも光が/.test(text))return 'flareSurprised';
 return flareOriginal(text);
};
hmFloraStoryKey=function(text){
 if(typeof text!=='string')return floraOriginal(text);
 if(/あの子も、のどがかわいてた|また花が元気をなくしたら|守れなかったのは、わたしのせい|花たちの声が、少しずつ小さく/.test(text))return 'floraWorried';
 if(/花も鳥も守りたい|小さな命を守る力|みんなに相談するね/.test(text))return 'floraDetermined';
 if(/花時計が動き出した|花時計が動き出して|緑の光が戻ってきた/.test(text))return 'floraSurprised';
 return floraOriginal(text);
};
window.HMStoryExpressions1285=Object.freeze({integrated:true,existingArtOnly:true,saveWrites:false});
})();
