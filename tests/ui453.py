from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [320,390,768]:
  page=b.new_page(viewport={'width':w,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate("""()=>{const old=HTMLImageElement.prototype.__lookupSetter__('src');Object.defineProperty(HTMLImageElement.prototype,'src',{set(v){if(v.startsWith('assets/fx-')){this.dataset.original=v;return old.call(this,window.fxData[v])}return old.call(this,v)},get(){return this.getAttribute('src')}})}""")
  page.evaluate('a=>window.fxData=a',{f'assets/fx-{k}.webp':'data:image/webp;base64,'+base64.b64encode((root/f'assets/fx-{k}.webp').read_bytes()).decode() for k in ['heart','team']})
  page.evaluate('''()=>{hmAdventureRun={owner:s,run:{id:'pond',friend:'aqua',phase:'cast',step:0}};hmAdventureRender();const z=hmAdventureRun.simple338;document.querySelector('#answer338').value='999';answer338();if(z.hp!==6||document.querySelector('.magicArt453'))throw Error('wrong answer');document.querySelector('#answer338').value=z.q.answer;answer338()}''')
  im=page.locator('.magicArt453');assert im.get_attribute('data-original')=='assets/fx-heart.webp';assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  im.evaluate('(i,src)=>{i.src=src;return i.decode()}', 'data:image/webp;base64,'+base64.b64encode((root/'assets/fx-heart.webp').read_bytes()).decode())
  if w==390:page.screenshot(path='/mnt/data/v453-magic.png')
  page.evaluate('''()=>{const z=hmAdventureRun.simple338;z.hp=1;document.querySelector('#answer338').value=z.q.answer;answer338()}''')
  im=page.locator('.magicArt453');assert im.get_attribute('data-original')=='assets/fx-team.webp';im.evaluate('(i,src)=>{i.src=src;return i.decode()}', 'data:image/webp;base64,'+base64.b64encode((root/'assets/fx-team.webp').read_bytes()).decode());assert not errors,errors;print(w,'wrong/correct/final PASS',flush=True);page.close()
 b.close()
