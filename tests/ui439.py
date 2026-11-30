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
  for name,action in [('room','hmPersonalRoom()'),('closet','playRoom()'),('map','hmWorldMap()')]:
   page.evaluate(action)
   paths=page.evaluate('''()=>[...new Set([...document.images].map(x=>x.getAttribute('src')).concat([...document.querySelectorAll('*')].map(x=>getComputedStyle(x).backgroundImage).flatMap(v=>[...v.matchAll(/assets\\/[a-zA-Z0-9_.-]+/g)].map(m=>m[0]))))].filter(x=>x&&x.startsWith('assets/'))''')
   assets={k:'data:'+mimetypes.guess_type(k)[0]+';base64,'+base64.b64encode((root/k).read_bytes()).decode() for k in paths}
   page.evaluate('''a=>{for(const x of document.querySelectorAll('*')){if(a[x.getAttribute('src')])x.src=a[x.getAttribute('src')];let v=getComputedStyle(x).backgroundImage;for(const k of Object.keys(a))if(v.includes(k)){v=v.replaceAll(k,a[k]);x.style.backgroundImage=v}}}''',assets)
   imgs=page.evaluate('''async()=>{let a=[...document.images];await Promise.all(a.map(x=>x.decode().catch(()=>{})));return a.map(x=>x.naturalWidth)}''')
   assert all(imgs),(name,imgs)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,name)
   if w==390:page.screenshot(path=f'/tmp/hm439-{name}.png',timeout=10000)
   print(w,name,len(imgs),'PASS',flush=True)
  assert not errors,errors
  page.close()
 b.close()
