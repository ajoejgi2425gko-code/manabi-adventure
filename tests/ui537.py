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
  page.evaluate("hmMityLife()")
  page.locator('button[onclick="careAct512(\'feed\')"]').click()
  page.locator('button[onclick="careAct512(\'feed\')"]').click()
  assert page.evaluate("careRead512(s.care512).total")==1
  assert page.evaluate("s.careNeed513.feed")==100
  page.evaluate("delete s.care512;delete s.careNeed513;hmMityLife()")
  for k in ("feed","wash","play","sleep"):
   page.locator(f'button[onclick="careAct512(\'{k}\')"]').click()
  assert page.evaluate("careRead512(s.care512).total")==4
  assert page.locator(".care512 h3").inner_text()=="おせわ レベル 3"
  page.locator('button[onclick="hmMityAlbum()"]').click()
  assert page.locator(".mity287Album").count()==1
  page.evaluate("s.hmCampaign={completed:HMCore.episodes.map(e=>e.id)};hmFriendClub()")
  for f in ('aqua','flare','flora','luna','stella'):
   page.locator(f'button[onclick="friendshipOpen510(\'{f}\')"]').click()
   for i in range(5):
    if i==0 and f in ("aqua","flare"):
     assert page.locator(f'img[src="assets/ch-{f}-casual-worried.webp"]').count()==1
    page.locator(f'button[onclick="friendshipPick510({(i+int(width==390))%2})"]').click()
    if i==0 and f in ("aqua","flare"):
     assert page.locator(f'img[src="assets/ch-{f}-casual-joy.webp"]').count()==1
    assert page.locator(".friendReply512").evaluate("el=>{const c=el.cloneNode(true);c.querySelectorAll('rt,rp').forEach(n=>n.remove());return c.textContent}")==page.evaluate(f"HMKingdomData.friends.{f}.name+'：'+replies512.{f}[{i}][{(i+int(width==390))%2}]")
    page.locator('button[onclick="friendshipFinish510()"]').click()
    if i<4: page.locator(f'button[onclick="friendshipOpen510(\'{f}\')"]').click()
   assert page.evaluate(f"hmState().friendship510.{f}")==([1,0,1,0,1] if width==390 else [0,1,0,1,0])
   page.evaluate('friendshipFinish510()')
   assert page.evaluate(f"hmState().life.bonds.{f}")==5
   page.locator('button[onclick="hmFriendClub()"]').click()
  print(width,'4 care actions, legacy screen, 25 friendship replies and duplicate guard passed',flush=True);page.close()
 b.close()
