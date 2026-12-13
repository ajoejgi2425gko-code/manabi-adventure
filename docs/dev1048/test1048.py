from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>delete Array.prototype.at;delete Array.prototype.flatMap;delete Object.hasOwn;window.structuredClone=undefined;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)





 for width,height in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':width,'height':height})
  p.evaluate('()=>home()')
  p.locator('[data-home728=life]').click()
  p.locator('button').filter(has_text='きせかえ').first.click()
  print('closet',p.locator('button').all_text_contents()[:35],flush=True)
  p.locator("button").filter(has_text="おきにいり").first.click()
  b=p.locator('button[onclick="hmBall316()"]')
  if not b.count(): raise AssertionError('missing dance entry')
  b.first.click()
  assert p.locator('.screen1047').count()==1
  p.locator('button[onclick="hmFreeDance320()"]').click()
  assert p.locator('.screen1047').count()==1
  p.locator('button[onclick="freeStep320(0)"]').click()
  assert 'ハート' in p.locator('#freeStatus320').inner_text()
  print(p.locator(".top1047").inner_text(),flush=True)
  p.locator('.top1047 button').filter(has_text='舞踏会').click()
  p.locator('button[onclick="hmDanceStart316()"]').click()
  for rnd in range(3):
   assert p.locator('.screen1047').count()==1
   seq=p.evaluate('dance316.seq')
   p.locator('button[onclick="hmDanceReady316()"]').click()
   for k in seq: p.locator(f'button[onclick="hmDanceTap316({k})"]').click()
  assert p.locator('.danceWin316').count()==1
  assert p.locator('.screen1047').count()==1
  assert p.evaluate('s.hmDance316')
  p.locator('.top1047 button').filter(has_text='トップへ').click()
  assert p.locator('.homeNav728').count()==1
  print(width,'PASS',flush=True)
 assert not errors,errors
 c.close()
