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
  page.evaluate("s.outfit240=1;teaMenu357()")
  page.locator('.teaPick622 button').first.click()
  assert page.locator('.teaStage622 .fairy622').count()==1
  assert page.locator('.teaSpeech622').count()==1
  assert page.locator('.teaStage622 > img').first.get_attribute('src')=='assets/ch-ribbon-casual.webp'
  assert page.evaluate('outfit240()')==1
  page.evaluate('window.replayed628=null;speak=t=>window.replayed628=t')
  page.locator('.teaReplay628').click()
  assert page.evaluate('window.replayed628')==page.locator('.teaSpeech622 p').inner_text()
  assert page.locator('.fairy622').bounding_box()['height'] < page.locator('.teaStage622 > img').first.bounding_box()['height']/2
  assert page.locator('.teaFood622 button').count()==3
  assert page.locator('.teaArt627').count()==6
  page.wait_for_function("Array.from(document.querySelectorAll('.teaArt627')).every(i=>i.complete && i.naturalWidth>0)")
  assert page.locator('.teaPlay384').count()==0
  assert page.locator('.teaStage622 img').evaluate_all('(a)=>a.every(i=>i.complete && i.naturalWidth>0)') or page.locator('.teaStage622 img').first.is_visible()
  for k in ['fruit','cake','cookie']:
   page.locator(f'button[onclick="teaServe357(\'{k}\')"]').click()
  assert page.evaluate('teaRun357.finished && teaMemory361.saved')
  assert page.locator('.teaTable622 .teaArt627').count()==6
  page.wait_for_function("Array.from(document.querySelectorAll('.teaArt627')).every(i=>i.complete && i.naturalWidth>0)")
  assert page.locator('.teaFood622').count()==0
  assert 'おもいで' not in page.locator('.tea622').inner_text()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.locator('button[onclick="teaMenu357()"]').first.click()
  page.locator('.teaPick622 button').first.click()
  if width==390: page.screenshot(path='/mnt/data/dev628-tea.png',full_page=True)
  print(width,'PASS',flush=True);page.close()
 b.close()
