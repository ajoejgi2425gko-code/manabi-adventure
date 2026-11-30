from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [320,390,768]:
  page=b.new_page(viewport={'width':w,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded');page.evaluate('home()')
  assert page.locator('.home425').count()==1
  assert page.locator('.dock231 .choices301 button').count()==2
  assert page.locator('.home425 .nav301 button').count()==4
  assert page.locator('.dock231 .journey330').count()==1
  assert page.locator('.dock231 .intro370').count()==1
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  page.locator('.dock231 .intro370 button[onclick="hmIntroSkip302()"]').click()
  assert page.locator('.dock231 .intro370').count()==0
  page.locator('.dock231 button[onclick="hmPractice295()"]').click()
  assert page.locator('.school394').count()==1
  page.evaluate('home()');page.locator('.dock231 button[onclick="hmMityLife()"]').click()
  assert page.locator('.mity287Stage').count()==1
  page.evaluate("s.hmGoal349='bedrose';home()")
  assert page.locator('.dock231 button[onclick="roomStyle349(\'bedrose\')"]').count()==1
  assert not errors,errors
  print(w,'home, skip, school, Mity, goal PASS')
  page.close()
 b.close()
