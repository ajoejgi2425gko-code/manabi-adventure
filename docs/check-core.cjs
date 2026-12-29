/* Run from the project root. Use --write after editing runtime JS or CSS. */
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const sw=fs.readFileSync('sw.js','utf8');
const paths=JSON.parse(sw.match(/^const corePaths = (.*);/m)[1]);
assert.equal(paths.length,new Set(paths).size,'duplicate core path');
const files=new Set([...paths,...Object.keys(JSON.parse(sw.match(/^const assetHashes = Object.freeze\((.*)\)/m)[1]))]);
const html=fs.readFileSync('index.html','utf8');
for(const [,url] of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)){
 const path=url.replace(/^\.\//,'');
 assert(files.has(path),'Missing offline entry: '+path);
}
const app=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
assert.equal(app.orientation,'landscape');
for(const icon of app.icons)assert(files.has(icon.src),icon.src);
const hashes={};
for(const path of paths.filter(p=>/\.(js|css)$/.test(p))){
 const text=fs.readFileSync(path,'utf8').replaceAll('\r\n','\n');
 assert(text.trim()&&!/^\s*<(?:!doctype|html)/i.test(text),path);
 hashes[path]=crypto.createHash('sha256').update(text).digest('hex');
}
const line=/^const codeHashes1407 = .*;$/m;
assert(line.test(sw));
const next=sw.replace(line,'const codeHashes1407 = Object.freeze('+JSON.stringify(hashes)+');');
if(sw!==next){
 if(process.argv[2]!=='--write')throw Error('JS/CSS changed. Run node docs/check-core.cjs --write and update the release version.');
 fs.writeFileSync('sw.js',next);
}
console.log(Object.keys(hashes).length,'JS/CSS files checked');
