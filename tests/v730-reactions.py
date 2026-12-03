from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/v730-logs';out.mkdir(exist_ok=True)
w,h=map(int,sys.argv[1:]); mobile=w<1100
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':w,'height':h},service_workers='block',has_touch=mobile,is_mobile=mobile);errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_default_timeout(15000)
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 if page.locator('.turn724').is_visible():page.locator('[data-skip724]').click()
 page.evaluate('s.storyAutoVoice611=false;s.hmCampaign={completed:HMCore.episodes.map(e=>e.id)};home()')
 for f,key in [('stella','stella-joy'),('luna','luna-shy'),('flora','flora-joy')]:
  page.evaluate(f'teaStart357("{f}");teaServe357("cookie")');
  if f=='flora': page.evaluate('teaServe357("cake")')
  img=page.locator('.teaStage622 > img').nth(1);assert img.get_attribute('src').endswith('art730-'+key+'.webp');img.evaluate('e=>e.decode()');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2');page.screenshot(path=str(out/f'{key}-{w}x{h}.png'),animations='disabled')
  page.evaluate('teaServe357("cake");teaServe357("fruit")');assert 'art730-' not in img.get_attribute('src')
  page.evaluate(f'friendDress552("{f}",2);teaStart357("{f}");teaServe357("cookie");teaServe357("cake")');assert 'art730-' not in img.get_attribute('src');assert 'art729-' not in img.get_attribute('src');page.evaluate(f'friendDress552("{f}",0)')
  # Find a non-CG friendship response, verify that fixed CGs are kept untouched.
  found=False
  for i in range(page.evaluate(f'friendship510["{f}"].length')):
   page.evaluate(f'friendshipRun510={{owner:s,f:"{f}",i:{i},choice:0}};friendshipRender510()');
   if page.locator('.friendScene716 .hmScene > img').count()==2:
    img=page.locator('.friendScene716 .hmScene > img').nth(1);assert img.get_attribute('src').endswith('art730-'+key+'.webp');img.evaluate('e=>e.decode()');found=True
   elif page.locator('.friendScene716 .hmCG259 img').count():assert 'art730-' not in page.locator('.friendScene716 .hmCG259 img').get_attribute('src')
  assert found,f
 assert not errs,errs
 print('PASS 3 new tea reactions, 3 friendship reactions, fixed CG and outfit retention',w,h,flush=True);b.close()
