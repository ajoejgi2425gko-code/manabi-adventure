from pathlib import Path
import re,base64
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
html=html.replace('../assets/room-free.webp','data:image/webp;base64,'+base64.b64encode((root/'assets/room-free.webp').read_bytes()).decode())
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  mapping={f'assets/{f.name}':'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode() for f in (root/'assets').glob('*.webp') if f.name.startswith(('furniture-','ch-ribbon-','dress-'))}
  page.evaluate('(m)=>{const old=roomMark499;roomMark499=d=>old({...d,art:m[d.art]||d.art});for(let i=0;i<sprites240.length;i++)if(m[sprites240[i]])sprites240[i]=m[sprites240[i]]}',mapping)
  page.evaluate('s.hmCatalog349={owned:["bedrose","lightheart"],active:{}};s.roomFree499=[{id:"bedrose",x:25,y:78,scale:1},{id:"lightheart",x:78,y:25,scale:1}];s.roomFurniture501=true;save();hmPersonalRoom()')
  room=page.locator('.roomFree499');assert room.locator('.roomPortrait529').count()==1
  assert room.evaluate('(e)=>getComputedStyle(e).backgroundImage.includes("data:image/webp")')
  for img in room.locator('img').all():img.evaluate('(e)=>e.decode()')
  room.screenshot(path=str(root/'docs'/f'dev542-room-{width}.png'))
  page.get_by_role('button',name='もようがえ',exact=True).click();assert page.locator('.roomFree499.editing499').count()==1
  page.get_by_role('button',name='できた！',exact=True).click();assert page.locator('.roomFree499 .roomPortrait529').count()==1
  assert not errors,errors;print(width,'embedded background, portrait and edit OK');page.close()
 b.close()
