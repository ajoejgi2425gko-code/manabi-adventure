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
  page.evaluate("s.storyAutoVoice611=false; s.limit=999")
  for subject,k in [('math','add'),('lang','hira')]:
   for n in (5,10,20):
    page.evaluate(f"gradeMenu45('1','{subject}');setCount620({n});start('{k}')")
    assert page.evaluate('session.count610')==n
    for i in range(n):
     page.evaluate('answer(session.q.opts.indexOf(session.q.c));next()')
    assert page.evaluate('session===null')
  page.evaluate("gradeMenu45('4','social');geoStart65()")
  page.evaluate("while(geo65.i<geo65.qs.length){geoAnswer65(regions65.findIndex(r=>r[0]===geo65.qs[geo65.i].region));geoNext65()}")
  assert '旅行クリア' in page.locator('#app').inner_text()
  page.evaluate('adventureMenu57()')
  assert page.locator('.gradeTabs100 button[aria-pressed=true]').inner_text()=='社会'
  page.evaluate("gradeMenu45('3','science');plantStart67()")
  page.evaluate('while(grow67.i<plant67.length){plantAnswer67(0);plantNext67()}')
  assert page.evaluate('grow67.i===plant67.length')
  page.evaluate('adventureMenu57()')
  assert page.locator('.gradeTabs100 button[aria-pressed=true]').inner_text()=='理科'
  page.evaluate("gradeMenu45('3','english');englishStart70(0)")
  page.evaluate('while(eng70.i<eng70.qs.length){englishPick70(eng70.options.indexOf(eng70.qs[eng70.i]));englishNext70()}')
  assert '英語旅行クリア' in page.locator('#app').inner_text()
  page.evaluate('adventureMenu57()')
  assert page.locator('.gradeTabs100 button[aria-pressed=true]').inner_text()=='英語'
  print(width,'PASS',flush=True);page.close()
 b.close()
