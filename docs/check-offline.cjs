/* Node-only regression suite. Run from the repository root. */
const fs=require('node:fs'),{spawnSync}=require('node:child_process'),crypto=require('node:crypto');
let count=0;
function check(args,cwd='.'){
 const r=spawnSync(process.execPath,args,{cwd,encoding:'utf8',maxBuffer:8388608});
 if(r.status!==0){console.error(args,r.error||r.stderr.slice(0,800),r.stdout.slice(-500));process.exitCode=1}
 else count++;
}
for(const f of fs.readdirSync('.').filter(n=>/^test.*\.cjs$/.test(n)))check([f,'.']);
for(const name of ['test-expressions1285','dev1262/art','dev1261/voice','dev1261/cache','dev1258/audio','dev1257/save','dev1250/test-story'])check(['docs/'+name+'.cjs','.']);
check(['docs/check-core.cjs']);
check(['--test','tests/pwa458.test.cjs','tests/coord704.test.cjs','tests/coord706.test.cjs','tests/dress314.test.cjs','tests/dress644.test.cjs']);
check(['integration-audit1280.cjs'],'docs');
check(['--test',...['adventure','adventure474','battle338','dev684','growth731','restore388','story382','story383','story384','story386','story387','story389'].map(n=>'tests/'+n+'.test.cjs')]);
const hashes=JSON.parse(fs.readFileSync('sw.js','utf8').match(/const assetHashes = Object.freeze\((.*)\)/)[1]);
for(const [p,h] of Object.entries(hashes)){
 if(crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex')!==h)throw Error(p);
}
console.log(count,'checks passed,',Object.keys(hashes).length,'assets verified');
