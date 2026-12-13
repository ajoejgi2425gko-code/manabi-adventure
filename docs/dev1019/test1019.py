from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844},has_touch=True);p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)






 for width,height in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':width,'height':height})
  if p.locator("[data-skip724]").is_visible():p.locator("[data-skip724]").click()
  for grown in [False,True]:
   p.evaluate("g=>{s.care512={counts:{feed:g?12:0,wash:g?12:0,play:g?12:0,sleep:g?12:0}};hmFriendClub()}",grown)
   p.locator('[data-friend734="mity"]').click()
   p.get_by_role('button',name='おちゃかい',exact=True).click()
   img=p.locator('.teaStage622 > img.fairy622')
   assert ('mity913-fairy.webp' in img.get_attribute('src'))==grown
   assert img.evaluate('async x=>{await x.decode();return x.naturalWidth>0}')
   p.locator('button[onclick="teaServe357(\'cake\')"]').click()
   assert ('mity913-fairy.webp' in img.get_attribute('src'))==grown
   assert 'ミティも いっしょ' in p.locator('.teaNote1004').inner_text()
   p.locator('.teaBack739').click()
   assert p.locator('[data-friend734="mity"]').get_attribute('aria-pressed')=='true'
   print(width,grown,'Mity tea/serve/back PASS',flush=True)
  p.get_by_role('button',name='おちゃかい',exact=True).click()
  for food in ['cake','cookie','fruit']:
   p.locator(f'button[onclick="teaServe357(\'{food}\')"]').click()
  p.get_by_role('button',name='また おちゃかいを する',exact=True).click()
  assert p.locator('.screen734 .teaPick1019 .teaGuests357 button').count()>=1
  assert p.locator('.teaPick1019 img').first.evaluate('async x=>{await x.decode();return x.naturalWidth>0}')
  p.locator('.screen734 > .top734').get_by_role('button',name='‹ なかま',exact=True).click()
  assert p.locator('.friends734').count()>=1, p.locator('#app').inner_text()[:300]
  assert p.locator('[data-friend734="mity"]').get_attribute('aria-pressed')=='true'
  print(width,'complete tea / repeat menu / back PASS',flush=True)
 assert not errors,errors
 c.close()
