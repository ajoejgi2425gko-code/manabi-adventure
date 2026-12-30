// Keep the original comparison reports intact. Pin both their old image hashes
// and the deployed WebPs from 69c47a82de2b03ad6059b447e2f789e37debe24e.
const assert=require('node:assert/strict'),crypto=require('node:crypto'),fs=require('node:fs');
const pins={
  "704": "39b3f140b133f34a30f546f78f1b86e57d936df1e6c6e32808057009d67a97f1",
  "706": "72be763351f282dab03a18aa086a567ec49d602f56ed1586b3ec637de13c5eca"
};
const hash=data=>crypto.createHash('sha256').update(data).digest('hex');
module.exports=(version,rows)=>{
 const assets=JSON.parse(fs.readFileSync('sw.js','utf8').match(/const assetHashes = Object.freeze\((.*)\)/)[1]);
 const pairs=rows.map(({path,sha256})=>{
  const actual=hash(fs.readFileSync(path));
  assert.equal(actual,assets[path],path);
  return [path,sha256,actual];
 });
 assert.equal(hash(JSON.stringify(pairs)),pins[version]);
};
