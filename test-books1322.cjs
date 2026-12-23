const a=require('node:assert/strict'),vm=require('node:vm');
const read=id=>require('fs').readFileSync('engine/dev'+id+'.js','utf8');
const src=read(711),owner={},notice={},b={publisher:'A',year:2025},pub={value:'B'},year={value:2026};
let saves=0,renders=0;
const ctx={s:owner,owner,notice,b,pub,year,g:'2',tab:'math',d:{isConnected:true},
 bookPrefs103:()=>({pubs:{lang:'C'}}),render(){renders++},save(){saves++;return false}};
vm.runInNewContext(src.slice(src.indexOf(' function change()'),src.indexOf(' pub.onchange=')),ctx);
ctx.change();a.ok(!Object.hasOwn(owner,'bookPrefs103'));a.equal(pub.value,'A');a.equal(year.value,2025);a.equal(notice.hidden,false);
const old=owner.bookPrefs103={year:2025};
ctx.save=()=>{throw Error('quota')};year.value=2029;ctx.change();a.equal(owner.bookPrefs103,old);a.equal(renders,0);
ctx.save=()=>{saves++;return true};year.value=2028;pub.value='B';ctx.change();
a.equal(owner.bookPrefs103.pubs.lang,'C');a.equal(b.publisher,'B');a.equal(b.year,2028);a.ok(notice.hidden);
ctx.s={};ctx.change();ctx.s=owner;ctx.d.isConnected=false;ctx.change();a.equal(saves,2);a.equal(renders,1);
const tabs=read(746),book={open:false};
vm.runInNewContext(tabs.slice(tabs.indexOf('function select(key)'),tabs.indexOf(' for(const [k,label]'))+";select('books')",
 {panels:{books:{querySelector:()=>book}},tabs:{children:[]},body:{}});
a.ok(book.open);
console.log('PASS textbook rollback, retry, profile, stale controls and reopening');
