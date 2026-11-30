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
  page.screenshot(path='/mnt/data/v345-home.png',full_page=True)
  page.evaluate("hmStart('c1e1')")
  before=page.evaluate('hmWallet295().jewels')
  page.evaluate('hmFinish()');assert page.evaluate('!!hmRun')
  while page.locator('button[onclick="hmNext(1)"]').count():
   page.locator('button[onclick="hmNext(1)"]').click()
  assert page.locator('button[onclick^="hmChoose("]').count()==0
  assert page.locator('.mission298').count()==0
  page.evaluate('embed284()');page.screenshot(path='/mnt/data/v345-story.png',full_page=True)
  page.locator('button[onclick="hmFinish()"]').click()
  assert page.evaluate("hmState().completed.includes('c1e1')")
  assert page.evaluate('hmWallet295().jewels')==before
  print('story: linear completion, no choice, no unrelated quiz, no reward, early completion blocked')
  def finish_story(id):
   while page.locator('button[onclick="hmNext(1)"]').count():
    page.locator('button[onclick="hmNext(1)"]').click()
   page.locator('button[onclick="hmFinish()"]').click()
   assert page.evaluate(f"hmState().completed.includes('{id}')")
  page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.slice(0,10).map(e=>e.id),garden:true,battle:true})")
  for ch,quest,friend in [(3,'tree','flora'),(4,'dream','luna'),(5,'star','stella')]:
   for ep in [1,2]:
    id=f'c{ch}e{ep}';page.evaluate(f"hmStart('{id}')");finish_story(id)
   page.evaluate(f"hmStart('c{ch}e3');hmAdventureTransform()")
   page.locator(f"button[onclick=\"hmAdventureChoose('{friend}')\"]").click()
   page.locator('button[onclick="mode338(true)"]').click()
   for i in range(2):
    page.locator('#answer338').fill(page.evaluate('hmAdventureRun.simple338.q.answer'));page.locator('button[onclick="answer338()"]').click()
   page.locator('button[onclick="hmAdventureFinish()"]').click()
   assert page.evaluate(f"hmState().adventure.cleared.includes('{quest}')")
   for ep in [3,4,5]:
    id=f'c{ch}e{ep}';page.evaluate(f"hmStart('{id}')");finish_story(id)
   assert page.evaluate(f"hmState().life.rescued.includes('c{ch}e4') && HMCore.unlocked(hmState(),'c{ch+1}e1')")
   print(f'chapter {ch}: all five episodes and adventure passed')
  for ch in [6,7]:
   for ep in range(1,6):
    id=f'c{ch}e{ep}';page.evaluate(f"hmStart('{id}')");finish_story(id)
   print(f'chapter {ch}: all five episodes passed')
  assert page.evaluate('hmState().completed.length')==35
  page.evaluate('home();embed284()');page.screenshot(path='/mnt/data/v345-ending.png',full_page=True)
  print('all 35 completion records present; home accessible after ending')
  assert not errors,errors
 b.close()
