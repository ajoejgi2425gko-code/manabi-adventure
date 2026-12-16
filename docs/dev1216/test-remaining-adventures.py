from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1] if len(sys.argv)>1 else Path(__file__).resolve().parents[2]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text().replace('../assets/','assets/')+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(window.failSave)throw Error('test storage failure');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>''';html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)

def setup(c,size):
 p=c.new_page(viewport={'width':size[0],'height':size[1]},reduced_motion='reduce');p.set_default_timeout(8000);errors=[]
 p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort())
 p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate("()=>{s.voiceEnabled1107=false;s.storyAutoVoice611=false;s.events740={arrival:true,school:true,shop:true,room:true}}")
 return p,errors

def geom(p,selector):
 p.wait_for_timeout(80)
 return p.evaluate('sel=>{const a=document.querySelector(sel),r=a?.getBoundingClientRect(),m=document.querySelector("main").getBoundingClientRect();return {panel:r?.width,main:m.width,view:innerWidth,x:r?.x,background:a&&getComputedStyle(a).backgroundImage,scroll:document.documentElement.scrollWidth}}',selector)

def mission_finish(p):
 for i in range(6):
  if not p.locator('.mission298').count():break
  q=p.evaluate('()=>missionQuestion484(hmRun)')
  if q['options']:
   p.locator('.mission298 button[onclick="hmMissionAnswer298('+str(q['options'].index(q['answer']))+')"]').click()
  else:
   for ch in str(q['answer']):p.locator('.mission298 button[onclick="hmMissionKey298(\''+ch+'\')"]').click()
   p.locator('.mission298 button[onclick="hmMissionAnswer298()"]') .click()

with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 size=tuple(map(int,sys.argv[2:4])) if len(sys.argv)>3 else (1366,900)
 p,errors=setup(c,size)
 for idx in range(1,5):
  d=p.evaluate('i=>HMAdventureData[i]',idx)
  p.evaluate('i=>{hmAdventureRun=null;delete s.hmAdventure685;let n=hmState(),d=HMAdventureData[i],ix=HMCore.episodes.findIndex(e=>e.id===d.unlock);n.completed=HMCore.episodes.slice(0,ix+1).map(e=>e.id);n.adventure.cleared=HMAdventureData.slice(0,i).map(d=>d.id);n.garden=n.battle=true;n.life.rescued=HMCore.episodes.filter(e=>e.quest==="expedition").map(e=>e.id);hmSave(n);hmChapters()}',idx)
  p.locator('button.linked330').nth(idx).click();assert p.evaluate('hmAdventureRun?.run?.id')==d['id']
  print('started',size,d['id'],p.evaluate('hmAdventureRun.run.phase'),flush=True)
  p.locator('button[onclick="hmAdventureChoose(\''+d['friend']+'\')"]').click()
  q=p.evaluate('id=>HMClue398[id]',d['id']);p.locator('.clue398 button[data-answer="'+q[4]+'"]').click();assert p.locator('.clue398').count()==1
  p.locator('.clue398 button[data-answer="'+q[3]+'"]').click();assert p.locator('.combat708').count()==1
  def answer(v=None):
   if v is None:v=p.evaluate('hmAdventureRun.simple338.q.answer')
   for ch in str(v):p.locator('.battle338 button[onclick="key338(\''+ch+'\')"]').click()
   p.locator('.battle338 button[onclick="answer338()"]') .click()
  hp=p.evaluate('hmAdventureRun.simple338.hp');correct=int(p.evaluate('hmAdventureRun.simple338.q.answer'));answer(correct+1);assert p.evaluate('hmAdventureRun.simple338.hp')==hp
  p.locator('.battle338 button[onclick="key338(\'clear\')"]').click()
  answer();hp2=p.evaluate('hmAdventureRun.simple338.hp');assert hp2<hp
  p.locator('.combatHead708 button').click();assert p.locator('.heartStory766').count()==1
  p.locator('button.linked330').nth(idx).click();assert p.evaluate('hmAdventureRun.simple338.hp')==hp2
  for i in range(8):
   if p.evaluate('hmAdventureRun.run.phase')=='done':break
   answer()
  assert p.evaluate('hmAdventureRun.run.phase')=='done'
  before=p.evaluate('JSON.stringify(hmState())');wallet=p.evaluate('hmWallet295().jewels')
  p.evaluate('window.failSave=true');p.locator('.victory708 button[onclick="hmAdventureFinish()"]') .click()
  assert p.evaluate('hmAdventureRun?.run?.phase')=='done';assert p.evaluate('JSON.stringify(hmState())')==before;assert p.evaluate('hmWallet295().jewels')==wallet
  p.evaluate('window.failSave=false');p.locator('.victory708 button[onclick="hmAdventureFinish()"]') .click();assert p.evaluate('id=>hmState().adventure.cleared.includes(id)',d['id']);assert p.locator('.adventureFinish777').count()==1
  p.locator('.resultNav777 button').first.click();assert p.evaluate('id=>hmRun?.id===HMCore.episodes[HMCore.episodes.findIndex(e=>e.id===id)+1].id',d['unlock'])
  print('PASS',size,d['id'],flush=True)
 assert not errors,errors
 p.close();c.close()
