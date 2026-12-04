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
 for width,height in [(844,390),(667,375),(1366,768)]:
  if len(sys.argv)>1 and width!=int(sys.argv[1]):continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(5000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm766.test/**',route)
  p.set_content('<base href="https://hm766.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.adventure={...n.adventure,cleared:['pond','star']};hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.eventCG710=['cg-school749.webp','cg757-c2e5.webp','cg757-c3e1.webp'];s.roomMity735=true;s.roomFriend736='aqua';s.hmJewels517=[];delete s.hmRoomCoord638;delete s.hmDressActive644;let i=0;for(const f of HMRoom755.ids){const a=roomAdapter753(f);HMRoom753.change(a,v=>({...v,positions:[{id:'rug565',x:25+8*i++,y:78,scale:1}]}));}save();hmPersonalRoom()}")
  p.evaluate("()=>{s.outfit240=0;s.hmJewels517=[];s.friendJewels553={};s.hmEarPositions774={};delete s.hmEarActive774;save()}")
  for f in ['ribbon','aqua','flare','flora','luna','stella']:
   p.evaluate('playRoom()' if f=='ribbon' else f"friendDress552('{f}')")
   panel=p.locator('[data-wardrobe774='+f+']');assert panel.count()==1
   assert panel.locator('.sceneView715').bounding_box()['width']>width*.40
   panel.locator('[data-tab761=dress]').click()
   assert panel.locator('.dressGrid284 button').count()>=2
   if f!='ribbon':panel.locator('[data-outfit774="0"]').click()
   panel.locator('[data-tab761=accessory]').click()
   assert panel.locator('select:visible').count()==0
   card=panel.locator('[data-jewel-card774="a703-3"]');assert card.is_visible();assert card.bounding_box()['height']<height*.30,card.bounding_box()
   card.click()
   ears=panel.locator('[data-ear774]');assert ears.count()==2
   assert ears.locator('img').evaluate_all('a=>Promise.all(a.map(i=>i.decode().then(()=>i.naturalWidth>0)))')==[True,True]
   left=panel.locator('[data-ear774=left]');right=panel.locator('[data-ear774=right]');assert left.bounding_box()['x']<right.bounding_box()['x']
   before=right.evaluate('e=>e.style.cssText');lb=left.bounding_box();p.mouse.move(lb['x']+lb['width']/2,lb['y']+lb['height']/2);p.mouse.down();p.mouse.move(lb['x']+lb['width']/2-4,lb['y']+lb['height']/2+3,steps=4);p.mouse.up();assert right.evaluate('e=>e.style.cssText')==before;left.focus();left.press('ArrowLeft');assert right.evaluate('e=>e.style.cssText')==before
   assert panel.locator('.jewelAdjust774').is_visible();panel.locator('.jewelAdjust774').get_by_role('button',name='＋',exact=True).click();assert right.evaluate('e=>e.style.cssText')==before
   if f in ['ribbon','aqua']:
    panel.locator('img:visible').evaluate_all('a=>Promise.all(a.map(i=>i.decode().catch(()=>null)))');p.screenshot(path=str(root/f'docs/dev786-wardrobe-{f}-{width}.png'))
   p.evaluate(f"roomVisit756('{f}')");assert p.locator('[data-role755=resident] [data-ear774]').count()==2
   p.evaluate('playRoom()' if f=='ribbon' else f"friendDress552('{f}')")
   panel.locator('[data-tab761=accessory]').click();assert panel.locator('[data-ear774]').count()==2
   # Verify the reward accessory still equips and removes independently of earrings.
   pendant=panel.locator('[data-jewel-card774=pond]');pendant.click();assert panel.locator('[data-edit774="pond:"]').count()==1;pendant.click();assert panel.locator('[data-edit774="pond:"]').count()==0
   assert panel.locator('[data-ear774]').count()==2
   print('PASS',width,f,'compact catalog, pair, independent adjustment, room, pendant',flush=True)
  assert p.evaluate('Object.keys(s.hmEarPositions774).length')==6
  assert not errors,errors
  p.close()
 b.close()
