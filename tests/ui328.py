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
  if w==390: page.screenshot(path='/mnt/data/v328-transform.png',animations='allow')
  page.locator("button[onclick=\"hmAdventureChoose('aqua')\"]").click();page.evaluate('embed284()')
  page.wait_for_function('Array.from(document.querySelectorAll(".quest286 img")).every(i=>i.complete&&i.naturalWidth>0)')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert page.locator('.shadow323 svg').count()==1
  assert page.locator(".enemyRule324").count()==1
  assert page.locator('.shadow323 progress').get_attribute('value')=='4'
  if w==390: page.screenshot(path='/mnt/data/v328-adventure.png',full_page=True)
  page.evaluate('s.hmMastery325={heart:2}')
  for k in ['heart','water','heart','team']:
   page.locator('[data-spell='+k+']').click()
   q=page.evaluate('hmAdventureRun.quiz296.q')
   if q['options']: page.locator(f'button[onclick="hmAnswer296({q["options"].index(q["answer"])})"]').click()
   else:
    page.locator('#number296').fill(q['answer']);page.locator('button[onclick="hmAnswer296()"]').click()
   if k=='heart' and page.evaluate('hmAdventureRun.run.step')==0:
    assert page.locator('.level326').count()==1
    page.screenshot(path='/mnt/data/v328-level.png',full_page=True)
    assert page.evaluate('hmAdventureRun.battle321.light')==1
    assert page.locator('.shadow323 progress').get_attribute('value')=='3'
    page.evaluate('embed284()');page.screenshot(path='/mnt/data/v328-battle.png',full_page=True)
  assert page.evaluate('hmAdventureRun.run.phase')=='done'
  page.locator('button[onclick="hmAdventureFinish()"]').click();assert page.evaluate('hmState().adventure.cleared.includes("pond") && hmWallet295().jewels===75')
  assert page.evaluate('s.hmMastery325.heart===4 && s.hmMastery325.water===1 && s.hmMastery325.team===1')
  page.evaluate('hmMastery325()');assert page.locator('.mastery325 article').count()==7
  page.screenshot(path='/mnt/data/v328-mastery.png',full_page=True)
  page.evaluate("s.hmMastery325={water:3}")
  assert page.evaluate("HMBattle322.turn({hp:6,light:0,guard:false},'water','water','pond').power===5")
  page.evaluate("s.hmMastery325={water:10};hmAdventureStart('pond');hmAdventureTransform();hmAdventureChoose('aqua')")
  assert page.locator('[data-spell=water]').evaluate("e=>e.classList.contains('ultimate327')")
  page.locator("[data-spell=water]").click(); assert page.locator(".ultimateChoice328").get_attribute("aria-pressed")=="false"; page.locator(".ultimateChoice328").click(); assert page.locator(".ultimateChoice328").get_attribute("aria-pressed")=="true"; q=page.evaluate("hmAdventureRun.quiz296.q")
  if q['options']: page.locator(f'button[onclick="hmAnswer296({q["options"].index(q["answer"])})"]').click()
  else:
   page.locator('#number296').fill(q['answer']);page.locator('button[onclick="hmAnswer296()"]').click()
  assert page.evaluate('hmAdventureRun.ultimateUsed327===true')
  assert page.locator('.ultimate327').count()==0
  print('ultimate unlock and one-use browser OK')
  assert not errors,errors;print(w,'partial purification, matching spell, clear, 75 jewels OK');page.close()
 b.close()
