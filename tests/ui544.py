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
  page.evaluate('roomStyle349("bedrose")')
  assert page.locator('.preview544 img').get_attribute('src')=='assets/furniture-bedrose.webp'
  assert page.locator('.choices349 img').count()==2
  page.evaluate('s.hmEconomy={...hmWallet295(),jewels:500};roomStyle349("mint")')
  page.get_by_role('button',name='50 ジュエルで かう').click()
  assert page.evaluate('hmWallet295().jewels')==450
  page.evaluate('hmPersonalRoom()')
  assert page.locator('.roomFree499').evaluate('(e)=>e.style.getPropertyValue("--wall544")')=='#c5e8d2'
  page.evaluate('roomStyle349("sky")')
  page.get_by_role('button',name='50 ジュエルで かう').click()
  page.evaluate('hmPersonalRoom()')
  assert page.locator('.roomFree499').evaluate('(e)=>e.style.getPropertyValue("--floor544")')=='#a8d7ed'
  assert not errors,errors;print(width,'shop preview DOM, purchase, wall and floor applied OK');page.close()
 b.close()
