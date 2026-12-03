from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':844,'height':390},service_workers='block');errors=[];page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 if page.locator('.turn724').is_visible():page.locator('[data-skip724]').click()
 def run(js,sel,name):
  page.evaluate(js);page.locator(sel).first.wait_for(timeout=7000);page.wait_for_timeout(150);assert not errors,errors;page.screenshot(path=str(root/f'docs/dev740-{name}.png'));print('PASS',name,flush=True)
 run('hmTitleEnter293()','.intro740','arrival')
 for i in range(4):page.locator('.introDialog740 button').first.click()
 assert page.evaluate('s.events740.arrival');run('gradeMenu45()','.intro740','school-intro')
 for i in range(3):page.locator('.introDialog740 button').first.click()
 assert page.evaluate('s.events740.school');assert page.locator('.schoolHome739').count();run('hmDiary()','.galleryGrid739','album');page.get_by_role('button',name='おはなし',exact=True).click();print(page.locator('.gallery739').inner_text(),flush=True);page.locator('.gallery739 > button').first.click();assert page.locator('.intro740').count();run('hmLifeHub()','.life734','life');assert not page.locator('.lifeMore734').count()
 run("s.storyAutoVoice611=false;s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});hmAdventureStart('pond');hmAdventureChoose('aqua')",'.clue398','clue');page.locator('.clue398 button[data-answer="泉"]').click();page.wait_for_timeout(200);assert page.locator('.battle718').count();
 for w,h in [(844,390),(1366,768),(667,375)]:
  page.set_viewport_size({'width':w,'height':h});page.wait_for_timeout(150);a=page.locator('.battleSide718').bounding_box();q=page.locator('.battle338').bounding_box();assert abs(a['y']-q['y'])<12 and a['x']<q['x'],(a,q);page.screenshot(path=str(root/f'docs/dev740-battle-{w}.png'));print('PASS battle',w,flush=True)
 page.evaluate("s.hmCampaign=HMCore.read({});hmStart(HMCore.episodes[0].id);hmRun.line=HMCore.episodes[0].lines.length;hmRender()")
 if page.locator('.mission298').count():
  page.wait_for_timeout(150);page.screenshot(path=str(root/'docs/dev740-story-mission.png'));print(page.locator('.story285').evaluate('e=>[...e.children].map(x=>[x.tagName,x.className,x.getBoundingClientRect().height])'),flush=True);print('PASS mission rendered',flush=True)
 else: print('SKIP mission not reached',flush=True)
 page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)})")
 run("friendRoom551('aqua')",'.friendRoom740','friend-room');assert page.locator('.friendControls740 [data-fpick]').count();run('home()','.sound740','home');page.locator('.sound740').click();assert page.get_by_role('button',name='BGM：オン').count();assert page.evaluate('HMMusic.enabled() && HMAudio.enabled()');assert not errors,errors;b.close()
