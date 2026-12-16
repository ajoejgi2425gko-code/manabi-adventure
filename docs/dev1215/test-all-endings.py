from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/hm');html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text().replace('../assets/','assets/')+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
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
 for size in [(390,844),(1366,900)]:
  p,errors=setup(c,size)
  p.evaluate("()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.garden=n.battle=true;n.life.rescued=HMCore.episodes.filter(e=>e.quest==='expedition').map(e=>e.id);n.adventure.cleared=HMAdventureData.map(d=>d.id);hmSave(n)}")
  ids=p.evaluate('HMCore.episodes.map(e=>e.id)')
  for id in ids:
   p.evaluate('id=>{hmStart(id);let e=HMCore.episodes.find(e=>e.id===id);hmRun.line=e.lines.length;hmRender()}',id)
   assert p.locator('.storyEnd1215,.branch780').count()==1,(id,p.locator('#app > *').first.get_attribute('class'))
   if id=='c5e4':
    assert p.locator('.branch780 .branchControls780 button').count()>0
   else:
    assert p.locator('.storyEnd1215 .story285Choices button[onclick="hmFinish()"]') .is_visible(),id
    if size==(1366,900) and id=='c1e3':p.screenshot(path='/tmp/storyend1215.png')
  print('all 35 terminal screens pass',size,flush=True)
  # Seed separate legacy state at each unlock; direct attempt to start the following episode must enter the matching adventure.
  for idx in range(5):
   d=p.evaluate('i=>HMAdventureData[i]',idx)
   p.evaluate('i=>{hmAdventureRun=null;delete s.hmAdventure685;let n=hmState();let d=HMAdventureData[i],ix=HMCore.episodes.findIndex(e=>e.id===d.unlock);n.completed=HMCore.episodes.slice(0,ix+1).map(e=>e.id);n.adventure.cleared=HMAdventureData.slice(0,i).map(d=>d.id);n.garden=n.battle=true;n.life.rescued=HMCore.episodes.filter(e=>e.quest==="expedition").map(e=>e.id);hmSave(n);hmStart(HMCore.episodes[ix+1].id)}',idx)
   assert p.evaluate('hmAdventureRun?.run?.id')==d['id'],d
   assert p.locator('.storyAdventure1215').count()==1
   g=geom(p,'.storyAdventure1215');assert g['panel']>=size[0]-4 and g['main']>=size[0]-4 and p.evaluate('id=>getComputedStyle(app.firstElementChild).backgroundImage.includes(HMAssets.scene(HMAdventure.find(id).scene).split("/").pop())',d['id']),(d,g)
   p.locator('.sceneHead777 button[onclick="hmAdventureHub()"]') .click();assert p.locator('.heartStory766').count()==1 and not p.locator('.adventureHub777').count()
  print('all 5 adventure gates/background/return pass',size,flush=True)
  assert not errors,errors
  p.close()
 c.close()
