from pathlib import Path
from playwright.sync_api import sync_playwright
import threading,http.server,functools
root=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [320,390,768]:
  page=b.new_page(viewport={'width':w,'height':900},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  import re,base64
  html=(root/'index.html').read_text()
  html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
  html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate('a=>{window.assets455=a;const old=Element.prototype.setAttribute;const desc=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML");Object.defineProperty(Element.prototype,"innerHTML",{get:desc.get,set(v){for(const [k,x] of Object.entries(a))v=v.split(k).join(x);desc.set.call(this,v)}})}',{f'assets/room-{k}.png':'data:image/png;base64,'+base64.b64encode((root/f'assets/room-{k}.png').read_bytes()).decode() for k in ['lamp','crown','music']} | {f'assets/{x.name}':'data:image/webp;base64,'+base64.b64encode(x.read_bytes()).decode() for x in (root/'assets').glob('*.webp') if x.name in ['ribbon-room.webp','bg-shop.webp','ch-ribbon-casual.webp','ch-ribbon-magic.webp'] or x.name.startswith('ribbon-casual-')})
  page.evaluate('()=>{s.hmEconomy={jewels:200,xp:0};hmShop()}')
  def check(sel,n):
   loc=page.locator(sel);assert loc.count()==n,(sel,loc.count());loc.evaluate_all('async a=>{await Promise.all(a.map(i=>i.decode()));if(a.some(i=>!i.naturalWidth||!i.getBoundingClientRect().width))throw Error("image") }');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  check('.shopIcon297 img.furniture455',3)
  if w==390:page.screenshot(path='/mnt/data/v455-shop.png',full_page=True)
  for k,c in [('lamp',30),('crown',50),('music',70)]:
   page.evaluate('k=>{window.before455=JSON.stringify(hmState());roomPreview347(k)}',k);check('.stage347 img.furniture455',1);assert page.evaluate('JSON.stringify(hmState())===window.before455')
  page.evaluate('()=>{for(const k of ["lamp","crown","music"]){hmJewelBuy295(k);roomPlace347(k)} }');check('.hmPersonal img.furniture455',3);assert page.evaluate('hmWallet295().jewels===50 && hmState().home.display.length===3');assert not errors,errors
  if w==390:page.screenshot(path='/mnt/data/v455-room.png',full_page=True)
  print(w,'shop / preview / purchase / room PASS',flush=True);page.close()
 b.close()
server.shutdown()
