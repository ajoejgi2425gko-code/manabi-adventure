from pathlib import Path
import sys
w,h=map(int,sys.argv[1:3]) if len(sys.argv)>2 else (844,390)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':h},service_workers='block');errors=[];page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 if page.locator('.turn724').is_visible():page.locator('[data-skip724]').click()
 page.evaluate("s.events740={arrival:true,school:true};home()")
 for event,fn,selector in [('shop','hmShop()','.shopButtons734'),('room','hmPersonalRoom()','.roomScene715')]:
  page.evaluate(fn)
  assert page.locator('.intro740').is_visible()
  page.screenshot(path=str(root/f'docs/dev747-{event}-{w}.png'))
  page.get_by_role('button',name='あとで',exact=True).click()
  assert page.evaluate(f'!s.events740.{event}')
  page.evaluate(fn)
  for _ in range(2):page.get_by_role('button',name='つぎへ',exact=True).click()
  page.get_by_role('button',name='おしまい',exact=True).click()
  assert page.evaluate(f's.events740.{event}===true')
  assert page.locator(selector).is_visible()
  page.evaluate(fn)
  assert not page.locator('.intro740').count()
  assert page.locator(selector).is_visible()
 page.evaluate('home();hmDiary()')
 page.get_by_role('button',name='おはなし',exact=True).click()
 before=page.evaluate('JSON.stringify(s)')
 for event in ['shop','room']:
  page.locator(f'[data-event740={event}]').click()
  assert page.locator('.intro740').is_visible()
  for _ in range(2):page.get_by_role('button',name='つぎへ',exact=True).click()
  page.get_by_role('button',name='おしまい',exact=True).click()
  page.get_by_role('button',name='おはなし',exact=True).click()
 assert before==page.evaluate('JSON.stringify(s)')
 assert not errors,errors
 print('PASS facility intro defer, finish, no repeat, album replay without save changes',w,h)
 b.close()
