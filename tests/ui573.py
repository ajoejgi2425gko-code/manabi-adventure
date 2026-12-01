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
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.evaluate("strokeOpen113('生',1)")
  assert page.evaluate('Object.keys(kanjiStroke113).length')==80
  page.wait_for_function('document.querySelector(".writingCompanion573 img").naturalWidth>0')
  page.locator('button[onclick="strokeStep113(1)"]').click()
  assert '2かくめ' in page.locator('.writingCompanion573').inner_text()
  page.locator('button[onclick="traceOpen122(strokeState113.ch,strokeState113.n)"]').click()
  c=page.locator('#trace122');c.scroll_into_view_if_needed();box=c.bounding_box()
  page.mouse.move(box['x']+20,box['y']+20);page.mouse.down();page.mouse.move(box['x']+70,box['y']+40,steps=5);page.mouse.up()
  assert 'くらべて' in page.locator('.writingCompanion573').inner_text()
  page.locator('#clear122').click();assert 'もういちど' in page.locator('.writingCompanion573').inner_text()
  assert not errors,errors
  print(width,'80 guides, next stroke, trace, clear PASS',flush=True)
  page.evaluate("start('read43')")
  before=page.evaluate('hmWallet295().jewels')
  for i in range(5):
   idx=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator('#choice'+str(idx)).click();page.locator('#next button').click()
  assert page.evaluate('hmWallet295().jewels')>before
  assert not errors,errors
  print(width,'reading five answers PASS',flush=True)
  page.close()
 b.close()
