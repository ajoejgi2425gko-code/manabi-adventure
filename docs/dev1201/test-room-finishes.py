from playwright.sync_api import sync_playwright
from pathlib import Path
import re,json,sys,mimetypes
D=Path(sys.argv[1]);out=Path(sys.argv[2]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of [\'localStorage\',\'sessionStorage\']){const a=k===\'localStorage\'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'
basehtml=html
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
results=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for w,h in [(390,844),(844,390)]:
  c=b.new_context(viewport={'width':w,'height':h},service_workers='block');page=c.new_page();page.set_default_timeout(6000);errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  def route(r):
   from urllib.parse import urlsplit,unquote
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path in ['', 'index.html']:r.fulfill(body=html,content_type='text/html; charset=utf-8')
   elif (D/path).is_file():r.fulfill(path=str(D/path),content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')
   else:r.abort()
  page.route('https://hm-test.invalid/**',route);page.set_content(html,wait_until='domcontentloaded',timeout=30000);page.evaluate('roomEdit348()')
  page.evaluate("s.hmCatalog349={owned:['rose','cream','wallpattern2','floorpattern3','bedrose','window816-sea','curtainrose'],active:{}};save();roomEdit348()")
  tab=lambda k:page.locator(f'[data-room-category754="{k}"]').click()
  finish=lambda k:page.locator(f'[data-finish720="{k}"]').click()
  state=lambda:page.evaluate('roomAdapter753().read()')
  tab('wall');assert page.locator('[data-finish720=rose] img').get_attribute('src').endswith('flat945-wall-rose.webp');assert page.locator('[data-finish720=original] img').get_attribute('src').endswith('room819-heart-wall.webp');assert page.locator('.roomTheme902 button').evaluate_all('es=>es.every(e=>e.getBoundingClientRect().height>=44)');page.locator('.roomTheme902 button').first.click();assert state()['finish']=={};page.locator('.roomTheme902 button').last.click();assert state()['finish']=={'wall':'rose','floor':'cream'};page.locator('[data-room-undo892]').click();assert state()['finish']=={};finish('rose');assert state()['finish']['wall']=='rose';tab('floor');assert page.locator('[data-finish720=cream] img').get_attribute('src').endswith('flat816-floor-cream.webp');assert page.locator('[data-finish720=original] img').get_attribute('src').endswith('room819-pink-floor.webp');finish('cream');assert state()['finish']=={'wall':'rose','floor':'cream'}
  assert page.locator('.flat816').evaluate("e=>e.style.getPropertyValue('--flatwall816').includes('flat945-wall-rose.webp')&&e.style.getPropertyValue('--flatfloor816').includes('flat816-floor-cream.webp')")
  tab('wall');finish('wallpattern2');assert state()['finish']['wall']=='wallpattern2';page.locator('[data-room-undo892]').click();assert state()['finish']['wall']=='rose'
  tab('floor');finish('floorpattern3');assert state()['finish']['floor']=='floorpattern3';page.locator('[data-room-undo892]').click();assert state()['finish']['floor']=='cream'
  tab('window');page.locator('[data-id="window816-sea"]').click();page.locator('.place721').click();assert any(x['id']=='window816-sea' for x in state()['positions'])
  tab('curtain');page.locator('[data-id="curtainrose"]').click();page.locator('.place721').click()
  def pos(id):return next(x for x in state()['positions'] if x['id']==id)
  def link():assert all(pos('window816-sea')[k]==pos('curtainrose')[k] for k in ['x','y','scale'])
  link();tab('window');page.locator('[data-room-placed1102]').select_option('window816-sea');before=pos('window816-sea');page.locator('[data-room-nudge891="right"]').click();assert pos('window816-sea')['x']>before['x'];link();page.locator('[data-room-undo892]').click();assert pos('window816-sea')==before;link()
  tab('bed');page.locator('[data-id="bedrose"]').click();page.locator('.place721').click();bed=pos('bedrose');print('bed',w,h,bed,flush=True);assert bed['scale']>=1
  # Actual pointer drag on window (not a direct state edit).
  box=page.locator('[data-room-item="window816-sea"]').bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2;page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+20,y,steps=5);page.mouse.up();assert pos('window816-sea')['x']>before['x'],(before,pos('window816-sea'));link()
  # Place an existing bed at a saved x=0; vertical drag should not change that saved coordinate.
  page.evaluate("HMRoom753.change(roomAdapter753(),v=>({...v,positions:v.positions.map(x=>x.id==='bedrose'?{...x,x:0}:x)}));roomEdit348()");page.wait_for_timeout(100);old=pos('bedrose');assert old['x']==0;box=page.locator('[data-room-item=bedrose]').bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2;page.mouse.move(x,y);page.mouse.down();page.mouse.move(x,y-12,steps=5);page.mouse.up();assert pos('bedrose')['x']==0,(old,pos('bedrose'));assert pos('bedrose')['y']!=old['y'],(old,pos('bedrose'))
  expected=state();page.get_by_text('できた！',exact=True).click();page.evaluate('roomEdit348()');assert state()==expected
  snapshot=page.evaluate('Array.from(testStore.entries())');page.close();page=c.new_page();page.on('pageerror',lambda e:errs.append(str(e)));page.route('https://hm-test.invalid/**',route);page.set_default_timeout(6000);restored=basehtml.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim.replace('new Map();for','new Map('+json.dumps(snapshot,ensure_ascii=True)+');for',1),1);page.set_content(restored,wait_until='domcontentloaded',timeout=30000);page.evaluate('roomEdit348()');assert state()==expected,(state(),expected);assert not errs,errs
  results.append(dict(viewport=[w,h],finish='pass',undo='pass',window_curtain='pass',bed=bed,drag='pass',edge_vertical_drag='pass',theme_preview_apply_undo='pass',swatches='pass',new_document_snapshot='pass',errors=errs));print('PASS',w,h,flush=True);c.close()
 b.close()
out.write_text(json.dumps(results,ensure_ascii=False,indent=2))
