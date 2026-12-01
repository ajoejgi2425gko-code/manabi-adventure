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

  page.evaluate('s.hmCampaign={completed:HMCore.episodes.map(e=>e.id)};s.hmCatalog349={owned:["bedrose","curtainrose"],active:{}};s.roomFree499=[{id:"bedrose",x:25,y:64,scale:1}];s.roomFurniture501=true;roomEdit348()')
  assert page.evaluate('s.roomFree499[0].y===64 && roomPositions499()[0].y===71')
  for id,x,y in [('rug565',.5,.85),('chandelier565',.72,.14)]:
   page.locator(f'[data-id="{id}"]').click();stage=page.locator('.roomFree499');r=stage.bounding_box();stage.click(position={'x':r['width']*x,'y':r['height']*y})
  assert page.evaluate('roomPositions499().length===3')
  page.evaluate('save();s=JSON.parse(localStorage.getItem("manabi-v229"));roomEdit348()');assert page.evaluate('roomPositions499().some(v=>v.id==="rug565") && roomPositions499().some(v=>v.id==="chandelier565")')
  for f in ['aqua','flare','flora','luna','stella']:
   page.evaluate('(f)=>friendRoom551(f)',f)
   for id,x,y in [('rug565',.5,.85),('chandelier565',.72,.14),('bedrose',.22,.72)]:
    page.locator(f'[data-fpick="{id}"]').click();stage=page.locator('.friendRoom551');r=stage.bounding_box();stage.click(position={'x':r['width']*x,'y':r['height']*y})
   assert page.evaluate('(f)=>friendRoomRead551(f).length===3',f)
   for im in page.locator('.friendRoom551 img').all():
    src=im.get_attribute('src');f=root/src
    assert f.is_file(),src
    im.evaluate('(e,v)=>e.src=v','data:image/'+('webp' if f.suffix=='.webp' else 'png')+';base64,'+base64.b64encode(f.read_bytes()).decode())
   page.wait_for_function('Array.from(document.querySelectorAll(".friendRoom551 img")).every(i=>i.complete&&i.naturalWidth>0)')
  if width==390:page.locator('.friendRoom551').screenshot(path=str(root/'docs/dev565-room-screen.png'))
  print(width,'six rooms, embedded local images, mock save restore OK',flush=True);page.close()
 b.close()
