from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)

import json
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[]
 p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort())
 p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)

 for w,h in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':w,'height':h})
  p.evaluate('s.companion247=[null,null,null];flower245()')
  p.locator('button[onclick="garden242()"]').click()
  p.locator('[onclick="companion247()"]').click()
  assert p.locator('.companion247.screen734').count()==1
  for i in range(3):
   p.locator(f'[onclick="companion247({i})"]').click()
   p.evaluate('window.saved1096=save;save=()=>false')
   p.locator(f'[onclick="companionChoose247({i},0)"]').click()
   assert p.evaluate(f's.companion247[{i}]===null')
   assert 'ほぞん' in p.locator('#companionReply247').inner_text()
   p.evaluate('save=window.saved1096')
   p.locator(f'[onclick="companionChoose247({i},1)"]').click()
   assert p.evaluate(f's.companion247[{i}]===1')
   p.get_by_text('‹ おはなしへ',exact=True).click()
  for i in range(3):
   p.locator(f'[onclick="companion247({i})"]').click()
   assert p.evaluate("()=>{const e=document.querySelector('#companionReply247').cloneNode(true);e.querySelectorAll('rt,rp').forEach(x=>x.remove());return e.textContent}")==p.evaluate(f'Companion247.scenes[{i}].replies[1]')
   p.get_by_text('‹ おはなしへ',exact=True).click()
  assert '3 / 3' in p.locator('.companion247').inner_text()
  p.get_by_text('‹ あそびへ',exact=True).click()
  assert p.locator('.activity242.screen734').count()==1
  p.get_by_text('‹ おにわへ',exact=True).click()
  assert p.locator('.garden245.screen734').count()==1
  print(w,'three conversations rollback retry and navigation PASS')
 assert not errors,errors
 c.close()
