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
  page.evaluate("s.hmCampaign=HMCore.read({completed:['c1e1','c1e2','c1e3']});hmAdventureStart('pond');embed284()")
  assert page.locator('.quest286Steps [aria-current=step]').inner_text().endswith('変身')
  page.locator('button[onclick="hmAdventureTransform()"]').click();page.evaluate('embed284()')
  assert page.locator('.transform294Aura').count()==1
  if w==390: page.screenshot(path='/mnt/data/v309-transform.png',animations='allow')
  page.locator("button[onclick=\"hmAdventureChoose('aqua')\"]").click();page.evaluate('embed284()')
  page.wait_for_function('Array.from(document.querySelectorAll(".quest286 img")).every(i=>i.complete&&i.naturalWidth>0)')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if w==390: page.screenshot(path='/mnt/data/v309-adventure.png',full_page=True)
  assert page.locator('[data-spell=heart]').is_enabled();page.locator('[data-spell=heart]').click();assert page.evaluate('hmAdventureRun.quiz296.spell')=='heart'
  for k in ['heart','heart','team']:
   page.locator('[data-spell='+k+']').click()
   assert page.locator('.quiz296').count()==1
   page.evaluate('embed284()')
   if k=='heart': page.screenshot(path='/mnt/data/v309-quest.png',full_page=True)
   if k=='heart':
    i=page.evaluate('hmAdventureRun.quiz296.q.options.indexOf(hmAdventureRun.quiz296.q.answer)');page.locator(f'button[onclick="hmAnswer296({i})"]').click()
   else:
    page.locator('#number296').fill('0');page.locator('button[onclick="hmAnswer296()"]').click();assert page.locator('#quizStatus296').inner_text()
    page.locator('#number296').fill(page.evaluate('hmAdventureRun.quiz296.q.answer'));page.locator('button[onclick="hmAnswer296()"]').click()
  assert page.evaluate('hmWallet295().jewels')==40
  page.locator('button[onclick="hmAdventureFinish()"]').click();assert page.evaluate('hmState().adventure.cleared.includes("pond") && hmWallet295().jewels===70')
  assert not errors,errors;print(w,'three quiz spells, retry, 70 jewels, clear OK');page.close()
 b.close()
