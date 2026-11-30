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
  page.evaluate('roomStyle349()');page.locator('button[onclick="collection375()"]').click()
  assert page.locator('.collection375 .choices349 button').count()==14
  assert page.locator('.collection375 progress').get_attribute('value')=='0'
  page.locator('.collection375 button[onclick="roomStyle349(\'pettoy\')"]').click()
  page.evaluate('s.hmEconomy={jewels:70,xp:50};roomStyle349("pettoy")')
  page.locator('button[onclick="buy349(\'pettoy\')"]').click()
  assert page.evaluate('hmWallet295().jewels')==30
  page.evaluate('collection375()');assert page.locator('.collection375 progress').get_attribute('value')=='1'
  assert page.locator('.collection375 button[onclick="roomStyle349(\'pettoy\')"]').inner_text().find('もっている')>=0
  assert not errors,errors
  print('collection 14 items, preview, purchase, ownership and wallet OK');page.close()
 b.close()
