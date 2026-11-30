from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:"<style>"+(root/m[1]).read_text()+"</style>",html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate("s.hmCatalog349={owned:['bedrose','curtainstar'],active:{bed:'bedrose'}};s.roomFree499=[];hmPersonalRoom()")
  page.get_by_role('button',name='もようがえ',exact=True).click()
  page.locator('[data-id="bedrose"]').click()
  stage=page.locator('.roomFree499'); box=stage.bounding_box()
  stage.click(position={'x':box['width']*.37,'y':box['height']*.63})
  assert page.evaluate('Math.abs(roomPositions499().find(v=>v.id==="bedrose").x-37)<1')
  count=page.evaluate('roomPositions499().length')
  page.locator('[data-id="bedrose"]').click()
  stage.click(position={'x':box['width']*.37,'y':box['height']*.63})
  assert page.evaluate('roomPositions499().length')==count
  piece=stage.locator('[data-piece]').last; b0=piece.bounding_box()
  page.mouse.move(b0['x']+b0['width']/2,b0['y']+b0['height']/2);page.mouse.down();page.mouse.move(box['x']+box['width']*.71,box['y']+box['height']*.48);page.mouse.up()
  assert page.evaluate('Math.abs(roomPositions499().at(-1).x-71)<1')
  page.locator('#roomRemove499').click();page.locator('#roomUndo499').click()
  assert page.evaluate('Math.abs(roomPositions499().at(-1).x-71)<1')
  assert page.locator('details').count()==0
  page.get_by_role('button',name='できた！',exact=True).click()
  assert page.locator('.hmPersonal .roomPiece499').count()>0
  assert page.locator('.hmPersonal .objects350').count()==0
  assert not errors,errors
  print(width,'free placement drag remove undo preview passed',flush=True);page.close()
 b.close()
