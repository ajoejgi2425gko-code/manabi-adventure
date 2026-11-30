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
  for k in ['add43','sub43','carry43','borrow43']:
   print(page.evaluate("""k=>{for(let i=0;i<250;i++){const q=question(k),m=q.t.match(/^(\d+)\s*([＋−])\s*(\d+)/),a=+m[1],b=+m[3],plus=m[2]==='＋';if(q.c!==(plus?a+b:a-b)||new Set(q.opts).size!==3||!q.opts.includes(q.c)|| (plus?a%10+b%10>=10:a%10<b%10)!==['carry43','borrow43'].includes(k))throw Error(k+q.t)}return k+' 250 arithmetic checks PASS'}""",k))
  page.evaluate("s.hmEconomy={jewels:0,xp:0};start('borrow43')")
  page.locator('button[onclick="hint()"]').click()
  assert page.locator('.gems365').count()==1
  assert '一のくらい' in page.locator('#feedback').inner_text()
  page.locator('button[onclick="hint()"]').click()
  assert page.locator('.gems365').count()==1
  assert 'かりて' in page.locator('#feedback').inner_text()
  for i in range(5):
   idx=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator('#choice'+str(idx)).click();page.locator('#next button').click()
  assert page.evaluate('hmWallet295().jewels')==70
  assert not errors,errors
  print('two hints, five correct, 70 jewels PASS')
 b.close()
