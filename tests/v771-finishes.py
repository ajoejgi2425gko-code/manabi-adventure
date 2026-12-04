from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
shim='<script>const mem766={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem766[k]??null,setItem:(k,v)=>mem766[k]=String(v),removeItem:k=>delete mem766[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'

with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(844,390),(760,425),(1366,768)]:
  if len(sys.argv)>1 and sys.argv[1].isdigit() and width!=int(sys.argv[1]):continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(5000);p.on('pageerror',lambda e:errors.append(str(e)))
  missing=[]
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:missing.append(path);r.abort()
  p.route('https://hm766.test/**',route);p.set_content('<base href="https://hm766.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("""()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.adventure={...n.adventure,cleared:['pond','star']};hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.hmCatalog349={owned:Object.keys(HMCatalog349.items),active:{}};s.roomMity735=true;s.roomFriend736='aqua';save();}""")
  read='Object.fromEntries(HMRoom755.ids.map(f=>[f,roomAdapter753(f).read()]))'
  for f in ([] if '--fixture-only' in sys.argv else ([sys.argv[2]] if len(sys.argv)>2 and sys.argv[2] in ['ribbon','aqua','flare','flora','luna','stella'] else (['ribbon','aqua','flare','flora','luna','stella'] if width==844 else ['ribbon']))):
   p.evaluate(f"roomVisit756('{f}')");p.get_by_role('button',name='もようがえ',exact=True).click();ed=p.locator('.roomEditor755');stage=ed.locator('.roomFree499');others=lambda:{k:v for k,v in p.evaluate(read).items() if k!=f};before=others()
   ed.locator('[data-room-category754=wall]').click();ed.locator('[data-finish720=wallpattern1]').click();assert p.evaluate(read)[f]['finish']['wall']=='wallpattern1'
   assert stage.locator('.finishWall643').evaluate("e=>getComputedStyle(e).display!=='none'&&getComputedStyle(e).maskImage.includes('mask')")
   ed.locator('[data-room-category754=floor]').click();ed.locator('[data-finish720=floorpattern1]').click();assert p.evaluate(read)[f]['finish']['floor']=='floorpattern1'
   assert stage.locator('.finishFloor643').evaluate("e=>getComputedStyle(e).display!=='none'&&getComputedStyle(e).clipPath.includes('polygon')")
   ed.locator('[data-room-category754=curtain]').click();ed.locator('[data-id=curtainrose],[data-fpick=curtainrose]').click();ed.get_by_role('button',name='まどに おく',exact=True).click()
   curtain=ed.locator('.roomPiece499');st=stage.bounding_box();bb=curtain.bounding_box();assert abs((bb['x']+bb['width']/2-st['x'])/st['width']-.12)<.015,(st,bb)
   assert p.evaluate(read)[f]['positions'][0]['x']==12
   bg=stage.evaluate("e=>[getComputedStyle(e).backgroundImage,getComputedStyle(e,'::after').backgroundImage,getComputedStyle(e.querySelector('.finishWall643')).maskImage]")
   print(width,f,'pattern curtain',bg,flush=True)
   if width==760:assert all('2352' in x or '2823' in x for x in bg),bg
   if width==844 and f=='ribbon':p.locator('img:visible').evaluate_all('a=>Promise.all(a.map(i=>i.decode().catch(()=>null)))');p.screenshot(path=str(root/'docs/v771-pattern-844.png'))
   ed.locator('[data-room-category754=wall]').click();ed.locator('[data-finish720=rose]').click();assert not stage.evaluate("e=>e.classList.contains('panoramaStage724')");assert p.evaluate(read)[f]['positions'][0]['x']==12
   ed.get_by_role('button',name='↶ もどす',exact=True).click();assert stage.evaluate("e=>e.classList.contains('panoramaStage724')");assert p.evaluate(read)[f]['positions'][0]['x']==12
   assert others()==before
   ed.get_by_role('button',name='できた！',exact=True).click()
   print('PASS finish operations',width,f,flush=True)
  if width==844 and ('--fixture' in sys.argv or '--fixture-only' in sys.argv):
   # Furnished QA fixture uses owned assets and adapter; never production default data.
   p.evaluate("""()=>{const a=roomAdapter753('ribbon');const positions=[['furn662-2',32,76,1.12],['furn644-3',49,74,1.1],['furn644-1',21,87,1.15],['rug565',55,87,1.15],['furn662-1',55,80,1],['furn644-5',65,85,1],['furn662-5',79,74,1],['petbed',87,83,1],['curtainrose',12,26,1.3]].map(([id,x,y,scale])=>({id,x,y,scale}));HMRoom753.change(a,()=>({positions,finish:{}}));roomVisit756('ribbon')}""")
   p.get_by_role('button',name='もようがえ',exact=True).click()
   stage=p.locator('.roomFree499');rect=stage.bounding_box()
   results=stage.locator('.roomPiece499').evaluate_all('a=>a.map(e=>({name:e.getAttribute("aria-label"),factor:Number(e.dataset.roomPerspective769),x:e.style.left,y:e.style.top}))')
   print('fixture perspective',results,flush=True)
   assert any(x['factor']>1.1 for x in results)
   for box in stage.locator('.roomPiece499').all():
    bb=box.bounding_box();assert bb['x']>=rect['x']-1 and bb['x']+bb['width']<=rect['x']+rect['width']+1 and bb['y']>=rect['y']-1 and bb['y']+bb['height']<=rect['y']+rect['height']+1,(bb,rect)
   p.locator('img:visible').evaluate_all('a=>Promise.all(a.map(i=>i.decode().catch(()=>null)))');p.screenshot(path=str(root/'docs/v771-furnished-844.png'))
  assert not errors,errors;assert not [x for x in missing if '768-' in x or 'ornament771-' in x],missing
  print('PASS',width,'wall/floor pattern, curtain anchor, square fallback, undo, other rooms unchanged',flush=True);p.close()
 b.close()
