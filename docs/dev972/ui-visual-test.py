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
 for w,h in [(1280,720),(844,390),(390,844)]:
  p.set_viewport_size({'width':w,'height':h})
  for name,call in [('shop','hmShop()'),('friends','hmFriendClub()'),('school','gradeMenu45()'),('story','hmChapters()')]:
   p.evaluate('()=>{'+call+'}');p.wait_for_timeout(80)
   info=p.evaluate('''()=>({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,buttons:[...app.querySelectorAll('button')].map(b=>({t:b.textContent.trim(),w:Math.round(b.getBoundingClientRect().width),h:Math.round(b.getBoundingClientRect().height)})).filter(b=>b.w&&b.h).slice(0,25),panel:app.firstElementChild?.className})''');result[f'{name}-{w}']=info
   if w==1280 or (phase=='after' and name in ('shop','friends')):art(p);p.screenshot(path=f'/tmp/{phase}972-{name}-{w}.png',full_page=True,timeout=10000)
   print(name,w,info['width'],info['height'],[b['t'] for b in info['buttons']][:12],flush=True)
 c.close()
result['errors']=errors;Path(f'/tmp/{phase}972-ui.json').write_text(json.dumps(result,ensure_ascii=False,indent=2));print('errors',errors)
