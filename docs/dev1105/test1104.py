from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)




 for width in [390,1298]:
  p.set_viewport_size({'width':width,'height':844 if width==390 else 519})
  p.evaluate("()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];n.kingdom.owned=[...new Set([...n.kingdom.owned,'lamp'])];hmCommit865(n);s.hmCatalog349={owned:['furn644-1'],active:{}};s.friendRooms551={...s.friendRooms551,aqua:[{id:'lamp',x:25,y:75,scale:1},{id:'lamp-copy1012',x:45,y:75,scale:1}]};friendRoom551('aqua')}")
  state=lambda:p.evaluate("()=>roomAdapter753('aqua').read().positions")
  before=state();assert len(before)>=2,before
  ribbon=p.evaluate('()=>roomAdapter753().read()')
  chooser=p.locator('[data-room-placed1102]');target='lamp-copy1012';chooser.select_option(target)
  front=p.locator('[data-room-layer1012=front]');back=p.locator('[data-room-layer1012=back]');front.click();assert front.get_attribute('aria-pressed')=='true';assert next(x for x in state() if x['id']==target)['layer1012']==109
  count=p.evaluate("HMRoom753.count(roomAdapter753('aqua'))");front.click();assert p.evaluate("HMRoom753.count(roomAdapter753('aqua'))")==count
  saved=state();p.evaluate('window.oldSave1103=save;save=()=>false');back.click();assert state()==saved;assert p.locator('.roomSaveFailure811').count();p.evaluate('save=window.oldSave1103');back.click();assert back.get_attribute('aria-pressed')=='true';assert next(x for x in state() if x['id']==target)['layer1012']==6
  p.locator('[data-room-undo892]').click();assert state()==saved
  auto=p.locator('[data-room-layer1012=auto]');assert auto.get_attribute('aria-pressed')=='false'
  p.evaluate('save=()=>false');auto.click();assert state()==saved;assert p.locator('.roomSaveFailure811').count();p.evaluate('save=window.oldSave1103');auto.click();assert auto.get_attribute('aria-pressed')=='true';assert 'layer1012' not in next(x for x in state() if x['id']==target)
  count=p.evaluate("HMRoom753.count(roomAdapter753('aqua'))");auto.click();assert p.evaluate("HMRoom753.count(roomAdapter753('aqua'))")==count
  p.locator('[data-room-undo892]').click();assert state()==saved
  assert p.evaluate('()=>roomAdapter753().read()')==ribbon
  p.get_by_role('button',name='できた！',exact=True).click();p.get_by_role('button',name='もようがえ',exact=True).click();assert state()==saved
  print(width,'Aqua select, layer front/back/auto, no-op, failed save, undo, room isolation, reopen PASS',flush=True)
 assert not errors,errors
 c.close()
