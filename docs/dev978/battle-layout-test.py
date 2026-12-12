from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json,base64,mimetypes
D=Path(sys.argv[1]);out=Path(sys.argv[2]);out.mkdir(exist_ok=True,parents=True)
html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>''';html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
errors=[];samples=[]
def data(f):return 'data:'+str(mimetypes.guess_type(f)[0] or 'application/octet-stream')+';base64,'+base64.b64encode(f.read_bytes()).decode()
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':844,'height':390});p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate('()=>{s.events740={arrival:true,shop:true,school:true,room:true};s.storyAutoVoice611=false;const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);s.hmCampaign=n;s.grade="2";save()}')
 for id,friend in [('pond','aqua'),('lantern','flare'),('tree','flora'),('dream','luna'),('star','stella')]:
  p.evaluate('([id,f])=>{hmAdventureRun=null;delete s.hmAdventure685;hmAdventureStart(id);hmAdventureTransform();hmAdventureChoose(f);if(hmAdventureRun)hmAdventureRun.clue398=true;hmAdventureRender()}',[id,friend])
  for w,h in [(844,390),(390,844),(1280,720)]:
   p.set_viewport_size({'width':w,'height':h});p.evaluate('()=>hmAdventureRender()');p.wait_for_timeout(50)
   rect=p.evaluate('''()=>{const b=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]};return {document:[document.documentElement.scrollWidth,document.documentElement.scrollHeight],keypad:[...app.querySelectorAll('.battle338 .keys296 button')].map(b),help:b(app.querySelector('.battleHelp978 button')),reward:b(app.querySelector('.rewardVisible978')),panel:b(app.querySelector('.battle338')),hidden:app.querySelector('.battle338').hidden}}''')
   assert not rect['hidden'] and len(rect['keypad'])==13 and all(r[2]>0 and r[3]>=44 for r in rect['keypad']),rect
   samples.append({'id':id,'w':w,'h':h,**rect});print(id,w,rect['document'],rect['keypad'][-1],flush=True)
   if id=='pond':
    paths=p.evaluate('''()=>[...new Set([...app.querySelectorAll('img')].map(e=>e.getAttribute('src')).concat([...app.querySelectorAll('[style*="url("]')].map(e=>e.style.backgroundImage.match(/assets\\/[^"')]+/)?.[0])).filter(x=>x?.startsWith('assets/')))]''')
    for path in paths:
     if (D/path).exists():p.evaluate('([path,uri])=>{for(const e of app.querySelectorAll("img"))if(e.getAttribute("src")===path)e.src=uri;for(const e of app.querySelectorAll("[style*=url]"))if(e.style.backgroundImage.includes(path))e.style.backgroundImage=`url(${uri})`}',[path,data(D/path)])
    p.screenshot(path=str(out/f'pond-{w}.jpg'),type='jpeg',quality=72,timeout=10000)
 c.close()
(out/'battle-layout.json').write_text(json.dumps({'samples':samples,'errors':errors},ensure_ascii=False,indent=2));assert not errors
