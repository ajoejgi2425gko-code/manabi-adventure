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
 def click_label(label):
  indices=p.locator("button").evaluate_all("(es,label)=>es.flatMap((e,i)=>{const n=e.cloneNode(true);n.querySelectorAll('rt,rp').forEach(r=>r.remove());return n.textContent.trim()===label?[i]:[]})",label);assert len(indices)==1,(label,indices,p.locator("button").all_text_contents());p.locator("button").nth(indices[0]).click()
 def start(dress,owned=True,partial=False):
  p.evaluate("""({dress,owned,partial})=>{s.hmCampaign=HMCore.read({completed:['c1e3']});s.hmDressActive644=dress;s.hmDressOwned644=owned?[dress]:[];s.hmCloset866={active:partial};s.voiceEnabled1107=false;s.storyAutoVoice611=false;hmGiftMenu('aqua')}""",dict(dress=dress,owned=owned,partial=partial));p.get_by_text('プレゼントを さがす',exact=True).click();place=p.evaluate('Object.keys(HMKingdomData.places)[0]');name=p.evaluate('(id)=>HMKingdomData.places[id].name',place);click_label(name);return p.evaluate('(id)=>HMKingdomData.places[id].spots[0]',place)
 def discover(spot):
  before=p.evaluate('(id)=>hmState().kingdom.items[id]',spot[2]);click_label(spot[1]);assert p.evaluate('(id)=>hmState().kingdom.items[id]',spot[2])==before+1;assert p.locator('h2').evaluate_all("es=>es.some(e=>{const n=e.cloneNode(true);n.querySelectorAll('rt,rp').forEach(r=>r.remove());return n.textContent.includes('宝物を みつけたよ！')})")
 for w,h in [(390,844),(844,390)]:
  p.set_viewport_size(dict(width=w,height=h))
  for d in range(2,7):
   spot=start(d);img=p.locator('.hmScene > img').first;assert img.get_attribute('src')==f'assets/dress644-{d}.webp';assert img.evaluate('async e=>{await e.decode();return e.naturalWidth>0}');assert p.locator('[data-treasure-pose1201]').count()==0
   discover(spot);img=p.locator('[data-treasure-pose1201=surprise]');assert img.count()==1;assert img.get_attribute('src')==f'assets/exp1178/ribbon-d{d}-surprise.webp';assert img.evaluate('async e=>{await e.decode();return e.naturalWidth>0}');assert p.evaluate('s.hmDressActive644')==d
   p.get_by_text('プレゼントへ',exact=True).click();assert p.locator('[data-gift-recipient757=aqua]').count()==1;assert p.locator('[data-treasure-pose1201]').count()==0
   results.append(dict(viewport=[w,h],dress=d,normal='decoded',discovery='decoded',item_increment='pass',return_gift='pass'));print('PASS',w,h,d,flush=True)
 p.set_viewport_size(dict(width=390,height=844))
 for d,owned,partial in [(1,True,False),(2,False,False),(2,True,True)]:
  spot=start(d,owned,partial);discover(spot);assert p.locator('[data-treasure-pose1201]').count()==0;results.append(dict(exclusion=[d,owned,partial]));print('PASS exclusion',d,owned,partial,flush=True)
 p.route('**/assets/exp1178/ribbon-d2-surprise.webp',lambda r:r.abort());spot=start(2);discover(spot);p.wait_for_function("()=>!document.querySelector('[data-treasure-pose1201]')");img=p.locator('.hmScene > img').first;assert img.get_attribute('src')=='assets/dress644-2.webp';assert img.evaluate('async e=>{await e.decode();return e.naturalWidth>0}');results.append(dict(fallback='same dress normal',item_increment='pass'));print('PASS fallback',flush=True)
 assert not errors,errors;c.close();b.close()
out.write_text(json.dumps(results,ensure_ascii=False,indent=2))
