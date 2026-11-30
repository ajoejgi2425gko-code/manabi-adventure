from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [390]:
  page=b.new_page(viewport={'width':w,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate('dressCollection376()')
  assert page.locator('.collection376 button[onclick^="dressPreview346"]').count()==5
  assert page.locator('.collection376 progress').get_attribute('value')=='4'
  page.evaluate('s.hmEconomy={jewels:140,xp:50};dressCollection376()')
  page.locator('button[onclick="dressPreview346(4)"]').click()
  assert page.evaluate('hmWallet295().jewels')==140
  page.locator('button[onclick="hmDressConfirm314()"]').click()
  page.locator('button[onclick="hmDressBuy314()"]').click()
  assert page.evaluate('hmWallet295().jewels')==20
  page.evaluate('dressCollection376()')
  assert page.locator('.collection376 progress').get_attribute('value')=='5'
  assert not errors,errors
  print('dress collection, preview, purchase, wallet and ownership OK');page.close()
 b.close()
