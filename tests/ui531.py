from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
for k in ('pond','lantern','tree','dream','star'):
 html=html.replace('assets/accessory-${id}.webp', 'assets/accessory-${id}.webp')
 html=html.replace('src="assets/accessory-${id}.webp"', 'src="${({'+','.join(repr(k)+':'+repr('data:image/webp;base64,'+base64.b64encode((root/f'assets/accessory-{k}.webp').read_bytes()).decode()) for k in ('pond','lantern','tree','dream','star'))+'})[id]}"') if k=='pond' else html
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900});page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate("(()=>{const n=hmState();n.adventure.cleared=['pond','lantern','tree','dream','star'];hmSave(n);s.hmAccessory312='pond';s.hmDress314=true})()")
  heights=[]
  for i in range(5):
   page.evaluate('(i)=>{s.outfit240=i;playRoom()}',i)
   page.wait_for_timeout(150);heights.append(page.evaluate('()=>{const i=outfit240(),a=HMDressBounds506[i];return document.querySelector(".fit506").getBoundingClientRect().height*(a[5]-a[3])/a[1]}'))
  assert max(heights)-min(heights)<1,heights
  page.evaluate('s.outfit240=0;playRoom()');j=page.locator('.drag506');j.scroll_into_view_if_needed();q=j.bounding_box();page.mouse.move(q['x']+q['width']/2,q['y']+q['height']/2);page.mouse.down();page.mouse.move(q['x']+q['width']/2+25,q['y']+q['height']/2+25);page.mouse.up();a=page.evaluate('jewelPosition506(0,"pond")');assert a!=[50,32],a
  page.evaluate('playRoom()');assert page.evaluate('jewelPosition506(0,"pond")')==a
  page.locator('.jewelHelp506 [data-reset]').click();assert page.evaluate('jewelPosition506(0,"pond")')==[50,32]
  page.evaluate('hmAccessoryChoose312("lantern");hmAccessoryChoose312("star")');assert page.locator('[data-jewel]').count()==3
  page.locator('.jewelHelp506 select').select_option('star');page.locator('[data-size="1"]').click();assert page.evaluate('jewelScale517(0,"star")')==1.25
  page.evaluate('saveLook355(0);hmAccessoryChoose312("star");wearLook355(0)');assert page.locator('[data-jewel]').count()==3
  page.evaluate('s.outfit240=4;playRoom()');assert page.locator('[data-jewel]').count()==3
  j=page.locator('[data-jewel="lantern"] img');j.evaluate('(e)=>e.decode()');assert j.evaluate('(e)=>e.naturalWidth')==560
  j=page.locator('[data-jewel="pond"] img');j.evaluate('(e)=>e.decode()');assert j.evaluate('(e)=>e.naturalWidth')==560
  page.locator('.jewelHelp506 select').select_option('pond')
  assert page.evaluate('jewelOrder531(outfit240()).at(-1)')=='pond'
  page.evaluate('saveLook355(1)')
  page.locator('.jewelHelp506 select').select_option('star')
  page.evaluate('wearLook355(1)')
  assert page.evaluate('jewelOrder531(outfit240()).at(-1)')=='pond'
  page.evaluate('hmPersonalRoom()');assert page.locator('[data-room-jewel]').count()==3
  assert page.locator('.roomPortrait529 > img').get_attribute('src')==page.evaluate('sprites240[outfit240()]')
  assert page.locator('[data-room-jewel="star"]').evaluate('(e)=>parseFloat(e.style.width)')==page.evaluate('15*jewelScale517(outfit240(),"star")')
  assert page.locator('.accessoryBadge312').count()==0
  page.evaluate('hmRoomDress(0)');assert page.locator('[data-room-jewel]').count()==3
  assert page.locator('[data-room-jewel="star"]').evaluate('(e)=>parseFloat(e.style.width)')==18.75
  page.evaluate('hmAccessoryChoose312("tree");hmAccessoryChoose312("dream")')
  assert page.locator('[data-jewel]').count()==5
  for key in ('tree','dream'):
   j=page.locator(f'[data-jewel="{key}"] img');j.evaluate('(e)=>e.decode()');assert j.evaluate('(e)=>e.naturalWidth')==560
  page.locator('.jewelHelp506 select').select_option('pond')
  assert page.evaluate('jewelOrder531(outfit240()).at(-1)')=='pond'
  page.evaluate('saveLook355(1)')
  page.locator('.jewelHelp506 select').select_option('star')
  page.evaluate('wearLook355(1)')
  assert page.evaluate('jewelOrder531(outfit240()).at(-1)')=='pond'
  page.evaluate('hmPersonalRoom()');assert page.locator('[data-room-jewel]').count()==5
  for key in ('tree','dream'):
   j=page.locator(f'[data-room-jewel="{key}"] img');j.evaluate('(e)=>e.decode()');assert j.evaluate('(e)=>e.naturalWidth')==560
  print(width,heights,'drag/reset passed',flush=True);page.close()
 b.close()
