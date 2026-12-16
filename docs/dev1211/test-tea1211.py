from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,mimetypes
D=Path('/tmp/hm');html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for w,h in [(844,390),(390,844)]:
  c=b.new_context(viewport={'width':w,'height':h},service_workers='block');p=c.new_page();p.set_default_timeout(5000);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  def route(r):
   from urllib.parse import urlsplit,unquote
   rel=unquote(urlsplit(r.request.url).path).lstrip('/');path=D/rel
   if rel.startswith('assets/') and path.is_file():r.fulfill(path=str(path),content_type=mimetypes.guess_type(str(path))[0] or 'application/octet-stream')
   else:r.abort()
  p.route('**/*',route);p.set_content(html,wait_until='domcontentloaded',timeout=30000)
  # Directly set representative saved outfit/episode state. Actual answer buttons are clicked below.
  for f,tea in [('luna','art703-3102-06.webp'),('aqua','art703-3099-06.webp'),('flare','art703-3100-06.webp'),('flora','flora663-6.webp'),('stella','stella1011-tea.webp')]:
   for outfit in [tea, 'private']:
    for episode in ([0,1,4] if f=='stella' else [0,1]):
     for choice in [0,1]:
      p.evaluate('''({f,outfit,episode})=>{const idx=outfit==='private'?0:friendLooks552[f].indexOf(outfit);if(idx<0)throw Error('missing outfit');s.friendLooks552={...s.friendLooks552,[f]:idx};friendshipRun510={owner:s,f,i:episode,choice:null};friendshipRender510()}''',{'f':f,'outfit':outfit,'episode':episode})
      img=p.locator('.friendScene716 .hmScene > img').nth(1)
      before=img.get_attribute('src');
      if outfit=='private':assert '/exp1178/' not in before,before
      else:assert before==f'assets/exp1178/{f}-tea-'+('worried' if episode==0 or (f=='stella' and episode==1) else 'wave')+'.webp',(f,episode,before)
      assert img.evaluate('async e=>{await e.decode();return e.naturalWidth>0&&e.naturalHeight>0}'),before
      p.locator(f'button[onclick="friendshipPick510({choice})"]').click()
      cg=p.locator('.friendScene716 .hmCG259 img')
      if cg.count():
       after=cg.first.get_attribute('src');assert after==f'assets/cg-friend-{f}.webp',(f,after);assert cg.first.evaluate('async e=>{await e.decode();return e.naturalWidth>0}')
      else:
       img=p.locator('.friendScene716 .hmScene > img').nth(1);after=img.get_attribute('src');assert img.evaluate('async e=>{await e.decode();return e.naturalWidth>0}')
       if outfit=='private':assert '/exp1178/' not in after,after
       else:assert after==f'assets/exp1178/{f}-tea-joy.webp',(f,episode,after)
      assert p.locator('button[onclick="friendshipFinish510()"]').count()==1
      results.append({'viewport':[w,h],'friend':f,'outfit':outfit,'episode':episode,'choice':choice,'before':before,'after':after})
  # A failed dedicated image must restore original image instead of a broken portrait.
  p.route('**/assets/exp1178/luna-tea-worried.webp',lambda r:r.abort())
  p.evaluate('''()=>{s.friendLooks552={...s.friendLooks552,luna:friendLooks552.luna.indexOf('art703-3102-06.webp')};friendshipRun510={owner:s,f:'luna',i:0,choice:null};friendshipRender510()}''')
  img=p.locator('.friendScene716 .hmScene > img').nth(1);p.wait_for_function("()=>{const e=document.querySelectorAll('.friendScene716 .hmScene > img')[1];return e&&e.getAttribute('src')!=='assets/exp1178/luna-tea-worried.webp'&&e.complete&&e.naturalWidth>0}")
  fallback=img.get_attribute('src');assert '/exp1178/' not in fallback
  results.append({'viewport':[w,h],'luna_fallback':fallback})
  img.evaluate("e=>e.dispatchEvent(new Event('error'))")
  assert img.evaluate("e=>e.style.visibility==='hidden'&&e.getAttribute('aria-hidden')==='true'")
  p.locator('button[onclick="friendshipPick510(0)"]').click()
  assert p.locator('button[onclick="friendshipFinish510()"]').count()==1
  results.append({'viewport':[w,h],'simulated_second_failure_and_continue':'pass'});assert not errs,errs
  print('PASS',w,h,len(results),'fallback',fallback,flush=True);c.close()
 b.close()
Path('/tmp/hm/docs/dev1211/browser-results.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
