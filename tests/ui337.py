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
  page.screenshot(path='/mnt/data/v337-home.png',full_page=True)
  page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.slice(0,7).map(e=>e.id)});hmChapters();embed284()")
  assert page.locator('.linked330').count()==5
  page.evaluate("hmAdventureStart('pond');hmAdventureTransform();embed284()")
  page.locator("button[onclick=\"hmAdventureChoose('flare')\"]").click()
  assert page.evaluate("hmAdventureRun.run.friend==='flare' && hmAdventureRun.run.phase==='cast'")
  assert page.locator(".mission331 .current331 ruby").count()>0
  assert page.locator(".battle321 details").count()==1
  for k in ['water','heart','team']:
   page.locator('[data-spell='+k+']').click()
   assert page.locator('.quiz296 ruby').count()==0
   q=page.evaluate('hmAdventureRun.quiz296.q')
   if q['options']: page.locator(f'button[onclick="hmAnswer296({q["options"].index(q["answer"])})"]').click()
   else:
    page.locator('#number296').fill(q['answer']);page.locator('button[onclick="hmAnswer296() ".trim()]').count() if False else page.locator('button[onclick="hmAnswer296()"]').click()
   if k=='water':
    page.evaluate('embed284()');page.screenshot(path='/mnt/data/v337-battle.png',full_page=True)
  assert page.evaluate("hmAdventureRun.run.phase==='done'")
  page.locator('button[onclick="hmAdventureFinish()"]').click()
  assert page.evaluate("hmState().adventure.cleared.includes('pond') && hmState().life.bonds.flare===2")
  assert page.locator('.journey330').count()==1
  page.evaluate('hmMityLife();embed284()');page.screenshot(path='/mnt/data/v337-mity.png',full_page=True)
  before=page.evaluate('hmWallet295().jewels');page.locator('button[onclick="hmTreat330()"]').click();assert page.evaluate('s.hmMityTreat330')==1;assert page.evaluate('hmWallet295().jewels')==before-20
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.evaluate('hmMityPractice330()');page.locator('button[onclick="mityStart333(\'sub\')"]').click()
  before=page.evaluate('hmWallet295().jewels')
  for i in range(5):
   idx=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator('#choice'+str(idx)).click();page.locator('#next button').click()
  assert page.evaluate('hmWallet295().jewels')==before+70
  assert page.locator('.journey330 button[onclick="hmMityLife()"]').count()==1
  page.locator('.journey330 button[onclick="hmMityLife()"]').click();assert page.locator('.mityGrowth333').count()==1
  page.evaluate('embed284()');page.screenshot(path='/mnt/data/v337-mity.png',full_page=True)
  page.locator('button[onclick="mityGame334(\'star\')"]').click()
  seq=page.evaluate('mityRun334.seq');page.locator('.melodyMute335').click();page.locator('button[onclick="melodyWatch335()"]').click();assert page.evaluate('mityRun334.watch');page.wait_for_timeout(2200);assert not page.evaluate('mityRun334.watch')
  page.evaluate('embed284()');page.screenshot(path='/mnt/data/v337-play.png',full_page=True)
  page.locator(f'button[onclick="mityTap334({(seq[0]+1)%3})"]').click();assert page.evaluate('mityRun334.i')==0
  for k in seq:page.locator(f'button[onclick="mityTap334({k})"]').click()
  assert page.evaluate('mityRun334===null');assert not errors,errors
  page.evaluate('s.hmMityTreat330=4;hmMityLife()');page.locator('button[onclick="mityGame334(\'moon\')"]').click();seq=page.evaluate('mityRun334.seq');assert len(seq)==4
  for k in seq:page.locator(f'button[onclick="mityTap334({k})"]').click()
  assert page.evaluate('mityRun334===null');assert not errors,errors
  page.evaluate("hmAdventureStart('pond');hmAdventureTransform();hmAdventureChoose('flare');hmSpell296('water')")
  page.locator('button[onclick="mityToggle336()"]').click()
  q=page.evaluate('hmAdventureRun.quiz296.q')
  if q['options']: page.locator(f'button[onclick="hmAnswer296({q["options"].index(q["answer"])})"]').click()
  else:
   page.locator('#number296').fill(q['answer']);page.locator('button[onclick="hmAnswer296()"]').click()
  assert page.evaluate('hmAdventureRun.mityUsed336===true');assert page.locator('button[onclick="mityToggle336()"]').count()==0
  page.evaluate('embed284()');page.screenshot(path='/mnt/data/v337-support.png',full_page=True)
  for kind in ['hira','word','kanji']:
   page.evaluate('hmMityPractice330()');page.locator(f'button[onclick="mityStart333(\'{kind}\')"]').click()
   before=page.evaluate('hmWallet295().jewels')
   for i in range(5):
    idx=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator('#choice'+str(idx)).click();page.locator('#next button').click()
   assert page.evaluate('hmWallet295().jewels')==before+70
   page.locator('.journey330 button[onclick="hmMityLife()"]').click()
   assert page.locator('.mityGrowth333').count()==1
  page.evaluate('hmMityPractice330();embed284()');page.screenshot(path='/mnt/data/v337-language.png',full_page=True)
  print('hira, word, kanji: five answers, 70 jewels and return each OK')
  assert not errors,errors;print('Mity support consumed once OK');print('home, battle, Mity treat, subtraction, return, star demo/mute/retry and moon clear OK');page.close()
 b.close()
