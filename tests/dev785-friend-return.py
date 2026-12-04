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
  def shot(k):p.screenshot(path=str(root/f'docs/dev785-{k}-{width}.png'))
  p.evaluate("""()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);hmSave(n);save();}""")
  for f in ['aqua','flare','flora','luna','stella']:
   p.evaluate(f"roomVisit756('{f}')")
   p.evaluate(f"friendDress552('{f}')")
   assert p.locator('[data-wardrobe774="'+f+'"]').count()==1
   p.evaluate('hmShop()');kind('root');back()
   assert p.locator('[data-wardrobe774="'+f+'"]').count()==1
   p.locator('[data-wardrobe774] .sceneTop715 button').first.click()
   assert p.locator('[data-room-visit756="'+f+'"]').count()==1,f
   print('PASS',width,f,'room wardrobe shop wardrobe room',flush=True)
  assert not errors,errors
  p.close()
 b.close()
