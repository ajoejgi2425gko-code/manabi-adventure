from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json
root=Path(__file__).resolve().parents[1]; html=(root/'index.html').read_text(); w=int(sys.argv[1]) if len(sys.argv)>1 else 390
base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':740},service_workers='block'); page.set_default_timeout(8000); errors=[]; failed=[]; loaded=set()
 page.on('pageerror',lambda e:errors.append(str(e)));page.on('requestfailed',lambda r:failed.append(r.url));page.on('response',lambda r:loaded.add(r.url) if r.status==200 else None)
 def route(r):
  path=root/r.request.url.split(base,1)[1].split('?',1)[0];r.fulfill(path=str(path)) if path.is_file() else r.abort()
 page.route(base+'**',route)
 page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+html,wait_until='load',timeout=30000)
 page.evaluate("s.storyAutoVoice611=false;s.limit=999;gradeMenu45('1','math')")
 assert page.locator('.difficulty691 button').count()==4
 assert page.locator('.mix691').is_visible()
 if w==390:page.screenshot(path=str(root/'docs/dev691-study-menu.png'),full_page=True)
 for l in range(4):
  page.locator(f'.difficulty691 button[data-level="{l}"]').click()
  page.locator('button[onclick="start(\'add\')"]').first.click()
  assert page.evaluate('session.free507&&session.studyGrade691==="1"')
  a,operand=page.evaluate('session.q.t.match(/\\d+/g).map(Number)')[:2]
  if l==0: assert a+operand<=10
  elif l==1: assert a+operand>=11 and a<10 and operand<10
  elif l==2: assert a>=10 and operand>=10
  page.evaluate("leaveStudy630()")
 page.evaluate("s.studyAdaptive509={};setCount620(5);gradeMenu45('1','math')")
 page.locator('.difficulty691 button[data-level="3"]').click()
 page.locator('button[onclick="start(\'add\')"]').first.click()
 for j in range(3):page.evaluate('answer(session.q.opts.indexOf(session.q.c));next()')
 assert page.evaluate('studyAdaptive509("add").level===2')
 for j in range(2):page.evaluate('answer(session.q.opts.findIndex(x=>x!==session.q.c));answer(session.q.opts.indexOf(session.q.c));next()')
 assert page.evaluate('studyAdaptive509("add").level===1&&!session')
 for count in [5,20]:
  page.evaluate(f"gradeMenu45('1','math');setCount620({count})")
  page.locator('.mix691').click()
  assert page.evaluate(f'session.mix691.length==={count}&&session.count610==={count}')
  page.evaluate('leaveStudy630()')
 page.evaluate("gradeMenu45('1','math');setCount620(10);s.hmEconomy={...hmWallet295(),jewels:100}")
 page.locator('.mix691').click(); assert page.evaluate('session.mix691.length===10 && session.count610===10')
 order=[]
 for i in range(10):
  order.append(page.evaluate('session.k'))
  assert page.evaluate('session.q.opts.includes(session.q.c)&&!session.q.game&&!session.q.gamePractice')
  page.evaluate('answer(session.q.opts.indexOf(session.q.c))')
  assert page.evaluate('session.locked');assert page.locator('button[onclick="hint()"]').is_hidden()
  if i==0 and w==390:page.screenshot(path=str(root/'docs/dev691-quiz.png'),full_page=True)
  page.evaluate('next()')
 assert len(set(order))>=2,order
 assert page.evaluate('!session&&hmWallet295().jewels===220')
 page.evaluate("gradeMenu45('1','math');clockStart96()")
 assert page.locator('.activityBuddy691').count()==1
 for i in range(3):
  page.evaluate('clock96.t=clock96.tasks[clock96.i];clockCheck96()')
  assert page.locator('.joy691').count()==1
  if i==0 and w==390:page.screenshot(path=str(root/'docs/dev691-clock.png'),full_page=True)
  page.evaluate('clockNext96()')
 assert page.locator('.studyProgress687 strong').inner_text()=='まほうの ひかり 3 / 3'
 for f in ['shapeStart149','ribbonStart150','areaStart151','waterStart152','paradeStart156','busStart157','placeStart158','exchangeStart164']:
  page.evaluate(f+'()');assert page.locator('.activityBuddy691').count()==1,f
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),f
 for g in ['prep','1','2','3','4','5','6']:
  for tab in ['math','lang']:
   page.evaluate(f"gradeMenu45('{g}','{tab}')")
   if page.locator('.mix691').is_enabled():
    page.locator('.mix691').click()
    assert page.evaluate(f"session.mix691.every(k=>gradeKeys45('{g}').includes(k)&&schoolGroup416(\"start('\"+k+\"')\")==='{ 'math' if tab=='math' else 'language'}')")
    for j in range(3):
     assert page.evaluate('session.q.opts.includes(session.q.c)&&!session.q.game&&!session.q.gamePractice')
     page.evaluate('answer(session.q.opts.indexOf(session.q.c));next()')
    page.evaluate('leaveStudy630()')
 assert not errors,errors
 print(w,'difficulty, mixed 10 questions, 9 activity views, clock completion PASS',order,flush=True);b.close()
