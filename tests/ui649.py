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
  result=page.evaluate("""()=>{let out={total:0,fail:[],reverseAccepted:[],tapAccepted:[]};let groups=[['hira',Object.fromEntries([...kana].filter(c=>tracePaths621(c)).map(c=>[c,tracePaths621(c)])),2],['kata',kata126,400/110],['kanji',kanjiStroke113,400/110]];for(const [group,chars,scale] of groups){for(const [ch,paths] of Object.entries(chars)){paths.forEach((d,i)=>{let p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);let len=p.getTotalLength(),g=Array.from({length:81},(_,j)=>{let q=p.getPointAtLength(len*j/80);return [q.x*scale,q.y*scale]});let id=group+':'+ch+':'+(i+1);out.total++;if(!traceMatch600(g,g))out.fail.push(id);if(traceMatch600(g.slice().reverse(),g))out.reverseAccepted.push(id);if(traceMatch600([g[0],g[0]],g))out.tapAccepted.push(id)})}}return out}""")
  print(w,result,flush=True)
  assert not result['fail'] and not result['tapAccepted'] and not result['reverseAccepted'],result
  page.evaluate("start('trace');session.q={t:'ぴ',c:'ぴ',opts:['ぴ'],v:'',hint:''};renderQ()")
  assert page.evaluate("traceState621.paths.length>1 && !traceState621.passed")
  page.evaluate('answer(0)');assert page.evaluate('!session.locked')
  for i in range(page.evaluate('traceState621.paths.length')):
   page.evaluate("""()=>{let c=traceState621.c,b=c.getBoundingClientRect(),p=c.parentElement.querySelector('svg').children[traceState621.step],l=p.getTotalLength();let e=j=>{let q=p.getPointAtLength(l*j/80);return {clientX:b.left+q.x*b.width/200,clientY:b.top+q.y*b.height/200,pointerId:1,button:0}};c.onpointerdown(e(0));for(let j=1;j<80;j++)c.onpointermove(e(j));c.onpointerup(e(80))}""")
  assert page.evaluate('traceState621.passed')
  page.evaluate('answer(0)');assert page.evaluate('session.locked')
  before=page.evaluate('hmWallet295().jewels');page.evaluate('answer(0)');assert page.evaluate('hmWallet295().jewels')==before
  print(w,'ぴ ordered strokes and duplicate reward guard OK',flush=True)
  page.close()
 b.close()
