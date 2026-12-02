from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1]; html=(root/'index.html').read_text(); w=int(sys.argv[1]) if len(sys.argv)>1 else 390
base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':740},service_workers='block');page.set_default_timeout(8000); errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  path=root/r.request.url.split(base,1)[1].split('?',1)[0];r.fulfill(path=str(path)) if path.is_file() else r.abort()
 page.route(base+'**',route)
 page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{value:{{getItem(k){{return store[k]??null}},setItem(k,v){{if(window.failSave&&k===window.failKey)throw Error("quota");store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+html,wait_until='load',timeout=30000)
 page.evaluate("s.storyAutoVoice611=false;s.limit=999;s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});save()")

 # Clock callbacks must not bring back a screen after leaving it or switching profile.
 page.evaluate("clockStart96();clockMove96(60);home();clockMove96(60);clockCheck96();clockNext96()")
 assert page.locator('.dock231').count()==1 and page.evaluate('clock96.t')==60
 page.evaluate("clockStart96();clockMove96(60);addProfile('second');switchProfile(family.profiles.find(p=>p.id!=='first').id);clockMove96(60);clockCheck96();clockNext96()")
 assert page.locator('.dock231').count()==1 and page.evaluate('clock96.t')==60
 page.evaluate("switchProfile('first');clockStart96();clockMove96(60);clockMove96(60);clockMove96(60);clockCheck96()")
 assert page.evaluate('clock96.ok')
 page.evaluate('clockNext96()');assert page.evaluate('clock96.i===1')
 # Individual restore storage failure must preserve active record.
 page.evaluate("window.failKey=profileKey;window.beforeRecord=s;window.failSave=true")
 page.evaluate("async()=>{const x={...s,stars:12345};await restore(new File([JSON.stringify(x)],'x.json'))}")
 assert page.evaluate('s===window.beforeRecord&&s.stars!==12345')
 page.evaluate('window.failSave=false')
 # Delayed file reading plus profile switch must never overwrite the new profile.
 page.evaluate("window.deferred=null;window.pendingRestore=restore({size:1,text:()=>new Promise(r=>window.deferred=r)});window.oldBackup=JSON.stringify({...s,stars:12345});switchProfile(family.profiles.find(p=>p.id!=='first').id)")
 page.evaluate('async()=>{window.deferred(window.oldBackup);await window.pendingRestore}')
 assert page.evaluate('s.stars!==12345&&family.active!=="first"')
 page.evaluate("switchProfile('first');s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});save();teaStart357('mity');bakeStart359();bakeAdd359('flour')")
 # Full family restore must discard old tea state and preserve individual records.
 page.evaluate("async()=>{let f=copyRecord(family);f.profiles.find(p=>p.id==='first').record.stars=4321;await importFamily20(new File([JSON.stringify({format:'manabi-family',version:1,family:f})],'family.json'))}")
 assert page.evaluate('s.stars===4321&&teaRun357===null&&bake359===null&&teaMemory361===null')
 page.evaluate("teaStart357('aqua');for(const x of HMTea357.foods)teaServe357(x)")
 assert page.locator('.teaFriend700').count()==1
 page.locator('.teaFriend700').click();assert page.evaluate("friendshipRun510?.f==='aqua'")
 page.evaluate('friendshipPick510(0);friendshipFinish510()');assert page.evaluate("friendshipRead510(hmState().friendship510).aqua.length===1")
 page.evaluate("delete s.hmAdventure685;hmAdventureRun=null;hmAdventureStart('pond');hmAdventureChoose('aqua')")
 if page.locator('.clue398 [data-answer="泉"]').count():page.locator('.clue398 [data-answer="泉"]').click()
 page.evaluate("mode338(true);while(hmAdventureRun?.run.phase==='cast'){$('answer338').value=hmAdventureRun.simple338.q.answer;answer338()}")
 j=page.evaluate('hmWallet295().jewels');page.locator('button[onclick="hmAdventureFinish()"]').click();assert page.evaluate('hmWallet295().jewels')==j+30
 page.evaluate('hmAdventureFinish()');assert page.evaluate('hmWallet295().jewels')==j+30
 page.get_by_role('button',name='まほうの せいちょうを みる').click();assert page.locator('.growth700').count()==1
 page.evaluate("s.hmEconomy={...hmWallet295(),xp:200};hmGrowth304()")
 assert page.locator('.growth700 .learned700').count()==2 and page.locator('.growth700 .locked700').count()==1
 page.evaluate("s.care512={counts:{feed:1,wash:1,play:1,sleep:0}};s.careLevel516=1;s.careNeed513={feed:60,wash:60,play:60,sleep:60};hmMityLife();careAct512('sleep')")
 assert page.locator('.careLevel700').count()==1
 page.evaluate("s.grade='1';start('book10')");assert page.locator('.cup693 svg').count()>0
 page.evaluate("start('book17')");assert page.locator('.wordObjects700').count()==1
 assert not errors,errors
 print(w,'clock stale guard; failed and delayed restore; full restore; friendship episode; spell progress; care level; water and word visuals PASS',flush=True)
 if w==390:page.screenshot(path=str(root/'docs/dev700-word.png'),full_page=True)
 b.close()
