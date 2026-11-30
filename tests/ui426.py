from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [320,390,768]:
  page=b.new_page(viewport={'width':w,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate("s.hmCatalog349={owned:['bedrose','rose'],active:{bed:'bedrose',wall:'rose'}};hmPersonalRoom()")
  assert page.locator('.room426 .hmPersonal .obj350').count()==1
  assert page.locator('.palette426 span').count()==1
  assert page.locator('.room426 .mini348').count()==0
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  page.locator('button[onclick="roomStyle349()"]').click()
  assert page.locator('.style349').count()==1
  page.locator('button[onclick="hmPersonalRoom()"]').first.click()
  page.locator('button[onclick="roomEdit348()"]').click()
  assert page.locator('.room61').count()==1
  assert not errors,errors
  print(w,'room, catalog, editor PASS')
  page.close()
 b.close()
