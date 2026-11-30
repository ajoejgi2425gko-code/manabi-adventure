from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for g in ['1','2','3']:
  page=b.new_page(viewport={'width':390,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate("(()=>{const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.adventure.cleared=['pond','lantern','tree','dream','star'];hmSave(n)})()")
  page.evaluate(f"grade401('{g}')")
  page.locator('button[onclick="letterStart395()"]').click()
  if g!='1': assert page.evaluate('HMReading409.available(s.grade,HMLetter397.available(hmState())).length')==14
  before=page.evaluate('hmWallet295().jewels'); seen=set()
  for i in range(5):
   q=page.evaluate('session.q');seen.add(q['t'])
   if g!='1': assert page.evaluate('HMReading409.available(s.grade,HMLetter397.available(hmState())).some(r=>HMReading409.question(r).t===session.q.t)')
   idx=q['opts'].index(q['c']);page.locator('#choice'+str(idx)).click();page.locator('#next button').click()
  assert len(seen)==5
  assert page.evaluate('hmWallet295().jewels')-before==70
  assert not errors,errors
  print('grade',g,'reading, five distinct questions, reward PASS')
 b.close()
