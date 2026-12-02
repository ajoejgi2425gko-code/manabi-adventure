from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1]; base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w,h in [(int(x), {320:640,390:740,768:1024,1280:800}[int(x)]) for x in (sys.argv[1:] or ['320','390'])]:
  page=b.new_page(viewport={'width':w,'height':h},service_workers='block');errors=[];page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)));page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
  page.evaluate("s.storyAutoVoice611=false;s.logs=[{date:today(),k:'add',n:5,c:4,seconds:720}];s.limit=10;delete s.studyLimitEnabled709;INIT();gradeMenu45('1','math')")
  assert page.evaluate('!studyLimitReached709() && s.logs[0].seconds===720 && !s.studyLimitEnabled709')
  page.locator('.mix691').click();assert page.evaluate('!!session && session.mix691.length===5');page.wait_for_timeout(1200);assert page.evaluate('!!session')
  if w==390:page.screenshot(path=str(root/'docs/dev709-logs/study390.png'))
  page.evaluate('answer(session.q.opts.indexOf(session.q.c))');assert page.evaluate('session.locked');page.evaluate('next()');assert page.evaluate('session.i===1 && !session.locked');page.evaluate('leaveStudy630(true)')
  page.evaluate("gradeMenu45('1','lang')");page.locator('.mix691').click();assert page.evaluate("!!session && session.studyTab691==='lang'");page.evaluate('leaveStudy630(true)')
  page.evaluate("start('add')");assert page.evaluate('!!session');page.evaluate('leaveStudy630(true)')
  page.evaluate('parent()');assert not page.locator('#limitEnabled709').is_checked();page.locator('#limitEnabled709').check();page.locator('#limit').fill('10');page.evaluate('settings()');assert page.evaluate('s.studyLimitEnabled709===true');page.evaluate("start('add')");print("blocked state",page.evaluate("({sess:!!session,limit:s.limit,mode:s.studyLimitEnabled709,time:elapsed()})"),page.locator("#app").inner_text()[:200],flush=True);assert page.evaluate('session===null');assert page.locator('button[onclick="parentGate()"]').count()==1
  if w==390:page.screenshot(path=str(root/'docs/dev709-logs/limit390.png'))
  page.locator('button[onclick="parentGate()"]').click();page.locator('#limitEnabled709').uncheck();page.evaluate('settings()');assert page.evaluate('!s.studyLimitEnabled709 && s.logs[0].seconds===720');page.evaluate("start('add')");assert page.evaluate('!!session');page.evaluate('leaveStudy630(true)')
  page.evaluate("s.studyLimitEnabled709=true;s.logs=[{date:today(),k:'add',n:5,c:4,seconds:598}];start('add');session.begin=Date.now()-3500");page.wait_for_timeout(1300);print("blocked state",page.evaluate("({sess:!!session,limit:s.limit,mode:s.studyLimitEnabled709,time:elapsed()})"),page.locator("#app").inner_text()[:200],flush=True);assert page.evaluate('session===null');assert page.locator('button[onclick="parentGate()"]').count()==1;assert page.evaluate('elapsed()>=600')
  page.evaluate("s.logs=[{date:'2000/1/1',k:'add',n:5,c:4,seconds:999}];start('add')");assert page.evaluate('!!session');page.evaluate('leaveStudy630(true)')
  assert page.evaluate("!studyLimitMode709({limit:10,pin:''}) && studyLimitMode709({limit:10,pin:'1234'}) && studyLimitMode709({limit:20,pin:''}) && !studyLimitMode709({limit:20,pin:'1234',studyLimitEnabled709:false}) && studyLimitMode709({limit:10,pin:'',studyLimitEnabled709:true})")
  assert not errors,errors;print(w,'PASS legacy default >10 min, math/lang mix, unit, next, timer, explicit limit and parent release, next day, migration',flush=True);page.close()
 b.close()
