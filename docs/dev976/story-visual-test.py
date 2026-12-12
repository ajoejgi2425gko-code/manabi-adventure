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
 p.evaluate("()=>{s.events740={arrival:true,shop:true,school:true,room:true};s.storyAutoVoice611=false;}")
 for w,h in [(1280,720),(844,390),(390,844)]:
  p.set_viewport_size({'width':w,'height':h})
  p.evaluate('()=>{hmStart("c1e1")}');art(p)
  info=p.evaluate("()=>{const box=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,scroll:e.scrollHeight,client:e.clientHeight}};return {panel:app.firstElementChild.className,doc:[document.documentElement.scrollWidth,document.documentElement.scrollHeight],head:box(app.querySelector('.storyHead707')),dialog:box(app.querySelector('.hmDialog')),name:box(app.querySelector('.story285Name')),buttons:[...app.querySelectorAll('.story285Controls button')].map(b=>({t:b.textContent,...box(b)}))}}");result[str(w)]=info;print(w,info,flush=True);p.screenshot(path=f'/tmp/{phase}976-story-{w}.jpg',type='jpeg',quality=82,full_page=True,timeout=10000)
 c.close()
result['errors']=errors;Path(f'/tmp/{phase}976-ui.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
