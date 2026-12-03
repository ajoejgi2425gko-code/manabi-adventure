from pathlib import Path
import sys
w,h=map(int,sys.argv[1:3]) if len(sys.argv)>2 else (844,390)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':h},service_workers='block');errors=[];page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 if page.locator('.turn724').is_visible():page.locator('[data-skip724]').click()
 page.evaluate("s.events740={arrival:true,school:true};home();s.eventCG710=['cg-arrival742.webp']")
 page.evaluate("gradeMenu45('1','math')")
 assert page.locator('.academyTabs746 button').count()==4
 assert page.locator('.academyFixed746 .grades711').is_visible()
 for key in ['units','games','books','quick']:
  page.locator(f'.academyTabs746 [data-key={key}]').click()
  assert page.locator(f'[data-view746={key}]').is_visible()
  assert page.locator('.academyBody746 > section:visible').count()==1
 page.locator('.academyTabs746 [data-key=games]').click()
 assert page.locator('.studyActivities630 button').count()>0
 page.locator('.academyTabs746 [data-key=quick]').click()
 page.screenshot(path=str(root/f'docs/dev746-school-{w}.png'))
 page.evaluate("gradeMenu45('2','lang')")
 page.locator('.academyTabs746 [data-key=units]').click()
 assert page.locator('.kanji711').is_visible()
 page.evaluate('home()')
 assert page.locator('.homeNav728 button').count()==5
 assert not page.locator('.homeExtra728 button').filter(has_text='クエスト手帳').count()
 page.evaluate('hmFriendClub()')
 assert page.locator('.roster734 [data-friend734]').count()==6
 assert not errors,errors
 print('PASS academy tabs, grades, kanji, home and friend navigation',w,h)
 b.close()
