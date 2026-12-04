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
  p.evaluate("s.events740={arrival:true,school:true,shop:true,room:true};s.storyAutoVoice611=false;gradeMenu45('1','math')")
  def click(action):
   loc=p.locator('button[onclick='+__import__('json').dumps(action)+']')
   assert loc.count()==1,action
   r=loc.bounding_box();assert r and r['y']>=0 and r['y']+r['height']<=height+1,(action,r)
   loc.click(timeout=3000)
  def view(kind):
   q=p.locator('.hands-'+kind+'763');assert q.count()==1,kind
   assert q.locator('.dialog763 .dialogName759').inner_text()=='リボン'
   assert q.locator('.activityBuddy691 img').evaluate('i=>i.decode().then(()=>i.naturalWidth>0)')
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1&&document.documentElement.scrollHeight<=innerHeight+1')
   assert q.locator('.handsVisual763').bounding_box()['height']>=100
   # Both columns visible, no clipped primary actions. Some longer feedback may scroll inside a panel.
   for x in q.locator('.handsActions763 button:visible').all():
    r=x.bounding_box();assert r and r['y']+r['height']<=height+1,(kind,x.inner_text(),r)
  def start(fn,kind):
   p.evaluate("gradeMenu45('1','math')");p.evaluate(fn+'()');view(kind)
   if width==844:p.screenshot(path=str(root/f'docs/dev780-study-{kind}.png'))
  start('shapeStart149','shape');click('shapeCheck149()');assert p.evaluate('shape149.hint');click("shapeSelect149('tri')");click('shapeCheck149()');assert p.evaluate('shape149.j===1');click("shapeSelect149('square')");click('shapeCheck149()');click("shapeSelect149('rect')");click('shapeCheck149()');click('shapeNext149()');assert p.evaluate('shape149.i===1');view('shape')
  start('ribbonStart150','ribbon');click('ribbonAlign150()');correct=p.evaluate("(()=>{let q=ribbon150.tasks[0];return q.a===q.b?'same':q.a>q.b?'red':'blue'})()");wrong=next(x for x in ['red','blue','same'] if x!=correct);click(f"ribbonAnswer150('{wrong}')");assert p.evaluate('ribbon150.hint');click(f"ribbonAnswer150('{correct}')");assert p.evaluate('ribbon150.done');click('ribbonNext150()');assert p.evaluate('ribbon150.i===1');view('ribbon')
  for kind,fn,state,move,answer,nxt,counts in [('area','areaStart151','area151','areaFill151','areaAnswer151','areaNext151','area151.tasks[0].map(x=>x[0]*x[1])'),('water','waterStart152','water152','waterPour152','waterAnswer152','waterNext152','water152.tasks[0]')]:
   start(fn,kind);a,c=p.evaluate(counts)
   for k,n in enumerate([a,c]):
    for i in range(n):click(f'{move}({k})')
   correct='same' if a==c else 'red' if a>c else 'blue';wrong=next(x for x in ['red','blue','same'] if x!=correct);click(f"{answer}('{wrong}')");assert p.evaluate(state+'.hint');click(f"{answer}('{correct}')");assert p.evaluate(state+'.done');click(nxt+'()');assert p.evaluate(state+'.i===1');view(kind)
  for kind,fn,state,move,check,answer,nxt in [('carry','carryStart145','carry145','carryMove145','carryCheck145','carryAnswer145','carryNext145'),('borrow','borrowStart146','borrow146','borrowMove146','borrowCheck146','borrowAnswer146','borrowNext146')]:
   start(fn,kind);a,c=p.evaluate(state+'.tasks[0]');click(check+'()');assert p.evaluate(state+'.hint');n=10-a if kind=='carry' else c
   for i in range(n):click(move+'(1)')
   click(check+'()');assert p.evaluate(state+'.phase===1');correct=a+c if kind=='carry' else a-c;wrong=next(x for x in p.evaluate(state+'.options') if x!=correct);click(f'{answer}({wrong})');assert p.evaluate(state+'.hint');click(f'{answer}({correct})');assert p.evaluate(state+'.phase===2');click(nxt+'()');assert p.evaluate(state+'.i===1');view(kind)
  p.locator('.handsHeader763 .studyNav630 button').first.click();assert p.locator('.academy291').count()==1
  assert not errors,errors
  print('PASS',width,height,'6 activities: real buttons, wrong/correct, next question, no document overflow, visible controls, image decode, return; no JS exceptions',flush=True);p.close()
 b.close()
