from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
shim='<script>const mem756={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem756[k]??null,setItem:(k,v)=>mem756[k]=String(v),removeItem:k=>delete mem756[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);errs=[]
 for width,height in [(844,390),(667,375),(1366,768)]:
  p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(4000);p.on('pageerror',lambda e:errs.append(str(e)));p.set_content('<base href="https://hm756.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.keepsakes=['aqua','flare'];n.displayKeepsakes=['aqua','flare'];hmSave(n);s.events740={arrival:true,school:true,shop:true};s.roomMity735=true;s.roomFriend736='aqua';save();hmPersonalRoom()}")
  assert p.locator('.intro740').count()==1
  for i in range(2):p.get_by_role('button',name='つぎへ',exact=True).click()
  p.get_by_role('button',name='おしまい',exact=True).click();assert p.locator('[data-room-visit756=ribbon]').count()==1
  assert p.evaluate('s.events740.room')
  p.evaluate("()=>{let i=0;for(const f of HMRoom755.ids){const a=roomAdapter753(f);HMRoom753.change(a,v=>({...v,positions:[{id:'rug565',x:25+8*i++,y:78,scale:1}]}));}hmPersonalRoom()}")
  before=p.evaluate('Object.fromEntries(HMRoom755.ids.map(f=>[f,roomAdapter753(f).read()]))')
  for f in ['ribbon','aqua','flare','flora','luna','stella']:
   if f!='ribbon':
    p.evaluate('hmFriendClub()');p.locator('[data-friend734='+f+']').click();p.locator('.friendDetail734').get_by_role('button',name='おへや',exact=True).click()
   normal=p.locator('[data-room-visit756='+f+']');assert normal.count()==1,(f,p.locator('#app').inner_text()[:500]);assert normal.locator('.roomTop755,.roomBody755,.roomSurface755').count()==3
   assert normal.locator('[data-room-resident755='+f+'][data-role755=resident]').count()==1
   assert normal.locator('.roomControls755,button.roomPiece499').count()==0
   assert normal.locator('.roomPiece499').count()==1
   assert normal.locator('.roomFree499').bounding_box()['height']>200
   bb=normal.locator('.roomPiece499').bounding_box();p.mouse.click(bb['x']+bb['width']/2,bb['y']+bb['height']/2)
   assert p.evaluate('f=>roomAdapter753(f).read()',f)==before[f]
   normal.get_by_role('button',name='もようがえ',exact=True).click();editor=p.locator('[data-room-editor755='+f+']');assert editor.count()==1
   editor.get_by_role('button',name='できた！',exact=True).click();assert normal.count()==1
   normal.get_by_role('button',name='‹ もどる',exact=True).click();assert normal.count()==0
  assert p.evaluate('Object.fromEntries(HMRoom755.ids.map(f=>[f,roomAdapter753(f).read()]))')==before
  p.evaluate('hmPersonalRoom()');normal=p.locator('[data-room-visit756=ribbon]');assert normal.locator('[data-role755=guest][data-room-resident755=aqua],.mityGuest734').count()==2
  normal.get_by_role('button',name='おともだちを よぶ',exact=True).click();normal.get_by_role('button',name='ミティを おくる',exact=True).click();assert normal.locator('.mityGuest734').count()==0
  normal.get_by_role('button',name='ミティを よぶ',exact=True).click();assert normal.locator('.mityGuest734').count()==1
  normal.get_by_role('button',name='アクアを おくる',exact=True).click();assert normal.locator('[data-role755=guest]').count()==0
  normal.get_by_role('button',name='フレアを よぶ',exact=True).click();assert p.evaluate("s.roomFriend736==='flare'&&hmState().roomGuests.includes('flare')")
  p.evaluate('hmPersonalRoom()');assert normal.locator('[data-role755=guest][data-room-resident755=flare]').count()==1
  # Actual reachable primary screens: absence of retired navigation, no legacy room switching.
  for entry in ['home()','hmRoomMenu301()','hmFriendClub()','hmShop()','gradeMenu45()','hmChapters()','hmPersonalRoom()','hmDiary()','hmMityLife()','playRoom()']:
   p.evaluate(entry);p.wait_for_timeout(30)
   assert p.locator('.nav299,.nav301,.hmNav,button[onclick^="hmWorldMap("],button[onclick^="hmJournal299("],button[onclick^="hmPlay301("],button[onclick^="hmRoutineWait("]').count()==0,entry
  print('PASS',width,height,'first visit / six normal rooms via actual club / edit-return / no movement / independent rooms / guest invite and dismiss / 10 screen navigation audit',flush=True);p.close()
 print('JS errors',errs);assert not errs;b.close()
