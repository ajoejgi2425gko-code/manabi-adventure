from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block');page.set_default_timeout(5000)
  import re,base64
  def asset(m):
   f=root/m[1];return 'data:image/'+('webp' if f.suffix=='.webp' else 'png')+';base64,'+base64.b64encode(f.read_bytes()).decode() if f.is_file() else m[0]
  html=(root/'index.html').read_text()
  html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\/script')+'</script>',html)
  html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ re.sub(r'\.\./(assets/[\w.-]+)',asset,(root/m[1]).read_text())+'</style>',html)
  page.set_content('<script>let store565={};Object.defineProperty(window,"localStorage",{value:{getItem(k){return store565[k]||null},setItem(k,v){store565[k]=v},removeItem(k){delete store565[k]}}})</script>'+html,wait_until='domcontentloaded')

  page.evaluate('s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});s.hmEconomy={jewels:0,xp:0};s.grade="2"')
  for id in ['pond','lantern','tree','dream','star']:
   page.evaluate(f'hmAdventureStart("{id}");hmAdventureChoose(HMAdventure.find("{id}").friend)')
   page.evaluate('if(app.querySelector(".clue398"))clueAnswer398([...app.querySelectorAll(".clue398 button")].find(b=>b.dataset.answer===HMClue398[hmAdventureRun.run.id][3]))')
   assert page.locator('.battleGuide568').is_visible()
   assert page.locator('.battle338art .hmScene img').count()>=2
   before=page.evaluate('hmWallet295().jewels')
   page.locator('#answer338').fill('');page.locator('button[onclick="answer338()"]').click()
   assert 'いれてね' in page.locator('#status338').text_content()
   page.locator('#answer338').fill('999');page.locator('button[onclick="answer338()"]').click()
   assert page.locator('#answer338').input_value()==''
   assert page.evaluate('hmWallet295().jewels')==before
   page.locator('button[onclick="mode338(true)"]').click()
   while page.evaluate('hmAdventureRun.run.phase==="cast"'):
    ans=page.evaluate('hmAdventureRun.simple338.q.answer')
    page.locator('#answer338').fill(ans.translate(str.maketrans('0123456789','０１２３４５６７８９')))
    page.locator('button[onclick="answer338()"]').click()
   assert page.evaluate('hmWallet295().jewels')==before+20
   page.locator('button[onclick="hmAdventureFinish()"]').click()
   assert page.evaluate('hmWallet295().jewels')==before+50
   assert page.evaluate(f'hmState().adventure.cleared.includes("{id}")')
  print(width,'five adventures, wrong/empty/fullwidth, rewards OK',flush=True);page.close()
 b.close()
