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
  page.evaluate('s.hmCatalog349={owned:["bedrose"],active:{}};s.roomFree499=[{id:"bedrose",x:25,y:78,scale:1}];s.roomFurniture501=true;s.hmEconomy={...hmWallet295(),jewels:500};save();hmPersonalRoom()')
  page.locator('button[onclick="roomFinish547(\'wall\',false)"]').click()
  page.locator('button[onclick="roomStyle349(\'mint\')"]').click()
  assert page.locator('.finishPreview547 img').count()==1
  assert page.locator('.finishPreview547 img').evaluate('(e,src)=>{e.src=src;return e.decode().then(()=>e.naturalWidth)}', 'data:image/webp;base64,'+base64.b64encode((root/'assets/furniture-bedrose.webp').read_bytes()).decode())>0
  page.get_by_role('button',name='50 ジュエルで かう').click()
  assert page.evaluate('hmWallet295().jewels')==450
  assert page.evaluate('HMCatalog349.read(s.hmCatalog349).active.wall')=='mint'
  page.evaluate('hmPersonalRoom();roomEdit348()')
  page.locator('button[onclick="roomFinish547(\'floor\',true)"]').click()
  page.locator('button[onclick="roomStyle349(\'sky\')"]').click()
  page.get_by_role('button',name='50 ジュエルで かう').click()
  page.get_by_role('button',name='もようがえへ もどる').click()
  assert page.locator('.room499').count()==1
  assert page.locator('.roomFree499').evaluate('e=>e.style.getPropertyValue("--floor544")')=='#a8d7ed'
  page.locator('button[onclick="roomFinish547(\'floor\',true)"]').click()
  page.get_by_role('button',name=re.compile('もとの.*もどす')).click()
  assert page.evaluate('HMCatalog349.read(s.hmCatalog349).active.floor===undefined')
  assert page.locator('.finishPreview547').evaluate('e=>e.style.getPropertyValue("--floor544")')=='transparent'
  assert page.evaluate('HMCatalog349.read(s.hmCatalog349).owned.includes("sky")')
  page.locator('button[onclick="roomStyle349(\'sky\')"]').click()
  page.get_by_role('button',name='これに かえる').click()
  assert page.evaluate('hmWallet295().jewels')==400
  assert page.evaluate('HMCatalog349.read(s.hmCatalog349).active.floor')=='sky'
  page.evaluate('s.hmCampaign={completed:HMCore.episodes.map(e=>e.id)};hmFriendClub()')
  assert page.locator('button[onclick="hmDiary()"]').count()==0
  page.evaluate('friendshipOpen510("aqua")')
  page.locator('button[onclick="friendshipPick510(0)"]').click()
  page.locator('button[onclick="friendshipFinish510()"]').click()
  page.evaluate('hmFriendClub()')
  assert page.locator('button[onclick="hmDiary()"]').count()==1
  page.evaluate('s.friendship510={};const n549=hmState();n549.kingdom.events=["aqua"];hmSave(n549);hmFriendClub()')
  assert page.locator('button[onclick="hmDiary()"]').count()==1
  page.locator('button[onclick="hmDiary()"]').click()
  page.locator('button[onclick="friendshipBook510(\'aqua\')"]').click()
  page.locator('button[onclick="friendOutingView549(\'aqua\')"]').click()
  assert page.locator('.hmCG259 img').count()==1
  img=page.locator('.hmCG259 img')
  assert img.evaluate('(e,src)=>{e.src=src;return e.decode().then(()=>e.naturalWidth)}','data:image/webp;base64,'+base64.b64encode((root/'assets/cg-friend-aqua.webp').read_bytes()).decode())>0
  page.evaluate('const n550=hmState();n550.friendship510={aqua:[0,1]};hmSave(n550);friendshipBook510("aqua")')
  assert page.locator('button[onclick="friendOutingView549(\'aqua\')"]').count()==0
  assert page.locator('button[onclick="friendCGView545(\'aqua\')"]').count()==1
  print(width,'preview image decode, purchase, editor return OK',flush=True)
  page.close()
 b.close()
