from pathlib import Path
from playwright.sync_api import sync_playwright
import threading,http.server,functools
root=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
import re
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in (320,390,768):
  page=b.new_page(viewport={'width':w,'height':900},service_workers='block');page.route('http://hm.test/**',lambda r:r.fulfill(path=str(root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html'))) if (root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html')).is_file() else r.abort());page.set_content('<base href="http://hm.test/"><script>let store638={};Object.defineProperty(window,"localStorage",{value:{getItem(k){return store638[k]||null},setItem(k,v){store638[k]=v},removeItem(k){delete store638[k]}}})</script>'+html,wait_until='domcontentloaded')
  result=page.evaluate("""()=>{s.storyAutoVoice611=false;s.grade='1';s.hmCampaign=HMCore.read({});let count=0,questions=0,adventures=0;for(const e of HMCore.episodes){hmStart(e.id);if(hmRun?.id!==e.id)throw Error('start '+e.id);for(const l of e.lines){if(e.id==='c7e3'&&hmRun.line===8){for(const q of [HMFinale411.reading,...HMFinale411.questions(String(s.grade))]){const b=[...app.querySelectorAll('.finaleChoices411 button')].find(b=>b.dataset.answer===q[1]);if(!b)throw Error('finale');b.click()}}hmNext(1);}if(app.querySelector('button[onclick="hmGarden(true)"]')){hmGarden(true);hmWater(true);hmRender()}if(app.querySelector('button[onclick="hmBattleStart(true)"]')){hmBattleStart(true);for(const [id] of HMData.spells)if(HMCore.spell(hmState(),id))hmCast(id);hmBattleFinish()}if(app.querySelector('button[onclick="hmRescueStart()"]')){hmRescueStart();for(const k of ['listen','light','join'])hmRescueStep(k);hmRescueFinish()}for(let i=0;i<5;i++){if(!app.querySelector('.mission298'))throw Error('mission '+e.id+' '+i);const q=missionQuestion484(hmRun);if(q.options.length)hmMissionAnswer298(q.options.indexOf(q.answer));else{$('number298').value=q.answer;hmMissionAnswer298()}questions++}hmFinish();if(hmRun||!hmState().completed.includes(e.id))throw Error('finish '+e.id);count++;for(const d of HMAdventureData.filter(d=>d.unlock===e.id)){hmAdventureStart(d.id);hmAdventureChoose(d.friend);if(!app.querySelector('.battle338'))throw Error('battle '+d.id);if(!app.querySelector('.battle338').textContent.includes(d.steps[0][0]))throw Error('goal');if(!app.querySelector('.battle338modes').textContent.includes('光を 3つ とどける'))throw Error('mode label');let hp=hmAdventureRun.simple338.hp;$('answer338').value='999';answer338();if(hmAdventureRun.simple338.hp!==hp)throw Error('wrong damage');$('answer338').value=hmAdventureRun.simple338.q.answer;answer338();if(!app.querySelector('.battle338art .hmMagicStage'))throw Error('missing magic effect');if(hmAdventureEffect)throw Error('effect not consumed');mode338(true);let n=0;while(hmAdventureRun.run.phase==='cast'&&n++<6){$('answer338').value=hmAdventureRun.simple338.q.answer;answer338()}if(hmAdventureRun.run.phase!=='done')throw Error('victory '+d.id);if(!app.querySelector('.rescue666')?.textContent.includes('6 / 6'))throw Error('rescue summary '+d.id);hmAdventureFinish();if(!hmState().adventure.cleared.includes(d.id))throw Error('reward '+d.id);adventures++}}return {count,questions,adventures}}""")
  print(w,result,flush=True)
  page.close()
 b.close()
