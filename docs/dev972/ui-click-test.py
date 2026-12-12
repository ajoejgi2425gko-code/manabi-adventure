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
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':1280,'height':720});p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate("()=>{s.events740={arrival:true,shop:true,school:true,room:true};}")
 results=[]
 def check(name,ok):
  assert ok,name
  results.append(name);print('PASS',name,flush=True)
 for w,h in [(1280,720),(844,390),(390,844)]:
  p.set_viewport_size({'width':w,'height':h})
  p.evaluate('()=>hmFriendClub()');p.wait_for_timeout(80)
  check(f'ミティ画像の幅 {w}',p.evaluate('()=>{const b=app.querySelector("[data-friend734=mity]"),i=b.querySelector("img");return i.getBoundingClientRect().width>=b.getBoundingClientRect().width*.8}'))
  check(f'仲間一覧横幅 {w}',p.evaluate('()=>document.documentElement.scrollWidth<=innerWidth'))
  p.locator('[data-friend734=aqua]').click();check(f'未解放の仲間の案内 {w}',p.locator('.friendDetail734').inner_text().find('ものがたりを すすめると')>=0)
  p.locator('[data-friend734=mity]').click();check(f'ミティに切替 {w}',p.locator('.friendDetail734 h3').inner_text()=='ミティ')
  for i in range(4):
   p.evaluate('()=>hmShop()');p.wait_for_timeout(80);check(f'宝物店カテゴリ{i+1}押下可能 {w}',p.locator('.category783').nth(i).is_enabled());p.locator('.category783').nth(i).click();p.wait_for_timeout(80);check(f'宝物店カテゴリ{i+1}遷移 {w}',p.locator('.category783').count()==0)
  p.evaluate('()=>gradeMenu45()');p.wait_for_timeout(80);check(f'魔法学校横幅 {w}',p.evaluate('()=>document.documentElement.scrollWidth<=innerWidth'));p.locator('.quick776 button').click();p.wait_for_timeout(80);check(f'魔法学校れんしゅう開始 {w}',p.locator('.academy776').count()==0)
 check('画面操作実行例外なし',not errors)
 c.close()
 Path('/tmp/ui972-click-results.json').write_text(json.dumps({'passed':results,'errors':errors},ensure_ascii=False,indent=2))
