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
  page.evaluate('s.hmCampaign={completed:HMCore.episodes.map(e=>e.id)};s.hmCatalog349={owned:["bedrose","rose","sky"],active:{}};s.roomFree499=[{id:"bedrose",x:25,y:78,scale:1}];s.roomFurniture501=true;hmFriendClub()')
  page.evaluate('HMRewards310.owned=()=>["pond","star"]')
  before=page.evaluate('JSON.stringify(s.roomFree499)')
  for f in ('aqua','flare','flora','luna','stella'):
   page.locator(f'button[onclick="friendRoom551(\'{f}\')"]').click()
   page.evaluate(f'friendDress552("{f}",1)')
   page.evaluate(f'friendJewelToggle553("{f}","pond")')
   assert page.evaluate(f'friendJewels553("{f}").pond[2]')==1
   page.evaluate(f'friendJewelSize553("{f}","pond",.25)')
   assert page.evaluate(f'friendJewels553("{f}").pond[2]')==1.25
   page.locator('[data-friend-jewel="pond"]').press('ArrowRight')
   assert page.evaluate(f'friendJewels553("{f}").pond[0]')==52
   assert page.evaluate(f'friendLook552("{f}")===friendLooks552["{f}"][1]')
   page.evaluate(f'friendRoom551("{f}")')
   page.get_by_label('かべ',exact=True).select_option('rose')
   page.get_by_label('ゆか',exact=True).select_option('sky')
   assert page.evaluate('document.querySelector(".friendRoom551").style.getPropertyValue("--wall544")')=='#f7c8db'
   page.locator('[data-fpick="bedrose"]').click()
   stage=page.locator('.friendRoom551'); r=stage.bounding_box(); stage.click(position={'x':r['width']*.4,'y':r['height']*.8})
   assert page.locator('[data-fpiece="bedrose"]').count()==1
   page.locator('#friendBig551').click()
   assert page.evaluate(f'friendRoomRead551("{f}")[0].scale')==1.25
   page.evaluate(f'friendUndo552("{f}")')
   assert page.evaluate(f'friendRoomRead551("{f}")[0].scale')==1
   page.get_by_role('button',name='できた！').click()
  assert page.evaluate('JSON.stringify(s.roomFree499)')==before
  page.evaluate('friendRoom551("aqua","bedrose")');page.locator('#friendRemove551').click()
  assert page.evaluate('friendRoomRead551("aqua").length')==0
  assert page.evaluate('friendRoomRead551("flare").length')==1
  print(width,'five wardrobes, finishes, undo, layouts, Ribbon unchanged',flush=True)
  page.close()
 b.close()
