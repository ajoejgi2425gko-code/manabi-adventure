from playwright.sync_api import sync_playwright
from pathlib import Path
import re
p=Path(__file__).resolve().parents[1]
html=(p/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (p/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (p/m[1]).read_text()+'</style>',html)
shim='<script>const mem751={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem751[k]??null,setItem:(k,v)=>mem751[k]=String(v),removeItem:k=>delete mem751[k]}});</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 errors=[]
 for width,height in [(844,390),(667,375),(1366,768)]:
  page=b.new_page(viewport={'width':width,'height':height},service_workers='block');page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content('<base href="https://hm751.test/">'+shim+html,wait_until='domcontentloaded');page.wait_for_timeout(100)
  page.evaluate('''()=>{let n=hmState();n.completed=['c1e1','c1e2','c1e3'];hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};hmFriendClub()}''')
  page.locator('[data-friend734=aqua]').click()
  page.locator('button[onclick="hmGiftMenu(\'aqua\')"]').click()
  page.get_by_role('button',name='プレゼントを さがす',exact=True).click()
  assert page.locator('.hmWorldMap,.hmRoutine').count()==0
  page.locator('button').filter(has_text='お庭').click(timeout=3000)
  before=page.evaluate('hmState().kingdom.items.shell')
  page.locator('button').filter(has_text='池').click(timeout=3000)
  assert page.evaluate('hmState().kingdom.items.shell')==before+1
  page.get_by_role('button',name='プレゼントへ',exact=True).click()
  page.locator('button[onclick="hmKingdomAction(\'gift\',\'aqua\',\'shell\')"]').click()
  assert page.evaluate('hmState().kingdom.items.shell')==before
  assert page.evaluate('hmState().life.bonds.aqua')>=3
  page.evaluate('hmWorldMap()');assert page.locator('.sceneHome714').count()==1
  page.evaluate('''()=>{const own=roomPositions499();roomCommit499([{id:'rug565',x:50,y:80,scale:1}]);friendRoomSave551('aqua',[{id:'chandelier565',x:50,y:15,scale:1},{id:'not-owned',x:50,y:50}]);}''')
  assert page.evaluate("roomPositions499().length===1 && roomPositions499()[0].id==='rug565' && friendRoomRead551('aqua').length===1 && friendRoomRead551('aqua')[0].id==='chandelier565'")
  page.evaluate("friendRoom551('aqua')")
  assert page.locator('.friendTray748').count()==1
  page.evaluate("friendRoomSave551('aqua',[{id:'rug565',x:50,y:80,scale:1}]);friendRoom551('aqua')")
  page.evaluate("friendUndo552('aqua')")
  assert page.evaluate("friendRoomRead551('aqua')[0].id==='chandelier565' && roomPositions499()[0].id==='rug565'")
  # Direct user pointer actions in both editors.
  page.evaluate("friendRoom551('aqua','chandelier565')")
  stage=page.locator('.friendRoom551')
  piece=stage.locator('[data-fpiece=chandelier565]')
  bb=piece.bounding_box(); before=page.evaluate("friendRoomRead551('aqua')[0].x")
  page.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2)
  page.mouse.down();page.mouse.move(bb['x']+bb['width']/2+35,bb['y']+bb['height']/2,steps=5);page.mouse.up()
  assert page.evaluate("friendRoomRead551('aqua')[0].x")>before
  page.evaluate("roomEdit348()")
  stage=page.locator('.room499 .roomFree499')
  piece=stage.locator('[data-piece="0"]')
  bb=piece.bounding_box(); before=page.evaluate("roomPositions499()[0].x")
  page.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2)
  page.mouse.down();page.mouse.move(bb['x']+bb['width']/2+30,bb['y']+bb['height']/2,steps=5);page.mouse.up()
  assert page.evaluate("roomPositions499()[0].x")>before
  page.evaluate("""()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);hmSave(n);const c=HMCatalog349.read(s.hmCatalog349);c.owned=[...new Set([...c.owned,'rose','sky','wallpattern1','floorpattern1'])];s.hmCatalog349=c;save();roomEdit348()}""")
  page.locator('[data-category720=wall]').click();page.locator('[data-finish720=rose]').click()
  assert page.evaluate("roomAdapter753().read().finish.wall==='rose'")
  page.locator('[data-category720=floor]').click();page.locator('[data-finish720=sky]').click()
  assert page.evaluate("roomAdapter753().read().finish.floor==='sky'")
  page.locator('#roomUndo499').click();assert page.evaluate("!roomAdapter753().read().finish.floor&&roomAdapter753().read().finish.wall==='rose'")
  page.locator('#roomUndo499').click();assert page.evaluate("!roomAdapter753().read().finish.wall")
  for f in ['aqua','flare','flora','luna','stella']:
   page.evaluate("f=>friendRoom551(f)",f)
   assert page.locator('[data-room753='+f+']').count()==1
   page.locator('.friendTabs741 button').filter(has_text='かべ').click()
   page.locator('select[aria-label="かべ"]').select_option('wallpattern1')
   assert page.evaluate("f=>roomAdapter753(f).read().finish.wall==='wallpattern1'",f)
   assert page.locator('[data-wide-wall725=wallpattern1]').count()==1
   page.locator('.friendTabs741 button').filter(has_text='ゆか').click()
   page.locator('select[aria-label="ゆか"]').select_option('floorpattern1')
   assert page.evaluate("f=>roomAdapter753(f).read().finish.floor==='floorpattern1'",f)
   page.locator('button[onclick^="friendUndo552("]').click()
   assert page.evaluate("f=>!roomAdapter753(f).read().finish.floor&&roomAdapter753(f).read().finish.wall==='wallpattern1'",f)
   page.locator('button[onclick^="friendUndo552("]').click()
   assert page.evaluate("f=>!roomAdapter753(f).read().finish.wall",f)
  page.evaluate('home()');assert page.locator('.homeNav728 [data-home728]').count()==5
  assert page.locator('button[onclick^="hmWorldMap("],button[onclick^="hmLifeHub("],button[onclick^="hmJournal299("]').count()==0
  print('PASS',width,height,'gift, drag, shared room stage, six rooms wall/floor/undo, home five entrances',flush=True)
  page.close()
 print('errors',errors);assert not errors;b.close()
