from pathlib import Path
import re,base64
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:"<style>"+(root/m[1]).read_text()+"</style>",html)
for f in (root/'assets').glob('furniture-*.webp'):
 html=html.replace('assets/'+f.name,'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode())
# Dynamic paths are mapped in the browser test only.
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded');
  mapping={f'assets/{f.name}':'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode() for f in (root/'assets').glob('furniture-*.webp')};page.evaluate('(m)=>{const old=roomMark499;roomMark499=d=>old({...d,art:m[d.art]||d.art})}',mapping);page.evaluate('(url)=>{const st=document.createElement("style");st.textContent=`.roomFree499{background:url(${url}) center/cover no-repeat!important}`;document.head.append(st)}','data:image/webp;base64,'+base64.b64encode((root/'assets/room-free.webp').read_bytes()).decode());page.evaluate('s.hmCatalog349={owned:["lightheart","lightmoon","bedrose","pettoy","bedmoon","petbed","curtainrose","curtainstar"],active:{}};s.roomFree499=[];s.adventures57={...s.adventures57,library:1,shop:1,castle:1,column:1};hmPersonalRoom()');page.get_by_role('button',name='もようがえ',exact=True).click()
  for j,i in enumerate(["d0","d1","d2","d3","d4","d5","d6","d7","lightheart","lightmoon","bedrose","pettoy","bedmoon","petbed","curtainrose","curtainstar"]):
   choice=page.locator(f'[data-id="{i}"]'); choice.locator('img').evaluate('(e)=>e.decode()');assert choice.locator('img').evaluate('(e)=>e.naturalWidth===560');choice.click();stage=page.locator('.roomFree499');box=stage.bounding_box();stage.click(position={'x':box['width']*(.13+(j%4)*.24),'y':box['height']*(.13+(j//4)*.24)});assert stage.locator('[data-piece] img').count()==j+1
  assert page.evaluate('roomPositions499().every(v=>roomWall534(v.id)?v.y<=Math.max(roomSize526(v.id)[1]*v.scale/2,48-roomSize526(v.id)[1]*v.scale/2):v.y>=Math.min(50+roomSize526(v.id)[1]*v.scale/2,100-roomSize526(v.id)[1]*v.scale/2))')
  page.get_by_role('button',name='できた！',exact=True).click();assert page.locator('.hmPersonal + .roomFree499 img').count()==16
  page.locator('.hmPersonal + .roomFree499').evaluate('(e,u)=>e.style.setProperty("background",`url(${u}) center/cover no-repeat`,"important")','data:image/webp;base64,'+base64.b64encode((root/'assets/room-free.webp').read_bytes()).decode());page.locator('.hmPersonal + .roomFree499').screenshot(path=str(root/'docs'/f'v541-room-{width}.png'));assert not errors,errors;print(width,'16 images and wall/floor placement passed',flush=True);page.close()
 b.close()
