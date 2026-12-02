from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
def init(page,store={}):
 page.set_content('<base href="http://hm.test/"><script>window.store='+json.dumps(store,ensure_ascii=False)+';Object.defineProperty(window,"localStorage",{value:{getItem(k){return store[k]??null},setItem(k,v){store[k]=v},removeItem(k){delete store[k]}}});window.confirm=()=>true;window.alert=()=>{};</script>'+html,wait_until='domcontentloaded')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in (320,390,768):
  page=b.new_page(viewport={'width':w,'height':900},service_workers='block'); page.set_default_timeout(8000)
  page.route('http://hm.test/**',lambda r:r.fulfill(path=str(root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html'))) if (root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html')).is_file() else r.abort())
  init(page)
  page.evaluate("s.storyAutoVoice611=false;s.hmEconomy={...hmWallet295(),jewels:500};dressRoom644(1);dressBuy644(1);roomCoordOpen638();roomCoordPick638(0,'b');roomCoordSave638()")
  assert page.evaluate("!s.hmDressActive644 && s.hmRoomCoord638==='bpp' && HMDress644.read(s.hmDressOwned644).includes(1) && hmWallet295().jewels===410")
  assert page.locator('.roomPortrait529 img').get_attribute('src').endswith('bpp.webp')
  page.evaluate("teaStart357('mity')")
  assert page.locator('.teaStage622 img').first.get_attribute('src').endswith('bpp.webp')
  page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id),adventure:{cleared:['pond']}});s.friendLooks552={aqua:1};s.friendJewels553={aqua:{[String(friendLooks552.aqua)]:{pond:[20,30,1]}}}")
  assert page.evaluate("friendJewels553('aqua').pond[0]===20")
  page.evaluate("friendJewelSave553('aqua',{pond:[70,60,1]});s.friendLooks552.aqua=0")
  assert page.evaluate("friendJewels553('aqua').pond[0]===20")
  page.evaluate("s.friendLooks552.aqua=1")
  assert page.evaluate("friendJewels553('aqua').pond[0]===70")
  page.evaluate("hmAdventureStart('pond');hmAdventureChoose(HMAdventure.find('pond').friend)")
  hp=page.evaluate('hmAdventureRun.simple338.hp');money=page.evaluate('hmWallet295().jewels')
  page.evaluate("document.getElementById('answer338').value=hmAdventureRun.simple338.q.answer;document.getElementById('answer338').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',repeat:true}))")
  assert page.evaluate('hmAdventureRun.simple338.hp')==hp
  page.evaluate("document.getElementById('answer338').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',repeat:false}))")
  assert page.evaluate('hmAdventureRun.simple338.hp')<hp and page.evaluate('hmWallet295().jewels')==money+10
  page.evaluate("home();mode338(true)");assert page.evaluate('!app.querySelector(".battle338")')
  page.evaluate("gradeMenu45('1','math');start('add');answer(-1);answer(999)");assert page.evaluate('!session.locked')
  page.evaluate('answer(session.q.opts.indexOf(session.q.c))');assert page.evaluate('session.locked')
  page.evaluate("leaveStudy630();s.stars=123;save();addProfile('テスト');switchProfile(family.profiles[1].id);s.stars=456;save();switchProfile('first')")
  assert page.evaluate('s.stars')==123
  page.evaluate("window.individual681=JSON.stringify(s);gradeMenu45('1','math');start('add')")
  page.evaluate("async()=>await restore(new File([individual681],'individual.json'))")
  assert page.evaluate('session===null && s.stars===123')
  page.evaluate("window.backup681=JSON.stringify({format:'manabi-family',version:1,family});s.stars=999;save()")
  page.evaluate("async()=>await importFamily20(new File([backup681],'backup.json'))")
  assert page.evaluate('s.stars')==123
  # Simulate interrupted legacy mirror: family record must be authoritative on next boot.
  store=page.evaluate('store');legacy=json.loads(store['manabi-v229']);legacy['stars']=999;store['manabi-v229']=json.dumps(legacy)
  second=b.new_page(viewport={'width':w,'height':900},service_workers='block');init(second,store)
  assert second.evaluate('s.stars')==123
  second.evaluate('switchProfile(family.profiles[1].id)');assert second.evaluate('s.stars')==456
  second.close();page.close();print(w,'wardrobe/tea, accessory migration/isolation, Enter repeat/stale mode, invalid answer, profile restore & simulated restart PASS',flush=True)
 b.close()
