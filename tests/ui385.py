from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html,wait_until='domcontentloaded')
 for fn in ['home','hmPlay301','hmRoomMenu301','hmPractice295','hmFriendClub','hmPersonalRoom','hmDiary']:
  page.evaluate(fn+'()');assert page.locator('details').count()==0,fn
 page.evaluate('hmPersonalRoom()');page.get_by_role('button',name='おきにいりの おへや',exact=True).click();page.get_by_role('button',name='いまの おへやを のこす').first.click();assert page.evaluate('roomSets356()[0]!==null');assert not errors,errors
 print('7 destinations and room save OK');b.close()
