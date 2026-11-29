from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [320,390,768,1280]:
  page=b.new_page(viewport={'width':w,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  assets={str(f.relative_to(root)):'data:image/'+('jpeg' if f.suffix=='.jpg' else 'webp')+';base64,'+base64.b64encode(f.read_bytes()).decode() for f in (root/'assets').iterdir() if f.suffix in ['.jpg','.webp']}
  page.evaluate('''a=>{window.art284=a;window.embed284=()=>{document.querySelectorAll('#app img').forEach(i=>{if(a[i.getAttribute('src')])i.src=a[i.getAttribute('src')]});document.querySelectorAll('#app [style]').forEach(e=>{for(const [k,v] of Object.entries(a))if(e.getAttribute('style').includes(k))e.setAttribute('style',e.getAttribute('style').replaceAll(k,v))});let e=document.querySelector('.dressStage284');if(e)e.style.backgroundImage='linear-gradient(0deg,#2b193e77,transparent 60%),url('+a['assets/ribbon-room.webp']+')'}}''',assets)
  page.evaluate("s.outfit240=0")
  page.evaluate("hmMityLife();embed284()")
  page.wait_for_function('Array.from(document.querySelectorAll(".mity287 img")).every(i=>i.complete&&i.naturalWidth>0)')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if w==390: page.screenshot(path='/mnt/data/v289-mity.png',full_page=True)
  page.locator("button[onclick=\"hmMityAct('talk')\"]").click()
  assert page.evaluate('hmState().mityLife.done.includes("talk")')
  assert page.locator('img[src="assets/ribbon-casual-smile.webp"]').count()==1
  page.locator("button[onclick=\"hmMityAct('rest')\"]").click()
  assert page.locator('img[src="assets/ribbon-casual-sleepy.webp"]').count()==1
  page.evaluate('embed284()');page.wait_for_function('Array.from(document.querySelectorAll(".mity287 img")).every(i=>i.complete&&i.naturalWidth>0)')
  if w==390: page.screenshot(path='/mnt/data/v289-rest.png',full_page=True)
  page.locator("button[onclick=\"hmMityAct('play')\"]").click()
  target=page.evaluate('hmHideRound.target')
  page.locator(f'button[onclick="hmHideGuess({(target+1)%3})"]').click()
  assert not page.evaluate('hmHideRound.won')
  page.locator(f'button[onclick="hmHideGuess({target})"]').click()
  assert page.evaluate('hmHideRound.won && hmState().mityLife.done.includes("play")')
  assert page.locator('img[src="assets/ribbon-casual-hug.webp"]').count()==1
  page.locator('button[onclick="hmMityLife()"]').click()
  page.locator('button[onclick="hmMityAlbum()"]').click();page.evaluate('embed284()')
  page.wait_for_function('Array.from(document.querySelectorAll(".mity287 img")).every(i=>i.complete&&i.naturalWidth>0)')
  assert page.locator('.mity287Album article').count()==3
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if w==390: page.screenshot(path='/mnt/data/v289-album.png',full_page=True)
  assert not errors,errors;print(w,'interaction, wrong guess, success, album images OK');page.close()
 b.close()
