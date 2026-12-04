from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
shim='<script>const mem772={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem772[k]??null,setItem:(k,v)=>mem772[k]=String(v),removeItem:k=>delete mem772[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(844,390),(667,375),(1366,768),(760,425)]:
  if len(sys.argv)>1 and int(sys.argv[1])!=width:continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(5000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm772.test/**',route);p.set_content('<base href="https://hm772.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("""()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.adventure={...n.adventure,cleared:['pond','star']};hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.hmCatalog349={owned:Object.keys(HMCatalog349.items),active:{}};s.roomMity735=true;s.roomFriend736='aqua';save();}""")
  read='Object.fromEntries(HMRoom755.ids.map(f=>[f,roomAdapter753(f).read()]))'
  def check(stage,id):
   el=stage.locator('[data-room-item='+id+']');assert el.is_visible();assert el.locator('img').evaluate('i=>i.decode().then(()=>i.naturalWidth===448)')
   d=stage.evaluate('e=>{const r=e.getBoundingClientRect(),c=e.querySelector(".windowCurtain772:not([hidden])").getBoundingClientRect(),bg=getComputedStyle(e).backgroundImage;return {rect:[(c.x-r.x)/r.width,(c.y-r.y)/r.height,c.width/r.width,c.height/r.height],bg}}')
   n=2823 if '2823' in d['bg'] else 2352 if '2352' in d['bg'] else 1672 if 'wide724' in d['bg'] else 1254;h=1254 if n==1254 else 941
   expect=p.evaluate(f'HMRoomWindow772.bounds({n})');expect=[expect[0]/n,expect[1]/h,expect[2]/n,expect[3]/h]
   assert max(abs(a-b) for a,b in zip(d['rect'],expect))<.006,(d,expect)
   return n
  for f in (sys.argv[2].split(',') if len(sys.argv)>2 else ['ribbon','aqua','flare','flora','luna','stella'] if width!=760 else ['ribbon']):
   p.evaluate(f"roomVisit756('{f}')");p.get_by_role('button',name='もようがえ',exact=True).click();ed=p.locator('.roomEditor755');stage=ed.locator('.roomFree499');others=lambda:{k:v for k,v in p.evaluate(read).items() if k!=f};before=others()
   ed.locator('[data-room-category754=curtain]').click();ed.locator('[data-id=curtainrose],[data-fpick=curtainrose]').click();ed.get_by_role('button',name='まどに おく',exact=True).click();ratio=check(stage,'curtainrose');assert p.evaluate(read)[f]['positions'][0]['x']==12
   old=p.evaluate(read)[f];ed.locator('[data-id=curtainstar],[data-fpick=curtainstar]').click();ed.get_by_role('button',name='おく',exact=True).click();check(stage,'curtainstar');assert [v['id'] for v in p.evaluate(read)[f]['positions']]==['curtainstar'];assert ed.locator('#roomSmall504,#friendSmall551').is_disabled()
   ed.get_by_role('button',name='↶ もどす',exact=True).click();check(stage,'curtainrose');assert p.evaluate(read)[f]==old
   if f=='ribbon':
    # Patterns keep the same wide geometry; no saved curtain coordinates change.
    ed.locator('[data-room-category754=wall]').click();ed.locator('[data-finish720=wallpattern1]').click();assert check(stage,'curtainrose')==ratio;assert p.evaluate(read)[f]['positions']==old['positions'];ed.get_by_role('button',name='↶ もどす',exact=True).click()
    ed.locator('[data-room-category754=wall]').click();ed.locator('[data-finish720=rose]').click();assert check(stage,'curtainrose')==1254;assert p.evaluate(read)[f]['positions']==old['positions'];p.screenshot(path=str(root/f'docs/dev775-square-{width}.png'));ed.get_by_role('button',name='↶ もどす',exact=True).click();assert check(stage,'curtainrose')==ratio
   assert others()==before
   ed.get_by_role('button',name='できた！',exact=True).click();visit=p.locator('.roomVisit756 .roomFree499');visitRatio=check(visit,'curtainrose');assert p.evaluate(read)[f]==old
   if f=='ribbon':p.screenshot(path=str(root/f'docs/dev775-window-{width}.png'))
   print('PASS',width,f,'edit',ratio,'visit',visitRatio,'replace undo individual state',flush=True)
  assert not errors,errors;p.close()
 b.close()
