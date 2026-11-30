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
  page=b.new_page(viewport={'width':w,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  import re,base64
  html=(root/'index.html').read_text()
  html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
  html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
  page.set_content(html,wait_until='domcontentloaded')
  assets={f'assets/{x.name}':'data:image/webp;base64,'+base64.b64encode(x.read_bytes()).decode() for x in (root/'assets').glob('*.webp') if x.name.startswith(('bg-','ch-','ribbon-magic-'))}
  page.evaluate('a=>{window.images465=a}',assets)
  for k in ['dream','star']:
   for phase in ['choose','cast','done']:
    result=page.evaluate('''([k,phase])=>{const d=HMAdventure.find(k);hmAdventureRun={owner:s,run:{id:k,phase,step:phase==='done'?d.steps.length:0,friend:d.friend}};hmAdventureRender();const el=app.querySelector('.hmScene');return el?.style.backgroundImage}''',[k,phase]);assert result and f'bg-{k}-'+('after' if phase=='done' else 'before') in result,(k,phase,result)
    page.evaluate('''async url=>{const i=new Image();i.src=window.images465[url.match(/url\\(["']?(.*?)["']?\\)/)[1]];await i.decode()}''',result)
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    page.evaluate('()=>{for(const e of app.querySelectorAll(".hmScene")){const k=e.style.backgroundImage.match(/assets\\/[^\"\')]+/);if(k&&images465[k[0]])e.style.backgroundImage="url("+images465[k[0]]+")"}for(const e of app.querySelectorAll("img")){const k=e.getAttribute("src");if(images465[k])e.src=images465[k]}}')
    if w==390 and phase=='cast':page.screenshot(path=f'/mnt/data/v465-{k}.png')
  assert not errors,errors;print(w,'PASS',flush=True);page.close()
 b.close()
server.shutdown()
