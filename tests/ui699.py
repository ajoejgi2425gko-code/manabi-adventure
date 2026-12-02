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
 page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+html,wait_until='load',timeout=30000)
 page.evaluate("s.storyAutoVoice611=false;s.limit=999;s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});save()")
 def progress(n,total):
  assert page.locator('.activity691 .studyProgress687 progress').evaluate('(e)=>[e.value,e.max]')==[n,total]
 page.evaluate('geoStart65()');progress(0,5)
 for i in range(5):
  page.evaluate('geoAnswer65(regions65.findIndex(x=>x[0]===geo65.qs[geo65.i].region))');progress(i+1,5);page.evaluate('geoNext65()')
 progress(5,5)
 page.evaluate('mapStart66()')
 for i in range(5):
  page.evaluate('mapAnswer66(trip66.qs[trip66.i].name)');progress(i+1,5);page.evaluate('mapNext66()')
 page.evaluate('plantStart67()');page.evaluate('plantAnswer67(1)');assert 'だいじょうぶ' in page.locator('.activityBuddy691 p').inner_text()
 for i in range(5):
  page.evaluate('plantAnswer67(0)');progress(i+1,5);page.evaluate('plantNext67()')
 page.evaluate('labStart68()')
 for i in range(3):
  page.evaluate('labPredict68(1)');progress(i+1,3);assert 'くらべよう' in page.locator('.activityBuddy691 p').inner_text();page.evaluate('labNext68()')
 for k,total in [(0,5),(1,4)]:
  page.evaluate(f'bugStart69({k})')
  for i in range(total-1):page.evaluate(f'bugPick69({i})');progress(i+1,total)
  page.evaluate('bugBody69(1)');progress(total,total)
 page.evaluate('englishPreview70(1)');assert page.locator('.englishArt699').count()==5
 page.evaluate('englishStart70(1)')
 for i in range(6):
  page.evaluate('englishPick70(eng70.options.indexOf(eng70.qs[eng70.i]))');progress(i+1,6);page.evaluate('englishNext70()')
 progress(6,6)
 page.evaluate('clockStart96()');page.locator('[data-hand=hour]').click();face=page.locator('.clock96');r=face.bounding_box();face.click(position={'x':r['width']*.9,'y':r['height']*.5});assert page.evaluate('clock96.t')==180
 page.evaluate('clockCheck96();clockNext96()');page.locator('[data-hand=hour]').click();face.click(position={'x':r['width']*.9,'y':r['height']*.5});page.locator('[data-hand=minute]').click();face.click(position={'x':r['width']*.5,'y':r['height']*.9});assert page.evaluate('clock96.t')==210
 page.evaluate('clockCheck96()');assert page.evaluate('clock96.ok');page.evaluate('clockNext96()');page.evaluate('clockMove96(60)');assert page.evaluate('clock96.t')==60
 if w==390:page.screenshot(path=str(root/'docs/dev699-clock.png'),full_page=True)
 page.evaluate("teaStart357('mity');bakeStart359();bakeAdd359('flour');teaStart357('invalid')");assert page.evaluate("bakeValid359()&&teaMemory361.owner===s&&bake359.recipe.mixed.join(',')==='flour'")
 page.evaluate("for(const k of ['egg','berry'])bakeAdd359(k);bakeFinish359();bakeServe359();teaServe357('cookie');teaServe357('fruit')");assert page.evaluate('teaMemory361.baked&&teaMemory361.saved&&HMMemory361.read(s.hmTeaMemory361).length===1')
 # Magic effects reflect the earned spell; no wallet/HP changes beyond the old answer rule.
 for xp,lv in [(0,0),(200,1),(500,2)]:
  page.evaluate(f"s.hmEconomy={{...hmWallet295(),xp:{xp}}};delete s.hmAdventure685;hmAdventureRun=null;hmAdventureStart('pond');hmAdventureChoose('aqua')")
  if page.locator('.clue398 [data-answer="泉"]').count():page.locator('.clue398 [data-answer="泉"]').click()
  before=page.evaluate('hmWallet295().jewels');page.evaluate("$('answer338').value=hmAdventureRun.simple338.q.answer;answer338()")
  assert page.locator(f'.spell699-{lv} .spellBurst699 span').count()==5+lv*4,(xp,page.locator('.hmMagicStage').count())
  assert page.evaluate('hmWallet295().jewels')==before+10
 page.evaluate("teaStart357('mity');bakeStart359();bakeAdd359('flour')")
 page.evaluate("async()=>{const snapshot=JSON.stringify(s);await restore(new File([snapshot],'backup.json',{type:'application/json'}))}")
 assert page.evaluate('bake359===null&&teaRun357===null&&teaMemory361===null')
 assert not errors,errors
 print(w,'six activities completed, picture vocabulary, clock dial+buttons, invalid guest retains baked memory PASS',flush=True);b.close()
