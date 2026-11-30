from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [390]:
  page=b.new_page(viewport={'width':w,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  assets={str(f.relative_to(root)):'data:image/'+('jpeg' if f.suffix=='.jpg' else 'webp')+';base64,'+base64.b64encode(f.read_bytes()).decode() for f in (root/'assets').iterdir() if f.suffix in ['.jpg','.webp']}
  page.evaluate('''a=>{window.art284=a;window.embed284=()=>{document.querySelectorAll('#app img').forEach(i=>{if(a[i.getAttribute('src')])i.src=a[i.getAttribute('src')]});document.querySelectorAll('#app [style]').forEach(e=>{for(const [k,v] of Object.entries(a))if(e.getAttribute('style').includes(k))e.setAttribute('style',e.getAttribute('style').replaceAll(k,v))});let e=document.querySelector('.dressStage284');if(e)e.style.backgroundImage='linear-gradient(0deg,#2b193e77,transparent 60%),url('+a['assets/ribbon-room.webp']+')'}}''',assets)
  page.evaluate('home();embed284()');assert page.locator('.journey330').count()==1
  assert page.locator('.journey330 ruby').count()>0
  assert page.locator('button[onclick="hmMityLife()"]').count()>0
  page.screenshot(path='/mnt/data/v343-home.png',full_page=True)
  page.evaluate("hmStart('c1e1')")
  before=page.evaluate('hmWallet295().jewels')
  page.evaluate('hmFinish()');assert page.evaluate('!!hmRun')
  while page.locator('button[onclick="hmNext(1)"]').count():
   page.locator('button[onclick="hmNext(1)"]').click()
  assert page.locator('button[onclick^="hmChoose("]').count()==0
  assert page.locator('.mission298').count()==0
  page.evaluate('embed284()');page.screenshot(path='/mnt/data/v343-story.png',full_page=True)
  page.locator('button[onclick="hmFinish()"]').click()
  assert page.evaluate("hmState().completed.includes('c1e1')")
  assert page.evaluate('hmWallet295().jewels')==before
  print('story: linear completion, no choice, no unrelated quiz, no reward, early completion blocked')
  page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.slice(0,5).map(e=>e.id),garden:true,battle:true});hmStart('c2e1')")
  def finish_story(id):
   while page.locator('button[onclick="hmNext(1)"]').count():
    page.locator('button[onclick="hmNext(1)"]').click()
   page.locator('button[onclick="hmFinish()"]').click()
   assert page.evaluate(f"hmState().completed.includes('{id}')")
  finish_story('c2e1')
  page.evaluate("hmStart('c2e2')");finish_story('c2e2')
  page.evaluate("hmStart('c2e3');hmAdventureTransform()")
  page.locator('button[onclick="hmAdventureChoose(\'flare\')"]').click()
  page.locator('button[onclick="mode338(true)"]').click()
  for i in range(2):
   page.locator('#answer338').fill(page.evaluate('hmAdventureRun.simple338.q.answer'));page.locator('button[onclick="answer338()"]').click()
  page.locator('button[onclick="hmAdventureFinish()"]').click()
  assert page.evaluate("hmState().adventure.cleared.includes('lantern')")
  page.evaluate("hmStart('c2e3');embed284()")
  page.screenshot(path='/mnt/data/v343-story.png',full_page=True)
  finish_story('c2e3')
  page.evaluate("hmStart('c2e4')");finish_story('c2e4')
  page.evaluate("hmStart('c2e5')");finish_story('c2e5')
  assert page.evaluate("hmState().life.rescued.includes('c2e4') && HMCore.unlocked(hmState(),'c3e1')")
  assert not errors,errors
  print('chapter 2: five episodes, lantern battle, legacy rescue bypass, chapter 3 unlocked; no JS errors')
 b.close()
