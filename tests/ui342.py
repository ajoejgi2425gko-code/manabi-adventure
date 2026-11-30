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
  page.screenshot(path='/mnt/data/v342-home.png',full_page=True)
  page.evaluate("hmStart('c1e1')")
  before=page.evaluate('hmWallet295().jewels')
  page.evaluate('hmFinish()');assert page.evaluate('!!hmRun')
  while page.locator('button[onclick="hmNext(1)"]').count():
   page.locator('button[onclick="hmNext(1)"]').click()
  assert page.locator('button[onclick^="hmChoose("]').count()==0
  assert page.locator('.mission298').count()==0
  page.evaluate('embed284()');page.screenshot(path='/mnt/data/v342-story.png',full_page=True)
  page.locator('button[onclick="hmFinish()"]').click()
  assert page.evaluate("hmState().completed.includes('c1e1')")
  assert page.evaluate('hmWallet295().jewels')==before
  print('story: linear completion, no choice, no unrelated quiz, no reward, early completion blocked')
  page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.slice(0,7).map(e=>e.id)});hmChapters();embed284()")
  assert page.locator('.linked330').count()==5
  page.evaluate("hmAdventureStart('pond');hmAdventureTransform();embed284()")
  page.locator("button[onclick=\"hmAdventureChoose('flare')\"]").click()
  assert page.evaluate("hmAdventureRun.run.friend==='flare' && hmAdventureRun.run.phase==='cast'")
  assert page.locator('.battle338').count()==1
  assert page.locator('.spell286').count()==0
  page.locator('#answer338').fill('999');page.locator('button[onclick="answer338()"]').click();assert page.evaluate('hmAdventureRun.simple338.hp')==6
  assert page.locator('button[onclick="mode338(true)"]').is_enabled()
  page.evaluate("hmEarn295(200,200);hmAdventureRender()")
  assert page.locator('button[onclick="mode338(true)"]').is_enabled()
  page.locator('button[onclick="mode338(true)"]').click()
  for i in range(2):
   page.locator('#answer338').fill(page.evaluate('hmAdventureRun.simple338.q.answer'));page.locator('button[onclick="answer338()"]').click()
   if i==0:
    assert page.evaluate('hmAdventureRun.simple338.hp')==3
    assert 'スター シャワー' in page.locator('#status338').inner_text()
    page.evaluate('embed284()');page.screenshot(path='/mnt/data/v342-battle.png',full_page=True)
  assert page.evaluate("hmAdventureRun.run.phase==='done'")
  page.locator('button[onclick="hmAdventureFinish()"]') .click()
  assert page.evaluate("hmState().adventure.cleared.includes('pond')")
  assert not errors,errors
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  print('390px: wrong answer, challenge damage, victory, reward route, no JS errors')
 b.close()
