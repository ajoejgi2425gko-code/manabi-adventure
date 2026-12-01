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
  page.evaluate('home()')
  assert page.locator('.home425').is_visible()
  assert page.locator('.choice301').count()==2
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.wait_for_function('Array.from(document.querySelectorAll(".home425 .choice301 img")).every(i=>i.naturalWidth>0)')
  assert 'gradient' in page.locator('.dock231').evaluate('(e)=>getComputedStyle(e).backgroundImage')
  if width==390:page.screenshot(path='/tmp/dev604-home.png',full_page=True)
  page.locator('.choice301[onclick="hmPractice295()"]').click()
  assert not page.locator('.home425').count()
  page.evaluate('home()')
  page.locator('.choice301[onclick="hmMityLife()"]').click()
  assert not page.locator('.home425').count()
  print(width,'home images, width, school and Mity routes PASS',flush=True);page.close()
 b.close()
