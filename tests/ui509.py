from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900});page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate('hmPractice295()');page.locator('#studyLevel507').select_option('3');page.locator('button[onclick="studyStart507(\'add\')"]').click()
  for i in range(5):
   q=page.evaluate('session.q');correct=q['opts'].index(q['c'])
   if i>=3: page.locator('#choice'+str((correct+1)%len(q['opts']))).click()
   page.locator('#choice'+str(correct)).click()
   a=page.evaluate("studyAdaptive509('add')")
   assert a['level']==(2 if i in (2,3) else 1),a
   page.evaluate('next()')
  assert page.evaluate("studyAdaptive509('sub').level")==1
  print(width,'adaptive promotion and reduction, independent units passed',flush=True);page.close()
 b.close()
