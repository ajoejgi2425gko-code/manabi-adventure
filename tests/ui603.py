from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block');page.set_default_timeout(6000)
  page.route('http://hm.test/**',lambda route: route.fulfill(path=str(root/route.request.url.split('http://hm.test/',1)[1])) if (root/route.request.url.split('http://hm.test/',1)[1]).is_file() else route.abort())
  page.set_content('<base href="http://hm.test/"><script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate('hmShop()')
  assert page.locator('.shopHeader297').is_visible()
  assert page.locator('.shopItem297').count()>0
  assert 'gradient' in page.locator('.shopHeader297').evaluate('(e)=>getComputedStyle(e).backgroundImage')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if width==390: page.screenshot(path='/mnt/data/heart-mineral-dev603-shop.png')
  page.evaluate('s.grade="2"')
  page.evaluate("(()=>{const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);hmSave(n);hmAdventureStart('pond')})()")
  assert page.evaluate('!!hmAdventureRun')
  page.evaluate('hmAdventureChoose(HMAdventure.find(hmAdventureRun.run.id).friend)')
  page.evaluate('if(app.querySelector(".clue398"))clueAnswer398([...app.querySelectorAll(".clue398 button")].find(b=>b.dataset.answer===HMClue398[hmAdventureRun.run.id][3]))')
  assert page.locator('.battle338').is_visible()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  before=page.evaluate('hmAdventureRun.simple338.hp')
  page.evaluate('document.querySelector("#answer338").value=hmAdventureRun.simple338.q.answer;answer338()')
  assert page.evaluate('hmAdventureRun.simple338.hp')<before
  if width==390: page.screenshot(path='/mnt/data/heart-mineral-dev603-battle.png')
  print(width,'shop and battle PASS',flush=True);page.close()
 b.close()
