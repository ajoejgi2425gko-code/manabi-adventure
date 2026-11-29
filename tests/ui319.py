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
  page.evaluate("s.hmIntro302='skip';s.hmEconomy={jewels:0,xp:0};hmPlay301()")
  page.locator('button[onclick="hmBall316()"]').click()
  page.evaluate("s.hmCampaign=hmState();s.hmCampaign.completed.push('c1e3')");page.evaluate("hmBall316()")
  assert page.locator('button[onclick="choose318(\'flora\')"]').is_disabled()
  for attempt in range(2):
   page.locator('button[onclick="choose318(\'aqua\')"]').click()
   page.locator('button[onclick="hmDanceStart316()"]').click()
   for r in range(3):
    seq=page.evaluate('dance316.seq')
    if r==0:
     page.locator('.sound317').click() if page.evaluate('danceSound317') else None
     page.locator('button[onclick="danceWatch317()"]').click()
     page.wait_for_timeout(150)
     assert page.locator('.lit317').count()==1
     assert page.locator('.danceMove317').count()==1
    page.locator('button[onclick="hmDanceReady316()"]').click()
    if r==0:
     page.locator(f'button[onclick="hmDanceTap316({(seq[0]+1)%4})"]').click()
     assert page.evaluate("dance316.phase==='watch'")
     page.locator('button[onclick="hmDanceReady316()"]').click()
     page.evaluate("embed284();document.querySelector('.ballStage316').style.backgroundImage='url('+art284['assets/bg-ball.webp']+')'")
     page.screenshot(path='/mnt/data/v319-ball.png',full_page=True)
    for k in seq: page.locator(f'button[onclick="hmDanceTap316({k})"]').click()
   assert page.evaluate('hmWallet295().jewels===30 && s.hmDance316===true && s.hmDancePartners318.includes("aqua") && hmState().life.bonds.aqua===2')
   page.locator('button[onclick="hmBall316()"]').click()
  page.locator('button[onclick="hmDanceAlbum319()"]').click()
  assert page.locator('.album319 article').count()==1
  page.evaluate("embed284();document.querySelector('.album319 .ballStage316').style.backgroundImage='url('+art284['assets/bg-ball.webp']+')'")
  page.screenshot(path='/mnt/data/v319-album.png',full_page=True)
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert not errors,errors
  print('390px: partner unlock, duet, one-time bond, demo, mute, motion, dance entry, retry, 3 rounds, replay, one-time reward, no overflow OK')
 b.close()
