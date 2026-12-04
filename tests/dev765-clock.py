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
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(9000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm762.test/**',route)
  p.set_content('<base href="https://hm762.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("s.events740={arrival:true,school:true,shop:true,room:true};gradeMenu45('1','math')")
  p.evaluate('clockStart96()');assert p.locator('.clockTeacher762').inner_text().startswith('レイディ先生');p.locator('.clockTeacher762 img').evaluate('i=>i.decode()');p.locator('.clockFriends762 img[alt="ミティ"]').evaluate('i=>i.decode()')
  assert p.locator('.clockHands762').is_visible();assert p.locator('.clockTeacher762').evaluate('e=>e.getBoundingClientRect().bottom<=innerHeight+1');dial=p.locator('.clock96');assert dial.bounding_box()['height']>=130
  p.locator('.clockCast765 img').evaluate_all('a=>Promise.all(a.map(i=>i.decode()))');p.screenshot(path=str(root/f'docs/dev765-clock-{width}.png'));assert p.locator('.clockFrame765').is_visible();assert p.locator('.clockQuestion761').evaluate('e=>{const r=e.getBoundingClientRect(),b=e.closest(".clockBody761").getBoundingClientRect();return r.top>=b.top&&r.bottom<=b.bottom}');assert p.locator('.clockSide761').evaluate('e=>e.scrollHeight<=e.clientHeight+2');assert p.evaluate('document.documentElement.scrollHeight<=innerHeight+1');p.locator('button[onclick="clockCheck96()"]').click();assert p.evaluate('clock96.hint===true');assert 'もういちど' in p.locator('.clockTeacher762').inner_text()
  p.locator('.clockHands762 [data-hand=hour]').click();r=dial.bounding_box();p.mouse.click(r['x']+r['width']*.9,r['y']+r['height']*.5);assert p.evaluate('clock96.t===180')
  p.locator('button[onclick="clockCheck96()"]').click();assert p.evaluate('clock96.ok===true');assert 'ぴったり' in p.locator('.clockTeacher762').inner_text()
  p.locator('button[onclick="clockNext96()"]').click();assert p.evaluate('clock96.i===1&&clock96.t===0')
  if width==844:p.screenshot(path=str(root/'docs/dev765-clock-next.png'))
  # Remaining two questions: exercise original increment buttons and completion route.
  for i in [1,2]:
   target=p.evaluate('clock96.tasks[clock96.i]');hour,minute=divmod(target,60)
   for _ in range(hour):p.locator('button[onclick="clockMove96(60)"]').click()
   for _ in range(minute//5):p.locator('button[onclick="clockMove96(5)"]').click()
   assert p.evaluate('clock96.t')==target
   p.locator('button[onclick="clockCheck96()"]').click();assert p.evaluate('clock96.ok===true')
   p.locator('button[onclick="clockNext96()"]').click()
  assert p.evaluate('clock96.i===3');assert p.locator('.clockFrame765').count()==0
  p.evaluate('gradeMenu45()');assert p.locator('.academyHero291 .dialog762 .dialogName759').inner_text()=='レイディ先生'
  p.evaluate('hmShop()');assert p.locator('.shopWelcome735 .dialogName759').inner_text()=='きらら'
  print('PASS',width,height,'clock layout / actual image decode / clock teacher and Mity / direct hand touch / correct and wrong / shop and school dialogue',flush=True)
  assert not errors,errors;p.close()
 b.close()
