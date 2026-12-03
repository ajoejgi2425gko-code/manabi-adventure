from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/dev732-logs';out.mkdir(exist_ok=True)
w,h=map(int,sys.argv[1:]);
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':w,'height':h},service_workers='block',has_touch=True,is_mobile=True);errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_default_timeout(15000)
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 def snap(n):page.screenshot(path=str(out/f'ui727-core-{n}-{w}x{h}.png'),animations='disabled',timeout=8000)
 def check(sel):
  assert page.locator(sel).count(),sel
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
  assert not errs,errs
 def bounds(sel):return page.locator(sel).evaluate('e=>{let r=e.getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),Math.round(r.left),Math.round(r.right)]}')
 if page.locator('.turn724').is_visible(): page.locator('[data-skip724]').click()
 page.evaluate("s.storyAutoVoice611=false;s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});s.grade='5';s.care512={};hmAdventureStart('pond');hmAdventureChoose('aqua')")
 page.locator('.clue398 button[data-answer="泉"]').click();check('.battle718')
 for xp,power in [(0,1),(200,2),(500,3)]:
  page.evaluate("xp=>{s.hmEconomy={...hmWallet295(),xp};hmAdventureRun.simple338.hp=6;hmAdventureRun.simple338.hard=false;hmAdventureRun.simple338.used=true;hmAdventureRun.simple338.q=HMBattle338.question(false,7);hmAdventureRender()}",xp)
  assert page.evaluate('magicXP339()')==xp
  assert f'HP −{power}' in page.locator('.battle338modes button').first.inner_text()
  q=page.evaluate('hmAdventureRun.simple338.q.answer');before=page.evaluate('hmWallet295().jewels')
  page.locator('#answer338').evaluate('(e,v)=>e.value=v',str(int(q)+1));page.locator('.combatCast708').click();assert page.evaluate('hmAdventureRun.simple338.hp')==6
  page.locator('#answer338').evaluate('(e,v)=>e.value=v',q);page.locator('.combatCast708').click();assert page.evaluate('hmAdventureRun.simple338.hp')==6-power;assert page.evaluate('hmWallet295().jewels')==before+10*power
  snap('magic-'+str(xp));assert not errs,errs
 print('PASS actual HP, wrong answer, jewels and mode labels at 0/200/500 XP',w,h,flush=True)
 page.evaluate("hmAdventureHub();resume684()")
 assert page.evaluate('hmAdventureRun.simple338.hp')==3
 check('.battle718');print('PASS checkpoint resume',flush=True)
 before=page.evaluate('hmWallet295().jewels');q=page.evaluate('hmAdventureRun.simple338.q.answer');page.locator('#answer338').evaluate('(e,v)=>e.value=v',q);page.locator('.combatCast708').click();assert page.evaluate('hmAdventureRun.simple338.hp')==0;assert page.evaluate('hmWallet295().jewels')==before+30;assert not errs,errs;print('PASS final attack reward and victory',flush=True);snap('victory');b.close()
