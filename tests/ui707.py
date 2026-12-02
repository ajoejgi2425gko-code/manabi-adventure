from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1]; base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w,h in [(int(x), {320:640,390:740,768:1024,1280:800}[int(x)]) for x in (sys.argv[1:] or ['320','390','768','1280'])]:
  page=b.new_page(viewport={'width':w,'height':h},service_workers='block');errors=[];page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)));page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
  page.evaluate("s.storyAutoVoice611=false;gradeMenu45('1','lang')")
  assert page.locator('.gradeTabs100').evaluate('(x)=>x.nextElementSibling.matches(".count620")');assert 'こくご' in page.locator('.mix691').inner_text()
  if w==390:page.locator('.gradeTabs100').scroll_into_view_if_needed();page.screenshot(path=str(root/'docs/dev707-logs/study390.png'))
  page.locator('.mix691').click();assert page.evaluate('session.studyGrade691==="1"&&session.studyTab691==="lang"&&session.mix691.length===5');page.evaluate('leaveStudy630()');page.evaluate("gradeMenu45('2','math')");assert page.locator('.difficulty691').is_visible();assert 'さんすう' in page.locator('.mix691').inner_text();page.evaluate("gradeMenu45('1','science')");assert page.locator('.free691').is_hidden()
  page.evaluate("hmStart('c1e1')");assert page.locator('.story707').count()==1;assert page.locator('.story707 .status299').is_hidden();assert page.locator('.story285Name').inner_text().startswith('ハートミネラル');page.locator('.story707 .hmScene img').first.evaluate('(i)=>i.decode()');page.wait_for_timeout(150);page.screenshot(path=str(root/'docs/dev707-logs'/f'story{w}.png'));assert page.locator('.voiceRow611 button').evaluate('(e)=>e.getBoundingClientRect().bottom<=e.closest(".story285Frame").getBoundingClientRect().bottom+1')
  print(w,'story next',page.locator('button[onclick="hmNext(1)"]').bounding_box(),flush=True)
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2');page.locator('button[onclick="hmNext(1)"]').click();assert page.evaluate('hmRun.line===1');page.locator('button[onclick="hmNext(-1)"]').click();assert page.evaluate('hmRun.line===0');page.evaluate('hmRun.line=HMCore.episodes.find(e=>e.id===hmRun.id).lines.length;hmRender()');assert not page.locator('.story707').count();assert page.locator('.story285Choices').count();assert page.locator('.mission298').count();before=page.evaluate('hmRun.progress484||0');page.evaluate('(()=>{let q=missionQuestion484(hmRun);hmMissionAnswer298(q.options.findIndex(v=>HMStoryMission298.correct(q,v)))})()');assert page.evaluate('(hmRun.progress484||0)')==before+1
  page.evaluate('home()');assert not page.locator('.story707').count()
  page.evaluate('parent()');assert page.locator('#voice519style option[value="natural"]').count()
  assert not errors,errors
  print(w,'PASS subject menu, mix, story advance/back/choice, normal shell, natural voice option',flush=True);page.close()
 b.close()
