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

 # All five friendship routes: record exactly one choice and replay without award.
 for f in ['aqua','flare','flora','luna','stella']:
  page.evaluate(f"friendshipOpen510('{f}');friendshipPick510(0);friendshipFinish510()")
  assert page.evaluate(f"friendshipRead510(hmState().friendship510).{f}.length===1"),f
  page.evaluate(f"friendshipReplay540('{f}',0);friendshipPick510(1);friendshipFinish510()")
  assert page.evaluate(f"friendshipRead510(hmState().friendship510).{f}[0]===0&&friendshipRead510(hmState().friendship510).{f}.length===1"),f
 page.evaluate("friendshipOpen510('aqua');home();friendshipPick510(1)")
 assert page.evaluate("friendshipRun510.choice===null")
 page.evaluate("friendshipOpen510('aqua');friendshipPick510(1);home();friendshipFinish510()")
 assert page.evaluate("friendshipRead510(hmState().friendship510).aqua.length===1")
 page.evaluate("s.hmEconomy={...hmWallet295(),jewels:500};roomCoordOpen638();home();roomCoordPick638(0,'b');roomCoordSave638()")
 assert page.locator('.roomCoord638').count()==0
 page.evaluate("roomCoordOpen638();roomCoordPick638(0,'b');roomCoordSave638()")
 assert page.evaluate("s.hmRoomCoord638==='bpp'")
 page.evaluate("dressRoom644(1);home();dressBuy644(1)")
 assert page.evaluate("hmWallet295().jewels===500&&!HMDress644.read(s.hmDressOwned644).includes(1)")
 page.evaluate("dressRoom644(1);dressBuy644(1)")
 assert page.evaluate("hmWallet295().jewels===410&&s.hmDressActive644===1")
 page.evaluate("s.grade='1';start('book10')")
 page.locator('.waterCup701').first.wait_for(state='visible')
 assert page.locator('.waterCup701').count()==page.locator('.cup693').count()
 assert page.locator('.waterCup701').evaluate_all('(es)=>es.every(e=>e.complete&&e.naturalWidth===512)')
 assert not errors,errors
 print(w,'five friendship/replay routes; stale friendship/wardrobe; normal purchase; water art PASS',flush=True)
 if w==390:page.screenshot(path=str(root/'docs/dev701-water.png'),full_page=True)
 b.close()
