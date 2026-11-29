from playwright.sync_api import sync_playwright
import os
url=os.environ.get('HM_URL','http://localhost:8765/')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True); page=c.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 
 if os.environ.get('HM_ROUTE'):
  from pathlib import Path
  root=Path.cwd()
  def serve(route):
   from urllib.parse import urlparse
   path=root/(urlparse(route.request.url).path.lstrip('/') or 'index.html')
   route.fulfill(path=str(path)) if path.is_file() else route.fulfill(status=404)
  page.route('**/*',serve)
 page.goto(url);page.wait_for_selector('.hmLaunch');page.locator('.hmLaunch').click();page.screenshot(path='/mnt/data/hm-kingdom.png',full_page=True)
 for i in range(1,6):
  page.evaluate(f"hmStart('c1e{i}')");page.locator('button[onclick="hmNext(1)"]').click();page.locator('button[onclick="hmNext(1)"]').click();page.locator('button[onclick="hmChoose(0)"]').click()
  if i==2: page.locator('button[onclick="hmGarden(true)"]').click();page.locator('button[onclick="hmWater(true)"]').click();page.locator('button[onclick="hmRender()"]').click()
  if i==4: page.locator('button[onclick="hmBattleStart(true)"]').click();page.locator('button[onclick="hmCast(\'heart\')"]').click();page.locator('button[onclick="hmCast(\'water\')"]').click();page.locator('button[onclick="hmBattleFinish()"]').click()
  page.locator('button[onclick="hmFinish()"]').click()
 assert page.evaluate('hmState().completed.length')==5
 page.reload();assert page.evaluate('hmState().completed.length')==5
 for fn in ['bookMenu78()','gradeMenu45()','libraryMenu55()','playRoom()','roomOpen61()','explore248()','companion247()','storyStart227(0)','taleStart20()','partyStart21()']:
  page.evaluate(fn);assert page.locator('#app').inner_text().strip(),fn
 page.evaluate('hmHub()');
 if not os.environ.get('HM_ROUTE'):
  page.evaluate('navigator.serviceWorker.ready');page.wait_for_function('!!navigator.serviceWorker.controller');c.set_offline(True);page.reload();page.wait_for_selector('.hmLaunch');page.locator('.hmLaunch').click();assert page.evaluate('hmState().completed.length')==5
 assert not errors,errors
 print('PASS: five episodes, save/reload, ten legacy screen launches, offline reload if HTTP mode; no page errors')
 b.close()
