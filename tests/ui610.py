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
  for count in (5,10,20):
   page.evaluate('hmPractice295()')
   page.select_option('#studyCount610',str(count))
   page.select_option('#studyUnit555','add')
   page.evaluate('studyLaunch555()')
   before=page.evaluate('hmWallet295().jewels')
   for i in range(count):
    assert page.evaluate('session.i')==i
    assert page.locator('.school400 strong').inner_text().endswith(f'/ {count}')
    page.evaluate('answer(session.q.opts.indexOf(session.q.c))')
    assert page.evaluate('session.locked')
    assert page.locator('.school400 strong').inner_text().endswith(f'{i+1} / {count}')
    page.evaluate('next()')
   assert page.evaluate('session===null')
   assert page.evaluate('hmWallet295().jewels')-before==count*10+20
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   print(width,count,'PASS',flush=True)
  page.close()
 b.close()
