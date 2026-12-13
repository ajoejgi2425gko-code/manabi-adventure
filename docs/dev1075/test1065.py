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
 p.evaluate('hmBootFinish1060()');assert not p.locator('#hmBoot1060').is_visible(), 'startup warning visible on normal boot'

 for w,h in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':w,'height':h})
  p.evaluate("s.events740={...s.events740,room:true};roomEdit348()")
  if not p.locator('[data-figure-target1014="ribbon"]').count(): p.locator('[data-room-figure-move1012]').click()
  p.locator('[data-figure-target1014="ribbon"]').click()
  p.locator('[data-figure-layer-choice1061="front"]').click()
  count=p.evaluate("HMRoom753.count(roomAdapter753('ribbon'))")
  p.locator('[data-figure-layer-choice1061="front"]').click()
  assert p.evaluate("HMRoom753.count(roomAdapter753('ribbon'))")==count
  p.locator('[data-figure-layer-choice1061="back"]').click()
  p.locator('[data-room-undo892]').click()
  assert p.evaluate("roomAdapter753('ribbon').read().figures.ribbon.layer")=='front'
  for mode in ['front','back','auto','front']:
   p.locator('[data-figure-layer-choice1061="'+mode+'"]').click()
   assert p.locator('.roomResident754').get_attribute('data-figure-layer1061')==mode
   assert p.evaluate("roomAdapter753('ribbon').read().figures.ribbon.layer")==mode
  p.evaluate("window.savedWrite1065=save;save=()=>false")
  old_count=p.evaluate("HMRoom753.count(roomAdapter753('ribbon'))")
  p.locator('[data-figure-layer-choice1061="back"]').click()
  assert p.locator('.roomSaveFailure811').is_visible()
  assert p.evaluate("roomAdapter753('ribbon').read().figures.ribbon.layer")=='front'
  assert p.evaluate("HMRoom753.count(roomAdapter753('ribbon'))")==old_count
  p.evaluate("save=window.savedWrite1065")
  p.locator('[data-figure-layer-choice1061="back"]').click()
  p.locator('.roomDone498').click()
  assert p.locator('.roomResident754').evaluate("n=>getComputedStyle(n).zIndex")=='5'
  p.evaluate('roomEdit348()')
  if not p.locator('[data-figure-layer-choice1061="front"]').count(): p.locator('[data-room-figure-move1012]').click()
  p.locator('[data-figure-layer-choice1061="front"]').click()
  p.locator('.roomDone498').click()
  assert p.locator('.roomResident754').get_attribute('data-figure-layer1061')=='front'
  assert p.locator('.roomResident754').evaluate("n=>getComputedStyle(n).zIndex")=='120'
  p.evaluate("const n=hmState();n.completed.push('c1e3');n.life.bonds.aqua=5;n.keepsakes=['aqua'];n.displayKeepsakes=['aqua'];hmCommit865(n);s.roomMity735=true;s.roomFriend736='aqua';roomEdit348()")
  if not p.locator('[data-figure-target1014="mity"]').count(): p.locator('[data-room-figure-move1012]').click()
  p.locator('[data-figure-tap1014]').click()
  p.locator('[data-figure-target1014="mity"]').click()
  assert p.locator('[data-figure-tap1014]').get_attribute('aria-pressed')=='false'
  p.locator('[data-figure-tap1014]').click()
  p.locator('[data-room-figure-move1012]').click()
  p.locator('[data-room-figure-move1012]').click()
  assert p.locator('[data-figure-tap1014]').get_attribute('aria-pressed')=='false'
  for who in ['mity','aqua']:
   p.locator('[data-figure-target1014="'+who+'"]').click()
   for mode in ['front','back','auto']:
    p.locator('[data-figure-layer-choice1061="'+mode+'"]').click()
    assert p.evaluate("roomAdapter753('ribbon').read().figures["+json.dumps(who)+"].layer")==mode
   p.locator('[data-figure-layer-choice1061="front"]').click()
  p.locator('.roomDone498').click()
  assert p.locator('.roomMity755').evaluate("n=>getComputedStyle(n).zIndex")=='120'
  assert p.locator('[data-room-resident755="aqua"]').evaluate("n=>getComputedStyle(n).zIndex")=='120'
  print(w,h,'PASS')
 assert not errors,errors
 c.close()
