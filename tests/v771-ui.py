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
  def shot(label):
   p.locator('img:visible').evaluate_all('a=>Promise.all(a.map(i=>i.decode().catch(()=>null)))')
   p.screenshot(path=str(root/f'docs/v771-{label}-{width}.png'))
  read='Object.fromEntries(HMRoom755.ids.map(f=>[f,roomAdapter753(f).read()]))';before=p.evaluate(read)
  for f in ['ribbon','aqua','flare','flora','luna','stella']:
   p.evaluate(f"roomVisit756('{f}')")
   room=p.locator('[data-room-visit756='+f+']');assert room.count()==1
   assert room.locator('[data-role755=resident] img').evaluate('i=>i.decode().then(()=>i.naturalWidth>0)')
   if f=='ribbon':shot('room')
   room.get_by_role('button',name='もようがえ',exact=True).click()
   ed=p.locator('[data-room-editor755='+f+']');assert ed.count()==1
   stage=ed.locator('.roomFree499').bounding_box();shelf=ed.locator('.roomControls755').bounding_box();
   if f=='ribbon':
    print('room edit stage',width,stage,flush=True)
    if width==844: assert stage['width']>=650
    ratio=ed.locator('.panoramaStage724').evaluate("e=>[getComputedStyle(e).backgroundImage,getComputedStyle(e,'::after').backgroundImage]")
    print('room backgrounds',ratio,flush=True)
    assert ed.locator('.panoramaStage724').evaluate('e=>Promise.all([getComputedStyle(e).backgroundImage,getComputedStyle(e,"::after").backgroundImage].map(async v=>{const i=new Image();i.src=v.slice(5,-2);await i.decode();return i.naturalWidth>0})).then(a=>a.every(Boolean))')
    if width==844: assert all(('2352' in x or '2823' in x) for x in ratio),ratio
   assert shelf['y']>=stage['y']+stage['height']-2,(stage,shelf)
   if f=='ribbon':
    resident=ed.locator('[data-role755=resident]').bounding_box()
    print('resident ratio',width,resident['height']/stage['height'],flush=True)
    assert resident['height']/stage['height']>=.54
   assert p.evaluate(read)==before
   assert shelf['y']+shelf['height']<=height+1
   piece=ed.locator('.roomPiece499').first;box=piece.bounding_box()
   p.mouse.move(box['x']+box['width']/2,box['y']+box['height']/2);p.mouse.down();p.mouse.move(box['x']+box['width']/2+12,box['y']+box['height']/2,steps=5);p.mouse.up()
   assert p.evaluate(read)[f]!=before[f],f
   ed.get_by_role('button',name='↶ もどす',exact=True).click()
   assert p.evaluate(read)==before,f
   if f=='ribbon':shot('edit')
   ed.get_by_role('button',name='できた！',exact=True).click();assert room.count()==1
  p.evaluate('playRoom()');p.locator('[data-tab761=dress]').click();g=p.locator('.dressGrid284')
  assert g.is_visible();assert g.bounding_box()['y']<height/2
  tabs=p.locator('.closetTabs761');panel=p.locator('.closetPage761[data-page761=dress]')
  assert tabs.locator('img').count()==3
  assert tabs.locator('img').evaluate_all('a=>Promise.all(a.map(i=>i.decode().then(()=>i.naturalWidth>0)))')==[True]*3
  rail=tabs.bounding_box();catalog=panel.bounding_box();assert rail['x']+rail['width']<=catalog['x']+2,(rail,catalog)
  assert catalog['y']+catalog['height']<=height+1
  print('wardrobe rail',width,rail,catalog,flush=True)
  assert g.locator('button').count()>=12;shot('closet')
  p.locator('button[onclick="choose240(0)"]').click();assert p.locator('button[onclick="choose240(0)"]').get_attribute('aria-pressed')=='true'
  p.locator('[data-tab761=accessory]').click();p.locator('button[onclick="hmAccessoryChoose312(\'pond\')"]').click()
  assert p.locator('.dressStage284 [data-jewel=pond] img').evaluate('i=>i.decode().then(()=>i.naturalWidth>0)')
  shot('accessory')
  p.locator('button[onclick="hmAccessoryChoose312(\'pond\')"]').click()
  assert p.locator('.dressStage284 [data-jewel=pond]').count()==0
  p.evaluate('hmChapters();hmDiary()')
  card=p.locator('.albumCard759:has(img)').first
  card.locator('img').evaluate('i=>i.decode()')
  rect=card.locator('img').bounding_box();print('image slot',width,rect,flush=True)
  assert rect['width']>=120 and rect['height']>=75
  shot('album');card.click();assert p.locator('.albumFull759').evaluate('i=>i.decode().then(()=>i.naturalWidth>0)')
  p.locator('.albumBack759').click();assert p.locator('.albumList759').count()==1
  assert not errors,errors
  print('PASS',width,height,'six rooms drag+undo / independent storage / wardrobe selection and jewel / album view',flush=True);p.close()
 b.close()
