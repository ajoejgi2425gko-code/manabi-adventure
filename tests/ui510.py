from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900});page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate("s.hmCampaign={completed:HMCore.episodes.map(e=>e.id)};hmFriendClub()")
  for f in ('aqua','flare','flora','luna','stella'):
   page.locator(f'button[onclick="friendshipOpen510(\'{f}\')"]').click()
   for i in range(2):
    page.locator(f'button[onclick="friendshipPick510({i})"]').click()
    page.locator('button[onclick="friendshipFinish510()"]').click()
    if i==0: page.locator(f'button[onclick="friendshipOpen510(\'{f}\')"]').click()
   assert page.evaluate(f"hmState().friendship510.{f}")==[0,1]
   page.evaluate('friendshipFinish510()')
   assert page.evaluate(f"hmState().life.bonds.{f}")==2
   page.locator('button[onclick="hmFriendClub()"]').click()
  print(width,'10 friendship episodes, duplicate guard passed',flush=True);page.close()
 b.close()
