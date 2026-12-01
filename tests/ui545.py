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
  page.evaluate('hmDiary()');assert page.locator('.choice301').count()==0
  page.evaluate('hmPersonalRoom()');page.locator('button[onclick="roomFinish547(\x27wall\x27,false)"]').click();assert page.locator('.finishPreview547').count()==1
  page.evaluate('hmPersonalRoom()');page.locator('button[onclick="roomFinish547(\x27floor\x27,false)"]').click();assert page.locator('.finishPreview547').count()==1
  for f,i in [('aqua',1),('flare',1),('flora',4),('luna',1),('stella',0)]:
   page.evaluate(f"friendshipOpen510('{f}')")
   for j in range(5):
    page.locator('button[onclick="friendshipPick510(0)"]').click()
    assert page.locator('.hmCG259').count()==int(j==i)
    page.locator('button[onclick="friendshipFinish510()"]').click()
    if j<4: page.evaluate(f"friendshipOpen510('{f}')")
   page.locator(f'button[onclick="friendCGView545(\'{f}\')"]').click()
   im=page.locator('.hmCG259 img');im.evaluate('(e,src)=>{e.src=src;return e.decode()}', 'data:image/webp;base64,'+base64.b64encode((root/f'assets/cg-friend-{f}.webp').read_bytes()).decode())
   page.locator(f'button[onclick="friendshipBook510(\'{f}\')"]').click()
   before=page.evaluate(f"JSON.stringify([hmState().friendship510.{f},hmState().life.bonds.{f}])")
   for j in range(5):
    page.locator(f'button[onclick="friendshipReplay540(\'{f}\',{j})"]').click()
    page.locator('button[onclick="friendshipPick510(1)"]').click()
    assert page.locator('.hmCG259').count()==int(j==i)
    if j==i:
     im=page.locator('.hmCG259 img');im.evaluate('(e,src)=>{e.src=src;return e.decode()}', 'data:image/webp;base64,'+base64.b64encode((root/f'assets/cg-friend-{f}.webp').read_bytes()).decode());assert im.evaluate('e=>e.naturalWidth')>0
    page.locator('button[onclick="friendshipFinish510()"]').click()
    assert page.evaluate(f"JSON.stringify([hmState().friendship510.{f},hmState().life.bonds.{f}])")==before
  page.evaluate('hmDiary()');assert page.locator('.choice301').count()==5
  page.evaluate('hmRoomMenu301()');assert page.locator('button[onclick="hmDiary()"]').count()==0
  page.evaluate('hmMityLife()');assert page.locator('button[onclick="hmMityAlbum()"]').count()==0
  print(width,'25 initial and 25 replay episodes; five CG decodes; saved choices and bonds unchanged',flush=True);page.close()
 b.close()
