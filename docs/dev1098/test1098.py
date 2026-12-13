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
  p.evaluate('s.diary242=[0];s.bouquet246=[true,false,false];s.companion247=[1,null,null];garden242()')
  p.locator('[onclick="album242()"]').click()
  assert p.locator('.activity242.screen734 article').count()==3
  assert p.locator('.activity242 article button').count()==9
  assert p.locator('.activity242 article button').filter(has_text='♡').count()==3
  p.locator('.activity242 article button').nth(0).click()
  assert p.evaluate('diary242().length')==1
  p.locator('[onclick="album242()"]').click()
  p.locator('.activity242 article button').nth(3).click()
  assert p.locator('.bouquet246.screen734').count()==1
  p.evaluate('album242()')
  p.locator('.activity242 article button').nth(6).click()
  assert p.locator('#companionReply247').inner_text().strip()
  assert p.evaluate('s.companion247[0]')==1
  p.evaluate('album242()')
  p.get_by_text('‹ あそびへ',exact=True).click()
  assert p.locator('[onclick="album242()"]').count()==1
  print(w,'album progress, three links, replay and return PASS')
 assert not errors,errors
 c.close()
