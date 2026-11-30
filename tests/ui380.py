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
  page.evaluate("s.hmCatalog349={owned:['rose','lightheart'],active:{wall:'rose',light:'lightheart'}};teaMenu357()")
  page.locator('button[onclick="teaDress377(\'mity\')"]').click()
  assert page.locator('button[onclick^="teaWear377"]').count()==4
  before=page.evaluate('hmWallet295().jewels')
  page.locator('button[onclick="teaWear377(\'mity\',2)"]').click()
  assert page.evaluate('outfit240()')==2
  page.locator('button[onclick="teaStart357(\'mity\')"]').click()
  assert page.evaluate('teaRun357.friend')=='mity'
  page.locator('button[onclick="teaGame380()"]').click()
  for _ in range(3):
   i=page.evaluate('game380.target');page.locator(f'button[onclick="teaPick380({i})"]').click()
  assert page.evaluate('game380.done && game380.found===3')
  page.locator('button[onclick="teaChat379(0)"]').click()
  assert "おにごっこ" in page.locator('section.journey330:has(button[onclick="teaChat379(0)"])').inner_text()
  page.locator('button[onclick="teaChat379(1)"]').click()
  assert "ベッド" in page.locator('section.journey330:has(button[onclick="teaChat379(1)"])').inner_text()
  assert page.locator('.teaRoom378 span').count()==2
  assert 'ばらの かべ' in page.locator('.teaRoom378').inner_text()
  assert page.locator('.teaRoom378').count()==1
  for food in ['cake','cookie','fruit']:
   page.locator(f'button[onclick="teaServe357(\'{food}\')"]').click()
  assert page.evaluate('teaRun357.finished')
  assert page.locator('.teaRoom378').count()==1
  assert page.evaluate('HMCatalog349.read(s.hmCatalog349).active.light')=='lightheart'
  assert page.evaluate('hmWallet295().jewels')==before
  assert page.evaluate('HMMemory361.read(s.hmTeaMemory361).some(r=>r.outfit===2&&r.friend==="mity")')
  assert not errors,errors
  print('tea outfit selection, guest preservation, free play and memory OK');page.close()
 b.close()
