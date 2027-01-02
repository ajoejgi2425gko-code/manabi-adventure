const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
assert.equal(manifest.orientation,'landscape');
for(const size of [32,180,192,512]){
 const path='assets/ribbon-icon1473-'+size+'.png',buf=fs.readFileSync(path);
 assert.equal(buf.subarray(1,4).toString(),'PNG');
 assert.equal(buf.readUInt32BE(16),size);assert.equal(buf.readUInt32BE(20),size);
 if(size<192)assert.ok(html.includes(path));
 else assert.ok(manifest.icons.some(i=>i.src===path&&i.sizes===size+'x'+size&&i.type==='image/png'));
}
console.log('PASS full-color icons for browser, Apple touch and installed app');
