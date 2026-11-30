from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content(html,wait_until='domcontentloaded')
 for g in ['prep','1','2','3','4','5','6']:
  page.evaluate('g=>{s.grade=g;hmRun=null; s.hmCampaign=HMCore.read({});hmStart("c1e1");hmRun.line=HMCore.episodes[0].lines.length;hmRender()}',g)
  assert page.locator('.mission298').count()==1,(g,errors)
  page.evaluate('hmFinish()');assert page.evaluate('!!hmRun')
  for i in range(5):
   q=page.evaluate('missionQuestion484(hmRun)'); assert q['answer'] in q['options'],q
   if i==0:
    wrong=next((j for j,v in enumerate(q['options']) if v!=q['answer']),None)
    if wrong is not None: page.evaluate('j=>hmMissionAnswer298(j)',wrong);assert page.evaluate('hmRun.progress484||0')==0
   page.evaluate('j=>hmMissionAnswer298(j)',q['options'].index(q['answer']))
  assert page.locator('button[onclick="hmFinish()"]').count()==1
  page.evaluate('hmFinish()');assert page.evaluate('hmState().completed.includes("c1e1")')
  print(g,'five questions, completion guard, wrong answer passed')
 page.evaluate("s.grade='1';s.hmCampaign=HMCore.read({garden:true,battle:true,life:{rescued:HMCore.episodes.map(e=>e.id)},adventure:{cleared:['pond','lantern','tree','dream','star']}});hmRun=null")
 for idx in range(35):
  page.evaluate("i=>{let e=HMCore.episodes[i];hmStart(e.id);if(!hmRun||hmRun.id!==e.id)throw Error(e.id);hmRun.line=e.lines.length;hmRender()}",idx)
  assert page.locator(".mission298").count()==1,(idx,page.locator("#app").inner_text()[-1200:])
  for j in range(5):
   page.evaluate("()=>{let q=missionQuestion484(hmRun);hmMissionAnswer298(q.options.indexOf(q.answer))}")
  page.evaluate("hmFinish()")
  assert page.evaluate("i=>hmState().completed.includes(HMCore.episodes[i].id)",idx),idx
 print("35 episodes / 175 answers passed")
 assert not errors,errors
 b.close()
