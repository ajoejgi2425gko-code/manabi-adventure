from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
root=Path(__file__).resolve().parents[1]
import re,base64
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block');page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate('s.hmCampaign={completed:HMCore.episodes.map(e=>e.id)};hmFriendClub()')
  for f,i in [('flora',4)]:
   page.evaluate(f"friendshipOpen510('{f}')")
   for _ in range(i):
    page.locator('button[onclick="friendshipPick510(0)"]').click();assert page.locator('.hmCG259').count()==0;page.locator('button[onclick="friendshipFinish510()"]').click();page.evaluate(f"friendshipOpen510('{f}')")
   page.locator('button[onclick="friendshipPick510(1)"]').click();im=page.locator(f'img[src="assets/cg-friend-{f}.webp"]');im.evaluate('(e,src)=>{e.src=src;return e.decode()}', 'data:image/webp;base64,'+base64.b64encode((root/f'assets/cg-friend-{f}.webp').read_bytes()).decode());assert page.locator('.hmCG259 img').evaluate('e=>e.naturalWidth')==1671
   if width==390: page.screenshot(path=str(root/'docs'/f'dev539-{f}-390.png'))
   page.locator('button[onclick="friendshipFinish510()"]').click();assert page.evaluate(f'hmState().friendship510.{f}.length')==i+1
  print(width,'CG decode and completion passed',flush=True);page.close()
 b.close()

