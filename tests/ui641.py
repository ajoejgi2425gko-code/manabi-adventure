from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block');page.set_default_timeout(6000)
  page.route('http://hm.test/**',lambda route: route.fulfill(path=str(root/route.request.url.split('http://hm.test/',1)[1])) if (root/route.request.url.split('http://hm.test/',1)[1]).is_file() else route.abort())
  page.set_content('<base href="http://hm.test/"><script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate("home()")
  assert "まなびの王国" not in page.locator("#app").inner_text()
  page.evaluate("adventureMenu57()")
  assert page.locator('.academy291').count()==1
  assert page.locator('.academyNav291 button').count()==2
  assert page.locator('.gradeTabs100 button').count()==5
  for subject in ('social','science','english','lang','math'):
   page.evaluate(f"gradeMenu45('1','{subject}')")
   assert page.locator('.studyActivities630 button').count()>0
   assert page.locator('.gradeTabs100 button[aria-pressed=true]').count()==1
  assert '教科の 体験' not in page.locator('#app').inner_text()
  if width==390: page.screenshot(path='/mnt/data/dev641-study.png',full_page=True)
  assert 'まなびの王国' not in page.locator('#app').inner_text()
  page.evaluate("gradeMenu45('1','math')")
  page.evaluate("start('add')")
  assert page.locator('.studyNav630 button').count()==2
  before=page.evaluate('hmWallet295().jewels')
  page.evaluate('answer(session.q.opts.indexOf(session.q.c))')
  earned=page.evaluate('hmWallet295().jewels')
  assert earned==before+10,(before,earned)
  page.locator('.studyNav630 button').first.click()
  assert page.locator('.academy291').count()==1
  assert page.evaluate('session===null && hmWallet295().jewels=== '+str(earned))
  page.evaluate("bookMenu78();start('add')")
  page.locator('.studyNav630 button').first.click()
  assert page.locator('.academyNav291 button').first.get_attribute('aria-pressed')=='true'
  page.evaluate("start('add')")
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  
  page.locator('.studyNav630 button').last.click()
  assert page.locator('.studyNav630').count()==0
  print(width,'PASS' ,flush=True);page.close()
 b.close()
