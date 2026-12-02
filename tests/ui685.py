from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 def open_page(w,store={}):
  page=b.new_page(viewport={'width':w,'height':900},service_workers='block');page.set_default_timeout(6000)
  page.route('http://hm.test/**',lambda r:r.fulfill(path=str(root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html'))) if (root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html')).is_file() else r.abort())
  page.on('pageerror',lambda e:print('PAGEERROR',e,flush=True))
  page.set_content('<base href="http://hm.test/"><script>window.store='+json.dumps(store,ensure_ascii=False)+';Object.defineProperty(window,"localStorage",{value:{getItem(k){return store[k]??null},setItem(k,v){store[k]=v},removeItem(k){delete store[k]}}});window.confirm=()=>true;window.alert=()=>{};</script>'+html,wait_until='domcontentloaded');return page
 for w in (320,390,768):
  page=open_page(w);page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});s.grade='1';save();hmAdventureStart('pond');hmAdventureChoose('aqua')")
  # Locked clue must not be bypassed by hidden input handlers.
  before=page.evaluate('hmWallet295().jewels');page.evaluate("$('answer338').value=hmAdventureRun.simple338.q.answer;answer338();mode338(true)");assert page.evaluate('hmWallet295().jewels')==before;assert page.evaluate('!hmAdventureRun.simple338.hard')
  page.locator('.clue398 [data-answer="泉"]').click();page.evaluate("$('answer338').value=hmAdventureRun.simple338.q.answer");page.locator('#answer338').press('Enter');assert page.evaluate('hmWallet295().jewels')==before+10
  checkpoint=page.evaluate('JSON.stringify(s.hmAdventure685)');store=page.evaluate('store');page.close()
  page=open_page(w,store);assert page.evaluate('JSON.stringify(s.hmAdventure685)')==checkpoint;page.evaluate('home()');assert page.locator('.resume685').count()==1
  if w==390:page.screenshot(path=str(root/'docs/dev685-resume.png'),full_page=True)
  page.locator('.resume685 button').first.click();assert page.locator('.clue398').count()==0;assert page.evaluate('hmWallet295().jewels')==before+10
  page.evaluate("addProfile('second');switchProfile(family.profiles.find(p=>p.id!=='first').id);home()");assert page.locator('.resume685').count()==0;page.evaluate("switchProfile('first');home()");assert json.loads(page.evaluate('JSON.stringify(s.hmAdventure685)'))==json.loads(checkpoint),(page.evaluate('s.hmAdventure685'),checkpoint);page.locator('.resume685 button').first.click()
  page.evaluate("mode338(true);while(hmAdventureRun?.run.phase==='cast'){$('answer338').value=hmAdventureRun.simple338.q.answer;answer338()}");assert page.evaluate('s.hmAdventure685.run.phase')=='done';j=page.evaluate('hmWallet295().jewels');store=page.evaluate('store');page.close()
  page=open_page(w,store);page.evaluate('hmAdventureHub()');page.locator('.resume685 button').first.click();page.locator('button[onclick="hmAdventureFinish()"]').click();assert page.evaluate('hmWallet295().jewels')==j+30;assert page.evaluate('!s.hmAdventure685 && hmState().adventure.cleared.includes("pond")');page.evaluate('hmAdventureFinish()');assert page.evaluate('hmWallet295().jewels')==j+30
  page.evaluate("s.friendLooks552={stella:0};teaStart357('stella');for(const f of HMTea357.foods)teaServe357(f)");guest=page.locator('.teaStage622 img').nth(1);assert 'cheer685' in guest.get_attribute('src');assert guest.evaluate('(e)=>e.decode().then(()=>e.naturalWidth>0)')
  if w==390:page.screenshot(path=str(root/'docs/dev685-stella.png'),full_page=True)
  page.evaluate("s.friendLooks552.stella=1;teaStart357('stella');for(const f of HMTea357.foods)teaServe357(f)");assert 'cheer685' not in page.locator('.teaStage622 img').nth(1).get_attribute('src')
  # Invalid checkpoint is ignored, not rendered.
  page.evaluate("s.hmAdventure685={run:{id:'pond',phase:'cast',step:0,friend:'aqua'},simple338:{hp:4,hard:false,used:false,q:{text:'1 ＋ 1 = ?',answer:'3',damage:1}}};hmAdventureHub()");assert page.locator('.resume685').count()==0
  page.evaluate("s.limit=1;s.logs=[{date:day(),k:'add',n:1,c:1,seconds:60}];start('add')");assert page.locator('#app button[onclick="home()"]').count()==1,page.locator('#app').inner_text();page.locator('#app button[onclick="home()"]').click();assert page.locator('.dock231').count()==1
  print(w,'limit return PASS',flush=True)
  print(w,'checkpoint reload/profile isolation/victory reward once/clue lock/Enter single reward/Stella/invalid checkpoint PASS',flush=True);page.close()
 b.close()
