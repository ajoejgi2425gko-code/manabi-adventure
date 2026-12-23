const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
let panel,buttons,back,route,saved,attempts=0,mode=false;
const c=vm.createContext({
 s:{hmEconomy:{xp:350,jewels:10}},hmStatus299:()=>'',hmMastery325(){},
 home(){route='home'},hmChapters(){route='story'},HMShell1047(t,b,fn){back=fn},
 app:{querySelector:q=>q==='.growth304'?panel:null},
 document:{createElement:()=>({setAttribute(){}})},hmScene:()=>'',hmWallet295:()=>c.s.hmEconomy,
 hmPage(t,html){
  for(const b of buttons||[])b.isConnected=false;
  buttons=Array.from(html.matchAll(/data-gift="([0-9]+)"/g),m=>({
   dataset:{gift:m[1]},isConnected:true,after(w){panel.warning=w}
  }));
  panel={dataset:{},querySelectorAll:()=>buttons,querySelector:q=>q==='.giftError1317'?panel.warning:buttons.find(b=>q.includes('"'+b.dataset.gift+'"'))};
 },
 save(){attempts++;if(mode==='throw')throw Error('quota');if(!mode)return false;saved=JSON.stringify(c.s);return true}
});
for(const f of ['economy295','growth304','ui304','dev1050'])vm.runInContext(fs.readFileSync('engine/'+f+'.js','utf8'),c);
c.hmGrowth304('story');
a.equal(buttons.length,4);
const old=buttons[0],owner=c.s;
c.s={};old.onclick();a.equal(attempts,0);c.s=owner;
for(mode of [false,'throw']){
 old.onclick();a.match(panel.warning.textContent,/保存できなかった/);
 a.equal(c.s.hmEconomy.jewels,10);a(!Object.hasOwn(c.s,'hmGrowth304'));
}
mode=true;old.onclick();old.onclick();buttons[0].onclick();a.equal(attempts,3);
a.equal(c.s.hmEconomy.jewels,30);back();a.equal(route,'story');
c.s=JSON.parse(saved);c.hmGrowth304();mode=false;buttons[1].onclick();
a.equal(JSON.stringify(c.s),saved);mode=true;
for(const i of [1,2,3])buttons[i].onclick();
a.equal(JSON.parse(saved).hmEconomy.jewels,190);a.equal(c.s.hmEconomy.xp,350);
back();a.equal(route,'home');
console.log('PASS growth rewards, rollback, retry, stale clicks, reload and return origin');
