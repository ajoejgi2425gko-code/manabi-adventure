const fs=require('fs'),vm=require('vm'),assert=require('assert');
const ctx={window:null};ctx.window=ctx;vm.createContext(ctx);
vm.runInContext("function hmFlareStoryKey(t){return 'flareNormal'};function hmFloraStoryKey(t){return 'floraNormal'}",ctx);
vm.runInContext(fs.readFileSync('engine/story-expressions1285.js','utf8'),ctx);
for(const [func,line,want] of [
['hmFlareStoryKey','でも、火の魔法は強すぎると危ないの。','flareWorried'],
['hmFlareStoryKey','……わかった。みんな、力を貸して！','flareDetermined'],
['hmFlareStoryKey','火の精が笑った！ ランタンにも光が戻っていく！','flareSurprised'],
['hmFloraStoryKey','花時計を守れなかったのは、わたしのせいかもしれない。','floraWorried'],
['hmFloraStoryKey','怖いけど、花も鳥も守りたい。わたしも行くわ。','floraDetermined'],
['hmFloraStoryKey','見て！ 花時計が動き出したよ！','floraSurprised']])assert.strictEqual(ctx[func](line),want);
assert.strictEqual(ctx.hmFlareStoryKey('unrelated'),'flareNormal');
assert.strictEqual(ctx.hmFloraStoryKey('unrelated'),'floraNormal');
console.log('6 expressions and original fallback: PASS');