from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
asset='data:image/webp;base64,'+base64.b64encode((root/'assets/bg-shop.webp').read_bytes()).decode()
html=html.replace('src="assets/bg-shop.webp"','src="'+asset+'"')
shim="<script>Object.defineProperty(window,'localStorage',{value:{data:{},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=String(v)},removeItem(k){delete this.data[k]}}});</script>"
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [320,390,768]:
  page=b.new_page(viewport={'width':w,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(shim+html,wait_until='domcontentloaded');page.evaluate('hmShop()');im=page.locator('.shopScene449 img');im.evaluate('i=>i.decode()');assert im.evaluate('i=>i.naturalWidth===1672 && i.naturalHeight===941');assert page.locator('.shopItem297').count()==3;assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');
  if w==390:page.screenshot(path='/mnt/data/v449-shop.png',full_page=True)
  page.locator('button[onclick="hmSetGoal297(\'lamp\')"]').click();page.evaluate('hmEarn295(30,30);hmShop()');page.locator('button[onclick="hmConfirm297(\'lamp\')"]').click();page.locator('button[onclick="hmJewelBuy295(\'lamp\')"]').click();assert page.evaluate('hmWallet295().jewels===0 && hmState().kingdom.owned.includes("lamp") && hmGoal297()===null');assert not errors,errors;print(w,'image, layout, goal, purchase OK');page.close()
 b.close()
