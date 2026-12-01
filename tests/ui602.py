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
  page.evaluate('hmStart(HMCore.episodes[0].id)')
  assert page.locator('.story285Name').is_visible()
  page.wait_for_function('Array.from(document.querySelectorAll(".story285Frame img")).every(i=>i.naturalWidth>0)')
  assert page.locator('.story285Controls button').count()==3
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert 'gradient' in page.locator('.story285Name').evaluate('(e)=>getComputedStyle(e).backgroundImage')
  if width==390:page.wait_for_timeout(300);page.screenshot(path='/mnt/data/heart-mineral-dev602-story.png')
  page.locator('.story285Controls button').last.click();assert page.evaluate('hmRun.line===1')
  page.locator('.story285Controls button').first.click();assert page.evaluate('hmRun.line===0')
  page.evaluate('s.study507={grade:"1",subject:"math",level:0};studyStart507("add")')
  assert page.locator('.lesson429').is_visible();assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.wait_for_function('document.querySelector("#reaction27 img").naturalWidth>0')
  if width==390:page.wait_for_timeout(300);page.screenshot(path='/mnt/data/heart-mineral-dev602-study.png')
  page.locator('#choice'+str(page.evaluate('session.q.opts.indexOf(session.q.c)'))).click();assert page.evaluate('session.locked')
  print(width,'story next/back, loaded art, study answer, no horizontal overflow PASS',flush=True);page.close()
 b.close()
