from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1]; html=(root/'index.html').read_text(); w=int(sys.argv[1]) if len(sys.argv)>1 else 390
base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':740},service_workers='block');page.set_default_timeout(8000); errors=[]; failed=[]; loaded=set()
 page.on('pageerror',lambda e:errors.append(str(e)));page.on('requestfailed',lambda r:failed.append(r.url));page.on('response',lambda r:loaded.add(r.url) if r.status==200 else None)
 def route(r):
  path=root/r.request.url.split(base,1)[1].split('?',1)[0];r.fulfill(path=str(path)) if path.is_file() else r.abort()
 page.route(base+'**',route)
 page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+html,wait_until='load',timeout=30000)
 page.evaluate("s.storyAutoVoice611=false;s.limit=999;setCount620(5)")
 for g,k in [('3','frac45'),('4','area45'),('4','angle45'),('5','avg45'),('5','volume45'),('6','ratio45'),('6','circle45')]:
  for l in range(4):
   page.evaluate(f"gradeMenu45('{g}','math')");page.locator(f'.difficulty691 button[data-level="{l}"]').click();page.locator(f'button[onclick="start(\'{k}\')"]').first.click()
   assert page.evaluate(f'session.studyGrade691==="{g}"&&session.free507&&session.q.opts.includes(session.q.c)&&session.q.opts.length===3'),(g,k,l)
   page.evaluate('answer(session.q.opts.indexOf(session.q.c));next()');assert page.evaluate('session.i===1')
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(g,k,l)
   page.evaluate('leaveStudy630()')
 # grade 2+ writing: use real pointer paths, undo only the last stroke.
 for g in ['2','3','4','5','6']:
  page.evaluate(f"writingOpen59('{g}',0)");canvas=page.locator('#writingCanvas59');canvas.scroll_into_view_if_needed();r=canvas.bounding_box();assert r
  for x in [.25,.65]:
   page.mouse.move(r['x']+r['width']*x,r['y']+r['height']*.25);page.mouse.down();page.mouse.move(r['x']+r['width']*x,r['y']+r['height']*.65,steps=6);page.mouse.up()
  before=page.evaluate("document.getElementById('writingCanvas59').toDataURL()")
  page.locator('#wholeUndo683').click();after=page.evaluate("document.getElementById('writingCanvas59').toDataURL()")
  assert before!=after and not page.locator('#wholeCheck683').is_visible()
  page.locator('#wholeUndo683').click();assert page.evaluate("!Array.from(document.getElementById('writingCanvas59').getContext('2d').getImageData(0,0,400,400).data).some(Boolean)")
  page.evaluate('leaveStudy630()')
 # all six existing language activities: answer and navigate.
 for label,body in [('kana',"shopKanaStart130();for(let i=0;i<5;i++){let q=shopKana130.tasks[shopKana130.i];shopKanaPick130(q.t[2]);shopKanaNext130()}"),('read',"readStart136(0);for(let i=0;i<3;i++){readPick136(reading136[0][3][i][2]);readNext136()}"),('sequence',"seqStart137(0);seqPick137(0);seqPick137(1);seqPick137(2);seqCheck137()"),('particle',"partStart138();for(let i=0;i<particle138.length;i++){partPick138(part138.choices.indexOf(particle138[i][2]));partNext138()}"),('sentence',"sentStart139(4);for(let i=0;i<sentence139[4][1].length;i++)sentPick139(i);sentCheck139()"),('feeling',"feelStart140(2);feelPick140(feelings140[2][5]);cluePick141(clueOptions141[2].indexOf(feelings140[2][6]))")]:
  page.evaluate("gradeMenu45('1','lang')");page.evaluate(body);assert page.locator('.activityBuddy691').count()==1,label;assert page.locator('.activityBuddy691 p').inner_text()=='ぜんぶ できたね！',label;page.locator('.activity691 .studyNav630 button').first.click();assert page.locator('.academy291').count()==1,label
 # actual study artwork and count semantics
 page.evaluate("gradeMenu45('1','math');fruitStart153()")
 assert page.locator('.studyArt694').count()>=10
 page.wait_for_function("[...document.querySelectorAll('.studyArt694')].every(x=>x.complete&&x.naturalWidth>0)")
 for i in range(10):page.evaluate('fruitSort153(fruit153.pile[fruit153.i])')
 assert page.locator('.fruitGraph692 .studyArt694').count()==10
 if w==390:page.screenshot(path=str(root/'docs/dev694-fruit.png'),full_page=True)
 page.evaluate('fruitAnswer153(fruit153.counts.indexOf(Math.max(...fruit153.counts)));fruitAnswer153(Math.max(...fruit153.counts)-Math.min(...fruit153.counts))');assert page.evaluate('fruit153.phase===3')
 page.evaluate('carryStart145()');assert page.locator('.tenBox144 .studyArt694').count()>0
 page.wait_for_function("[...document.querySelectorAll('.studyArt694')].every(x=>x.complete&&x.naturalWidth>0)")
 # room purchase and owned selection, both preview and image fetch
 page.evaluate("s.hmCatalog349={owned:['jade','rose'],active:{wall:'rose',floor:'jade'}};ownedFinish690('floor')")
 assert page.locator('.sample694').count()==1
 assert page.evaluate("document.querySelector('.ownedFinish690 .roomFree499').style.getPropertyValue('--floorMaterial687').includes('finish694-floor-jade.webp')")
 page.wait_for_timeout(500);assert any("finish694-floor-jade.webp" in u for u in loaded),(loaded,failed)
 page.locator('button[onclick="equipFinish690(\'floor\',\'original\')"]').click();assert page.evaluate("!HMCatalog349.read(s.hmCatalog349).active.floor")
 page.locator('button[onclick="equipFinish690(\'floor\',\'jade\')"]').click();assert page.evaluate("HMCatalog349.read(s.hmCatalog349).active.floor==='jade'")
 if w==390:page.screenshot(path=str(root/'docs/dev694-jade.png'),full_page=True)
 assert not errors,errors
 print(w,'7 units x 4 levels, writing undo grades 2-6, six language activities, fruit graph, jade owned switch PASS',flush=True);b.close()
