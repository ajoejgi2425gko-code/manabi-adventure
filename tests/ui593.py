from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block')
  page.set_default_timeout(3500)
  import re,base64
  html=(root/'index.html').read_text()
  html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\/script')+'</script>',html)
  html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
  page.route('http://hm.test/**',lambda route: route.fulfill(path=str(root/route.request.url.split('http://hm.test/',1)[1])) if (root/route.request.url.split('http://hm.test/',1)[1]).is_file() else route.abort())
  html='<base href="http://hm.test/">'+html
  page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate('s.hmGoal349="curtainrose";s.hmEconomy={jewels:0,xp:0};s.study507={grade:"1",subject:"math",level:0};studyStart507("add")')
  assert page.locator('#reaction27').is_visible()
  assert page.evaluate('!!(document.querySelector("#reaction27").compareDocumentPosition(document.querySelector(".learningQuestion292"))&4)')
  page.wait_for_function('document.querySelector("#reaction27 img").naturalWidth>0')
  assert page.locator('.reward572').count()==1
  assert not page.locator('.learning292 progress').is_visible()
  assert page.locator('.school400').is_visible()
  before=page.evaluate('hmWallet295().jewels')
  for i in range(5):
   correct=page.evaluate('session.q.opts.indexOf(session.q.c)')
   if i==0:
    page.locator('#choice'+str((correct+1)%page.evaluate('session.q.opts.length'))).click()
    assert page.locator('#reaction27').get_attribute('data-mood')=='retry'
    assert page.evaluate('hmWallet295().jewels')==before
   page.locator('#choice'+str(correct)).click()
   assert str((i+1)*10) in page.locator('#earn570').text_content()
   assert page.locator('#reaction27').get_attribute('data-mood')=='success'
   assert page.locator('.studySpark571').count()==1
   assert '10こ ゲット！' in page.locator('.reactionText27').text_content()
   assert page.locator('#next button').text_content()==('ごほうびを みる ➜' if i==4 else 'つぎの まほうへ ➜')
   assert page.locator('.school400 .on400').count()==i+1
   assert str(before+(i+1)*10) in page.locator('p.learningProgress292').text_content()
   page.evaluate('answer(session.q.opts.indexOf(session.q.c))')
   assert page.evaluate('hmWallet295().jewels')==before+(i+1)*10
   page.wait_for_function('document.querySelector("#reaction27 img").naturalWidth>0')
   if width==390 and i==0: page.screenshot(path='/tmp/study593.png')
   assert page.evaluate('hmWallet295().jewels')==before+(i+1)*10
   page.locator('#next button').click()
  assert page.evaluate('session===null')
  assert page.evaluate('hmWallet295().jewels')==70
  page.get_by_role('button',name='リボンの カーテンを みにいく！').click()
  page.locator('button[onclick="buy349(\'curtainrose\')"]').click()
  assert page.evaluate('HMCatalog349.read(s.hmCatalog349).owned.includes("curtainrose")')
  assert page.evaluate('hmWallet295().jewels')==0
  assert page.evaluate('s.hmGoal349===null')
  page.evaluate('buy349("curtainrose")')
  assert page.evaluate('hmWallet295().jewels')==0
  print(width,'five answers, retry, reward and shop link PASS')
  page.close()
 b.close()
