from pathlib import Path
import re,base64
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:"<style>"+(root/m[1]).read_text()+"</style>",html)
for f in (root/'assets').glob('furniture-d[0-6].webp'):
 html=html.replace('assets/'+f.name,'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode())
# Dynamic paths are mapped in the browser test only.
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded');
  mapping={f'assets/{f.name}':'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode() for f in (root/'assets').glob('furniture-d[0-6].webp')};page.evaluate('(m)=>{const old=roomMark499;roomMark499=d=>old({...d,art:m[d.art]||d.art})}',mapping);page.evaluate('(url)=>{const st=document.createElement("style");st.textContent=`.roomFree499.editing499{}`;document.head.append(st)}','data:image/webp;base64,'+base64.b64encode((root/'assets/ribbon-room.webp').read_bytes()).decode());page.evaluate('s.roomFree499=[];s.adventures57={...s.adventures57,library:1,shop:1,castle:1};hmPersonalRoom()');page.get_by_role('button',name='もようがえ',exact=True).click()
  for j,i in enumerate([0,1,2,3,4,5,6]):
   choice=page.locator(f'[data-id="d{i}"]'); choice.locator('img').evaluate('(e)=>e.decode()');assert choice.locator('img').evaluate('(e)=>e.naturalWidth===560');choice.click();stage=page.locator('.roomFree499');box=stage.bounding_box();stage.click(position={'x':box['width']*(.15+(j%4)*.22),'y':box['height']*(.35+(j//4)*.35)});assert stage.locator('[data-piece] img').count()==j+1
  piece=stage.locator('[data-piece="0"]'); r=piece.bounding_box(); x=r['x']+r['width']/2;y=r['y']+r['height']/2; before=piece.evaluate('(e)=>parseFloat(e.style.left)');page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+30,y-20,steps=5);assert piece.evaluate('(e)=>parseFloat(e.style.left)')>before;assert abs(page.evaluate('s.roomFree499[0].x') - before) < 0.0001;page.mouse.up();assert page.evaluate('s.roomFree499[0].x')>before;page.get_by_role('button',name='ひとつ もどす').click();assert abs(page.evaluate('s.roomFree499[0].x') - before) < 0.0001;piece=stage.locator('[data-piece="0"]');piece.click();page.locator('#roomBig504').click();assert page.evaluate('s.roomFree499[0].scale')==1.25;page.locator('#roomSmall504').click();assert page.evaluate('s.roomFree499[0].scale')==1;page.locator('#roomBig504').click();page.get_by_role('button',name='できた！',exact=True).click();assert page.locator('.hmPersonal + .roomFree499 .roomPiece499').first.evaluate('(e)=>e.style.transform.includes("1.25")');assert page.locator('.hmPersonal + .roomFree499 .roomPiece499 img').count()==7;assert not errors,errors
  page.evaluate("roomSet356(0,'save');s.roomFree499=[];roomSet356(1,'save');roomSet356(0,'wear')");assert page.evaluate('roomPositions499().length')==7;assert page.evaluate('roomPositions499()[0].scale')==1.25;page.evaluate("roomSet356(1,'wear')");assert page.evaluate('roomPositions499().length')==0;page.evaluate("roomSet356(0,'wear')");assert page.locator('.hmPersonal + .roomFree499 .roomPiece499').count()==7
  page.evaluate('(m)=>{document.querySelectorAll(".hmPersonal img").forEach(e=>{if(m[e.getAttribute("src")])e.src=m[e.getAttribute("src")]});document.querySelector(".hmPersonal").style.backgroundImage="url("+m["assets/ribbon-room.webp"]+")"}',{f'assets/{f.name}':'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode() for f in (root/'assets').glob('*.webp') if f.name in ['ribbon-room.webp','ch-ribbon-casual.webp','ch-ribbon-magic.webp']});page.locator('.hmPersonal img').evaluate_all('(es)=>Promise.all(es.map(e=>e.decode()))');page.screenshot(path=str(root/'docs'/f'dev523-room-{width}.png'));print(width,'7 furniture images, placement, live drag, undo, preview passed',flush=True);page.close()
 b.close()
