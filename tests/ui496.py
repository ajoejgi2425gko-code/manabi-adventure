from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
root=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/index.html'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 c=b.new_context(viewport={'width':390,'height':900}); page=c.new_page(); errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url,wait_until='domcontentloaded')
 page.evaluate('s.hmDress314=true;s.outfit240=4;save()')
 start="hmStart('c1e1');hmRun.line=HMCore.episodes[0].lines.length;hmRender()"
 page.evaluate(start)
 q=page.evaluate('hmRun.questions484')
 for i in range(2):
  question=q[i]; page.locator('.mission298 button').nth(question['options'].index(question['answer'])).click()
 page.reload(wait_until='domcontentloaded');page.evaluate(start)
 assert page.evaluate('hmRun.progress484')==2
 assert page.evaluate('hmRun.questions484')==q
 for i in range(2,5):
  question=q[i];page.locator('.mission298 button').nth(question['options'].index(question['answer'])).click()
 page.reload(wait_until='domcontentloaded');page.evaluate(start)
 assert page.locator('#missionSuccess493').evaluate('(async i=>{await i.decode();return i.naturalWidth>0})')
 page.locator('button[onclick="hmFinish()"]').click()
 page.reload(wait_until='domcontentloaded')
 assert page.evaluate('hmState().completed.includes("c1e1")&&!s.hmMission485.c1e1')
 assert page.evaluate("s.logs.filter(l=>l.source==='story486').length")==5
 assert not errors,errors
 print('HTTP real localStorage reload 2/5, 5/5, completion, image decode and five logs passed')
 b.close()
server.shutdown()
