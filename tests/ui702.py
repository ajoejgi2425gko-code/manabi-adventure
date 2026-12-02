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

 page.evaluate("window.spoken702=[];window.speechSynthesis.cancel=()=>{};window.speechSynthesis.speak=u=>spoken702.push([u.text,u.lang]);englishStart70(0)")
 page.locator('.englishListen702').click();assert page.evaluate("spoken702[0][0]===eng70.qs[0][0]&&spoken702[0][1]==='en-US'")
 page.evaluate("home();englishPick70(0);englishHint70();englishNext70()")
 assert page.evaluate("eng70.i===0&&!eng70.ok&&!eng70.hint")
 page.evaluate("englishStart70(0)")
 for i in range(6):
  assert page.locator('.englishListen702').count()==(1 if i%2==0 else 0)
  page.evaluate("englishPick70(eng70.options.indexOf(eng70.qs[eng70.i]))")
  assert page.locator('.englishListen702').count()==1
  page.locator('button[onclick="englishNext70()"]').click()
 assert page.evaluate('eng70.i===6')
 page.evaluate("s.hmRoomCoord638='bpp';home();roomCoordReset638();dressReset644()")
 assert page.evaluate("s.hmRoomCoord638==='bpp'")
 page.evaluate("roomWardrobe682();dressReset644()")
 assert page.evaluate("!s.hmRoomCoord638")
 page.evaluate("s.grade='1';hmAdventureStart('pond');hmAdventureChoose('aqua')")
 page.locator('.clue398 [data-answer="泉"]').click()
 page.evaluate("while(hmAdventureRun?.run.phase==='cast'){$('answer338').value=hmAdventureRun.simple338.q.answer;answer338()}")
 assert page.evaluate("hmAdventureRun.run.phase==='done'")
 j=page.evaluate('hmWallet295().jewels');page.evaluate('home();hmAdventureFinish()');assert page.evaluate('hmWallet295().jewels')==j
 page.evaluate('hmAdventureHub()');page.locator('.resume685 button').first.click();page.locator('button[onclick="hmAdventureFinish()"]').click();assert page.evaluate('hmWallet295().jewels')==j+30
 assert not errors,errors
 print(w,'English six rounds/audio mock/stale actions; wardrobe reset; detached victory/resume PASS',flush=True)
 b.close()
