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
 for size in [(1366,900),(390,844),(844,390)]:
  p,errors=setup(c,size)
  # A replay of each of the five reported chapter-one endings, and the mission variant.
  p.evaluate("()=>{let n=hmState();n.completed=HMCore.episodes.slice(0,5).map(e=>e.id);n.garden=true;n.battle=true;n.adventure.cleared=['pond'];hmSave(n)}")
  for i in range(1,6):
   p.evaluate('id=>{hmStart(id);hmRun.line=HMCore.episodes.find(e=>e.id===id).lines.length;hmRender()}','c1e'+str(i))
   assert p.locator('.storyEnd1215 .story285Choices').count()==1,('end',i)
   g=geom(p,'.storyEnd1215');assert g['panel']>=size[0]-4 and g['main']>=size[0]-4,(size,i,g)
   assert p.locator('.storyEnd1215 .storyEndHead1215').count()==1
   assert p.locator('.storyEnd1215 .storyEndHead1215 button.top807').count()==1
   assert p.locator('.storyEnd1215 button[onclick="hmFinish()"]') .is_visible(),(size,i)
  # Actual story transition in a legacy profile with the old battle flag already true.
  p.evaluate("()=>{let n=hmState();n.completed=['c1e1','c1e2'];n.battle=true;n.garden=true;n.adventure.cleared=[];hmSave(n);delete s.hmStoryResume971;delete s.hmAdventure685;hmStart('c1e3');hmRun.line=HMCore.episodes.find(e=>e.id==='c1e3').lines.length-1;hmRender()}")
  p.locator('button[onclick="hmNext(1)"]').click();assert p.locator('.storyEnd1215').count()==1
  mission_finish(p)
  p.locator('.storyEnd1215 button[onclick="hmFinish()"]') .click();assert p.evaluate("hmState().completed.includes('c1e3')")
  assert 'ぼうけん' in p.locator('.clearNext775').inner_text(),p.locator('.clearNext775').inner_text()
  p.locator('.clearNext775').click();assert p.evaluate("hmAdventureRun?.run?.id")=='pond'
  assert p.locator('.adventureChoose777.storyAdventure1215').count()==1
  p.locator('button[onclick="hmAdventureChoose(\'aqua\')"]').click()
  p.locator('.clue398 button[data-answer="泉"]').click();assert p.locator('.combat708.storyAdventure1215').count()==1
  g=geom(p,'.combat708');print('combat',size,g,flush=True);assert g['panel']>=size[0]-4 and g['main']>=size[0]-4 and 'bg-pond-before.webp' in g['background'],g
  if size==(1366,900):p.screenshot(path='/tmp/battle1215.png')
  # Actual answer, then pause and resume from the integrated chapter list.
  def answer():
   v=p.evaluate('hmAdventureRun.simple338.q.answer');
   for ch in str(v):p.locator(f'.battle338 button[onclick="key338(\'{ch}\')"]').click()
   p.locator('.battle338 button[onclick="answer338()"]') .click()
  answer();hp=p.evaluate('hmAdventureRun.simple338.hp');assert 0<hp<6
  p.locator('.combatHead708 button').click();assert p.locator('.heartStory766').count()==1 and not p.locator('.adventureHub777').count();assert p.evaluate('hmAdventureRun===null')
  assert p.locator('button.linked330').first.is_enabled();assert p.locator('button[onclick="hmStart(\'c1e4\')"]').is_disabled()
  p.locator('button.linked330').first.click();assert p.evaluate('hmAdventureRun?.simple338?.hp')==hp
  for i in range(8):
   if p.evaluate('hmAdventureRun.run.phase')=='done':break
   answer()
  assert p.evaluate('hmAdventureRun.run.phase')=='done'
  g=geom(p,'.victory708');print('victory',size,g,flush=True);assert g['panel']>=size[0]-4 and 'bg-pond-after.webp' in g['background'],g
  assert not p.locator('.victory708 button[onclick="hmAdventureHub()"]') .count();assert 'おもいで' not in p.locator('.victory708 button[onclick="hmAdventureFinish()"]') .inner_text()
  if size==(1366,900):p.screenshot(path='/tmp/victory1215.png')
  p.locator('.victory708 button[onclick="hmAdventureFinish()"]') .click();assert p.evaluate("hmState().adventure.cleared.includes('pond')")
  assert p.locator('.adventureFinish777.storyAdventure1215').count()==1
  p.locator('.resultNav777 button').first.click();assert p.evaluate('hmRun?.id')=='c1e4'
  print('story endings 5; mission, sequence, answer, pause, resume, victory and next PASS',size,flush=True)
  # Ruby label and the targeted speech fallback, instrumented; no actual audio listening.
  p.evaluate("()=>{s.voiceEnabled1107=true;window.voiceProbe=[];speechSynthesis.speak=u=>voiceProbe.push(u.text);Audio.prototype.play=function(){voiceProbe.push(this.src);return Promise.resolve()};let n=hmState();n.completed=['c1e1'];hmSave(n);hmStart('c1e2');let e=HMCore.episodes.find(e=>e.id==='c1e2');hmRun.line=e.lines.findIndex(l=>l[0]==='月光の騎士');hmRender()}")
  p.wait_for_timeout(100)
  ruby=p.locator('.hmDialog strong ruby').all_text_contents();assert any('月光げっこう' in x for x in ruby),ruby
  p.evaluate("()=>hmSpeakLines1015([['リボン','わたしに 何が できるか わからない。でも、ひとりで 泣いている ミティを 放っておけないよ。']])")
  assert 'ほうっておけない' in p.evaluate('voiceProbe.at(-1)'),p.evaluate('voiceProbe')
  p.evaluate("()=>hmSpeakLines1015([['ミティ','リボンの 心から 光が！ これは 王国の 魔法石と 同じ 光だ。']])")
  assert 'ひかりが' in p.evaluate('voiceProbe.at(-1)'),p.evaluate('voiceProbe')
  print('ruby and two corrected utterance texts PASS',size,flush=True)
  assert not errors,errors
  p.close()
 c.close()
