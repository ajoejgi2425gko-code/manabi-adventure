from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/v730-logs';out.mkdir(exist_ok=True)
w,h=map(int,sys.argv[1:]);
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':w,'height':h},service_workers='block',has_touch=True,is_mobile=True);errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_default_timeout(15000)
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 def snap(n):page.screenshot(path=str(out/f'ui729-{n}-{w}x{h}.png'),animations='disabled',timeout=8000)
 def check(sel):
  assert page.locator(sel).count(),sel
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
  assert not errs,errs
 def bounds(sel):return page.locator(sel).evaluate('e=>{let r=e.getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),Math.round(r.left),Math.round(r.right)]}')
 page.evaluate('s.hmCampaign={completed:HMCore.episodes.map(e=>e.id)};home()')
 if page.locator('.turn724').is_visible(): page.locator('[data-skip724]').click()
 for f,mid,end in [('aqua','aqua-shy','aqua-cheer'),('flora','flora-wave','flora-cheer'),('flare',None,'flare-joy')]:
  page.evaluate(f'teaStart357("{f}")');page.evaluate('teaServe357("cookie")')
  if mid: assert page.locator('.teaStage622 > img').nth(1).get_attribute('src').endswith(mid+'.webp');snap(mid)
  page.evaluate('teaServe357("cake");teaServe357("fruit")');assert page.locator('.teaStage622 > img').nth(1).get_attribute('src').endswith(end+'.webp');page.locator('.teaStage622 > img').nth(1).evaluate('e=>e.decode()');snap(end)
 page.evaluate('friendDress552("aqua",2);teaStart357("aqua");teaServe357("cookie")');assert 'art729' not in page.locator('.teaStage622 > img').nth(1).get_attribute('src')
 page.evaluate('dressRoom644(7)');assert page.get_by_text('プレゼントを うけとる',exact=True).count()==1;snap('braid-preview');before=page.evaluate('hmWallet295().jewels');page.evaluate('dressBuy644(7)');assert page.evaluate('s.hmDressActive644===7 && s.hmDressOwned644.includes(7)');assert before==page.evaluate('hmWallet295().jewels');assert page.evaluate('teaRibbon650().includes("ribbon-braid")');snap('braid-room');assert not errs,errs
 print('PASS tea 5 reactions, purchased look preservation, braid free ownership',w,h);b.close()
