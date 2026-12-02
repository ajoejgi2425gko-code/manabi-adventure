from pathlib import Path
from playwright.sync_api import sync_playwright
import threading,http.server,functools
root=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
import re
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in (320,390,768):
  page=b.new_page(viewport={'width':w,'height':900},service_workers='block');page.route('http://hm.test/**',lambda r:r.fulfill(path=str(root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html'))) if (root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html')).is_file() else r.abort());page.set_content('<base href="http://hm.test/"><script>let store638={};Object.defineProperty(window,"localStorage",{value:{getItem(k){return store638[k]||null},setItem(k,v){store638[k]=v},removeItem(k){delete store638[k]}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate("window.spoken648=[];window.cancel648=0;speak=t=>spoken648.push(t);voice519=()=>({name:'test'});window.speechSynthesis.cancel=()=>cancel648++;s.storyAutoVoice611=true;hmMityLife();spoken648.length=0;s.careNeed513={feed:60,wash:60,play:60,sleep:60};careAct512('feed')")
  assert page.evaluate("spoken648.length===1 && spoken648[0].includes('ばっちり')"),page.evaluate('spoken648')
  page.evaluate("s.storyAutoVoice611=false;spoken648.length=0;careAct512('wash')")
  assert page.evaluate('spoken648.length===0')
  page.evaluate("window.before664=JSON.stringify(s);spoken648.length=0")
  page.get_by_role('button',name='🔊 もういちど きく',exact=True).click()
  assert page.evaluate('spoken648.length===1 && JSON.stringify(s)===before664')
  page.evaluate('voice519=()=>null;spoken648.length=0')
  page.get_by_role('button',name='🔊 もういちど きく',exact=True).click()
  assert page.evaluate('spoken648.length===0')
  assert page.get_by_role('button',name='この たんまつでは こえが きけないよ').count()==1
  page.evaluate('cancel648=0;home()');assert page.evaluate('cancel648>0')
  print(w,'care final response, mute, home cancellation OK')
  page.close()
 b.close()
