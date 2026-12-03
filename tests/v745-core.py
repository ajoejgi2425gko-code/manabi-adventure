from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/v745-logs';out.mkdir(exist_ok=True)
w,h=map(int,sys.argv[1:]);
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':w,'height':h},service_workers='block',has_touch=True,is_mobile=True);errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_default_timeout(15000)
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 def snap(n):page.screenshot(path=str(out/f'core-{n}-{w}x{h}.png'),animations='disabled',timeout=8000)
 def check(sel):
  assert page.locator(sel).count(),sel
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
  assert not errs,errs
 def bounds(sel):return page.locator(sel).evaluate('e=>{let r=e.getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),Math.round(r.left),Math.round(r.right)]}')
 if page.locator('.turn724').is_visible(): page.locator('[data-skip724]').click()
 page.evaluate("s.events740={arrival:true,school:true};s.storyAutoVoice611=false; s.careNeed513={feed:40,wash:40,play:40,sleep:40}; hmMityLife()")
 check('.mityScene715'); before=page.evaluate('careRead512(s.care512).counts.feed'); page.locator('button[onclick="careAct512(\'feed\')"]').click(); check('.careGame722'); assert page.locator('.careTarget722').is_disabled(); page.locator('.careItem722').click(); assert page.locator('.careTarget722').is_enabled(); snap('feed'); page.locator('.careFaceTap722').click(); assert page.evaluate('careRead512(s.care512).counts.feed')==before+1; assert not page.locator('.careGame722').count();
 for k in ['wash','play']:
  before=page.evaluate(f'careRead512(s.care512).counts.{k}'); page.locator(f'button[onclick="careAct512(\'{k}\')"]').click(); assert page.locator('.careFinish722').is_disabled(); snap(k); 
  for i in range(3):
   page.locator('.careToken722').nth(i).click();assert page.locator('.carePlay722').get_attribute('data-progress727')==str(i+1)
  assert page.locator('.careFinish722').is_enabled();page.locator('.careFinish722').click();assert page.evaluate(f'careRead512(s.care512).counts.{k}')==before+1
 before=page.evaluate('careRead512(s.care512).counts.sleep');page.locator('button[onclick="careAct512(\'sleep\')"]').click();page.locator('.careItem722').click();page.locator('.careCancel722').click();assert page.evaluate('careRead512(s.care512).counts.sleep')==before;page.locator('button[onclick="careAct512(\'sleep\')"]').click();page.locator('.careItem722').click();page.locator('.careTarget722').click();assert page.evaluate('careRead512(s.care512).counts.sleep')==before+1;print('PASS care 4 activities, cancel, one increment',flush=True)
 page.evaluate("gradeMenu45('2','math')");page.locator('.count620 button').first.click();page.locator('.mix691').click();check('.practice712');assert page.locator('[data-magic722=numbers]').count();
 for i in range(5):
  k=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator(f'#choice{k}').click();assert page.evaluate('session.locked');page.locator('#next button').click()
 check('.practiceResult712 .great712');print('PASS magic school 5/5',flush=True)
 page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});s.grade='2';hmAdventureStart('pond');hmAdventureChoose('aqua')");page.locator('.clue398 button[data-answer="泉"]').click();check('.battle718');assert page.locator('.spell722').count();snap('battle');hp=page.evaluate('hmAdventureRun.simple338.hp');q=page.evaluate('hmAdventureRun.simple338.q.answer');
 wrong=str((int(q)+1)%1000);page.evaluate('(v)=>document.querySelector("#answer338").value=v',wrong);page.locator('.combatCast708').click();assert page.evaluate('hmAdventureRun.simple338.hp')==hp;assert page.locator('.battleHint727').count();snap('hint');page.evaluate("document.querySelector('#answer338').value=''")
 for n in q:page.locator(f'button[onclick="key338(\'{n}\')"]').click()
 page.evaluate("window.hit730=false; const target730=app; const obs730=new MutationObserver(ms=>{if(ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&n.matches('.spellBurst722'))))window.hit730=true});obs730.observe(target730,{childList:true,subtree:true})");page.locator('.combatCast708').click();assert page.evaluate('hmAdventureRun.simple338.hp')<hp;assert page.evaluate('window.hit730');snap('hit');print('PASS spell display and attack',flush=True);assert not errs,errs;b.close()
