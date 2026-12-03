from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64,mimetypes
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
shim='<script>const mem755={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem755[k]??null,setItem:(k,v)=>mem755[k]=String(v),removeItem:k=>delete mem755[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
# The environment denies local/file URL navigation. For visual fixture verification, embed original
# visible asset bytes in the existing rendered elements without changing production sources.
def data(rel):
 p=(root/rel).resolve();assert p.is_relative_to(root) and p.is_file(),rel
 return 'data:'+ (mimetypes.guess_type(str(p))[0] or 'application/octet-stream')+';base64,'+base64.b64encode(p.read_bytes()).decode()
def load_art(page):
 # CSS background and img URLs resolved by the actual room renderer. Only current scene assets.
 img=page.locator('.roomEditor755 img');paths=img.evaluate_all("els=>els.map(e=>new URL(e.src,document.baseURI).pathname.replace(/^\\//,''))")
 assert paths and all(p.startswith('assets/') for p in paths),paths
 for i,path in enumerate(paths):img.nth(i).evaluate('(e,u)=>e.src=u',data(path))
 stage=page.locator('.roomEditor755 .roomFree499');wide=stage.evaluate("e=>e.classList.contains('panoramaStage724')")
 stage.evaluate('(e,u)=>e.style.setProperty("background-image",`url(${u})`,"important")',data('assets/room-wide724.webp' if wide else 'assets/room-free.webp'))
 page.wait_for_function("Array.from(document.querySelectorAll('.roomEditor755 img')).every(i=>i.complete&&i.naturalWidth>0)")
 page.wait_for_timeout(100)
 assert page.locator('.roomFigureArt755').first.evaluate('e=>e.clientWidth>0&&e.clientHeight>0')
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);errs=[]
 for width,height in [(1366,768)]:
  page=b.new_page(viewport={'width':width,'height':height},service_workers='block');page.set_default_timeout(3000);page.on('pageerror',lambda e:errs.append(str(e)))
  page.set_content('<base href="https://hm755.test/">'+shim+html,wait_until='domcontentloaded')
  page.evaluate("""()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.keepsakes=['aqua'];n.displayKeepsakes=['aqua'];hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};let c=HMCatalog349.read(s.hmCatalog349);c.owned=[...new Set([...c.owned,'curtainrose','rose','sky','wallpattern1','floorpattern1'])];s.hmCatalog349=c;s.roomMity735=true;s.roomFriend736='aqua';save()}""")
  for f in ['ribbon','aqua','flare','flora','luna','stella']:
   page.evaluate("f=>{const a=roomAdapter753(f);HMRoom753.change(a,()=>({positions:[],finish:{}}));HMRoom753.clear(a);if(f==='ribbon')roomEdit348();else friendRoom551(f)}",f)
   panel=page.locator('.roomEditor755[data-room-editor755='+f+']');assert panel.count()==1
   assert panel.locator('.roomTop755,.roomBody755,.roomControls755,.roomTabs755,.roomActions755').count()==5
   assert panel.locator('[data-role755=resident][data-room-resident755='+f+']').count()==1
   assert panel.locator('.roomTabs755 button').count()==9
   if f=='ribbon':assert panel.locator('.mityGuest734').count()==1 and panel.locator('[data-role755=guest]').count()==1
   else:assert panel.locator('[data-role755=guest],.mityGuest734').count()==0
   # Actual UI selection -> automatic placement -> resize -> pointer move -> storage -> undo.
   panel.locator('[data-room-category754=furniture]').click()
   panel.locator('[data-id=rug565],[data-fpick=rug565]').click();panel.locator('.place721').click()
   a=lambda:page.evaluate('f=>roomAdapter753(f).read().positions',f)
   assert len(a())==1 and a()[0]['id']=='rug565'
   panel.locator('#roomBig504,#friendBig551').click();assert a()[0]['scale']>1
   panel.locator('#roomSmall504,#friendSmall551').click();assert abs(a()[0]['scale']-1)<.001
   piece=panel.locator('.roomPiece499');bb=piece.bounding_box();stage=panel.locator('.roomFree499');sr=stage.bounding_box();cr=panel.locator('.roomControls755').bounding_box()
   assert sr['width']>140 and sr['height']>140 and (sr['x']+sr['width']<=cr['x']+1 or sr['y']+sr['height']<=cr['y']+1),(f,sr,cr)
   before=a()[0]['x'];dx=20 if before<65 else -20;page.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2);page.mouse.down();page.mouse.move(bb['x']+bb['width']/2+dx,bb['y']+bb['height']/2,steps=4);page.mouse.up();assert abs(a()[0]['x']-before)>1,(f,a(),before)
   panel.locator('#roomRemove499,#friendRemove551').click();assert a()==[]
   panel.get_by_role('button',name='↶ もどす',exact=True).click();assert len(a())==1
   panel.locator('[data-room-category754=curtain]').click();panel.locator('[data-id=curtainrose],[data-fpick=curtainrose]').click();panel.get_by_role('button',name='まどに おく',exact=True).click();assert any(v['id']=='curtainrose' and v['y']<55 for v in a())
   panel.get_by_role('button',name='かぐを まとめる',exact=True).click();assert max(v['scale'] for v in a())<=1
   # View mode cannot edit the room; switching back shows the same controls.
   saved=a();panel.get_by_role('button',name='ひろく みる',exact=True).click();assert panel.locator('.roomControls755').is_hidden();assert panel.locator('.roomPiece499:disabled').count()==len(saved);assert a()==saved
   panel.get_by_role('button',name='かぐを えらぶ',exact=True).click();assert panel.locator('.roomControls755').is_visible();assert a()==saved
   # Same saved curtain position is visually clamped when switching to a square finish.
   page.evaluate("f=>{const a=roomAdapter753(f);HMRoom753.finish(a,'wall','rose');HMRoom753.change(a,v=>({...v,positions:[{id:'curtainrose',x:12,y:26,scale:1.3}]}));if(f==='ribbon')roomEdit348();else friendRoom551(f)}",f)
   curtain=panel.locator('.roomPiece499');stage=panel.locator('.roomFree499');assert not stage.evaluate("e=>e.classList.contains('panoramaStage724')")
   def inside():
    return curtain.evaluate("e=>{const a=e.getBoundingClientRect(),b=e.parentElement.getBoundingClientRect();return a.left>=b.left-1&&a.right<=b.right+1&&a.top>=b.top-1&&a.bottom<=b.bottom+1}")
   assert inside(),f
   saved=page.evaluate('f=>roomAdapter753(f).read()',f)
   assert saved['positions'][0]['x']==12,(f,saved)
   # Lost pointer capture after a real mouse drag: the visual preview must be discarded, not saved.
   curtain.click();curtain=panel.locator('.roomPiece499');bb=curtain.bounding_box();page.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2);page.mouse.down();page.mouse.move(bb['x']+bb['width']/2+35,bb['y']+bb['height']/2,steps=4)
   panel.locator('.roomFree499').evaluate("e=>{if(e.hasPointerCapture(1))e.releasePointerCapture(1);e.dispatchEvent(new PointerEvent('lostpointercapture',{pointerId:1,bubbles:true}))}");page.mouse.up();assert page.evaluate('f=>roomAdapter753(f).read()',f)==saved;assert inside()
   page.evaluate("f=>{HMRoom753.finish(roomAdapter753(f),'wall','wallpattern1');if(f==='ribbon')roomEdit348();else friendRoom551(f)}",f)
   assert panel.locator('.roomFree499').evaluate("e=>e.classList.contains('panoramaStage724')");assert page.evaluate('f=>roomAdapter753(f).read().positions[0].x',f)==12
   print('PASS square curtain bounds, lost capture rollback, return to wide',f,flush=True)
   if width==844 and f in ['ribbon','aqua']:
    load_art(page);page.screenshot(path=f'/tmp/hm755-{f}.png')
   panel.get_by_role('button',name='‹ もどる',exact=True).click();assert page.locator('.roomEditor755').count()==0;print('PASS PC room',f,flush=True)
  # No user-facing old screen generation; old state remains readable and no legacy day action changes it.
  page.evaluate('home()');assert page.locator('.homeNav728 [data-home728]').count()==5
  for fn in ['hmWorldMap()','hmLifeHub()','hmJournal299()','hmCollection()','hmGuestAlbum()','hmPlay301()','hmRoutineWait()']:
   page.evaluate(fn);assert page.locator('.journal299,.hmWorldMap,.nav299,.nav301,.hmShopHero283').count()==0
  page.evaluate('hmPersonalRoom()');assert page.locator('[data-role755=guest]').count()==1 and page.locator('.mityGuest734').count()==1
  page.get_by_role('button',name='おともだちを よぶ',exact=True).click();page.get_by_role('button',name='ミティを おくる',exact=True).click();assert page.locator('.mityGuest734').count()==0 and page.locator('[data-role755=guest]').count()==1
  page.get_by_role('button',name='ミティを よぶ',exact=True).click();assert page.locator('.mityGuest734').count()==1 and page.locator('[data-role755=guest]').count()==1
  print('PASS',width,height,'six shared editors / placement / resize / drag / storage / undo / curtain / compact / view / back / retired UI / guests',flush=True);page.close()
 print('JS errors',errs);assert not errs;b.close()
