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

 for w,h in [(320,568),(390,844),(844,390),(1298,519)]:
  p.set_viewport_size({'width':w,'height':h})
  p.evaluate("()=>{s.events740={...s.events740,school:true};s.studyLimitEnabled709=false;s.grade='1';start('book1')}")
  assert p.locator('#feedback').get_attribute('data-state1206')=='ready'
  good,bad=p.evaluate('()=>[session.q.opts.indexOf(session.q.c),session.q.opts.findIndex(x=>x!==session.q.c)]')
  p.locator('.hint1206').click();assert p.locator('#feedback').get_attribute('data-state1206')=='hint'
  p.locator('#choice'+str(bad)).click();assert p.locator('#feedback').get_attribute('data-state1206')=='retry'
  assert p.locator('#choice'+str(bad)).get_attribute('data-answer1206')=='retry'
  p.locator('#choice'+str(good)).click();assert p.locator('#feedback').get_attribute('data-state1206')=='correct'
  assert p.locator('#choice'+str(bad)).get_attribute('data-answer1206')=='retry'
  assert p.evaluate("()=>session.locked&&[...document.querySelectorAll('.choices button[id^=choice]')].every(b=>b.disabled)")
  assert p.locator('#next button').evaluate('(b)=>document.activeElement===b')
  p.locator('#next button').click();assert p.locator('#feedback').get_attribute('data-state1206')=='ready'
  print('PASS actual pointer',w,h,flush=True)
 # Correct answer persistence failure: explicit error and retry, no duplicate rewards.
 p.evaluate("()=>{start('book1');window.oldSave1208=save;save=()=>false}")
 good=p.evaluate('session.q.opts.indexOf(session.q.c)');p.locator('#choice'+str(good)).click()
 assert p.locator('#feedback').get_attribute('data-state1206')=='save-error';assert not p.evaluate('session.locked')
 p.evaluate('()=>{save=window.oldSave1208}');p.locator('#choice'+str(good)).click();assert p.locator('#feedback').get_attribute('data-state1206')=='correct'
 print('PASS save failure recovery',flush=True)
 for k in ['book2','book3','book4','book5','book6','book7','book8','book9','book10','book11','book12','book13','book14','book15','book16','book17','book18','clock','trace']:
  r=p.evaluate("k=>{start(k);return {key:session?.k,game:session?.q?.game||null,marked:!!app.querySelector('.practice1206'),special:!!(session?.q?.game||session?.q?.gamePractice||session?.k==='trace')}}",k)
  if r['special']:assert not r['marked'],r
  elif r['marked']:
   good=p.evaluate('session.q.opts.indexOf(session.q.c)');p.locator('#choice'+str(good)).click();assert p.locator('#feedback').get_attribute('data-state1206')=='correct',r
  print('unit',k,r,flush=True)
 print('errors',errors,flush=True);assert not errors;c.close()
