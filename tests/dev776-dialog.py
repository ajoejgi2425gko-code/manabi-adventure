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
  p.route('https://hm763.test/**',route)
  p.set_content('<base href="https://hm763.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};save();friendshipOpen510('aqua')}")
  p.evaluate("gradeMenu45('1','math')")
  school=p.locator('.academyHero291 .dialog759')
  assert school.locator('.dialogName759').inner_text()=='レイディ先生'
  assert school.evaluate("e=>getComputedStyle(e,'::after').backgroundImage.includes('dialog-frame775')")
  p.evaluate('hmShop()')
  shop=p.locator('.shopWelcome735')
  assert shop.locator('.dialogName759').inner_text()=='きらら'
  assert shop.evaluate("e=>getComputedStyle(e,'::after').backgroundImage.includes('dialog-frame775')")
  p.screenshot(path=str(root/f'docs/dev776-shop-{width}.png'))
  p.evaluate('clockStart96()')
  teacher=p.locator('.clockTeacher762')
  assert teacher.evaluate("e=>e.getBoundingClientRect().bottom<=innerHeight+1")
  assert teacher.locator('.dialogName759').inner_text()=='レイディ先生'
  p.locator('button[onclick="clockCheck96()"]').click()
  assert p.evaluate('clock96.hint===true')
  p.locator('.clockHands762 [data-hand=hour]').click()
  r=p.locator('.clock96').bounding_box()
  p.mouse.click(r['x']+r['width']*.9,r['y']+r['height']*.5)
  p.locator('button[onclick="clockCheck96()"]').click()
  assert p.evaluate('clock96.ok===true')
  p.screenshot(path=str(root/f'docs/dev776-clock-{width}.png'))
  p.evaluate("friendshipOpen510('aqua')")
  assert p.locator('.friendHistory716 .dialogName759').count()>=1
  p.locator('button[onclick="friendshipPick510(0)"]').click();assert p.locator('.friendReply512 .dialogName759').inner_text()=='アクア'
  assert p.locator('.friendReply512').evaluate("e=>getComputedStyle(e,'::after').backgroundImage.includes('dialog-frame775')");p.screenshot(path=str(root/f'docs/dev776-friend-{width}.png'));before=p.evaluate("hmState().life.bonds.aqua");p.locator('button[onclick="friendshipFinish510()"]').click();assert p.evaluate("hmState().life.bonds.aqua")==min(20,before+1);assert p.evaluate("friendshipRead510(hmState().friendship510).aqua.length===1")
  print('PASS',width,height,'friendship nameplate, selection, save once; JS errors',errors,flush=True);assert not errors;p.close()
 b.close()
