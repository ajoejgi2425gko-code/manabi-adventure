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
  page.evaluate('hmPractice295()');page.locator('#studyLevel507').select_option('2');page.locator('button[onclick="studyStart507(\'add\')"]').click()
  for i in range(5):
   q=page.evaluate('session.q');assert 23<=q['c']<=99,q
   page.locator('#choice'+str(q['opts'].index(q['c']))).click();page.evaluate('next()')
  assert page.evaluate('hmWallet295().jewels')==70
  page.evaluate('hmPractice295()');page.locator('#studyGrade507').select_option('2');assert page.evaluate('s.grade')=='1';page.locator('button[onclick="studySet507(\'subject\',\'language\')"]').click();assert page.locator('button[onclick^="studyStart507"]').count()>0
  page.evaluate('hmPlay301()');assert page.locator('.choices301 button[onclick="hmFarm300()"]').count()==0
  print(width,'five questions, reward, independent grade, language, garden entry passed',flush=True);page.close()
 b.close()
