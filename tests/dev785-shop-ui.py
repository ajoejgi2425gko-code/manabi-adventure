from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
shim='<script>const mem766={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem766[k]??null,setItem:(k,v)=>mem766[k]=String(v),removeItem:k=>delete mem766[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'


with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(844,390),(667,375),(1366,768)]:
  if len(sys.argv)>1 and width!=int(sys.argv[1]):continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(4000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm781.test/**',route);p.set_content('<base href="https://hm781.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("s.events740={arrival:true,school:true,shop:true,room:true};s.hmEconomy={...hmWallet295(),jewels:999};home();hmShop()")
  def kind(k):assert p.locator('[data-shop783="'+k+'"]').count()==1,(k,p.locator('.hmPanel').get_attribute('class'))
  def back():p.locator('.head783 [data-return782]').click()
  def shot(k):
   if width!=1366:p.screenshot(path=str(root/f'docs/dev785-{k}-{width}.png'))
  kind('root');shot('root')
  p.locator('.category783').nth(0).click();kind('treasure');shot('treasure')
  cash=p.evaluate('hmWallet295().jewels')
  p.locator('.product783 .sub783').first.click();kind('treasureTrial');shot('preview');back();kind('treasure')
  p.locator('.product783 .main783').first.click();assert p.locator('.confirm783').count()==1;shot('confirm')
  p.locator('.product783 .main783').first.evaluate('b=>b.click()');assert p.locator('.confirm783').count()==1;assert p.evaluate('hmWallet295().jewels')==cash;p.keyboard.press('Escape');assert p.locator('.confirm783').count()==0;assert p.evaluate('hmWallet295().jewels')==cash;kind('treasure')
  p.locator('.product783 .main783').first.click();p.locator('.confirm783 .main783').click()
  assert p.evaluate('hmWallet295().jewels')<cash;kind('receipt');shot('receipt')
  back();kind('root')
  p.locator('.category783').nth(1).click();kind('room');shot('room')
  buy=p.locator('button[onclick^="buy349("]').first
  if buy.count():
   cash=p.evaluate('hmWallet295().jewels');buy.click();assert p.locator('.confirm783').count()==1;p.locator('.confirm783 .sub783').click();assert p.evaluate('hmWallet295().jewels')==cash
   buy.click();p.locator('.confirm783 .main783').click();assert p.evaluate('hmWallet295().jewels')<cash
   if p.locator('[data-shop783=receipt]').count():back()
  if not p.locator('[data-shop783=root]').count():p.evaluate('hmShop()')
  kind('root');p.locator('.category783').nth(2).click();kind('dress');shot('dress')
  cash=p.evaluate('hmWallet295().jewels');buy=p.locator('button[onclick^="dressBuy644("]').first
  if buy.count():
   buy.click();assert p.locator('.confirm783').count()==1;p.locator('.confirm783 .sub783').click();assert p.evaluate('hmWallet295().jewels')==cash
   cost=p.evaluate('HMDress644.items[0].price')
   buy.click();p.locator('.confirm783 .main783').click();kind('receipt');assert p.evaluate('hmWallet295().jewels')==cash-cost
   assert p.evaluate('HMDress644.read(s.hmDressOwned644).includes(1)&&s.hmDressActive644===1')
  back();kind('root')
  p.locator('.category783').nth(3).click();kind('magic');shot('magic')
  p.locator('button[onclick="dressPreview346(4)"]').click();kind('trial');shot('trial');back();kind('magic');back();kind('root')
  p.evaluate('playRoom()');p.locator('button[onclick="choose240(4)"]').click();kind('magic')
  p.locator('button[onclick="dressPreview346(4)"]').click();kind('trial')
  cash=p.evaluate('hmWallet295().jewels');p.locator('button[onclick="hmDressConfirm314()"]').click();p.locator('.confirm783 .sub783').click();kind('trial');assert p.evaluate('hmWallet295().jewels')==cash
  p.locator('button[onclick="hmDressConfirm314()"]').click();p.locator('.confirm783 .main783').click();assert p.evaluate('dressOwned314()');assert p.evaluate('hmWallet295().jewels')==cash-120
  kind('receipt');back();assert p.locator('[data-wardrobe774=ribbon]').count()==1
  assert not errors,errors
  print('PASS',width,'four departments, trial back, confirmation cancel, purchase and return',flush=True)
  p.close()
 b.close()
