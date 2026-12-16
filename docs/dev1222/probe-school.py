from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/hm');html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text().replace('../assets/','assets/')+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(window.failSave)throw Error('test storage failure');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>''';html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
def setup(c,size):
 p=c.new_page(viewport={'width':size[0],'height':size[1]},reduced_motion='reduce');p.set_default_timeout(8000);errors=[]
 p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort())
 p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate("()=>{s.voiceEnabled1107=false;s.storyAutoVoice611=false;s.events740={arrival:true,school:true,shop:true,room:true};s.hmEconomy={...hmWallet295(),jewels:500};}");return p,errors
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 p,errors=setup(c,(390,844));games=p.evaluate("()=>[...new Map(['1','2','3','4','5','6'].flatMap(g=>schoolPlay60(g).map(x=>[x[2],[g,x[1],x[2]]]))).values()]")
 for g,title,fn in games:
  try:
   p.evaluate('(g)=>{s.grade=g}',g);p.evaluate('(a)=>schoolLaunch60(...a)',[g,fn]);print(g,fn,title,p.evaluate("()=>[...app.children].map(e=>e.tagName+'.'+e.className+' | '+(e.querySelector('h2')?.textContent||'')+' | '+[...e.querySelectorAll('button')].slice(0,2).map(b=>b.textContent).join('/')).join('; ')"),flush=True)
  except Exception as e:print(g,fn,str(e)[:250],flush=True)
 print('errors',errors);c.close()
