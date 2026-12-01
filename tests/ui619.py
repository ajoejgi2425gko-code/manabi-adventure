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
  page.evaluate("hmStart('c1e1')")
  page.evaluate("hmRun.line=HMCore.episodes[0].lines.length;hmRender()")
  page.evaluate("hmRun.mission298=true;hmFinish()")
  assert page.evaluate("hmState().completed.includes('c1e1') && hmRun===null")
  panel=page.locator('.hmPanel')
  assert 'おはなし クリア' in panel.inner_text()
  assert 'ノートに' not in panel.inner_text() and 'おもいでが' not in panel.inner_text()
  assert panel.locator('.journey330 button').count()==1
  assert panel.locator('button[onclick="hmChapters()"]').count()==0
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if width==390: page.screenshot(path='/mnt/data/dev619-story-clear.png',full_page=True)
  panel.locator('.journey330 button').click()
  assert page.evaluate("hmRun?.id==='c1e2' || !!hmAdventureRun")
  print(width,'PASS' ,flush=True);page.close()
 b.close()
