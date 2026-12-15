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
 for w,h in [(390,844),(320,568),(844,390),(1298,519)]:
  c=b.new_context(viewport={'width':w,'height':h},service_workers='block');page=c.new_page();page.set_default_timeout(6000);errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  def route(r):
   from urllib.parse import urlsplit,unquote
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path in ['', 'index.html']:r.fulfill(body=html,content_type='text/html; charset=utf-8')
   elif (D/path).is_file():r.fulfill(path=str(D/path),content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')
   else:r.abort()
  page.route('https://hm-test.invalid/**',route);page.set_content(html,wait_until='domcontentloaded',timeout=30000);page.evaluate('roomEdit348()')
  page.locator('[data-id="rug565"]').click();page.locator('.place721').click();item=lambda:page.evaluate('roomAdapter753().read().positions.find(x=>x.id==="rug565")')
  initial=item();a=page.locator('.roomActions755');a.evaluate('e=>e.scrollTop=e.scrollHeight');before=a.evaluate('e=>e.scrollTop')
  # Click may adjust the scroll to reveal the button; compare from pointer down to redraw.
  bigButton=page.get_by_text('＋ おおきく',exact=True);bigButton.scroll_into_view_if_needed();before=a.evaluate('e=>e.scrollTop');bigButton.click();big=item();after=a.evaluate('e=>e.scrollTop');assert big['scale']>initial['scale'];assert abs(after-before)<=1,(w,h,before,after)
  page.get_by_text('− ちいさく',exact=True).click();small=item();assert small['scale']<big['scale']
  page.locator('[data-room-nudge891="right"]').click();moved=item();assert moved['x']>small['x'];page.locator('[data-room-undo892]').click();assert item()==small
  heights=a.evaluate('e=>Array.from(e.querySelectorAll(":scope > button, [data-room-nudge891]" )).filter(b=>b.getBoundingClientRect().height>0).map(b=>[b.textContent,b.getBoundingClientRect().height])');assert all(v>=44 for _,v in heights),(w,h,heights)
  page.get_by_text('できた！',exact=True).click();page.evaluate('roomEdit348()');assert item()==small
  assert page.evaluate('()=>!!localStorage.getItem(profileKey)')
  snapshot=page.evaluate('Array.from(testStore.entries())');page.close();page=c.new_page();page.on('pageerror',lambda e:errs.append(str(e)));page.route('https://hm-test.invalid/**',route);page.set_default_timeout(6000);restored=basehtml.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim.replace('new Map();for','new Map('+json.dumps(snapshot,ensure_ascii=True)+');for',1),1);page.set_content(restored,wait_until='domcontentloaded',timeout=30000);page.evaluate('roomEdit348()');assert item()==small,(w,h,item(),small)
  assert not errs,errs
  results.append(dict(viewport=[w,h],scroll_before=before,scroll_after=after,buttons=heights,scale_initial=initial['scale'],scale_big=big['scale'],scale_small=small['scale'],nudge_undo='pass',same_session='pass',new_document_restored_snapshot='pass',page_errors=errs));print('PASS',w,h,results[-1],flush=True);c.close()
 b.close()
out.write_text(json.dumps(results,ensure_ascii=False,indent=2))
