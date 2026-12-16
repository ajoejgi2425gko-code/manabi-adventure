from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re,json,mimetypes
D=Path(sys.argv[1]);out=Path(sys.argv[2]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of [\'localStorage\',\'sessionStorage\']){const a=k===\'localStorage\'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'
basehtml=html
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);c=b.new_context(viewport={'width':390,'height':844},service_workers='block');p=c.new_page();p.set_default_timeout(6000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  from urllib.parse import urlsplit,unquote
  path=unquote(urlsplit(r.request.url).path).lstrip('/')
  if path in ['', 'index.html']:r.fulfill(body=html,content_type='text/html; charset=utf-8')
  elif (D/path).is_file():r.fulfill(path=str(D/path),content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')
  else:r.abort()
 p.route('https://hm-test.invalid/**',route);p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 def setup(d,owned=True,partial=False):
  p.evaluate("""({d,owned,partial})=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];n.life.bonds.aqua=5;n.keepsakes=['aqua'];n.displayKeepsakes=['aqua'];hmCommit865(n);s.hmDressActive644=d;s.hmDressOwned644=owned?[d]:[];s.hmCloset866={active:partial};s.events740={...s.events740,room:true};s.voiceEnabled1107=false;hmFriendClub()}""",dict(d=d,owned=owned,partial=partial))
  p.locator('[data-friend734="aqua"]').click();p.get_by_role('button',name='おへやに よぶ',exact=True).click()
 for w,h in [(390,844),(844,390)]:
  p.set_viewport_size(dict(width=w,height=h))
  for d in range(2,7):
   setup(d);img=p.locator('[data-greeting1202=wave]');assert img.count()==1;assert img.get_attribute('src')==f'assets/exp1178/ribbon-d{d}-wave.webp';assert img.evaluate('async e=>{await e.decode();return e.naturalWidth>0}');assert p.evaluate('s.roomFriend736=== "aqua" && hmState().roomGuests.includes("aqua") && s.hmDressActive644')==d;p.get_by_role('button',name='おへやで あそぶ',exact=True).click();assert p.locator('[data-room-resident755="aqua"]').count()==1;assert p.locator('[data-greeting1202]').count()==0;results.append([w,h,d,'pass']);print('PASS',w,h,d,flush=True)
 for d,owned,partial in [(1,True,False),(2,False,False),(2,True,True)]:
  setup(d,owned,partial);assert p.locator('[data-greeting1202]').count()==0;results.append(['excluded',d,owned,partial]);print('PASS exclusion',d,owned,partial,flush=True)
 p.route('**/assets/exp1178/ribbon-d2-wave.webp',lambda r:r.abort());setup(2);p.wait_for_function("()=>!document.querySelector('[data-greeting1202]')");assert p.locator('.outingArt924 img').first.get_attribute('src')=='assets/dress644-2.webp';results.append(['fallback','pass']);assert not errors,errors;c.close();b.close()
out.write_text(json.dumps(results,ensure_ascii=False,indent=2))
