from pathlib import Path
from playwright.sync_api import sync_playwright
import threading,http.server,functools,sys
root=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/index.html'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in map(int,sys.argv[1:] or ['320','390','768','1280']):
  ctx=b.new_context(viewport={'width':w,'height':900},service_workers='block');page=ctx.new_page();page.set_default_timeout(12000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));base='http://hm.test/game/';html=(root/'index.html').read_text();page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());
  def boot(data='{}'):
   page.set_content(f'<base href="{base}"><script>window.store={data};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+html,wait_until='load',timeout=60000)
  boot()
  page.evaluate("s.storyAutoVoice611=false;s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});save()")
  page.evaluate('roomWardrobe682()');page.get_by_text('ふくを くみあわせる',exact=True).click();assert page.locator('.coord704').count()==1
  for key in page.evaluate('HMCoord704.keys()'):
   decoded=page.evaluate(f'HMCoord704.decode({key!r})')
   for i,c in enumerate(decoded):
    page.locator(f'[data-part704="{i}"][data-color704="{c}"]').evaluate('(b)=>b.click()')
   assert page.evaluate('roomDraft638')==key
   im=page.locator('.coordPreview638');assert im.get_attribute('src')==page.evaluate('HMCoord704.art(roomDraft638)');im.evaluate('(i)=>i.decode()');assert im.evaluate('(i)=>i.naturalWidth')==1024
   assert page.locator('[data-part704][aria-pressed="true"]').count()==3
  page.locator('[data-part704="2"][data-color704="p"]').click();assert page.locator('.coordPreview638').evaluate('(i)=>i.getBoundingClientRect().bottom>0&&i.getBoundingClientRect().top<innerHeight')
  before=page.evaluate('roomDraft638');page.locator('[data-random704]').click();assert page.evaluate('roomDraft638')!=before
  page.locator('[data-part704="0"][data-color704="l"]').click();page.locator('[data-part704="1"][data-color704="p"]').click();page.locator('[data-part704="2"][data-color704="b"]').click()
  if w==390:page.evaluate('window.scrollTo(0,0)');page.screenshot(path=str(root/'docs/AI美術制作部/dev704組合せ検証/browser390.png'),full_page=True)
  page.locator('button[onclick="roomCoordSave638()"]').click();assert page.evaluate("s.hmRoomCoord638==='shape-lpb'");assert page.locator('.roomPortrait529 img').get_attribute('src')=='assets/room-shape704-lpb.webp';page.evaluate("teaStart357('flora')");assert page.locator('.teaStage622 > img').first.get_attribute('src')=='assets/room-shape704-lpb.webp'
  saved=page.evaluate('JSON.stringify(store)');page.close();page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());boot(saved);page.evaluate('roomCoordOpen638()');assert page.evaluate('roomDraft638')=='shape-lpb';assert page.locator('[data-part704="0"][data-color704="l"]').get_attribute('aria-pressed')=='true';page.locator('[data-old703]').click();page.evaluate("roomCoordPick638(0,'b');roomCoordSave638()");assert page.evaluate("s.hmRoomCoord638==='bpp'");page.evaluate('roomWardrobe682();dressReset644()');assert page.evaluate('!s.hmRoomCoord638')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2');assert not errors,errors
  print(w,'27 combinations, direct entry, preview, random, room/tea, reload, legacy reset;'+' PASS',flush=True);ctx.close()
 b.close();server.shutdown()
