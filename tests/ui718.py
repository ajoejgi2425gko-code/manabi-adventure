from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/dev718-logs';out.mkdir(exist_ok=True)
w,h=map(int,sys.argv[1:]);
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':w,'height':h},service_workers='block',has_touch=True,is_mobile=True);errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_default_timeout(5000)
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 def snap(n):page.screenshot(path=str(out/f'{n}-{w}x{h}.png'),animations='disabled',timeout=8000)
 def check(sel):
  assert page.locator(sel).count(),sel
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
  assert not errs,errs
 def bounds(sel):return page.locator(sel).evaluate('e=>{let r=e.getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),Math.round(r.left),Math.round(r.right)]}')
 page.evaluate('s.storyAutoVoice611=false;home()');check('.home718');snap('home');print('home',bounds('.homeActions718'),flush=True)
 page.locator('.homeActions718 button[onclick="hmPractice295()"]').click();check('.academy718');snap('school');page.evaluate("gradeMenu45('2','math')");page.locator('.count620 button').first.click();page.locator('.mix691').click();check('.practice712');snap('practice');print('practice',bounds('.practiceControls712'),flush=True)
 for i in range(5):
  k=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator(f'#choice{k}').click();assert page.evaluate('session.locked');page.locator('#next button').click()
 check('.practiceResult712 .great712');snap('great');print('PASS school 5/5',flush=True)
 page.evaluate('hmStart(HMCore.episodes[0].id)');check('.story707');snap('story');print('story',bounds('.hmDialog'),flush=True)
 page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});s.grade='2';hmAdventureStart('pond');hmAdventureChoose('aqua')");page.locator('.clue398 button[data-answer="泉"]').click();check('.battle718');snap('battle');print('battle',bounds('.battle338art'),bounds('.combatCast708'),flush=True);assert bounds('.combatCast708')[1]<=h+1;assert bounds('#answer338')[1]<=h+1
 hp=page.evaluate('hmAdventureRun.simple338.hp');q=page.evaluate('hmAdventureRun.simple338.q.answer');
 for n in q:page.locator(f'button[onclick="key338(\'{n}\')"]').click()
 page.locator('.combatCast708').click();assert page.evaluate('hmAdventureRun.simple338.hp')<hp;check('.battle718');snap('hit');print('PASS battle hit',flush=True)
 page.evaluate('hmMityLife()');check('.mityScene715');snap('mity');page.evaluate('hmPersonalRoom()');check('.roomScene715');snap('room');page.evaluate('hmShop()');check('.shopScene716');snap('shop');print('PASS other scenes',flush=True);b.close()
