from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for g,k in [('2','kanji47_2'),('3','reverse48_3'),('4','area45'),('5','avg45'),('6','ratio45')]:
  w=390
  page=b.new_page(viewport={'width':w,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate("s.hmGoal349='bedrose';hmPractice295()");page.locator('select[aria-label="れんしゅうの 学年"]').select_option(g)
  assert page.locator('.school394 button').count()>=4
  assert page.locator('.schoolCorner416').count()==2
  assert page.locator('.schoolCorner416[data-subject=language] button').count()>=2
  page.locator(f'button[onclick="school415Start(\'{k}\')"]').click()
  before=page.evaluate('hmWallet295().jewels')
  assert page.evaluate("session.growth417") is not None
  for i in range(5):
   assert page.locator(".school400 .on400").count()==i
   idx=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator('#choice'+str(idx)).click();assert page.locator(".school400 .on400").count()==i+1;page.locator('#next button').click()
  assert page.evaluate('hmWallet295().jewels')-before==70
  assert page.locator(".growth417").first.inner_text().find("＋50 EXP")>=0
  assert page.locator(".friend421").count()==1
  assert "ミティ" in page.locator(".friend421").inner_text()
  assert page.evaluate("s.hmStudy422")==1
  assert page.evaluate("s.hmStudyMemory423.length")==1
  assert page.evaluate("s.hmStudyMemory423[0].message") == page.locator(".friend421 p").inner_text()
  page.evaluate("hmDiary()")
  assert "おもいで" in page.locator(".friend421").inner_text()
  assert page.locator(".memory424 img").count()==1
  assert page.locator(".memory424 p").inner_text()==page.evaluate("s.hmStudyMemory423[0].message")
  print(g,k,"message memory PASS")
  page.evaluate("hmMityLife()")
  assert page.locator(".studyMemory422").count()==1
  page.evaluate("hmPractice295()")
  assert page.evaluate("s.hmStudy422")==1
  assert not errors,errors
  page.close()
  continue
  assert page.locator('button[onclick="roomStyle349(\'bedrose\')"]').count()>0;page.locator('button[onclick="hmPractice295()"]').first.click()
  assert page.locator('.school394 button').count()>=4
  assert page.locator('.schoolCorner416').count()==2
  assert page.locator('.schoolCorner416[data-subject=language] button').count()>=2
  assert not errors,errors
  print(g,k,'goal practice, reward and return PASS')
 b.close()
