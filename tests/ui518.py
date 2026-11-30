from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block')
  page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate('hmMityLife()')
  assert page.locator('.care512 .mity287Cards button').count()==4
  assert page.locator('button[onclick="mityLegacy512()"]').count()==0
  assert page.locator('.mityGrowth333,.mity287Progress,.mityPlay334').count()==0
  for k in ('feed','wash','play','sleep'):
   page.locator(f'button[onclick="careAct512(\'{k}\')"]').click()
  assert page.evaluate('careRead512(s.care512).total')==4
  assert page.evaluate('careLevel518()')==3
  page.locator('button[onclick="careTalk518()"]').click()
  assert page.evaluate('hmState().mityLife.last')=='talk'
  page.locator('button[onclick="hmMityAlbum()"]').click()
  assert page.locator('.mity287Album article').count()>=1
  page.locator('button[onclick="hmMityLife()"]').first.click()
  page.evaluate('s.hmMityTreat330=25;hmMityLife()')
  assert page.evaluate('careLevel518()')==6
  assert page.locator('.care512 h3').inner_text()=='おせわ レベル 6'
  page.evaluate("s.hmCatalog349={owned:['petbed','pettoy'],active:{}};delete s.careNeed513;hmMityLife()")
  assert page.locator('button[onclick="careAct512(\'play\')"]').inner_text().find('おもちゃ')>=0
  page.evaluate("window.wallet518=hmWallet295().jewels;pet351Start('pettoy')")
  assert page.evaluate('careRead512(s.care512).counts.play')==2
  assert page.evaluate('hmWallet295().jewels===window.wallet518')
  assert page.locator('.care512').count()==1
  print(width,'care, no legacy menu, album, old level preserved passed',flush=True);page.close()
 b.close()
