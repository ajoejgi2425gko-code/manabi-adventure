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
  page.evaluate('s.grade="2"')
  page.evaluate("(()=>{const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);hmSave(n);hmAdventureStart('pond')})()")
  assert page.evaluate('!!hmAdventureRun')
  page.evaluate('hmAdventureChoose(HMAdventure.find(hmAdventureRun.run.id).friend)')
  page.evaluate('if(app.querySelector(".clue398"))clueAnswer398([...app.querySelectorAll(".clue398 button")].find(b=>b.dataset.answer===HMClue398[hmAdventureRun.run.id][3]))')
  assert page.locator('.battle338').is_visible()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.evaluate('document.querySelector("#answer338").value="999";answer338()')
  assert page.locator('.celebrate607').count()==0
  before=page.evaluate('hmAdventureRun.simple338.hp')
  page.evaluate('document.querySelector("#answer338").value=hmAdventureRun.simple338.q.answer;answer338()')
  assert page.evaluate('hmAdventureRun.simple338.hp')<before
  assert page.locator('.celebrate607.magic').count()==1
  assert page.locator('.projectile609').count()==1
  page.wait_for_timeout(1100)
  assert page.locator('.projectile609').count()==0
  page.emulate_media(reduced_motion='reduce')
  page.evaluate('document.querySelector("#answer338").value=hmAdventureRun.simple338.q.answer;answer338()')
  assert page.locator('.projectile609').count()==0
  page.evaluate('while(hmAdventureRun.run.phase==="cast"){document.querySelector("#answer338").value=hmAdventureRun.simple338.q.answer;answer338()}')
  assert page.locator('.celebrate607.victory').count()==1
  page.evaluate('s.study507={grade:"1",subject:"math",level:0};studyStart507("add")')
  page.evaluate('answer(session.q.opts.findIndex(x=>x!==session.q.c))')
  assert page.locator('.celebrate607').count()==0
  page.evaluate('answer(session.q.opts.indexOf(session.q.c))')
  assert page.locator('.celebrate607.study').count()==1
  page.evaluate('answer(session.q.opts.indexOf(session.q.c))')
  assert page.locator('.celebrate607.study').count()==1
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  print(width,'magic, victory, study, wrong and duplicate answer PASS',flush=True);page.close()
 b.close()
