from pathlib import Path
import sys,json,tempfile
from playwright.sync_api import sync_playwright
D=Path(sys.argv[1]); errors=[]
with sync_playwright() as pw:
 profile=tempfile.mkdtemp(prefix='hm-save-test-')
 def launch():
  c=pw.chromium.launch_persistent_context(profile,executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'],viewport={'width':1200,'height':800},service_workers='block')
  def route(rt):
   from urllib.parse import urlsplit,unquote
   p=D/unquote(urlsplit(rt.request.url).path).lstrip('/')
   if p.is_file():rt.fulfill(path=str(p))
   else:rt.abort()
  c.route('https://hm-save-test.invalid/**',route)
  p=c.pages[0];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto('https://hm-save-test.invalid/index.html',wait_until='domcontentloaded',timeout=30000)
  return c,p
 c,p=launch()
 print('boot',p.title(),p.url,flush=True)
 p.evaluate('()=>{home()}')
 p.locator('[data-save969]').click(timeout=5000)
 p.evaluate('()=>{s.hmEconomy={...hmWallet295(),jewels:1234}}')
 p.locator('button[onclick="hmManualSave969(false)"]').click()
 assert p.locator('#saveStatus969').inner_text()=='セーブ できたよ！'
 p.locator('button[onclick="hmManualSave969(true)"]').click()
 assert p.locator('.titleActions293 button').inner_text()=='つづきから'
 c.close()
 c,p=launch()
 p.evaluate('()=>hmTitle293()')
 assert p.locator('.titleActions293 button').inner_text()=='つづきから'
 p.locator('.titleActions293 button').click()
 assert p.evaluate('()=>hmWallet295().jewels')==1234
 assert not errors,errors
 c.close()
 print('PASS persistent browser restart',flush=True)
