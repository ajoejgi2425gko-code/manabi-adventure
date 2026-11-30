from playwright.sync_api import sync_playwright
from pathlib import Path
import re,base64,mimetypes
root=Path(__file__).resolve().parents[1]
html=(root/"index.html").read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:"<script>"+(root/m[1]).read_text().replace("</script","<\\/script")+"</script>",html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:"<style>"+(root/m[1]).read_text().replace("../assets/","assets/")+"</style>",html)
assets={str(x.relative_to(root)):"data:"+mimetypes.guess_type(x)[0]+";base64,"+base64.b64encode(x.read_bytes()).decode() for x in (root/"assets").iterdir() if x.is_file()}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [390]:
  page=b.new_page(viewport={'width':w,'height':900}); errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  for name,action in [('home','home()'),('kingdom','hmHub()'),('school','hmPractice295()')]:
   page.evaluate(action);page.evaluate('''(a)=>{for(const x of document.querySelectorAll("img")){let k=x.getAttribute("src");if(a[k])x.src=a[k]}for(const x of document.querySelectorAll("[style]")){let v=x.style.backgroundImage;if(v){const k=Object.keys(a).find(k=>v.includes(k));if(k)x.style.backgroundImage="url("+a[k]+")"}}}''',assets);page.wait_for_timeout(100)
   imgs=page.evaluate('''async()=>{let a=[...document.querySelectorAll('img')];await Promise.race([Promise.all(a.map(x=>x.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,3000))]);return a.map(x=>[x.getAttribute('src'),x.naturalWidth])}''')
   assert all(x[1]>0 for x in imgs),(name,imgs)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,name)
   if w==390:page.screenshot(path=f'/mnt/data/v436-{name}.png',timeout=8000)
   print(w,name,len(imgs),'PASS',flush=True)
  assert not errors,errors
  page.close()
 b.close()
