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
  import base64
  for mood in ("think","worried","joy"):
   data=base64.b64encode((root/f"assets/ch-ribbon-flower-{mood}.webp").read_bytes()).decode()
   assert page.evaluate("async d=>{let i=new Image();i.src=d;await i.decode();return i.naturalWidth>0}","data:image/webp;base64,"+data)
 def reload():
  storage.update(page.evaluate('localStorage.data'))
  page.close()
  load()
 load()
 page.evaluate("s.outfit240=4; s.hmDress314=false")
 assert page.evaluate("outfit240()") == 1
 page.evaluate("s.hmDress314=true;save()")
 assert page.evaluate("outfit240()") == 4
 assert page.evaluate("learningPortrait292(outfit240(), 'ready')") == "assets/ch-ribbon-flower-think.webp"
 page.evaluate("start('add')")
 assert page.locator(".ribbonPortrait292").get_attribute("src") == "assets/ch-ribbon-flower-think.webp"
 page.evaluate("finishPartial();s.outfit240=4;save()")
 start="hmStart('c1e1');hmRun.line=HMCore.episodes[0].lines.length;hmRender()"
 page.evaluate(start)
 q=page.evaluate('hmRun.questions484')
 assert page.locator("#missionPortrait487").get_attribute("src")=="assets/ch-ribbon-flower-think.webp"
 assert [x['key'] for x in q][2::2]==['read43','read43']
 page.evaluate('hmRun.tick488=Date.now()-4000')
 page.evaluate("hmRender()")
 assert page.evaluate("hmRun.elapsed488")>=4000
 page.evaluate('()=>{let q=missionQuestion484(hmRun);hmMissionAnswer298(q.options.findIndex(v=>v!==q.answer))}')
 assert page.locator("#missionPortrait487").get_attribute("src")=="assets/ch-ribbon-flower-worried.webp"
 reload();page.evaluate(start)
 assert page.evaluate('hmRun.miss486')
 assert page.evaluate('hmRun.elapsed488')>=4000
 for i in range(2):page.evaluate('()=>{let q=missionQuestion484(hmRun);hmMissionAnswer298(q.options.indexOf(q.answer))}')
 reload();page.evaluate(start)
 assert page.evaluate('hmRun.progress484')==2
 assert page.evaluate('hmRun.questions484')==q
 assert '3 / 5' in page.locator('.mission298').inner_text()
 for i in range(3):page.evaluate('()=>{let q=missionQuestion484(hmRun);hmMissionAnswer298(q.options.indexOf(q.answer))}')
 assert page.locator('#missionSuccess493').count()==1
 reload();page.evaluate(start)
 assert page.locator('#missionSuccess493').get_attribute('src')=='assets/ch-ribbon-flower-joy.webp'
 page.evaluate('hmRender()')
 assert page.locator('#missionSuccess493').count()==1
 assert page.evaluate('hmRun.mission298')
 assert page.locator('button[onclick="hmFinish()"]').count()==1
 page.evaluate('hmFinish()');assert page.evaluate('hmState().completed.includes("c1e1")&&!s.hmMission485.c1e1')
 assert page.evaluate("s.logs.filter(l=>l.source==='story486').length")==5
 assert page.evaluate("s.logs.filter(l=>l.source==='story486')[0].c")==0
 assert page.evaluate("k=>s.due[k].stage===0 && s.due[k].at<=Date.now()+86400000",q[0]["key"])
 assert page.evaluate("s.logs.filter(l=>l.source==='story486')[0].seconds")>=4
 assert page.evaluate("s.logs.filter(l=>l.source==='story486').slice(1).every(l=>l.c===1)")
 for mode,mood in [('ready','think'),('retry','worried'),('success','joy')]:
  assert page.evaluate('m=>learningPortrait292(4,m)',mode)==f'assets/ch-ribbon-flower-{mood}.webp'
 assert not errors,errors
 print('simulated reload after 2/5 and 5/5, same questions, completion and cleanup passed')
 b.close()
