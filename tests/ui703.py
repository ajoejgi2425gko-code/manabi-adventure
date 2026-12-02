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
  page.evaluate('roomCoordOpen638()');page.get_by_text('ちがう かたちの ふく',exact=True).click();page.locator('[data-shape703=b]').click();page.locator('.coordPreview638').evaluate('(i)=>i.decode()');page.locator('button[onclick="roomCoordSave638()"]').click();assert page.evaluate("s.hmRoomCoord638==='shape-b'");assert page.locator('.roomPortrait529 img').get_attribute('src')=='assets/room-shape703-b.webp';page.evaluate("teaStart357('flora')");assert page.locator('.teaStage622 > img').first.get_attribute('src')=='assets/room-shape703-b.webp'
  page.evaluate('roomCoordOpen638()');assert page.locator('[data-shape703=b]').get_attribute('aria-pressed')=='true';page.locator('[data-old703]').click();page.evaluate("roomCoordPick638(0,'b');roomCoordSave638()");assert page.evaluate("s.hmRoomCoord638==='bpp'");page.evaluate('roomWardrobe682();dressReset644()');assert page.evaluate('!s.hmRoomCoord638')
  for f,items in page.evaluate('friendOutfits703').items():
   for j,item in enumerate(items):
    page.evaluate(f"friendDress552('{f}')");page.locator(f'button[onclick="friendDress552(\'{f}\',{j+2})"]').click();img=page.locator('.friendDress552 img').first;assert img.get_attribute('src')=='assets/'+item[0];img.evaluate('(i)=>i.decode()');page.evaluate(f"friendRoom551('{f}')");assert page.locator('.friendPortrait552 img').first.get_attribute('src')=='assets/'+item[0];page.evaluate(f"teaStart357('{f}')");assert page.locator('.teaStage622 > img').nth(1).get_attribute('src')=='assets/'+item[0]
  page.evaluate("friendDress552('aqua',2)");sel=page.get_by_label('おめかし かざり');sel.select_option('a703-3');page.get_by_text('つける・はずす',exact=True).click();assert page.locator('[data-friend-jewel="a703-3"]').count()==1;page.locator('[data-friend-jewel="a703-3"]').press('ArrowRight');assert page.evaluate("friendJewels553('aqua')['a703-3'][0]===52");page.evaluate("friendRoom551('aqua')");assert page.locator('[data-friend-jewel="a703-3"]').count()==1;saved=page.evaluate('JSON.stringify(store)');page.close();page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());boot(saved);page.evaluate("friendDress552('aqua',2)");assert page.locator('[data-friend-jewel="a703-3"]').count()==1
  if w==390:
   page.screenshot(path=str(root/'docs/AI美術制作部/dev703原画検証/browser390.png'),full_page=True)
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2');assert not errors,errors
  print(w,'shape save/tea/reset; 22 outfits room/tea; accessory drag/room/reload;'+' PASS',flush=True);ctx.close()
 b.close();server.shutdown()
