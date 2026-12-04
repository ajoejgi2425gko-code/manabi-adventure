from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text();html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html);html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
shim='<script>const mem777={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem777[k]??null,setItem:(k,v)=>mem777[k]=String(v),removeItem:k=>delete mem777[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(844,390),(667,375),(1366,768)]:
  if len(sys.argv)>1 and width!=int(sys.argv[1]):continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height});p.set_default_timeout(5000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/');r.fulfill(path=str(root/path)) if path.startswith('assets/') and (root/path).is_file() else r.abort()
  p.route('https://hm777.test/**',route);p.set_content('<base href="https://hm777.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});s.grade='1';s.limit=999;s.events740={arrival:true,school:true,shop:true,room:true};s.storyAutoVoice611=false;save();hmAdventureHub()")
  def shot(name):p.screenshot(path=str(root/f'docs/v788-{name}-{width}.png'))
  assert p.locator('.adventureChoices777 button[onclick^="hmAdventureStart"]').count()==5
  assert p.locator('.adventureChoices777 img').evaluate_all('imgs=>Promise.all(imgs.map(i=>i.decode())).then(()=>imgs.every(i=>i.naturalWidth>0))')
  shot('hub');p.locator('button[onclick="hmAdventureStart(\'pond\')"]').click();assert p.locator('.adventureChoose777').count()==1
  assert p.locator('.sceneHead777 h2').is_visible();assert p.locator('.sceneHead777 .status299').count()==1
  shot('choose');p.locator('button[onclick="hmAdventureChoose(\'aqua\')"]').click();assert p.locator('.adventureClue777').count()==1
  shot('clue');j=p.evaluate('hmWallet295().jewels');p.evaluate("$('answer338').value=hmAdventureRun.simple338.q.answer;answer338()")
  assert p.evaluate('hmWallet295().jewels')==j
  p.locator('.clue398 [data-answer="泉"]').click();assert p.locator('.combat777').count()==1
  assert p.locator('.battle787').count()==1;assert p.locator('.battle787').evaluate("e=>getComputedStyle(e).backgroundImage.includes('bg-pond-before')");shot('combat')
  p.evaluate("Promise.all(['attack','purification','success'].map(k=>{const i=new Image();i.src='assets/fx788-'+k+'.webp';return i.decode()}))")
  # Real keypad and cast controls. Test an incorrect answer then solve to victory.
  a=p.evaluate('String(hmAdventureRun.simple338.q.answer)');wrong='0' if a!='0' else '1'
  p.locator(f'button[onclick="key338(\'{wrong}\')"]').click();p.locator('button[onclick="answer338()"]').click();assert p.evaluate('hmWallet295().jewels')==j;assert p.locator('.attack788,.purify788,.success788').count()==0
  for _ in range(12):
   if p.evaluate('hmAdventureRun.run.phase')!='cast':break
   p.locator('button[onclick="key338(\'clear\')"]').click()
   for ch in p.evaluate('String(hmAdventureRun.simple338.q.answer)'):p.locator(f'button[onclick="key338(\'{ch}\')"]').click()
   fx=p.locator('button[onclick="answer338()"]').evaluate("""b=>{b.click();const a=[...document.querySelectorAll('.attack788 img,.purify788,.success788')];return {phase:hmAdventureRun.run.phase,attack:a.some(e=>e.parentElement.classList.contains('attack788')),purify:a.some(e=>e.classList.contains('purify788')),success:a.some(e=>e.classList.contains('success788')),safe:a.every(e=>getComputedStyle(e).pointerEvents==='none'),team:!!document.querySelector('.lastLight787')}}""")
   assert fx['safe'] and fx['attack'],fx
   if fx['phase']=='done':assert fx['purify'] and fx['success'] and fx['team'],fx
  assert p.evaluate('hmAdventureRun.run.phase')=='done';assert p.locator('.success788').count()==1;assert p.locator('.victory787').count()==1;assert p.locator('.victoryHead787').bounding_box()['height']<=43;rr=p.locator('button[onclick="hmAdventureFinish()"]').bounding_box();assert rr and rr['y']+rr['height']<=height+1,rr;shot('victory')
  j=p.evaluate('hmWallet295().jewels');p.locator('button[onclick="hmAdventureFinish()"]').click();assert p.locator('.adventureFinish777').count()==1;assert p.evaluate('hmWallet295().jewels')==j+30
  assert p.locator('.sceneHead777 .status299').inner_text().find(str(j+30))>=0
  p.evaluate('hmAdventureFinish()');assert p.evaluate('hmWallet295().jewels')==j+30
  nav=p.locator('.resultNav777 .artButton776');r=nav.bounding_box();assert r and 0<=r['y'] and r['y']+r['height']<=height+1,r;shot('finish');nav.click();assert p.locator('.adventureFinish777').count()==0
  p.evaluate("gradeMenu45('1','math');start('add')")
  for i in range(5):
   q=p.evaluate('session.q.opts.indexOf(session.q.c)');p.locator('#choice'+str(q)).click();assert p.evaluate('session.locked');p.locator('#next').click()
  assert p.locator('.studyResult777').count()==1;assert p.evaluate('session===null');shot('studyfinish');p.locator('.studyAgain777').click();assert p.locator('.academy776').count()==1
  assert not errors,errors;print('PASS',width,'adventure hub / choose / clue gate / wrong and correct keypad / victory / reward once / story return / 5-question study / school return',flush=True);p.close()
 b.close()
