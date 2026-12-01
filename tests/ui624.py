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
  for n in (5,10,20):
   for route in ('grade','book'):
    page.evaluate("hmPractice295();s.limit=9999")
    page.locator('.count620 button').nth((5,10,20).index(n)).click()
    if route=='book':page.evaluate("bookMenu78()")
    page.evaluate("start('add')")
    assert page.evaluate('session.count610')==n,(route,n)
    before=page.evaluate('hmWallet295().jewels')
    for i in range(n):
     assert page.evaluate('session.i')==i
     page.evaluate('answer(session.q.opts.indexOf(session.q.c));next()')
    assert page.evaluate('session===null')
    assert page.evaluate('hmWallet295().jewels')==before+n*10+20,(route,n)
  page.evaluate("hmFriendRun={owner:s,f:'luna',choice:null};hmFriendStoryRender()")
  assert page.locator('.friendSpeaker624').inner_text()=='ルーナ'
  page.locator('button[onclick="hmFriendPick(0)"]').click()
  assert page.locator('.friendSpeaker624').count()==2
  assert page.locator('.friendReplay624').count()==1
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if width==390:page.screenshot(path='/mnt/data/dev624-friend.png',full_page=True)
  print(width,'PASS' ,flush=True);page.close()
 b.close()
