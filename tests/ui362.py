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
  assets={str(f.relative_to(root)):'data:image/'+('jpeg' if f.suffix=='.jpg' else 'webp')+';base64,'+base64.b64encode(f.read_bytes()).decode() for f in (root/'assets').iterdir() if f.suffix in ['.jpg','.webp']}
  page.evaluate('''a=>{window.art284=a;window.embed284=()=>{document.querySelectorAll('#app img').forEach(i=>{if(a[i.getAttribute('src')])i.src=a[i.getAttribute('src')]});document.querySelectorAll('#app [style]').forEach(e=>{for(const [k,v] of Object.entries(a))if(e.getAttribute('style').includes(k))e.setAttribute('style',e.getAttribute('style').replaceAll(k,v))});let e=document.querySelector('.dressStage284');if(e)e.style.backgroundImage='linear-gradient(0deg,#2b193e77,transparent 60%),url('+a['assets/ribbon-room.webp']+')'}}''',assets)
  page.evaluate("hmPersonalRoom()")
  before=page.evaluate('hmWallet295().jewels')
  page.locator('button[onclick="teaMenu357()"]').click()
  page.locator('button[onclick="teaStart357(\'mity\')"]').click()
  page.locator('button[onclick="bakeStart359()"]').click()
  for i in ['egg','berry','flour']:
   page.locator(f'button[onclick="bakeAdd359(\'{i}\')"]').click()
  page.locator('button[onclick="bakeFinish359()"]').click()
  page.locator('button[onclick="bakeServe359()"]').click()
  assert page.evaluate("teaRun357.served.includes('cake')")
  for f in ['cookie','fruit']:
   page.locator(f'button[onclick="teaServe357(\'{f}\')"]').click()
  assert page.evaluate('teaRun357.finished')
  assert page.evaluate('s.hmTeaMemory361.length===1 && s.hmTeaMemory361[0].baked')
  page.evaluate('teaRender357()')
  assert page.evaluate('s.hmTeaMemory361.length===1')
  page.locator('button[onclick="teaAlbum361()"]').click()
  assert 'てづくりケーキ' in page.locator('#app').inner_text()
  page.locator('button[onclick="hmDiary()"]').last.click()
  assert '1 まい' in page.locator('.memory362').inner_text()
  for target in ['hmDanceAlbum319','hmMityAlbum','storyDiary362','exploreAlbum248','teaAlbum361']:
   page.locator(f'.memory362 button[onclick="{target}()"]').click()
   page.locator('button[onclick="hmDiary()"]').last.click()
  assert page.evaluate('hmWallet295().jewels')==before
  assert not errors,errors
  page.screenshot(path='/mnt/data/v362-album.png')
  print('tea memory and five album routes, return, wallet unchanged; no page errors PASS')
 b.close()
