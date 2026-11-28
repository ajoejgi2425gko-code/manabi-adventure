from playwright.sync_api import sync_playwright
from pathlib import Path
import base64,re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
css='\n'.join(re.findall(r'<style[^>]*>(.*?)</style>',html,re.S))+(root/'engine/hm.css').read_text()
img='data:image/webp;base64,'+base64.b64encode((root/'assets/mity-normal.webp').read_bytes()).decode()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [320,360,390,430,768,1280]:
  page=b.new_page(viewport={'width':w,'height':844})
  page.set_content('<style>'+css+(root/'engine/mobile279.css').read_text()+'</style><main><div id="app"><section class="panel friend241"><h2>ミティと おはなし</h2><div class="stage240 bedroom243"><img src="'+img+'"></div><button>おはなしする</button></section></div></main>')
  page.locator('img').evaluate('(i)=>i.decode()')
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),w
  assert page.locator('.stage240').evaluate('(e)=>{let a=e.getBoundingClientRect(),b=e.querySelector("img").getBoundingClientRect();return b.left>=a.left-1&&b.right<=a.right+1&&b.bottom<=a.bottom+1&&b.top>=a.top-1}'),w
  print('PASS fixture width',w)
  if w==390: page.screenshot(path='/mnt/data/v279-mobile-fixture.png')
  page.close()
 b.close()
