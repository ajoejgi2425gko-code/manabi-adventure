from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block')
  page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded');page.evaluate('s.hmCampaign={completed:HMCore.episodes.map(e=>e.id)};save();hmMapVisit("library")')
  assert page.locator('button[onclick^="hmVisitMeet("]').count()==0
  page.locator('button[onclick="hmRoutineTalk(\'library\',\'aqua\')"]').click()
  page.locator('button[onclick="friendshipPick510(0)"]').click();page.locator('button[onclick="friendshipFinish510()"]').click()
  assert page.evaluate('hmState().life.bonds.aqua')==1
  assert page.evaluate('hmState().friendship510.aqua')==[0]
  page.evaluate('hmKingdomAction("talk","aqua")');assert page.evaluate('friendshipRun510.i')==1
  page.evaluate('s.careLevel516=7;hmMityLife()');assert page.locator('.care512 h3').inner_text()=='おせわ レベル 7'
  page.evaluate('hmMityLife()');assert page.locator('.care512 h3').inner_text()=='おせわ レベル 7'
  print(width,'map story, no duplicate entry, in-session state, care level floor passed');page.close()
 b.close()

