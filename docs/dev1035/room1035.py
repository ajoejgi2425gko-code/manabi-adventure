from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)




 for width,height in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':width,'height':height})
  p.evaluate("()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];n.kingdom.owned=[...new Set([...n.kingdom.owned,'lamp'])];hmCommit865(n);s.hmCatalog349={owned:['furn644-1','furn644-4','bedrose','curtainrose'],active:{}};s.roomFree499=[{id:'d2',x:35,y:55,scale:1,layer1012:109},{id:'d2-copy1012',x:65,y:65,scale:1},{id:'lamp',x:10,y:35,scale:1},{id:'lamp-copy1012',x:90,y:35,scale:1}];s.roomFurniture501=true;s.roomFigures1012={ribbon:{ribbon:{x:31,foot:87}},aqua:{aqua:{x:22,foot:80}}};s.hmRoomSets356=[];s.roomLayouts523=[];delete s.roomPresetFigures1013;s.events740={...s.events740,room:true};hmPersonalRoom()}")
  p.locator("[data-room-favorites1023]").click()
  assert p.locator(".roomListContent1009").count()==1
  first=p.evaluate('()=>roomAdapter753().read()')
  p.locator('button[onclick="roomSet385(0,\'save\')"]').click()
  assert p.evaluate('()=>s.roomPresetFigures1013[0].ribbon.x')==31
  p.evaluate('()=>{s.roomFigures1012={...s.roomFigures1012,ribbon:{ribbon:{x:72,foot:90}}};s.roomFree499=[];roomFavorites385()}')
  second=p.evaluate("()=>roomAdapter753().read()")
  p.locator('button[onclick="roomSet385(1,\'save\')"]').click()
  p.locator('button[onclick="roomSet385(0,\'wear\')"]').click()
  assert p.evaluate('()=>roomAdapter753().read()')==first
  assert p.evaluate('()=>s.roomFigures1012.aqua.aqua.x')==22
  p.locator('button[onclick="roomSet385(1,\'wear\')"]').click()
  assert p.evaluate('()=>roomAdapter753().read().figures.ribbon.x')==72
  assert p.evaluate('()=>roomAdapter753().read()')==second
  state=p.evaluate('()=>JSON.stringify(s)')
  p.evaluate('()=>{window.oldsave1013=save;save=()=>false}')
  for action in ['wear','clear','save']:
   p.locator(f'button[onclick="roomSet385(0,\'{action}\')"]').click()
   assert p.get_by_role('alert').filter(has_text='ほぞん できなかったよ').count()==1
   assert p.evaluate('()=>JSON.stringify(s)')==state,action
  p.evaluate('()=>{save=oldsave1013}')
  p.locator('button[onclick="roomSet385(0,\'clear\')"]').click()
  assert p.evaluate('()=>s.roomPresetFigures1013[0]===null&&s.roomLayouts523[0]===null&&roomSets356()[0]===null')
  p.evaluate('()=>{s.hmRoomSets356[2]={};s.roomLayouts523[2]=[];s.roomPresetFigures1013[2]=null;roomFavorites385()}')
  p.locator('button[onclick="roomSet385(2,\'wear\')"]').click()
  assert p.evaluate('()=>roomAdapter753().read().figures.ribbon.x')==72
  p.locator(".roomListContent1009 button[onclick=\"hmPersonalRoom()\"]").click()
  assert p.locator("[data-room-favorites1023]").count()==1
  p.locator("[data-room-favorites1023]").click()
  back=p.locator("[data-room-list-back1025]")
  assert back.bounding_box()['height']>=44
  assert back.evaluate("b=>{const r=b.getBoundingClientRect();return b===document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)}")
  back.click()
  assert p.locator("[data-room-favorites1023]").count()==1
  print(width,'upper room return PASS',flush=True)
  print(width,'two presets, duplicate furniture/layers, character positions, other room isolation, failed save/wear/clear rollback, clear, old preset PASS',flush=True)
 assert not errors,errors
 c.close()
