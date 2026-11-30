from pathlib import Path
import re,base64
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:"<style>"+(root/m[1]).read_text()+"</style>",html)
for f in (root/'assets').glob('furniture-d[0-3].webp'):
 html=html.replace('assets/'+f.name,'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode())

with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
 page.evaluate("hmStart('c1e1')")
 for replay in (False,True):
  if replay:page.evaluate("hmStart('c1e1')")
  while page.locator('button[onclick="hmNext(1)"]').count():page.locator('button[onclick="hmNext(1)"]').click()
  assert page.locator('.mission298').count()==1
  page.evaluate('hmFinish()');assert page.evaluate('!!hmRun')
  for i in range(5):
   q=page.evaluate('missionQuestion484(hmRun)')
   if q['options']:page.locator(f'button[onclick="hmMissionAnswer298({q["options"].index(q["answer"])})"]').click()
   else:page.locator('#number298').fill(q['answer']);page.locator('button[onclick="hmMissionAnswer298()"]').click()
  page.locator('button[onclick="hmFinish()"]').click();assert page.evaluate('!hmRun')
  print('c1e1 replay=',replay,'actual next/answer/finish clicks passed')
 page.evaluate('hmPlay301()');assert page.locator('button[onclick="hmAdventureHub()"]').count()==0;assert page.locator('button[onclick="hmChapters()"]').count()==1
 page.evaluate('s.adventures57={library:1};s.roomFree499=[];roomEdit348()');assert page.locator('[data-id="d5"] img').count()==1
 import base64
 page.locator('[data-id="d5"] img').evaluate('(e,u)=>{e.src=u;return e.decode()}','data:image/webp;base64,'+base64.b64encode((root/'assets/furniture-d5.webp').read_bytes()).decode())
 assert not errors,errors
 print('menu and bookshelf decode passed')
 b.close()
