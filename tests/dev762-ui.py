from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
# CSS inline base URLs point to actual assets through the route.
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
shim='<script>const mem762={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem762[k]??null,setItem:(k,v)=>mem762[k]=String(v),removeItem:k=>delete mem762[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(844,390),(667,375),(1366,768)]:
  if len(sys.argv)>1 and width!=int(sys.argv[1]):continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(4000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm762.test/**',route)
  p.set_content('<base href="https://hm762.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.keepsakes=['aqua'];n.displayKeepsakes=['aqua'];hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.roomMity735=true;s.roomFriend736='aqua';let i=0;for(const f of HMRoom755.ids){const a=roomAdapter753(f);HMRoom753.change(a,v=>({...v,positions:[{id:'rug565',x:25+8*i++,y:78,scale:1}]}));}save();hmPersonalRoom()}")
  read='Object.fromEntries(HMRoom755.ids.map(f=>[f,roomAdapter753(f).read()]))';before=p.evaluate(read)
  for f in ['ribbon','aqua','flare','flora','luna','stella']:
   if f!='ribbon':
    p.evaluate('hmFriendClub()');p.locator('[data-friend734='+f+']').click();p.locator('.friendDetail734').get_by_role('button',name='おへや',exact=True).click()
   room=p.locator('[data-room-visit756='+f+']');assert room.count()==1
   assert room.locator('.roomVisitActions762 button').count()==3 and room.locator('.roomControls755').count()==0
   assert room.locator('[data-role755=resident] img').evaluate('i=>i.decode().then(()=>i.naturalWidth>0)')
   assert room.locator('.roomVisitActions762 img').evaluate_all('a=>Promise.all(a.map(i=>i.decode())).then(()=>a.every(i=>i.naturalWidth>0))')
   assert room.locator('.roomFree499').bounding_box()['height']>=200
   if width==844 and f=='ribbon':
    p.screenshot(path=str(root/'docs/dev762-room.png'))
    assert room.locator('[data-role755=guest]').count()==1 and room.locator('.mityGuest734').count()==1
   room.get_by_role('button',name='もようがえ',exact=True).click();ed=p.locator('[data-room-editor755='+f+']');assert ed.count()==1 and ed.locator('.roomControls755').is_visible()
   if width==844 and f=='ribbon':p.screenshot(path=str(root/'docs/dev762-room-edit.png'))
   ed.get_by_role('button',name='できた！',exact=True).click();assert room.count()==1
   room.get_by_role('button',name='‹ もどる',exact=True).click()
  assert p.evaluate(read)==before
  p.evaluate('clockStart96()');assert p.locator('.clockTeacher762').inner_text().startswith('レイディ先生');p.locator('.clockTeacher762 img').evaluate('i=>i.decode()');p.locator('.clockFriends762 img[alt="ミティ"]').evaluate('i=>i.decode()')
  assert p.locator('.clockHands762').is_visible();assert p.locator('.clockTeacher762').evaluate('e=>e.getBoundingClientRect().bottom<=e.parentElement.getBoundingClientRect().bottom+1');dial=p.locator('.clock96');assert dial.bounding_box()['height']>=130
  p.locator('button[onclick="clockCheck96()"]').click();assert p.evaluate('clock96.hint===true');assert 'もういちど' in p.locator('.clockTeacher762').inner_text()
  p.locator('.clockHands762 [data-hand=hour]').click();r=dial.bounding_box();p.mouse.click(r['x']+r['width']*.9,r['y']+r['height']*.5);assert p.evaluate('clock96.t===180')
  p.locator('button[onclick="clockCheck96()"]').click();assert p.evaluate('clock96.ok===true');assert 'ぴったり' in p.locator('.clockTeacher762').inner_text()
  p.locator('button[onclick="clockNext96()"]').click();assert p.evaluate('clock96.i===1&&clock96.t===0')
  if width==844:p.screenshot(path=str(root/'docs/dev762-clock.png'))
  p.evaluate('gradeMenu45()');assert p.locator('.academyHero291 .dialog762 .dialogName759').inner_text()=='レイディ先生'
  p.evaluate('hmShop()');assert p.locator('.shopWelcome735 .dialogName759').inner_text()=='きらら'
  print('PASS',width,height,'six rooms / actual image decode / edit and return / independent state / clock teacher and Mity / direct hand touch / correct and wrong / shop and school dialogue',flush=True)
  assert not errors,errors;p.close()
 b.close()
