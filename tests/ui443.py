from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64,mimetypes
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [320,390,768]:
  page=b.new_page(viewport={'width':w,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  for friend,id,key in [('aqua','pond','en-water-shadow'),('luna','dream','ch-luna-cheer'),('stella','star','ch-stella'),('aqua','lantern',None),('aqua','tree',None)]:
   page.evaluate('''([friend,id])=>{hmAdventureRun={owner:s,run:{id,friend,phase:'cast',step:0}};hmAdventureRender()}''',[friend,id])
   paths=page.evaluate('''()=>[...document.images].map(x=>x.getAttribute('src')).filter(x=>x&&x.startsWith('assets/'))''')
   if key: assert 'assets/'+key+'.webp' in paths,paths
   assert page.locator('.battle338art>svg').count()==(0 if id=='pond' else 1)
   assets={k:'data:'+mimetypes.guess_type(k)[0]+';base64,'+base64.b64encode((root/k).read_bytes()).decode() for k in paths}
   page.evaluate('''a=>{for(const x of document.images)if(a[x.getAttribute('src')])x.src=a[x.getAttribute('src')]}''',assets)
   assert page.evaluate('''async()=>{let a=[...document.images];await Promise.all(a.map(x=>x.decode().catch(()=>{})));return a.every(x=>x.naturalWidth>0)}''')
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   assert page.locator('.waterShadow442').count()==(1 if id=='pond' else 0)
   if w==390 and id=='pond': page.screenshot(path='/tmp/v443-water-battle.png')
   print(w,friend,'PASS',flush=True)
  assert not errors,errors
  page.close()
 b.close()
