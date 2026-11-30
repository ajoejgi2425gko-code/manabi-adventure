from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [390]:
  page=b.new_page(viewport={'width':w,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate('home()')
  page.locator('.intro370 button').first.click()
  page.locator('.intro302 button').first.click()
  while page.evaluate('hmRun.line < HMCore.episodes.find(e=>e.id===hmRun.id).lines.length'):
   page.evaluate('hmNext(1)')
  page.evaluate('hmFinish()')
  assert page.evaluate('hmState().completed.includes("c1e1")')
  page.locator('.intro302 button').first.click()
  page.locator('.intro302 button').first.click()
  for i in range(5):
   correct=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator('#choice'+str(correct)).click();page.locator('#next button').click()
  assert page.evaluate('hmWallet295().jewels')==70
  assert page.evaluate('s.hmFirstMagic373===true')
  page.locator('button[onclick="firstMagic373()"]').click()
  assert page.locator('.magic373').count()==1
  assert page.evaluate('hmWallet295().jewels')==70
  page.evaluate('home()');page.locator('.intro370 button').first.click()
  page.locator('.intro302 button').first.click()
  page.locator('button[onclick="hmJewelBuy295(\'lamp\')"]').click()
  assert page.evaluate('hmWallet295().jewels===40 && hmIntroStep302()==="room"')
  page.locator('.purchase360 button').first.click()
  page.evaluate('delete s.hmIntro302; hmIntroStep302()');assert page.evaluate('s.hmIntro302==="done"')
  assert page.evaluate('s.hmIntro302==="done" && hmState().home.display.includes("lamp")')
  page.evaluate('home()');assert page.locator('.intro370').count()==0
  page.evaluate('hmDiary()');page.locator('button[onclick="replayMagic374()"]').click()
  assert page.locator('.magic373').count()==1
  page.locator('button[onclick="replayMagic374()"]').click()
  assert page.evaluate('hmWallet295().jewels')==40
  page.locator('button[onclick="hmDiary()"]').click()
  assert page.locator('.memory362').count()==1
  assert not errors,errors
  print(w,'intro, five answers, 70 jewels, purchase, display, completion OK');page.close()
 b.close()
