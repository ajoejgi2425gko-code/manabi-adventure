"""Run with Python + Playwright and installed Chrome, isolated temporary browser data."""
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as pw:
  exe=os.environ.get('HM_CHROMIUM')
  browser=pw.chromium.launch(**({'executable_path':exe} if exe else {'channel':'chrome'}))
  for width,height in [(1280,720),(390,844),(844,390)]:
   context=browser.new_context(viewport=dict(width=width,height=height),service_workers='block',reduced_motion='reduce')
   p=context.new_page()
   p.set_default_timeout(8000)
   errors=[]
   p.on('pageerror',lambda e:errors.append(str(e)))
   p.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='domcontentloaded')
   p.evaluate("""()=>{s.grade='1';s.voiceEnabled1107=false;s.storyAutoVoice611=false;s.events740={arrival:true,school:true,shop:true,room:true};hmStart('c1e1')}""")
   def click(fn):p.locator('button[onclick="'+fn+'"]').click()
   for num,pages in enumerate([15,12,10],1):
    ep=f'c1e{num}'
    assert p.evaluate('()=>hmRun.id')==ep
    for i in range(pages):
     assert p.evaluate('()=>hmRun.line')==i
     click('hmNext(1)')
    if num==2:
     click('hmGarden(true)')
     p.locator('.gardenHelp1241').wait_for()
     click('hmWater(true)')
     assert p.evaluate('()=>hmState().garden')
    for j in range(5):
     p.locator('.mission298').wait_for()
     assert p.locator('.missionPath1241 .lit1241').count()==j
     if j==2:
      before=p.locator('.mission298 h3').inner_text()
      p.reload(wait_until='domcontentloaded')
      assert p.evaluate('id=>hmResumeStoryCheckpoint1216(id)',ep)
      assert p.locator('.mission298 h3').inner_text()==before
      assert p.locator('.missionPath1241 .lit1241').count()==j
     q=p.evaluate('()=>missionQuestion484(hmRun)')
     if q['options']:click('hmMissionAnswer298('+str(q['options'].index(q['answer']))+')')
     else:
      p.locator('#number298').fill(q['answer'])
      click('hmMissionAnswer298()')
    assert p.locator('.missionComplete1241 .lit1241').count()==5
    click('hmFinish()')
    p.locator('.storyClear775').wait_for()
    assert p.evaluate('id=>hmState().completed.includes(id)',ep)
    if num<3:p.locator('.clearNext775').click()
   p.reload(wait_until='domcontentloaded')
   assert p.evaluate("()=>['c1e1','c1e2','c1e3'].every(id=>hmState().completed.includes(id))")
   assert not errors,errors
   print('PASS',width,height,'three clears and reload')
   context.close()
  browser.close()
finally:
 server.shutdown()
