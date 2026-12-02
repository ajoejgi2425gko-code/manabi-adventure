from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in (320,390,768):
  page=b.new_page(viewport={'width':w,'height':900},service_workers='block');page.set_default_timeout(6000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.route('http://hm.test/**',lambda r:r.fulfill(path=str(root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html'))) if (root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html')).is_file() else r.abort())
  page.set_content('<base href="http://hm.test/"><script>window.store={};Object.defineProperty(window,"localStorage",{value:{getItem(k){return store[k]??null},setItem(k,v){store[k]=v},removeItem(k){delete store[k]}}});window.confirm=()=>true;window.alert=()=>{};</script>'+html,wait_until='domcontentloaded')
  page.evaluate("s.hmEconomy={...hmWallet295(),jewels:500};s.hmCatalog349={owned:['rose','sky'],active:{wall:'rose',floor:'sky'}};save();hmPersonalRoom()")
  def art(sel):return page.locator(sel).evaluate('(e)=>getComputedStyle(e).backgroundImage')
  assert 'wall-rose' in art('.roomFree499 .finishWall643') and 'floor-sky' in art('.roomFree499 .finishFloor643')
  page.evaluate("roomFinish547('wall',false);roomStyle349('moon')")
  assert 'wall-moon' in art('.finishPreview547 .finishWall643') and 'floor-sky' in art('.finishPreview547 .finishFloor643');assert page.evaluate('s.hmCatalog349.active.wall')=='rose'
  assert page.locator('.finishCard687').count()==16
  if w==390:page.screenshot(path=str(root/'docs/dev687-shop.png'),full_page=True)
  page.evaluate("buy349('moon');hmPersonalRoom()")
  assert page.evaluate('s.hmCatalog349.active.wall')=='moon' and page.evaluate('s.hmCatalog349.active.floor')=='sky';assert page.evaluate('hmWallet295().jewels')==440
  if w==390:page.screenshot(path=str(root/'docs/dev687-room.png'),full_page=True)
  page.evaluate("roomFinish547('floor',false);roomOriginal548('floor')")
  assert 'wall-moon' in art('.finishPreview547 .finishWall643') and 'floor-sky' not in art('.finishPreview547 .finishFloor643');assert page.evaluate("s.hmCatalog349.owned.includes('sky')&&!s.hmCatalog349.active.floor")
  page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id),adventure:{cleared:['pond','lantern']}});playRoom()")
  # Actual reward ownership is keyed in adventure cleared; no bypass in production.
  print(w,'owned',page.evaluate('HMRewards310.owned(hmState())'),flush=True)
  assert page.locator('.accessoryPreview687').count()==1
  page.locator('button[onclick="hmAccessoryChoose312(\'pond\')"]').click();assert page.evaluate("jewels517().includes('pond')");assert page.locator('.accessoryFigure687 > span').count()==1
  page.locator('button[onclick="hmAccessoryChoose312(\'lantern\')"]').click();assert page.locator('.accessoryFigure687 > span').count()==2
  if w==390:page.screenshot(path=str(root/'docs/dev687-accessory.png'),full_page=True)
  page.locator('button[onclick="hmAccessoryChoose312(\'pond\')"]').click();assert page.locator('.accessoryFigure687 > span').count()==1
  page.evaluate("friendShop556='aqua';roomStyle349('mint');buy349('mint')")
  assert page.evaluate("s.friendFinish552.aqua.wall==='mint' && s.hmCatalog349.active.wall==='moon'")
  assert 'wall-mint' in art('.friendRoom551 .finishWall643')
  distribution=page.evaluate('''()=>['book10','book15'].map(k=>{const seen=new Set();for(let i=0;i<100;i++){const q=curriculumQuestion(k);seen.add(q.c);const [a,b]=q.v.split('／');const mark=k==='book10'?'🥛':'🟪';if(q.c!== (a.split(mark).length>b.split(mark).length?'A':'B'))throw Error('incorrect comparison');}return seen.size})''');assert distribution==[2,2]
  page.evaluate("s.grade='prep';start('count')")
  assert page.locator('.studyProgress687').count()==1 and page.locator('.studyHero686').count()==0
  page.evaluate("session.q={...session.q,t:'いくつ あるかな？',v:'🌼🌼',c:2,opts:[3,1,2]};renderQ()")
  assert page.locator('.countItems687 button').count()==2;page.locator('.countItems687 button').first.click();assert page.locator('.countItems687 button').first.get_attribute('aria-pressed')=='true'
  if w==390:
   print(page.locator('.study687').evaluate('(e)=>[...e.children].map(c=>[c.tagName,c.className,c.getAttribute("onclick"),c.textContent.slice(0,80)])'),flush=True)
   page.screenshot(path=str(root/'docs/dev687-study.png'),full_page=True)
  page.locator('#choice0').click();assert not page.evaluate('session.locked');page.locator('#choice2').click();assert page.evaluate('session.locked');assert page.locator('.studyProgress687 progress').evaluate('(e)=>e.value')==1
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors
  print(w,'independent room art, purchase, reset, accessory preview, counting, answer and progress PASS',flush=True);page.close()
 b.close()
