from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)




 for width in [390,1298]:
  p.set_viewport_size({'width':width,'height':844})
  p.evaluate("()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];n.kingdom.owned=[...new Set([...n.kingdom.owned,'lamp'])];hmCommit865(n);s.hmCatalog349={owned:['furn644-1','bedrose','curtainrose'],active:{}};s.roomFree499=[{id:'d2',x:25,y:75,scale:1},{id:'d2-copy1012',x:45,y:75,scale:1}];s.roomFurniture501=true;roomEdit348()}")
  state=lambda:p.evaluate('()=>roomAdapter753().read().positions')
  assert len([v for v in state() if v["id"].startswith("d2")])==2,state()
  assert not p.locator('[data-room-copy1012]').count()
  for id in ['d2','lamp','furn644-1']:
   for i in range(2):
    p.locator(f'.roomItems755 [data-id="{id}"]').click();p.get_by_role('button',name='おく',exact=True).click()
   assert len([v for v in state() if v['id']==id or v['id'].startswith(id+'-copy1012')])==(4 if id=='d2' else 2),state()
  assert p.locator('.roomItems755 [data-id="d2"]').count()==1
  before=state();chooser=p.locator('[data-room-placed1102]');assert chooser.locator('option').count()==len(before)+1
  for item in before:
   chooser.select_option(item['id']);assert chooser.input_value()==item['id'];assert p.evaluate('roomSelected499')==next(i for i,x in enumerate(state()) if x['id']==item['id'])
  assert state()==before
  target=before[0]['id'];chooser.select_option(target);p.locator('#roomRemove499').click();assert len(state())==len(before)-1;assert not any(x['id']==target for x in state())
  p.locator('[data-room-undo892]').click();assert state()==before
  p.get_by_role('button',name='できた！',exact=True).click();p.get_by_role('button',name='もようがえ',exact=True).click();assert state()==before
  print(width,'legacy copies, common cards, 3 furniture types, remove/undo/reopen PASS',flush=True)
 assert not errors,errors
 c.close()
