const fs=require('fs'),vm=require('vm'),a=require('assert/strict'),root=process.argv[2]||'.';
const read=k=>fs.readFileSync(root+'/'+k,'utf8'),rows=[{"owner": "ribbon", "base": "assets/ch-ribbon-casual.webp", "pose": "shy", "path": "assets/ribbon-casual-shy.webp", "sha256": "d3ad49e631f98508a015247217aa291a355193aa6750d0e594b95d596d2bed36", "id": "ribbon-casual-shy", "use": "お部屋のしぐさ", "status": "dev1264 用途追加・模擬検証"}, {"owner": "ribbon", "base": "assets/ch-ribbon-casual.webp", "pose": "smile", "path": "assets/ribbon-casual-smile.webp", "sha256": "deff5bc6beb7bf008bdcb8fce61d26a09cec09919dd969280c7e5e630be55c2d", "id": "ribbon-casual-smile", "use": "お部屋のしぐさ", "status": "dev1264 用途追加・模擬検証"}, {"owner": "ribbon", "base": "assets/ch-ribbon-casual.webp", "pose": "cheer", "path": "assets/ribbon-casual-cheer.webp", "sha256": "c04f9975f84984cbea99f51b81443202b303deee0523edb0690d9c1fa9930ed1", "id": "ribbon-casual-cheer", "use": "お部屋のしぐさ", "status": "dev1264 用途追加・模擬検証"}, {"owner": "ribbon", "base": "assets/ch-ribbon-magic.webp", "pose": "shy", "path": "assets/ribbon-magic-shy.webp", "sha256": "1bf25a05388849baa60566215f3fd36f686875825d214d288e6c52657476ca8e", "id": "RIBBON-MAGIC-SHY", "use": "お部屋のしぐさ", "status": "dev1264 用途追加・模擬検証"}, {"owner": "ribbon", "base": "assets/ch-ribbon-magic.webp", "pose": "smile", "path": "assets/ribbon-magic-smile.webp", "sha256": "adf3f6b1479ee300bbc79dbde0a920c6e6e3efd4cce8d92a9026ffac0b9caa60", "id": "RIBBON-MAGIC-SMILE", "use": "お部屋のしぐさ", "status": "dev1264 用途追加・模擬検証"}, {"owner": "ribbon", "base": "assets/ch-ribbon-magic.webp", "pose": "cheer", "path": "assets/ribbon-magic-cheer.webp", "sha256": "161e7c822baf6ce11aa9da21a109ba1bd0218f28622eccae1ac85af8f9c89589", "id": "RIBBON-MAGIC-CHEER", "use": "お部屋のしぐさ", "status": "dev1264 用途追加・模擬検証"}, {"owner": "aqua", "base": "assets/ch-aqua-casual.webp", "pose": "cheer", "path": "assets/art729-aqua-cheer.webp", "sha256": "19b97660accc698751e443287aa8d5dafa6b6b2f705e4df07b5377eceadae26e", "id": "DELIVERY729-PLAN651-AQUA-POSE-1", "use": "お部屋のしぐさ・仲間の反応", "status": "dev1264 用途追加・模擬検証"}, {"owner": "aqua", "base": "assets/ch-aqua-casual.webp", "pose": "shy", "path": "assets/art729-aqua-shy.webp", "sha256": "f99ab2f5eefb0064c04d009f1891d3c47a4b6c207ada77f587d90ba454d672aa", "id": "DELIVERY729-PLAN651-AQUA-FACE-6", "use": "お部屋のしぐさ・仲間の反応", "status": "dev1264 用途追加・模擬検証"}, {"owner": "flare", "base": "assets/ch-flare-casual.webp", "pose": "shy", "path": "assets/art733-flare-shy.webp", "sha256": "2aadca9fb8eb3f13b6eb1d28472a8cfc410cc91db23a55e46376103d64ae4f5f", "id": "DELIVERY733-flare-shy", "use": "お部屋のしぐさ・仲間の反応", "status": "dev1264 用途追加・模擬検証"}, {"owner": "flora", "base": "assets/ch-flora-casual.webp", "pose": "shy", "path": "assets/art741-flora-shy.webp", "sha256": "9c365b71bcf410a8a8ca07744f2dfb0d9d9e0c6d92a79d4cada9b7db74b40fb1", "id": "art741-flora-shy", "use": "お部屋のしぐさ・仲間の反応", "status": "dev1264 用途追加・模擬検証"}, {"owner": "mity", "base": "assets/mity-normal.webp", "pose": "worried", "path": "assets/mity-worried.webp", "sha256": "b1b08332765c8b5529240102a07460be647a1854d1184ee4bed489581cfcef0d", "id": "mity-worried", "use": "仲間の反応", "status": "dev1264 用途追加・模擬検証"}];
const hashes=JSON.parse(read('sw.js').split('const assetHashes = Object.freeze(')[1].split(');')[0]);
const el=()=>({dataset:{},style:{},children:[],get firstChild(){return this.children[0]},isConnected:true,append(...x){this.children.push(...x)},setAttribute(){},focus(){},remove(){},closest(){return null},querySelector(){return null},querySelectorAll(){return []},addEventListener(k,f){this[k]=f},getAttribute(){return this.src},set src(x){this.url=x;this.load?.()},get src(){return this.url},clientWidth:180,clientHeight:230});
let friendId,room,club,im,blocked=false,ok=true,timer;
const ctx={app:{querySelector:k=>k==='.roomShell756'?room:k.includes('.friends734')?club:k.includes('data-friend734')?{dataset:{friend734:friendId}}:null},document:{head:el(),createElement:el},window:el(),s:{},save:()=>ok,MutationObserver:class{observe(){}},Image:class{set src(x){this.onload()}},HMLife:{available:()=>true},hmState(){},teaName357(){return 'アクア'},HMAudio:{play(){}},clearTimeout(){},setTimeout(f){timer=f}};
vm.createContext(ctx);vm.runInContext(read('engine/poses1242.js'),ctx);
function mount(base,id,friend=false){
 friendId=id;im=el();im.src=base;im.parentElement={querySelector:()=>blocked};room=club=null;
 if(friend){club=el();club.querySelector=()=>im}
 else{room=el();room.dataset.roomEditor755=id;room.querySelector=k=>k.includes('resident')?im:room}
 vm.runInContext(read('engine/reactions1253.js'),ctx)
}
a.equal(rows.length,11);
for(const {path,base,pose,sha256,owner} of rows){
 a.equal(hashes[path],sha256);a.equal(require('crypto').createHash('sha256').update(fs.readFileSync(root+'/'+path)).digest('hex'),sha256);
 const id=owner,slot=base.endsWith('-casual.webp')?id:id+'@'+base;
 function click(){room.children[0].onclick();room.children.at(-1).children.find(b=>b.dataset.pose1253===pose).onclick()}
 if(id!=='mity'){mount(base,id);ok=false;click();a.equal(im.src,base);ok=true;click();a.equal(im.src,path);a.equal(ctx.s.roomPoses1242[slot],pose);
 ctx.s=JSON.parse(JSON.stringify(ctx.s));mount(base,id);a.equal(im.src,path);a.ok(+im.style.scale>0);
 room.children[0].onclick();room.children.at(-1).children.at(-2).onclick();a.equal(im.src,base);a.equal(ctx.s.roomPoses1242[slot],undefined);a.equal(im.style.scale,undefined);
 blocked=true;mount(base,id);a.equal(room.children.length,0);blocked=false;}
 let hit=false;
 if(id==='ribbon'){
 ctx.s.hmCloset866={active:true};mount(base,id);a.equal(room.children.length,0);delete ctx.s.hmCloset866;
 hit=true
 }else{
 mount(base,id,true);for(let n=0;n<12;n++){club.onclick();hit ||= im.src===path;timer();a.equal(im.src,base)}
 }
 a.ok(hit,path)
}
ctx.s.floral1244='blue';mount('assets/ribbon818-floral.webp','ribbon');a.equal(room.children.length,0);
console.log('10 room + 5 friend OK');
