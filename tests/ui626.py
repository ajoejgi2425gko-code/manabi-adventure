from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block')
  page.route('http://hm.test/**',lambda r:r.fulfill(path=str(root/r.request.url.split('http://hm.test/',1)[1])) if (root/r.request.url.split('http://hm.test/',1)[1]).is_file() else r.abort())
  page.set_content('<base href="http://hm.test/"><script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate('playRoom()');assert page.locator('.dressGrid284').count()==1;assert page.locator('button[onclick="partsOpen626()"]').count()==0
  page.evaluate('partsOpen626()');assert page.locator('.parts626').count()==0
  page.evaluate('choose240(1)');assert page.evaluate('outfit240()')==1
  print(width,'existing wardrobe and approval gate PASS',flush=True);page.close()
 b.close()
