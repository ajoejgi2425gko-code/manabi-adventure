from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1]; html=(root/'index.html').read_text(); w=int(sys.argv[1]) if len(sys.argv)>1 else 390
base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':740},service_workers='block');page.set_default_timeout(8000); errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  path=root/r.request.url.split(base,1)[1].split('?',1)[0];r.fulfill(path=str(path)) if path.is_file() else r.abort()
 page.route(base+'**',route)
 page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+html,wait_until='load',timeout=30000)
 page.evaluate("s.storyAutoVoice611=false;s.limit=999;s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});save()")
 for f in ['mity','aqua','flare','flora','luna','stella']:
  page.evaluate(f"teaStart357('{f}')")
  assert page.locator('.teaChat695').count()==1,f
  for i in [0,1]:
   page.locator('.teaTopics695 button').nth(i).click();assert page.locator('.teaChat695 p').evaluate("e=>{const c=e.cloneNode(true);c.querySelectorAll('rt,rp').forEach(n=>n.remove());return c.textContent}")==page.evaluate(f"HMTea379.get('{f}')[{2*i+1}]"),(f,i,page.locator('.teaChat695 p').inner_text())
  assert page.evaluate('teaRun357.served.length===0')
  page.locator('.teaBake695').click();assert page.evaluate('bakeValid359()')
  page.evaluate("for(const k of HMBake359.ingredients)bakeAdd359(k);bakeFinish359()")
  assert page.locator('.bakeDone696').count()==1
  page.evaluate('bakeServe359()')
  assert page.evaluate("teaRun357.served.join(',')==='cake'&&teaMemory361.baked")
  assert page.locator('.teaChat695 p').evaluate("e=>{const c=e.cloneNode(true);c.querySelectorAll('rt,rp').forEach(n=>n.remove());return c.textContent}")==page.evaluate(f"HMTea379.get('{f}')[3]")
  page.evaluate("teaServe357('cookie');teaServe357('fruit')");assert page.evaluate('teaRun357.finished&&teaMemory361.saved')
  assert page.locator('.teaBake695').count()==0
  if f=='aqua' and w==390:page.screenshot(path=str(root/'docs/dev696-tea.png'),full_page=True)
  page.locator('.teaAlbum695').click();assert page.locator('.album319').count()==1
  assert page.evaluate("HMMemory361.read(s.hmTeaMemory361).some(x=>x.friend==='"+f+"'&&x.baked)")
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 page.evaluate('teaMenu357()');assert page.locator('.teaAlbum695').count()==1
 page.evaluate('hmMityLife()');assert page.locator('.careMini695').count()==4
 assert page.locator('.careValue696').count()==4
 for k in ['feed','wash']:
  assert page.locator(f'button[onclick="careAct512(\'{k}\')"] img').get_attribute('src')==f'assets/care696-{k}.webp'
 page.wait_for_function("[...document.querySelectorAll('.mity287Cards img')].every(x=>x.complete&&x.naturalWidth>0)")
 assert page.locator('button[onclick="careAct512(\'play\')"] img').get_attribute('src')=='assets/furniture-pettoy.webp'
 assert page.locator('button[onclick="careAct512(\'sleep\')"] img').get_attribute('src')=='assets/furniture-petbed.webp'
 for k in ['feed','wash','play','sleep']:
  page.evaluate(f"s.careNeed513={{feed:60,wash:60,play:60,sleep:60}};hmMityLife();careAct512('{k}')")
  assert page.locator(f'button[onclick="careAct512(\'{k}\')"] progress').evaluate('(e)=>e.value')==100
 if w==390:page.screenshot(path=str(root/'docs/dev696-care.png'),full_page=True)
 page.evaluate("s.grade='1';hmAdventureStart('pond');hmAdventureChoose('aqua')")
 if page.locator('.clue398 [data-answer="泉"]').count():page.locator('.clue398 [data-answer="泉"]').click()
 assert page.locator('.battleErase695').count()==1
 page.locator('#answer338').fill('１２３');assert page.locator('#answer338').input_value()=='123'
 page.locator('.battleErase695').click();assert page.locator('#answer338').input_value()=='12'
 page.locator('button[onclick="key338(\'clear\')"]').click();assert page.locator('#answer338').input_value()==''
 for hard in [False,True]:
  page.evaluate(f"mode338({str(hard).lower()})")
  n=page.evaluate('Math.max(1,Math.ceil((hmAdventureRun.simple338.hp-Number(!hmAdventureRun.simple338.used&&careLevel518()>=3))/(hmAdventureRun.simple338.hard?3:1)))')
  assert f'あと {n} もん' in page.locator('.battleGuide568').inner_text()
 before=page.evaluate('hmWallet295().jewels');hp=page.evaluate('hmAdventureRun.simple338.hp')
 page.evaluate("$('answer338').value=String(Number(hmAdventureRun.simple338.q.answer)+1);answer338()")
 assert page.locator('.battleHint696').count()==1
 assert page.evaluate('hmAdventureRun.simple338.hp')==hp and page.evaluate('hmWallet295().jewels')==before
 assert page.locator('.magicProgress696').count()==1
 page.evaluate("$('answer338').value=hmAdventureRun.simple338.q.answer;answer338()")
 assert page.evaluate('hmWallet295().jewels')==before+10
 if w==390:page.screenshot(path=str(root/'docs/dev696-battle.png'),full_page=True)
 assert not errors,errors
 print(w,'6 tea guests/topics/baking/album, care meters/illustrations, battle wrong-answer hint, magic progress, input and estimate PASS',flush=True);b.close()
