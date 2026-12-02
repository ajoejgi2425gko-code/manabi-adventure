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

 page.evaluate("s.storyAutoVoice611=false;s.limit=999;gradeMenu45('2','math');setCount620(5)")
 for g,k in [('2','mul44'),('2','add344'),('2','sub344'),('3','div45'),('3','mul46')]:
  for l in range(3):
   page.evaluate(f"gradeMenu45('{g}','math')")
   page.locator(f'.difficulty691 button[data-level="{l}"]').click()
   page.locator(f'button[onclick="start(\'{k}\')"]').first.click()
   assert page.evaluate(f'session.studyGrade691==="{g}"&&session.free507&&session.q.opts.includes(session.q.c)'),(g,k,l)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(g,k,l)
   if w==390 and k=='mul44' and l==0:page.screenshot(path=str(root/'docs/dev693-math.png'),full_page=True)
   page.evaluate('leaveStudy630()')
 page.evaluate("s.studyAdaptive509={};gradeMenu45('2','math');setCount620(5)")
 page.locator('.difficulty691 button[data-level="3"]').click();page.locator('button[onclick="start(\'mul44\')"]').first.click()
 for j in range(3):page.evaluate('answer(session.q.opts.indexOf(session.q.c));next()')
 assert page.evaluate('studyAdaptive509("mul44").level===2')
 for j in range(2):page.evaluate('answer(session.q.opts.findIndex(x=>x!==session.q.c));answer(session.q.opts.indexOf(session.q.c));next()')
 assert page.evaluate('studyAdaptive509("mul44").level===1&&!session')
 page.evaluate("s.due={mul44:{at:1},add344:{at:2}};gradeMenu45('2','math');setCount620(10)")
 page.locator('.mix691').click();assert page.evaluate('session.mix691[0]==="mul44"&&session.mix691[1]==="add344"&&session.mix691.length===10')
 page.evaluate('leaveStudy630()')
 for name,body in [
 ('library',"libraryStart55('2');for(let i=0;i<3;i++){let q=library55.qs[library55.i];libraryAnswer55(q.opts.findIndex(x=>x!==q.rd));libraryAnswer55(q.opts.indexOf(q.rd));libraryNext55()}"),
 ('column',"columnStart58();columnAnswer58(1-col58.steps[0]);for(const n of col58.steps)columnAnswer58(n)"),
 ('castle',"castleStart56();castleCheck56();castleTarget56(castle56.w,castle56.h).forEach((v,i)=>{if(v)castleTap56(i)});castleCheck56()"),
 ('potion',"potionStart110();for(let i=0;i<4;i++){potionCheck110();for(let j=0;j<potionTasks110[i];j++)potionMove110(1);potionCheck110();potionNext110()}"),
 ('shop',"shopStart53();shopKey53('決定');for(const k of String(shop53.order.total))shopKey53(k);shopKey53('決定');for(const k of String(shop53.order.change))shopKey53(k);shopKey53('決定');for(let i=0;i<shop53.order.change;i++)coinTap54(1);coinPay54()")]:
  page.evaluate(body);assert page.locator('.activityBuddy691').count()==1,name
  assert page.locator('.activityBuddy691 p').inner_text()=='ぜんぶ できたね！',name
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),name
  if w==390 and name=='column':page.screenshot(path=str(root/'docs/dev693-column.png'),full_page=True)
  page.locator('.activity691 .studyNav630 button').first.click();assert page.locator('.academy291').count()==1,name
 page.evaluate("start('book15')");assert page.locator('.compareRow693').count()==2
 assert page.evaluate("[...document.querySelectorAll('.compareCells693')].map(x=>x.children.length).join(',')===session.q.v.match(/🟪+/gu).map(x=>Array.from(x).length).join(',')")
 if w==390:page.screenshot(path=str(root/'docs/dev693-compare.png'),full_page=True)
 page.evaluate("leaveStudy630();s.grade='1';hmAdventureRun=null")
 assert page.evaluate("Array.from({length:90},(_,i)=>HMBattle338.question(false,i)).every(q=>+q.answer<=10&&+q.answer>=0)")
 page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});hmAdventureStart('pond');hmAdventureChoose('aqua')")
 assert page.evaluate("(()=>{const q=hmAdventureRun.simple338.q;return Array.from({length:90},(_,i)=>HMBattle338.question(false,i)).every(x=>x.text!==q.text)})()")
 page.evaluate("hmAdventureHub();s.care512={counts:{feed:1,wash:0,play:1,sleep:0}};s.careLevel516=1;s.hmMityTreat330=0;hmMityLife()")
 assert 'おふろ' in page.locator('.careGrowth688').inner_text(),page.locator('.careGrowth688').inner_text()
 assert not errors,errors
 print(w,'5 upper-grade units, adaptive, due-first, 5 activity completions, aligned compare, battle no repeat, care PASS',flush=True);b.close()
