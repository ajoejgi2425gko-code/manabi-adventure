const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..'),ctx={hmAdventureRender(){}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,'engine/ui323.js'),'utf8'),ctx);
for(const id of ['pond','lantern','tree','dream','star']){const html=ctx.shadowArt323(id);assert.equal(html.includes('en-water-shadow.webp'),id==='pond');assert.equal(html.includes('<svg'),false);assert.equal(html.includes('en-star-shadow680.webp'),id==='star');}
assert.ok(fs.existsSync(path.join(root,'assets/en-water-shadow.webp')));
assert.ok(ctx.shadowArt323('lantern').includes('en-lantern-shadow678.webp'));assert.ok(fs.existsSync(path.join(root,'assets/en-lantern-shadow678.webp')));
for(const id of ['tree','dream']){assert.ok(ctx.shadowArt323(id).includes('en-'+id+'-shadow679.webp'));assert.ok(fs.existsSync(path.join(root,'assets/en-'+id+'-shadow679.webp')));}
assert.ok(!fs.readFileSync(path.join(root,'index.html'),'utf8').includes('portrait437.js'));
console.log('All five shadow variants and prototype isolation PASS');
