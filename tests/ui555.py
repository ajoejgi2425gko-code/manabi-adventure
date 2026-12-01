from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block')
  import re,base64
  html=(root/'index.html').read_text()
  html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\/script')+'</script>',html)
  html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
  page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate('hmPractice295()')
  page.locator('#studyGrade555').select_option('2')
  page.locator('#studyBook555').select_option('東京書籍')
  assert 'グラフ' in page.locator('#studyUnit555').text_content()
  page.locator('#studyGrade555').select_option('1')
  page.locator('#studySubject555').select_option('language')
  assert '漢字の書き順' in page.locator('#studyUnit555').text_content()
  page.locator('#studyUnit555').select_option('activity:strokeOpen113')
  page.get_by_role('button',name='べんきょうを はじめる').click()
  assert '書き順' in page.locator('h2').first.inner_text()
  page.evaluate('bookMenu78()')
  page.locator('#studySubject555').select_option('math')
  page.locator('#studyUnit555').select_option('add')
  page.get_by_role('button',name='べんきょうを はじめる').click()
  assert page.evaluate('session.k==="add" && session.free507===true')
  print(width,'textbook, language, stroke, arithmetic launch OK',flush=True)
  page.close()
 b.close()
