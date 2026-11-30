from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [390]:
  page=b.new_page(viewport={'width':w,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  for k in ['kanji','read43']:
   print(page.evaluate("""k=>{for(let i=0;i<300;i++){const q=question(k);if(new Set(q.opts).size!==3||!q.opts.includes(q.c)||!q.hint||!q.detail)throw Error(k+q.t)}return k+' 300 checks PASS'}""",k))
  page.evaluate("s.hmEconomy={jewels:0,xp:0};start('read43')")
  page.locator('button[onclick="hint()"]').click()
  page.locator('button[onclick="hint()"]').click()
  assert page.locator('#feedback').inner_text()==page.evaluate('session.q.detail')
  assert page.locator('.learningQuestion292 ruby').count()==0
  for i in range(5):
   idx=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator('#choice'+str(idx)).click();page.locator('#next button').click()
  assert page.evaluate('hmWallet295().jewels')==70
  assert not errors,errors
  print('reading hints, no question ruby, five correct, 70 jewels PASS')
 b.close()
