from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 # Simulated storage across fresh documents; actual browser persistence is not tested.
 storage={}
 def load():
  global page
  page=b.new_page(viewport={"width":390,"height":900});page.on("pageerror",lambda e:errors.append(str(e)))
  nonlocal_dummy=0
  import json
  stub='<script>Object.defineProperty(window,"localStorage",{value:{data:'+json.dumps(storage)+',getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=String(v)},removeItem(k){delete this.data[k]}}})</script>'
  page.set_content(stub+html,wait_until='domcontentloaded')
 def reload():
  storage.update(page.evaluate('localStorage.data'))
  page.close()
  load()
 load()
 start="hmStart('c1e1');hmRun.line=HMCore.episodes[0].lines.length;hmRender()"
 page.evaluate(start)
 q=page.evaluate('hmRun.questions484')
 for i in range(2):page.evaluate('()=>{let q=missionQuestion484(hmRun);hmMissionAnswer298(q.options.indexOf(q.answer))}')
 reload();page.evaluate(start)
 assert page.evaluate('hmRun.progress484')==2
 assert page.evaluate('hmRun.questions484')==q
 assert '3 / 5' in page.locator('.mission298').inner_text()
 for i in range(3):page.evaluate('()=>{let q=missionQuestion484(hmRun);hmMissionAnswer298(q.options.indexOf(q.answer))}')
 reload();page.evaluate(start)
 assert page.evaluate('hmRun.mission298')
 assert page.locator('button[onclick="hmFinish()"]').count()==1
 page.evaluate('hmFinish()');assert page.evaluate('hmState().completed.includes("c1e1")&&!s.hmMission485.c1e1')
 assert not errors,errors
 print('simulated reload after 2/5 and 5/5, same questions, completion and cleanup passed')
 b.close()
