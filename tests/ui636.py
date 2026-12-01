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
  page.evaluate("collection375()")
  page.wait_for_function("[...document.querySelectorAll('.collectionArt636')].every(i=>i.complete&&i.naturalWidth>0)")
  assert page.locator('.collectionArt636').count()==14
  assert page.locator('.collectionSwatch636').count()==16
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if width==390: page.screenshot(path='/mnt/data/dev636-room.png',full_page=True)
  count=page.evaluate("""()=>{let count=0;for(const e of HMCore.episodes)for(let i=0;i<e.lines.length;i++){if(hmSpeakerKey636(e.lines[i][0])!=='リボン')continue;hmRun={owner:s,id:e.id,line:i,choice:null};hmRender();if(!document.querySelector('.story285Frame .hmScene img'))throw Error(e.id+':'+i);count++}return count}""")
  print('ribbon scenes',count)
  page.evaluate("""()=>{const e=HMCore.episodes.find(e=>e.title.includes('鈴')&&e.lines.length===8);if(!e)throw Error('episode');hmRun={owner:s,id:e.id,line:4,choice:null};hmRender()}""")
  assert page.locator('.story285Frame .hmScene img').count()>0
  if width==390: page.screenshot(path='/mnt/data/dev636-story.png',full_page=True)
  print(width,'PASS' ,flush=True);page.close()
 b.close()
