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
 for width,height in [(844,390),(667,375),(1366,768),(390,844)]:
  if len(sys.argv)>1 and width!=int(sys.argv[1]):continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(5000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm781.test/**',route);p.set_content('<base href="https://hm781.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("s.events740={arrival:true,school:true,shop:true,room:true};s.storyAutoVoice611=false;s.limit=999;englishMenu70()")
  def visible(sel):
   loc=p.locator(sel);assert loc.count()==1,sel
   loc.scroll_into_view_if_needed();assert loc.is_visible(),sel
   r=loc.bounding_box();assert r and r['width']>=30 and r['height']>=30,(sel,r)
  def bg(sel,name,prop='backgroundImage',pseudo=None):
   assert name in p.locator(sel).evaluate("(e,p)=>getComputedStyle(e,p.pseudo)[p.prop]",{'prop':prop,'pseudo':pseudo})
   assert p.evaluate("(name)=>{let i=new Image();i.src='assets/'+name;return i.decode().then(()=>i.naturalWidth>=1600)}",name)
  bg('.travel781','english781.webp');visible('button[onclick="englishPreview70(0)"]')
  p.locator('button[onclick="englishPreview70(0)"]').click();bg('.travel781','english781.webp');visible('button[onclick="englishStart70(0)"]')
  p.locator('button[onclick="englishStart70(0)"]').click()
  for i in range(6):
   correct=p.evaluate('eng70.options.indexOf(eng70.qs[eng70.i])');wrong=(correct+1)%3
   p.locator(f'button[onclick="englishPick70({wrong})"]').click();assert not p.evaluate('eng70.ok')
   p.locator(f'button[onclick="englishPick70({correct})"]').click();assert p.evaluate('eng70.ok')
   if i==0:
    p.evaluate('window.scrollTo(0,0)');p.screenshot(path=str(root/f'docs/v781-english-{width}.png'))
    if width>=667:
     for a in p.locator('.travelActions781 button').all():
      r=a.bounding_box();assert r and r['y']+r['height']<=height+1,(width,r)
   p.locator('button[onclick="englishNext70()"]').click()
  assert p.evaluate('eng70.i===eng70.qs.length');assert 'クリア' in p.locator('.travel781 h2').inner_text()
  print('PASS',width,'english preview and 6 questions wrong/correct/next',flush=True)
  p.evaluate('letterStart395()')
  print('letter state',p.evaluate('({k:session?.k,letterMode395,cls:app.firstElementChild?.className})'),flush=True)
  bg('.post781','post781.webp')
  n=p.evaluate('session.count610||5')
  for i in range(n):
   correct=p.evaluate('session.q.opts.indexOf(session.q.c)');assert correct>=0
   p.locator('#choice'+str(correct)).click();assert p.evaluate('session.locked')
   if i==0:p.screenshot(path=str(root/f'docs/v781-post-{width}.png'))
   p.locator('#next').click()
  assert p.locator('.success781').count()==1
  bg('.success781 .rehearsal712','success781.webp',pseudo='::after')
  assert p.locator('.success781 .rehearsal712').evaluate("e=>getComputedStyle(e,'::after').pointerEvents")=='none'
  p.screenshot(path=str(root/f'docs/v781-success-{width}.png'))
  visible('.studyAgain777');p.locator('.studyAgain777').click();assert p.locator('.academy776').count()==1
  assert not errors,errors
  print('PASS',width,'letter all questions, completion effect, school return',flush=True);p.close()
 b.close()
