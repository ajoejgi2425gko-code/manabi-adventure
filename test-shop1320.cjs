const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const read=f=>fs.readFileSync('engine/'+f+'.js','utf8');
let route,mode=true,writes=0,saved,card,dialog,notice;
function node(tag,cls,textContent){
 return {tag,cls,textContent,dataset:{},isConnected:true,children:[],
 append(...n){this.children.push(...n)},prepend(n){this.children.unshift(n)},
 remove(){this.isConnected=false},setAttribute(){},addEventListener(){},focus(){}};
}
const shop={dataset:{shop783:'root'},append(n){dialog=n;card=n.children[0]},querySelector:()=>null};
const c=vm.createContext({s:{hmEconomy:{jewels:10,xp:0}},node,document:{createElement:node},
 app:{querySelector:()=>null},hmState:()=>({kingdom:{owned:[]}}),hmWallet295:()=>c.s.hmEconomy,
 friendShop556:'aqua',friendAllowed552:f=>f==='aqua',friendGoalReturn557(){route='friend'},
 hmPractice295(){route='study'},hmShop(){route='shop'},hmDressShop314(){route='dress'},
 roomStyle349:id=>route=id,treasures(){route='treasures'},names240:['','','','','ドレス'],
 dressOwned314:()=>false,HMDress314:{price:120},HMKingdomData:{shop:{lamp:{name:'ランプ'}}},
 save(){writes++;if(mode==='throw')throw Error();if(!mode)return false;saved=JSON.stringify(c.s);return true},
 current:()=>shop,shopVoice:()=>node('button'),autoVoice783(){},button:(label,onclick)=>Object.assign(node('button','',label),{onclick})});
c.window=c;
const run=s=>vm.runInContext(s,c);
for(const name of ['catalog349','economy295','dev808'])run(read(name));
for(const [f,n] of [['ui297','hmGoal297'],['ui315','dressGoal315'],['goal352','goal352Item']])
 run(read(f).split('\n').find(l=>l.startsWith('function '+n+'(')));
const src=read('dev783');
run(src.slice(src.indexOf(' function goal1320'),src.indexOf(' function treasures()')));
const show=()=>c.hmStudyGoal1320({prepend:b=>notice=b});
c.goal349('rose');a.equal(route,'study');a.equal(writes,1);
show();a.match(notice.textContent,/あと 30 ジュエル/);notice.onclick();a.equal(route,'friend');
const old=notice,owner=c.s;
c.s={};route=null;old.onclick();a.equal(route,null);c.s=owner;
for(mode of [false,'throw']){
 c.hmSetGoal297('lamp');a.equal(JSON.stringify(c.s),saved);a.equal(route,null);
 c.setDressGoal315();a.equal(JSON.stringify(c.s),saved);
}
mode=true;writes=0;c.hmSetGoal297('lamp');a.equal(writes,1);a(!('friendGoal557' in c.s));
c.s=JSON.parse(saved);show();notice.onclick();a.equal(route,'treasures');
c.setDressGoal315();show();notice.onclick();a.equal(route,'dress');a.equal(c.s.hmGoal297,null);
run('const flow={owner:s};'+src.slice(src.indexOf(' function confirmPurchase'),src.indexOf(' const oldMagicConfirm')));
let purchases=0;
const ask=()=>{c.confirmPurchase('商品',5,()=>purchases++);return card.children.at(-2)};
let ok=ask();c.s.hmEconomy.jewels=3;ok.onclick();a(ok.disabled);a.equal(purchases,0);
c.s.hmEconomy.jewels=10;ok=ask();ok.onclick();ok.onclick();a.equal(purchases,1);
const academy=read('dev746');
c.gradeMenu45=()=>{};c.hmPractice295=()=>run('view');
run(academy.slice(academy.indexOf(' const practice='),academy.indexOf(' const button=')));
run("view='books'");a.equal(c.hmPractice295(),'quick');
console.log('PASS goal switching, rollback, academy links, changed balance and duplicate confirmation');
