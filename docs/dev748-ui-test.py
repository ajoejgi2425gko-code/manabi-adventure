from playwright.sync_api import sync_playwright
from pathlib import Path
import json
p=Path('/mnt/data/dev748'); errors=[]
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--allow-file-access-from-files'])
 for width,height in [(844,390),(667,375),(1366,768)]:
  page=b.new_page(viewport={'width':width,'height':height}); page.on('pageerror',lambda e:errors.append(str(e)))
  import re,base64
  html=(p/'index.html').read_text()
  html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (p/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
  html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (p/m[1]).read_text()+'</style>',html)
  html='<script>const mem748={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem748[k]??null,setItem:(k,v)=>mem748[k]=String(v),removeItem:k=>delete mem748[k]}});</script>'+html
  page.set_content(html,wait_until='domcontentloaded');page.wait_for_timeout(150)
  print('state',page.evaluate('typeof s'),page.evaluate('typeof friendRoom551'))
  page.evaluate('''()=>{s.hmCampaign=HMCore.read(s.hmCampaign);s.hmCampaign.completed=[...new Set([...s.hmCampaign.completed,'c1e3','c2e2','c3e2','c4e2','c5e2'])]; s.events740={arrival:true,school:true,room:true,shop:true};friendRoom551('aqua')}''')
  page.wait_for_timeout(150)
  assert page.locator('.friendTray748').count()==1
  r=page.locator('.friendRoom551').bounding_box(); c=page.locator('.friendControls740').bounding_box(); print(width,height,'room',r,'tray',c)
  assert r['width']>width*.8 and c['y']>height*.55
  page.locator('.friendTabs741 button').filter(has_text='カーテン').click();page.wait_for_timeout(100)
  page.evaluate('''()=>{let n=HMCatalog349.read(s.hmCatalog349);n.owned=[...new Set([...n.owned,'curtainrose'])];s.hmCatalog349=n;friendRoom551('aqua')}''')
  page.locator('[data-fpick=curtainrose]').click();page.locator('.friendTop740 button').filter(has_text='まどに おく').click();page.wait_for_timeout(150)
  assert page.evaluate("friendRoomRead551('aqua').some(x=>x.id==='curtainrose')")
  page.locator('.friendTop740 button').filter(has_text='ひろく みる').click();assert not page.locator('.friendControls740').is_visible()
  def art():
   urls=page.evaluate("()=>[...document.querySelectorAll('.friendRoom740 img')].map(x=>x.getAttribute('src')).filter(x=>x&&x.startsWith('assets/'))")
   data={u:'data:image/webp;base64,'+base64.b64encode((p/u).read_bytes()).decode() for u in set(urls+['assets/room-wide724.webp']) if (p/u).is_file()}
   page.evaluate("d=>{for(const x of document.querySelectorAll('.friendRoom740 img'))if(d[x.getAttribute('src')])x.src=d[x.getAttribute('src')];for(const x of document.querySelectorAll('.friendTray748 .friendRoom551'))x.style.setProperty('background-image','url('+d['assets/room-wide724.webp']+')','important')}",data)
   page.wait_for_timeout(100)
  art();page.screenshot(path=str(p/'docs'/f'dev748-room-{width}.png'))
  page.locator('.friendTop740 button').filter(has_text='かぐを えらぶ').click();assert page.locator('.friendControls740').is_visible()
  art();page.screenshot(path=str(p/'docs'/f'dev748-tray-{width}.png'))
  page.evaluate("()=>{home();hmDiary()}");page.wait_for_timeout(100)
  page.evaluate("()=>{cgUnlock710('cg-arrival742.webp',s);hmDiary()}");page.wait_for_timeout(100)
  page.locator('.galleryGrid739 button:not(:disabled)').first.click();page.wait_for_timeout(100)
  page.locator('.galleryHead739 button').filter(has_text='×').click();page.wait_for_timeout(100)
  assert page.locator('.galleryHead739 button').filter(has_text='おはなし').count()==1
  page.locator('.galleryHead739 button').filter(has_text='×').click();assert page.locator('.sceneHome714').count()==1
  print('PASS room tray, curtain placement, hide/show, gallery detail close/replay/home',width,height);page.close()
 print('errors',errors);assert not errors
 b.close()
