from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json,base64,mimetypes
D=Path(sys.argv[1]);phase=sys.argv[2];out=Path(sys.argv[3]);out.mkdir(exist_ok=True,parents=True)
html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}window.testURIs={};const sd=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');Object.defineProperty(HTMLImageElement.prototype,'src',{get:sd.get,set(v){if(testURIs[v]){this.dataset.testOriginal=v;sd.set.call(this,testURIs[v])}else sd.set.call(this,v)}});</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
errors=[]; result=[]
def data(f):return 'data:'+str(mimetypes.guess_type(f)[0] or 'application/octet-stream')+';base64,'+base64.b64encode(f.read_bytes()).decode()
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':844,'height':390});p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate('()=>{s.events740={arrival:true,shop:true,school:true,room:true};s.storyAutoVoice611=false;const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);s.hmCampaign=n;}')
 samples=p.evaluate('''()=>Array.from({length:7},(_,i)=>{const es=HMCore.episodes.filter(e=>e.id.startsWith('c'+(i+1)+'e')),all=es.flatMap(e=>e.lines.map((l,j)=>({id:e.id,line:j,text:l[1],cg:storyCG775(e,j)})));return [all.filter(x=>x.cg)[0],all.reduce((a,b)=>a.text.length>b.text.length?a:b)]}).flat().filter(Boolean)''')
 print('samples',[(x['id'],x['line'],x['cg'],len(x['text'])) for x in samples],flush=True)
 for sample in samples:
  if sample['cg']:p.evaluate('([k,v])=>testURIs[k]=v',['assets/'+sample['cg'],data(D/'assets'/sample['cg'])])
  for w,h in [(844,390),(390,844)]:
   p.set_viewport_size({'width':w,'height':h});p.evaluate('x=>{hmStart(x.id);hmRun.line=x.line;hmRender()}',sample)
   if sample['cg'] and sample['cg']!='cg-eclipse.webp':p.wait_for_function('()=>!!document.querySelector(".story285Frame img[data-test-original]")',timeout=3000)
   p.wait_for_timeout(40)
   v=p.evaluate('''()=>{const r=e=>{if(!e)return null;const b=e.getBoundingClientRect();return {x:b.x,y:b.y,w:b.width,h:b.height,scroll:e.scrollHeight,client:e.clientHeight}};const dlg=app.querySelector('.hmDialog'),frame=app.querySelector('.story285Frame');return {doc:[document.documentElement.scrollWidth,document.documentElement.scrollHeight],dialog:r(dlg),text:r(dlg?.querySelector('p')),name:r(dlg?.querySelector('.story285Name')),controls:[...dlg.querySelectorAll('.story285Controls button')].map(r),image:r(frame.querySelector('.hmScene img,.hmCG259 img')),cg:frame.querySelector('img[data-test-original]')?.dataset.testOriginal||null}}''');result.append({**sample,'w':w,'h':h,**v});print(sample['id'],sample['line'],w,'doc',v['doc'],'dialog',v['dialog'],'name',v['name'],'buttons',v['controls'][-1],flush=True)
   if sample["cg"] and w==390:p.screenshot(path=str(out/f'{phase}-{sample["id"]}-{sample["line"]}.jpg'),type='jpeg',quality=70,timeout=10000)
 c.close()
(out/f'{phase}-survey.json').write_text(json.dumps({'samples':result,'errors':errors},ensure_ascii=False,indent=2))
