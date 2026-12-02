from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1]; base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w,h in [(int(x), {320:640,390:740,768:1024,1280:800}[int(x)]) for x in (sys.argv[1:] or ['390','1280'])]:
  page=b.new_page(viewport={'width':w,'height':h},service_workers='block');errors=[];page.set_default_timeout(6000);page.on('pageerror',lambda e:errors.append(str(e)));page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
  page.evaluate('s.storyAutoVoice611=false;s.hmCampaign=HMCore.read({});delete s.eventCG710;hmPlay301()');page.locator('button[onclick="hmDiary()"]').click();assert page.locator('.cgLocked710').count()==8;assert page.locator('.cgGrid710 img').count()==0
  page.evaluate("cgView710('cg-eclipse.webp')");assert page.locator('.cgLocked710').count()==8
  # Story event rendering, not an album preview, unlocks the illustration before episode completion.
  page.evaluate("{const e=HMCore.episodes.find(e=>e.lines.some(l=>l[0]==='エクリプス'));hmRun={owner:s,id:e.id,line:e.lines.findIndex(l=>l[0]==='エクリプス'),choice:null};hmRender()}")
  page.wait_for_function("cgRead710(s.eventCG710).includes('cg-eclipse.webp')")
  page.evaluate('hmRender();hmDiary()');assert page.locator('.cgGrid710 img').count()==1;assert page.locator('.cgLocked710').count()==7
  # Existing friendship state migrates only previously completed CG scenes.
  page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id),friendship510:{aqua:[0,1],flare:[0],flora:[0,0,0,0,0],luna:[0,0],stella:[1]}});hmDiary()")
  assert page.locator('.cgGrid710 img').count()==5
  # Live friendship scene unlocks before finish and survives repeat rendering.
  page.evaluate("friendshipRun510={owner:s,f:'flare',i:friendCG538.flare.i,choice:0};friendshipRender510()")
  page.wait_for_function("cgRead710(s.eventCG710).includes('cg-friend-flare.webp')")
  page.evaluate('friendshipRender510();hmDiary()');assert page.locator('.cgGrid710 img').count()==6
  page.locator('.cgGrid710 img').evaluate_all('(imgs)=>Promise.all(imgs.map(i=>i.decode()))');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2');page.screenshot(path=str(root/'docs/dev710-logs'/f'album{w}.png'),full_page=True)
  page.locator('button[data-cg710="cg-friend-aqua.webp"]').click();assert page.locator('.cgView710 img').count()==1;page.locator('.cgView710 img').evaluate('(i)=>i.decode()');page.screenshot(path=str(root/'docs/dev710-logs'/f'view{w}.png'),full_page=True)
  page.locator('.cgNav710 button').nth(2).click();assert page.locator('.cgView710 img').get_attribute('src')!='assets/cg-friend-aqua.webp';page.locator('.cgNav710 button').nth(1).click()
  page.evaluate('save();s=JSON.parse(store["manabi-v229"]);hmDiary()');assert page.locator('.cgGrid710 img').count()==6
  page.evaluate('window.oldOwner710=s;s={...s,hmCampaign:HMCore.read({}),eventCG710:[]};cgUnlock710("cg-eclipse.webp",oldOwner710);hmDiary()');assert page.locator('.cgGrid710 img').count()==0
  page.evaluate('s=oldOwner710;hmDiary()');assert page.locator('.cgGrid710 img').count()==6
  page.locator('button[onclick="cgOldDiary710()"]').click();assert page.locator('.choices301').count()>=1
  # Play both adventure paths with real answer logic; CG recorded before reward is claimed.
  for aid,f,clue,file in [('lantern','flare','広場','cg-flare-magic.webp'),('tree','flora','森','cg-flora-magic.webp')]:
   page.evaluate(f"s.grade='1';hmAdventureStart('{aid}');hmAdventureChoose('{f}')")
   page.locator(f'.clue398 button[data-answer="{clue}"]').click()
   page.evaluate("while(hmAdventureRun?.run.phase==='cast'){$('answer338').value=hmAdventureRun.simple338.q.answer;answer338()}")
   assert page.locator('.victory708').count()==1
   page.wait_for_function(f"cgRead710(s.eventCG710).includes('{file}')")
   page.wait_for_timeout(1200);page.locator('button[onclick="hmAdventureFinish()"] ').click()
  page.evaluate('hmDiary()');assert page.locator('.cgGrid710 img').count()==8
  page.locator('.cgGrid710 img').evaluate_all('(imgs)=>Promise.all(imgs.map(i=>i.decode()))');page.screenshot(path=str(root/'docs/dev710-logs'/f'complete{w}.png'),full_page=True)
  page.evaluate("window.first710=family.active;addProfile('テスト');window.second710=family.profiles.find(p=>p.id!==first710).id;switchProfile(second710);hmDiary()")
  assert page.locator('.cgGrid710 img').count()==0
  page.evaluate('switchProfile(first710);hmDiary()');assert page.locator('.cgGrid710 img').count()==8
  assert not errors,errors;print(w,'PASS locked images, live story/friend CG, migration, deduplication, gallery navigation, saved state, owner isolation, legacy story list, both adventure CGs, profile switching',flush=True);page.close()
 b.close()
