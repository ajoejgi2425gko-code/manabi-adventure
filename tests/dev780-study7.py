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
  p.route('https://hm764.test/**',route)
  p.set_content('<base href="https://hm764.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("s.events740={arrival:true,school:true,shop:true,room:true};s.storyAutoVoice611=false;gradeMenu45('1','math')")
  def click(action):
   loc=p.locator('button[onclick='+__import__('json').dumps(action,ensure_ascii=False)+']')
   assert loc.count()==1,action
   r=loc.bounding_box();assert r and r['y']>=0 and r['y']+r['height']<=height+1,(action,r)
   loc.click(timeout=3000)
  def view(kind):
   q=p.locator('.hands-'+kind+'763');assert q.count()==1,kind
   assert q.locator('.dialog763 .dialogName759').inner_text()=='リボン'
   assert q.locator('.activityBuddy691 img').evaluate('i=>i.decode().then(()=>i.naturalWidth>0)')
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1&&document.documentElement.scrollHeight<=innerHeight+1'),kind
  def click(action):
   loc=p.locator('button[onclick='+__import__('json').dumps(action,ensure_ascii=False)+']');assert loc.count()==1,action
   loc.click(timeout=3000)
  def start(fn,kind):
   p.evaluate("gradeMenu45('1','math')");p.evaluate(fn+'()');view(kind)
   if width==844:p.screenshot(path=str(root/f'docs/dev780-study-{kind}.png'))
  start('paradeStart156','parade');a=p.evaluate('(()=>{let q=parade156.tasks[0];return [q.right?q.a.length-q.rank:q.rank-1,q.a.length]})()');click(f'paradePick156({(a[0]+1)%a[1]})');assert p.evaluate('parade156.hint');click(f'paradePick156({a[0]})');assert p.evaluate('parade156.done');click('paradeNext156()');assert p.evaluate('parade156.i===1');view('parade');print('PASS',width,'parade',flush=True)
  start('busStart157','bus');click('busCheck157()');assert p.evaluate('bus157.hint');q=p.evaluate('bus157.tasks[0]');
  for delta in q[1:]:
   for _ in range(abs(delta)):click(f'busMove157({1 if delta>0 else -1})')
   click('busCheck157()')
  assert p.evaluate('bus157.step===2');click('busNext157()');assert p.evaluate('bus157.i===1');view('bus');print('PASS',width,'bus',flush=True)
  start('placeStart158','place');click('placeCheck158()');assert p.evaluate('place158.hint');n=p.evaluate('place158.tasks[0]');
  for typ,count in [('t',n//10),('u',n%10)]:
   for _ in range(count):click(f"placeMove158('{typ}',1)")
  click('placeCheck158()');assert p.evaluate('place158.done');click('placeNext158()');assert p.evaluate('place158.i===1');view('place');print('PASS',width,'place',flush=True)
  start('exchangeStart164','exchange');a,c=p.evaluate('[exchange164.t+1,exchange164.u-10]');wrong=next(x for x in p.evaluate('exchange164.options166') if x!=[a,c]);click(f'exchangePredict166({wrong[0]},{wrong[1]})');assert p.evaluate('exchange164.hint166');click(f'exchangePredict166({a},{c})');assert p.evaluate('exchange164.done');click('exchangeNext164()');assert p.evaluate('exchange164.i===1');view('exchange');print('PASS',width,'exchange',flush=True)
  start('tenStart143','ten');click('tenCheck143()');assert p.evaluate('ten143.hint');
  for i in range(10):click(f'tenPick143({i})')
  click('tenCheck143()');assert p.evaluate('ten143.phase===1');a=p.evaluate('ten143.tasks[0]-10');wrong=next(x for x in p.evaluate('ten143.options') if x!=a);click(f'tenAnswer143({wrong})');assert p.evaluate('ten143.hint');click(f'tenAnswer143({a})');assert p.evaluate('ten143.phase===2');click('tenNext143()');assert p.evaluate('ten143.i===1');view('ten');print('PASS',width,'ten',flush=True)
  start('sceneStart147','scene');a,bnum,op=p.evaluate('scene147.tasks[0].slice(2)');wrong='−' if op=='+' else '+';click(f"scenePick147('{wrong}')");assert p.evaluate('scene147.hint');click(f"scenePick147('{op}')");assert p.evaluate('scene147.phase===1');ans=a+bnum if op=='+' else a-bnum;wrong=next(x for x in p.evaluate('scene147.options') if x!=ans);click(f'sceneAnswer147({wrong})');assert p.evaluate('scene147.hint');click(f'sceneAnswer147({ans})');assert p.evaluate('scene147.phase===2');click('sceneNext147()');assert p.evaluate('scene147.i===1');view('scene');print('PASS',width,'scene',flush=True)
  start('fruitStart153','fruit');pile=p.evaluate('fruit153.pile');click(f'fruitSort153({(pile[0]+1)%3})');assert p.evaluate('fruit153.hint');
  for i in pile:click(f'fruitSort153({i})')
  counts=p.evaluate('fruit153.counts');i=counts.index(max(counts));click(f'fruitAnswer153({(i+1)%3})');assert p.evaluate('fruit153.hint');click(f'fruitAnswer153({i})');assert p.evaluate('fruit153.phase===2');a=max(counts)-min(counts);click(f'fruitAnswer153({a})');assert p.evaluate('fruit153.phase===3');view('fruit');print('PASS',width,'fruit complete',flush=True)
  p.locator('.handsHeader763 .studyNav630 button').first.click();assert p.locator('.academy291').count()==1
  assert not errors,errors
  print('PASS',width,height,'all 7; no JS exceptions',flush=True);p.close()
 b.close()
