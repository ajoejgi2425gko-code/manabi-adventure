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
 page.evaluate('s.grade="2"')
 page.route('**/*',lambda route:route.abort())
 assert page.evaluate("hmState().completed.length===0 && hmState().adventure.cleared.length===0")
 seen=set()
 ids=page.evaluate('HMCore.episodes.map(e=>e.id)')
 assert len(ids)==35
 for id in ids:
  for replay in (False,):
   page.evaluate('(id)=>hmStart(id)',id)
   if page.evaluate('!!hmAdventureRun'):
    aid=page.evaluate('hmAdventureRun.run.id');friend=page.evaluate('HMAdventure.find(hmAdventureRun.run.id).friend')
    page.evaluate('(f)=>hmAdventureChoose(f)',friend)
    page.evaluate('if(app.querySelector(".clue398"))clueAnswer398([...app.querySelectorAll(".clue398 button")].find(b=>b.dataset.answer===HMClue398[hmAdventureRun.run.id][3]))')
    before=page.evaluate('hmWallet295().jewels');count=0
    while page.evaluate('hmAdventureRun.run.phase==="cast"'):
     assert count<6;count+=1
     page.evaluate('document.querySelector("#answer338").value=hmAdventureRun.simple338.q.answer;answer338()')
    page.evaluate('hmAdventureFinish()');assert page.evaluate('hmWallet295().jewels')==before+10*count+30
    print(aid,count,'battle passed',flush=True);page.evaluate('(id)=>hmStart(id)',id)
   assert page.evaluate('hmRun?.id')==id
   for step in range(100):
    speaker=page.evaluate("HMCore.episodes.find(e=>e.id===hmRun.id).lines[hmRun.line]?.[0]")
    expected={"ヴィオラ":"viola","ネージュ":"neige","クリスタル女王":"queen","ノア":"noah","月光の騎士":"selenite-mask","セレナイト":"selenite-mask"}.get(speaker)
    if expected:
     assert page.locator(f'img[src="assets/ch-{expected}.webp"]').count(),(id,speaker)
     seen.add(expected)
    if not page.locator('button[onclick="hmNext(1)"]').count():break
    if page.locator('.finaleChoices411 button').count():
     a=page.evaluate('[HMFinale411.reading,...HMFinale411.questions(String(s.grade))][hmRun.finale411||0][1]');page.evaluate('a=>[...document.querySelectorAll(".finaleChoices411 button")].find(b=>b.dataset.answer===a).click()',a)
    else:page.evaluate("hmNext(1)")
   if page.locator('button[onclick="hmGarden(true)"]').count():page.evaluate('hmGarden(true);hmWater(true);hmRender()')
   if page.locator('button[onclick="hmRescueStart()"]').count():page.evaluate('hmRescueStart();for(const k of ["listen","light","join"])hmRescueStep(k);hmRescueFinish()')
   assert page.locator('.mission298').count()==1,(id,replay)
   page.evaluate('hmFinish()');assert page.evaluate('!!hmRun')
   for i in range(5):
    q=page.evaluate('missionQuestion484(hmRun)')
    if q['options']:page.evaluate("j=>hmMissionAnswer298(j)",q["options"].index(q["answer"]))
    else:page.evaluate('v=>{document.querySelector("#number298").value=v;hmMissionAnswer298()}',q['answer'].translate(str.maketrans('0123456789','０１２３４５６７８９')))
   page.evaluate("hmFinish()");assert page.evaluate('!hmRun')
   print(id,'replay=',replay,'passed',flush=True)
 assert page.evaluate("hmState().completed.length===35 && hmState().adventure.cleared.length===5")
 print("portrait speakers",sorted(seen));assert {"viola","neige","queen","noah","selenite-mask"}<=seen
 assert not errors,errors
 b.close()
