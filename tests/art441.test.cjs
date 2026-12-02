const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(require('path').join(__dirname,'../engine/ui338.js'),'utf8');
for(const [friend,expected] of [['luna',['hero','luna']],['stella',['hero','stella']],['aqua',['hero','aquaMagic']],['flare',['hero','flare']],['flora',['hero','flora']]]){
 const s={},a={owner:s,run:{id:'dream',phase:'cast',friend},simple338:{hp:6,q:{text:'1+1'},hard:false}};let cast;
 const ctx={s,hmAdventureRun:a,hmAdventureRender(){},HMAdventure:{find:()=>({scene:'garden',title:'test',steps:[['たすけよう']]})},HMRibbonExpression:{key:()=> 'hero'},hmScene:(scene,c)=>{cast=c;return ''},hmAdventureFriendKey:(f)=>f==='aqua'?'aquaMagic':f,hmPage(){},shadowArt323:()=>'',hmFriendNames:{luna:'L',stella:'S',aqua:'A',flare:'F',flora:'G'}};
 vm.createContext(ctx);vm.runInContext(src,ctx);ctx.hmAdventureRender();assert.equal(JSON.stringify(cast),JSON.stringify(expected));
}
console.log('art441 active battle portraits PASS');
