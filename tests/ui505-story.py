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
 page.evaluate("(()=>{const n=hmState();n.garden=true;n.battle=true;n.adventure.cleared=['pond','lantern','tree','dream','star'];n.life.rescued=HMCore.episodes.map(e=>e.id);hmSave(n)})()")
 ids=page.evaluate('HMCore.episodes.map(e=>e.id)')
 assert len(ids)==35
 start=int(__import__("os").getenv("START","0"))
 if start:page.evaluate("ids=>{const n=hmState();n.completed=ids;hmSave(n)}",ids[:start])
 import os
 for id in ids[int(os.getenv("START", "0")):]:
  for replay in (False,True):
   page.evaluate('(id)=>hmStart(id)',id)
   assert page.evaluate('hmRun?.id')==id
   while page.locator('button[onclick="hmNext(1)"]').count():
    if page.locator('.finaleChoices411 button').count():
     a=page.evaluate('[HMFinale411.reading,...HMFinale411.questions(String(s.grade))][hmRun.finale411||0][1]');page.locator('.finaleChoices411 button').filter(has_text=a).first.click()
    else:page.locator('button[onclick="hmNext(1)"]').click()
   assert page.locator('.mission298').count()==1,(id,replay)
   page.evaluate('hmFinish()');assert page.evaluate('!!hmRun')
   for i in range(5):
    q=page.evaluate('missionQuestion484(hmRun)')
    if q['options']:page.locator(f'button[onclick="hmMissionAnswer298({q["options"].index(q["answer"])})"]').click()
    else:page.locator('#number298').fill(q['answer']);page.locator('button[onclick="hmMissionAnswer298()"]').click()
   page.locator('button[onclick="hmFinish()"] ').click();assert page.evaluate('!hmRun')
   print(id,'replay=',replay,'passed',flush=True)
 assert not errors,errors
 b.close()
