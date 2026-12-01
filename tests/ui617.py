from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block');page.set_default_timeout(6000)
  page.route('http://hm.test/**',lambda route: route.fulfill(path=str(root/route.request.url.split('http://hm.test/',1)[1])) if (root/route.request.url.split('http://hm.test/',1)[1]).is_file() else route.abort())
  page.set_content('<base href="http://hm.test/"><script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate('hmMityLife()')
  assert page.locator('.mity287Dialogue button[onclick="careTalk518()"]').count()==1
  assert 'むりょう' not in page.locator('.care512').inner_text()
  page.locator('.mity287Dialogue button[onclick="careTalk518()"]').click()
  assert 'ありがとう' in page.locator('.mity287Dialogue p').inner_text()
  before=page.evaluate('careRead512(s.care512).total')
  page.locator('.care512 .mity287Cards button:not(:disabled)').first.click()
  assert page.evaluate('careRead512(s.care512).total')==before+1
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert page.evaluate('typeof hmFarm300==="undefined" && typeof hmBouquet303==="undefined" && typeof farmHarvest300==="undefined"')
  for action in ["hmPlay301()","hmMapVisit('garden')","hmFriendClub()","hmGrowth304()"]:
   page.evaluate(action)
   assert page.locator('.farm300,.bouquet303,[onclick*="hmFarm300"],[onclick*="hmBouquet303"]').count()==0,action
  page.evaluate('hmStart(HMCore.episodes[0].id)')
  assert page.locator('.story285Frame').count()==1
  for action in ['hmBall316()','teaMenu357()']:
   page.evaluate(action)
   assert page.locator('[onclick="teaAlbum361()"],[onclick="hmDanceAlbum319()"]').count()==0,action
  page.evaluate('hmDiary()')
  assert 'アルバム' in page.locator('.hmPanel').inner_text() or 'アルバム' in page.locator('body').inner_text()
  print(width,'PASS' ,flush=True);page.close()
 b.close()
