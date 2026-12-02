from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page();page.route('http://hm.test/**',lambda r:r.fulfill(path=str(root/r.request.url.split('http://hm.test/',1)[1])) if (root/r.request.url.split('http://hm.test/',1)[1]).is_file() else r.abort())
 page.set_content('<base href="http://hm.test/"><script>window.store={};Object.defineProperty(window,"localStorage",{value:{getItem(k){return store[k]??null},setItem(k,v){store[k]=v},removeItem(k){delete store[k]}}});window.confirm=()=>true;window.alert=()=>{};</script>'+html,wait_until='domcontentloaded')
 print(page.evaluate('Object.keys(units).length'))
 result=page.evaluate('''()=>{let out=[];for(const k of Object.keys(units)){let bad=0;for(let i=0;i<30;i++){try{let q=question(k);if(!q||!Array.isArray(q.opts)||!q.opts.includes(q.c)||new Set(q.opts).size!==q.opts.length)bad++}catch(e){bad++}}if(bad)out.push([k,bad])}return out}''')
 print('question failures',result)
 page.evaluate("s.stars=123;save();addProfile('テスト');switchProfile(family.profiles[1].id);s.stars=456;save();switchProfile('first')")
 assert page.evaluate('s.stars')==123
 page.evaluate('''async()=>{let backup=JSON.stringify({format:'manabi-family',version:1,family});s.stars=999;save();await importFamily20(new File([backup],'backup.json'));}''')
 assert page.evaluate('s.stars')==123
 page.evaluate('switchProfile(family.profiles[1].id)');assert page.evaluate('s.stars')==456
 print('profile isolation and JSON restore PASS (mock storage)');b.close()
