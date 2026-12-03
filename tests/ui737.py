from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/dev737-logs';out.mkdir(exist_ok=True)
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
 page.evaluate("home()")
 if page.locator('.turn724').is_visible(): page.locator('[data-skip724]').click()
 check('.home728');assert page.locator('[data-home728]').count()==5;snap('home')
 for k,sel in [('story','.list734'),('friends','.friends734'),('life','.life734'),('shop','.shopButtons734')]:
  page.locator(f'[data-home728={k}]').click();check(sel);snap(k);page.evaluate('home()')
 page.evaluate('hmPlay301()');check('.home728');page.evaluate('hmPractice295()');check('.welcome735');check('.teacher737 .npc737');snap('school');page.evaluate('hmShop()');check('.shopWelcome735');check('.shopLayout737 .npc737');assert page.locator('.shopIcon735').count()==4;snap('shop')
 page.evaluate('hmPersonalRoom()');check('.invite734');page.locator('.invite734 summary').click();page.get_by_role('button',name='ミティを よぶ',exact=True).click();check('.mityGuest734');snap('invite');page.evaluate('home();hmPersonalRoom()');check('.mityGuest734');page.locator('.invite734 summary').click();page.get_by_role('button',name='ミティを おくる',exact=True).click();assert not page.locator('.mityGuest734').count()
 page.evaluate('hmShop()');page.locator('.shopButtons734 button').first.click();check('.shopScene716');assert page.locator('.shopItem297').count();snap('treasures')
 page.evaluate('hmChapters()');assert page.locator('button[onclick^="hmStart"]').count();assert page.locator('button[onclick^="hmAdventureStart"]').count();snap('story')
 page.evaluate("let n=hmState(); n.completed=['c1e3','c2e2'];n.keepsakes=['aqua','flare'];n.displayKeepsakes=['aqua','flare'];hmSave(n);hmPersonalRoom()")
 page.locator('.invite734 summary').click();page.locator('.inviteList734 button').filter(has_text='アクアを よぶ').click();page.evaluate('hmPersonalRoom()');check('.friendGuest736');assert page.locator('.friendGuest736').get_attribute('alt')=='アクア';snap('guest');page.evaluate('home();hmPersonalRoom()');check('.friendGuest736');page.locator('.invite734 summary').click();page.locator('.inviteList734 button').filter(has_text='フレアを よぶ').click();page.evaluate('hmPersonalRoom()');assert page.locator('.friendGuest736').count()==1;assert page.locator('.friendGuest736').get_attribute('alt')=='フレア';page.locator('.invite734 summary').click();page.locator('.inviteList734 button').filter(has_text='フレアを おくる').click();assert not page.locator('.friendGuest736').count();page.evaluate('hmGuestVisit("stella");hmPersonalRoom()');assert not page.locator('.friendGuest736').count();assert not errs,errs
 print('PASS',w,h,flush=True);b.close()
