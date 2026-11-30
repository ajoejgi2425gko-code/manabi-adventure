from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for g,k in [('2','mul44'),('2','length44'),('3','div45'),('3','frac45'),('4','area45'),('5','avg45'),('5','volume45'),('6','ratio45')]:
  w=320
  page=b.new_page(viewport={'width':w,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate("s.hmGoal349='bedrose';hmPractice295()");page.locator('select[aria-label="れんしゅうの 学年"]').select_option(g)
  assert page.locator('.school394 button').count()>=4
  assert page.locator('.schoolCorner416').count()==2
  assert page.locator('.schoolCorner416[data-subject=language] button').count()>=2
  page.locator(f'button[onclick="school415Start(\'{k}\')"],button[onclick="goal352Start(\'{k}\')"]').first.click()
  assert page.locator(".lesson429").count()==1
  before=page.evaluate('hmWallet295().jewels')
  assert page.evaluate("session.growth417") is not None
  seen=set()
  for i in range(5):
   key=page.evaluate("practiceKey430(session.q)");assert key not in seen;seen.add(key)
   assert page.locator(".school400 .on400").count()==i
   idx=page.evaluate('session.q.opts.indexOf(session.q.c)');
   if i==0:
    page.evaluate("hint()");assert page.locator("#feedback").inner_text()==page.evaluate("session.q.hint")
    page.evaluate("hint()");assert page.locator("#feedback").inner_text()==page.evaluate("session.q.detail")
    page.locator('#choice'+str((idx+1)%3)).click();assert page.locator('#feedback.retry429').count()==1
   page.locator('#choice'+str(idx)).click();assert page.locator(".school400 .on400").count()==i+1;assert page.locator('#feedback.correct429').count()==1;page.locator('#next button').click()
  assert page.evaluate('hmWallet295().jewels')-before==70
  assert page.locator(".growth417").first.inner_text().find("＋50 EXP")>=0
  assert page.locator('button[onclick="roomStyle349(\'bedrose\')"]').count()>0;page.locator('button[onclick="hmPractice295()"]').first.click()
  assert page.locator('.school394 button').count()>=4
  assert page.locator('.schoolCorner416').count()==2
  assert page.locator('.schoolCorner416[data-subject=language] button').count()>=2
  assert not errors,errors
  print(g,k,'goal practice, reward and return PASS')
 b.close()
