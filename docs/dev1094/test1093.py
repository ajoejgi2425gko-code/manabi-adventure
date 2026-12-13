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
  p.evaluate('s.diary242=[];flower245()')
  p.locator('button[onclick="garden242()"]').click()
  assert p.locator('.activity242.screen734').count()==1
  for i in range(3):
   p.evaluate('window.oldSave1093=save;save=()=>false')
   p.locator(f'[onclick="event242({i})"]').click()
   assert p.evaluate(f'!diary242().includes({i})')
   assert 'ほぞん' in p.locator('.activity242 [role=status]').inner_text()
   p.evaluate('save=window.oldSave1093')
   p.locator(f'[onclick="event242({i})"]').click()
   assert p.evaluate(f'diary242().includes({i})')
   assert p.locator('.activity242.screen734').count()==1
   p.get_by_text('‹ あそびへ',exact=True).click()
  assert p.evaluate('diary242().length')==3
  p.get_by_text('‹ おにわへ',exact=True).click()
  assert p.locator('.garden245.screen734').count()==1
  p.locator('button[onclick="garden242()"]').click()
  p.get_by_text('⌂ トップへ',exact=True).click()
  assert not p.locator('.activity242').count()
  print(w,'three activities rollback retry and navigation PASS')
 assert not errors,errors
 c.close()
