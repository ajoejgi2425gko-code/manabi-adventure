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
  page.evaluate('hmPersonalRoom()')
  page.get_by_role('button',name='🪑 かざりを おく・うごかす').click()
  page.locator('.roomCatalog281 button').nth(1).click()
  page.locator('.room61 button').nth(0).click()
  assert page.evaluate('room61(s)[0]')==1
  page.locator('.room61 button').nth(0).click()
  page.locator('.room61 button').nth(5).click()
  assert page.evaluate('room61(s)[0]===-1 && room61(s)[5]===1')
  page.get_by_role('button',name='かたづける',exact=True).click()
  page.locator('.room61 button').nth(5).click()
  assert page.evaluate('room61(s)[5]')==-1
  page.get_by_role('button',name='ひとつ もどす').click()
  assert page.evaluate('room61(s)[5]')==1
  page.get_by_role('button',name='やりなおす',exact=True).click()
  assert page.evaluate('room61(s)[5]')==-1
  page.get_by_role('button',name='ひとつ もどす',exact=True).click()
  assert page.evaluate('room61(s)[5]')==1
  assert page.locator('.room61').bounding_box()['width']<=width
  page.get_by_role('button',name='できた！ おへやへ').click()
  assert page.locator('.roomPreview498 span').nth(5).inner_text()=='🪑'
  assert not errors,errors
  print(width,'place move remove undo preview passed',flush=True);page.close()
 b.close()
