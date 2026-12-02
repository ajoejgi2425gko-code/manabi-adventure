from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1]; base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w,h in [(int(x), {320:640,390:740,768:1024,1280:800}[int(x)]) for x in (sys.argv[1:] or ['320','390','768','1280'])]:
  page=b.new_page(viewport={'width':w,'height':h},service_workers='block',has_touch=w<700,is_mobile=w<700);errors=[];page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)));page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
  page.evaluate("s.storyAutoVoice611=false;s.limit=999;s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});s.grade='2';hmAdventureStart('pond');hmAdventureChoose('aqua')")
  page.locator('.clue398 button[data-answer="泉"]').click();assert page.locator('.combat708').count()==1
  def fits():
   return page.evaluate('''()=>['.battle338art','#answer338','.combatCast708'].map(sel=>{let r=document.querySelector(sel).getBoundingClientRect();return [sel,Math.round(r.top),Math.round(r.bottom),innerHeight]})''')
  print(w,'bounds',fits(),flush=True);assert all(top>=-1 and bottom<=height+1 for _,top,bottom,height in fits());assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2');assert page.locator('#answer338').get_attribute('readonly') is not None;assert page.locator('#answer338').get_attribute('inputmode')=='none'
  page.locator('.battle338art img').evaluate_all('(imgs)=>Promise.all(imgs.map(i=>i.decode()))');page.screenshot(path=str(root/'docs/dev708-logs'/f'battle{w}.png'))
  hp=page.evaluate('hmAdventureRun.simple338.hp');j=page.evaluate('hmWallet295().jewels');q=page.evaluate('hmAdventureRun.simple338.q.answer');wrong='0' if q!='0' else '1';page.locator(f'button[onclick="key338(\'{wrong}\')"]').click();page.locator('.combatCast708').click();assert page.evaluate('hmAdventureRun.simple338.hp')==hp;assert page.evaluate('hmWallet295().jewels')==j;assert page.locator('#answer338').input_value()=='';assert 'ヒント' in page.locator('#status338').inner_text();assert all(top>=-1 and bottom<=height+1 for _,top,bottom,height in fits()),fits()
  def correct():
   q=page.evaluate('hmAdventureRun.simple338.q.answer');
   for n in q:page.locator(f'button[onclick="key338(\'{n}\')"]').click()
   page.locator('.combatCast708').click()
  correct();assert page.evaluate('hmAdventureRun.simple338.hp')<hp;assert page.evaluate('hmWallet295().jewels')==j+10;assert page.locator('.combatDamage708').count();assert page.locator('.combatFeedback708').count();assert all(top>=-1 and bottom<=height+1 for _,top,bottom,height in fits()),fits()
  if w==390:page.wait_for_timeout(250);page.screenshot(path=str(root/'docs/dev708-logs/hit390.png'))
  hp=page.evaluate('hmAdventureRun.simple338.hp');page.locator('.combatHead708 button').click();page.locator('.resume685 button').first.click();assert page.evaluate('hmAdventureRun.simple338.hp')==hp
  page.locator('button[onclick="mode338(true)"]').click();assert page.evaluate('hmAdventureRun.simple338.hard');assert all(top>=-1 and bottom<=height+1 for _,top,bottom,height in fits()),fits()
  while page.evaluate("hmAdventureRun.run.phase==='cast'"):correct()
  assert page.locator('.victory708').count();assert page.locator('.lastArt708 .lastEnemy708').count();
  if w==390:page.wait_for_timeout(450);page.screenshot(path=str(root/'docs/dev708-logs/last-hit390.png'))
  page.wait_for_timeout(1150);assert not page.locator('.lastArt708').count();assert page.locator('button[onclick="hmAdventureFinish()"]').evaluate('(e)=>e.getBoundingClientRect().bottom<=innerHeight+1');page.screenshot(path=str(root/'docs/dev708-logs'/f'victory{w}.png'));j=page.evaluate('hmWallet295().jewels');page.locator('button[onclick="hmAdventureFinish()"]').click();assert page.evaluate('hmWallet295().jewels')==j+30;assert not page.locator('.combat708,.victory708').count();assert not errors,errors
  print(w,'PASS wrong/right, visible stage and answer, damage, pause/resume, challenge, victory reward',flush=True);page.close()
 b.close()
