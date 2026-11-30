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
  page.evaluate('playRoom()')
  assert page.locator('.closet427 .dressGrid284 button').count()==5
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  page.locator('button[onclick="choose240(1)"]').click()
  assert page.evaluate('outfit240()')==1
  page.locator('button[onclick="saveLook355(0)"]').click()
  assert page.evaluate('looks355()[0].outfit')==1
  page.locator('button[onclick="dressCollection376()"]').click()
  assert page.locator('.collection376').count()==1
  page.locator('button[onclick="dressPreview346(4)"]').click()
  assert page.evaluate('outfit240()')==1
  assert not errors,errors
  print(w,'closet, equip, save, collection, preview PASS')
  page.close()
 b.close()
