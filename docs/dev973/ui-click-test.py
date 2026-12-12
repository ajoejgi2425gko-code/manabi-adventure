from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json,base64,mimetypes
D=Path(sys.argv[1]);phase=sys.argv[2]
html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ["localStorage","sessionStorage"]){const a=k==="localStorage"?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
errors=[]; result={}
def art(p):
 urls=p.evaluate('''()=>[...new Set([...document.querySelectorAll('#app *, #app')].flatMap(e=>[e.tagName==='IMG'?e.getAttribute('src'):'',getComputedStyle(e).backgroundImage]).flatMap(s=>s?[...s.matchAll(/assets\\/[^"') ,]+/g)].map(m=>m[0]):[]))]''')
 images={}
 for u in urls:
  f=D/u
  if f.is_file():images[f.name]='data:'+str(mimetypes.guess_type(f)[0] or 'application/octet-stream')+';base64,'+base64.b64encode(f.read_bytes()).decode()
 p.evaluate('''m=>{const key=s=>s?.split('/').pop();for(const e of document.querySelectorAll('#app *,#app')){if(e.tagName==='IMG'&&m[key(e.getAttribute('src'))])e.src=m[key(e.getAttribute('src'))];const bg=getComputedStyle(e).backgroundImage;if(bg.includes('assets/'))e.style.setProperty('background-image',bg.replace(/url\\(["']?([^"')]+)["']?\\)/g,(a,u)=>m[key(u)]?'url("'+m[key(u)]+'")':a),'important')}}''',images)
 p.wait_for_timeout(350)
checks=[]
def check(label,ok):
 assert ok,label
 checks.append(label);print('PASS',label,flush=True)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':1280,'height':720});p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate("()=>{s.events740={arrival:true,shop:true,school:true,room:true};}")
 for w,h in [(1280,720),(844,390),(390,844)]:
  p.set_viewport_size({'width':w,'height':h});p.evaluate('()=>{hmPersonalRoom();app.querySelector(".roomVisitActions762 button").click()}')
  b=p.locator('.roomItems755 .roomItem755:not(.placed755)').first;label=b.locator('small').inner_text();id=b.get_attribute('data-id');b.click();check(f'{w} 家具の名前を表示',label in p.locator('.roomStatus755').inner_text().replace('\n',' ' ) or p.evaluate('(id)=>app.querySelector(".roomStatus755").textContent.includes(roomCatalog499().find(x=>x.id===id).name)',id));p.locator('.roomPlace926').click();check(f'{w} 家具配置',p.evaluate('(id)=>roomAdapter753("ribbon").read().positions.some(x=>x.id===id)',id));check(f'{w} 配置バッジ',p.locator(f'.roomItem755[data-id="{id}"] .roomPlaced973').count()==1)
  if w==1280:art(p);p.screenshot(path='/tmp/after973-room-placed.png')
  p.locator('[data-room-undo892]').click();check(f'{w} 取り消し',p.evaluate('(id)=>!roomAdapter753("ribbon").read().positions.some(x=>x.id===id)',id))
  p.evaluate('()=>playRoom()');check(f'{w} 着用中の衣装が明示',p.locator('.dressGrid284 button[aria-pressed=true] small').first.inner_text()=='きているよ');check(f'{w} 衣装アクセシブルラベル',p.locator('.dressGrid284 button[aria-pressed=true]').first.get_attribute('aria-label') is not None)
  art(p);b=p.locator('.dressGrid284 button[aria-pressed=false][onclick^="choose240("]').first;before=p.evaluate('()=>outfit240()');b.click();p.wait_for_function('()=>!app.querySelector(".tryWear895")?.disabled',timeout=5000);check(f'{w} 試着で保存しない',p.evaluate('()=>outfit240()')==before);p.locator('.tryActions895 button.secondary').click();check(f'{w} 試着キャンセル',p.locator('.tryFrame895').is_hidden() and p.evaluate('()=>outfit240()')==before)
  p.evaluate('()=>clockStart96()');check(f'{w} 時計横幅',p.evaluate('()=>document.documentElement.scrollWidth')==w);check(f'{w} 針操作44px',p.evaluate('()=>[...app.querySelectorAll(".clockControls96 button,.clockHands762 button")].every(b=>b.getBoundingClientRect().height>=44)'))
  if w>h:check(f'{w} 時計横画面余白なし',p.evaluate('()=>document.documentElement.scrollHeight')==h)
  for i in range(3):p.locator('button[onclick="clockMove96(60)"]').click()
  check(f'{w} 3時へ針を動かす',p.evaluate('()=>clock96.t===180'));p.locator('button[onclick="clockCheck96()"]').click();check(f'{w} 正解',p.evaluate('()=>clock96.ok'));p.locator('button[onclick="clockNext96()"]').click();check(f'{w} 次の問題へ',p.evaluate('()=>clock96.i===1'))
 c.close()
check('例外なし',not errors);Path('/tmp/ui973-click-results.json').write_text(json.dumps({'passed':checks,'errors':errors},ensure_ascii=False,indent=2))
