from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json,re
D=Path(sys.argv[1]); html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});errors=[];p.set_default_timeout(4000);p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 for g,t,k in [(1,'math','shape'),(3,'math','clock46'),(3,'math','bar990'),(4,'math','line990'),(4,'math','parallel992')]:
  actual=p.evaluate("""k=>{for(let g=1;g<=6;g++)if(HMCourse995.keys(g,'math').includes(k))return g}""",k)
  p.evaluate("""([g,k])=>{s.events740={...s.events740,school:true};gradeMenu45(String(g),'math');app.querySelector('.academyTabs746 [data-key=quick]')?.click();app.querySelector('[data-unit995="'+k+'"]').click();if(!app.querySelector('.lessonExample996 svg[aria-label]'))throw Error(k)}""",[actual,k]);print(k,'diagram PASS')
 for f in ['aqua','flare']:
  p.evaluate("""f=>{for(const step of [0,3]){hmFriendRun={owner:s,f,choice:null,step913:step,end913:0};hmFriendStoryRender();const expected='assets/ch-'+f+'-casual'+(step===3?'-joy':'')+'.webp';if(!app.querySelector('img[src="'+expected+'"]'))throw Error(expected)}}""",f);assert p.locator('.outingArt924 img').evaluate_all("async a=>{await Promise.all(a.map(i=>i.decode()));return a.length>0&&a.every(i=>i.naturalWidth>0)}");print(f,'story portrait PASS')
 for f,step,asset in [('flora',1,'think684'),('luna',3,'cast684'),('stella',3,'cheer685')]:
  p.evaluate("([f,step])=>{hmFriendRun={owner:s,f,choice:null,step913:step,end913:0};hmFriendStoryRender()}",[f,step])
  pic=p.locator('img[src="assets/ch-'+f+'-casual-'+asset+'.webp"]').first
  assert pic.evaluate('async i=>{await i.decode();return i.naturalWidth>0}')
  print(f,'story portrait PASS')
 assert not errors,errors;c.close()
