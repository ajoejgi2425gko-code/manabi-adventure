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
  result=page.evaluate("""()=>{s.storyAutoVoice611=false;let count=0,lines=0;const ids=HMCore.episodes.map(e=>e.id);s.hmCampaign={...hmState(),completed:ids,choices:Object.fromEntries(ids.map(id=>[id,0])),battle:true,garden:true,life:{...hmState().life,rescued:ids}};for(const e of HMCore.episodes){hmStart(e.id);if(hmRun?.id!==e.id)throw Error('start '+e.id);for(let i=0;i<e.lines.length;i++){if(!app.querySelector('.hmDialog'))throw Error('dialog '+e.id+':'+i);hmNext(1);lines++;}if(app.querySelector('.mission298'))throw Error('replay mission '+e.id);if(!app.querySelector('button[onclick=\"hmFinish()\"]'))throw Error('finish button '+e.id);hmFinish();if(hmRun)throw Error('finish '+e.id);count++;}return {count,lines}}""")
  print(w,result,flush=True)
  page.close()
 b.close()
