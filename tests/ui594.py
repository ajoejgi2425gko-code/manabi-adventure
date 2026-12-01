from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block');page.set_default_timeout(5000)
  import re,base64
  def asset(m):
   f=root/m[1];return 'data:image/'+('webp' if f.suffix=='.webp' else 'png')+';base64,'+base64.b64encode(f.read_bytes()).decode() if f.is_file() else m[0]
  html=(root/'index.html').read_text()
  html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\/script')+'</script>',html)
  html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ re.sub(r'\.\./(assets/[\w.-]+)',asset,(root/m[1]).read_text())+'</style>',html)
  page.set_content('<script>let store565={};Object.defineProperty(window,"localStorage",{value:{getItem(k){return store565[k]||null},setItem(k,v){store565[k]=v},removeItem(k){delete store565[k]}}})</script>'+html,wait_until='domcontentloaded')

  page.evaluate('s.hmMityTreat330=4;hmMityLife()')
  for id in ['star','moon']:
   page.evaluate(f'mityGame334("{id}")')
   seq=page.evaluate('mityRun334.seq')
   names=['ほし','ハート','つき']
   for i,k in enumerate(seq):
    assert names[k] in page.locator('.melody335 [role=status]').text_content()
    assert 'outline' in page.locator('.melodyPads335 button').nth(k).get_attribute('style')
    page.locator('.melodyPads335 button').nth((k+1)%3).click()
    assert page.evaluate('mityRun334.i')==i
    page.locator('.melodyPads335 button').nth(k).click()
   assert page.get_by_text('ミティ：すてきな メロディ！').is_visible()
   assert page.locator('img[src="assets/mity-excited.webp"]').count()>0
   page.get_by_role('button',name='ミティの ところへ').click()
  print(width,'both melodies, wrong retry, next hint, success portrait OK',flush=True);page.close()
 b.close()
