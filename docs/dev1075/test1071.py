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
  p.evaluate("()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];n.kingdom.owned=[...new Set([...n.kingdom.owned,'lamp'])];hmCommit865(n);s.hmCatalog349={owned:['furn644-1','bedrose','curtainrose'],active:{}};s.roomFree499=[{id:'d2',x:25,y:75,scale:1},{id:'d2-copy1012',x:45,y:75,scale:1}];s.roomFurniture501=true;roomEdit348()}")
  state=lambda:p.evaluate('()=>roomAdapter753().read().positions')
  assert len([v for v in state() if v["id"].startswith("d2")])==2,state()
  assert not p.locator('[data-room-copy1012]').count()
  for id in ['d2','lamp','furn644-1']:
   for i in range(2):
    p.locator(f'.roomItems755 [data-id="{id}"]').click();p.get_by_role('button',name='おく',exact=True).click()
   assert len([v for v in state() if v['id']==id or v['id'].startswith(id+'-copy1012')])==(4 if id=='d2' else 2),state()
  assert p.locator('.roomItems755 [data-id="d2"]').count()==1
  before=state();p.locator('#roomRemove499').click();assert len(state())==len(before)-1
  p.locator('[data-room-undo892]').click();assert state()==before
  p.get_by_role('button',name='できた！',exact=True).click();p.get_by_role('button',name='もようがえ',exact=True).click();assert state()==before
  p.evaluate("()=>{s.hmCatalog349.owned.push('wallpattern1');HMRoom753.finish(roomAdapter753(),'wall','wallpattern1');roomEdit348()}")
  p.evaluate("()=>{HMRoom753.change(roomAdapter753(),v=>({...v,positions:[...v.positions,{id:'bedrose',x:98,y:70,scale:2}]}));roomEdit348()}")
  p.wait_for_timeout(200)
  assert p.locator('[data-room-item="bedrose"]').count()==1
  assert p.evaluate("roomAdapter753().read().positions.find(v=>v.id==='bedrose').scale")==2
  assert p.locator('.finishWall643').evaluate("n=>getComputedStyle(n).backgroundRepeat")=='round repeat'
  dims=p.locator('[data-room-item="furn644-1"]').evaluate("n=>{const s=n.parentElement.getBoundingClientRect();return [parseFloat(n.style.width),roomSize526('furn644-1')[0]*s.height/s.width]}")
  assert abs(dims[0]-dims[1])<0.01,dims
  p.locator('[data-room-item="bedrose"]').focus()
  p.locator('[data-room-item="bedrose"]').press('Enter')
  if p.locator('#roomSmall504').is_disabled():
   p.locator('[data-room-item="bedrose"]').click(force=True)
  assert not p.locator('#roomSmall504').is_disabled()
  old=state()
  p.locator('#roomSmall504').click()
  assert next(v for v in state() if v['id']=='bedrose')['scale']<2,state()
  p.locator('#roomBig504').click()
  assert next(v for v in state() if v['id']=='bedrose')['scale']==2,state()
  p.locator('[data-room-undo892]').click()
  assert next(v for v in state() if v['id']=='bedrose')['scale']<2
  print(width,'bed resize buttons and undo PASS',flush=True)
  print(width,'wall repeat and furniture width PASS',flush=True)
  print(width,'legacy copies, common cards, 3 furniture types, remove/undo/reopen PASS',flush=True)
 assert not errors,errors
 c.close()
