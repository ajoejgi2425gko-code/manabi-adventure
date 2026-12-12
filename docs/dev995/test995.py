from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1]); html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testFail=false;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(testFail)throw new Error('test quota');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)





with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 print(p.evaluate("""()=>{let out=[];for(let g=1;g<=6;g++)for(let t of ['math','lang']){const a=HMCourse995.plan({logs:[],units:{},due:{}},g,t);if(!a.rows.length||a.ready||a.choice.k!==a.rows[0].k)throw Error(g+t);out.push([g,t,a.rows.length])}return out}"""))
 print(p.evaluate("""()=>{const k=HMCourse995.keys('2','math')[0],r={logs:[],units:{},due:{}};let m=()=>HMCourse995.metrics(r,k,1000);if(m().state!=='new')throw Error('new');r.units[k]={n:50,c:50};if(m().state!=='history')throw Error('history');r.logs=Array.from({length:5},()=>({k,n:1,c:1,preview:1}));if(m().n)throw Error('preview');r.logs=Array.from({length:5},()=>({k,n:1,c:1,hints:1}));if(m().state!=='practice'||m().c)throw Error('hints');r.logs=Array.from({length:5},(_,i)=>({k,n:1,c:i?1:0}));if(m().state!=='ready')throw Error('threshold');r.due[k]={at:999};if(!m().due||HMCourse995.plan(r,'2','math',1000).choice.k!==k)throw Error('due');return '6 progress/review cases passed'}"""))
 for g in range(1,7):
  for t in ['math','lang']:
   p.evaluate("([g,t])=>{s.events740={...s.events740,school:true};gradeMenu45(String(g),t);app.querySelector('.academyTabs746 [data-key=quick]')?.click()}",[g,t]);p.locator('.course995').wait_for();assert p.locator('.course995 progress').count()==1;assert p.locator('.course995 [data-unit995]').count()==p.evaluate('HMCourse995.keys('+str(g)+',"'+t+'").length');print('academy map',g,t)
 p.evaluate("s.studyLimitEnabled709=false;gradeMenu45('2','math');app.querySelector('.academyTabs746 [data-key=quick]').click();s.study507={...s.study507,count:5}");p.locator('.courseStart995').click();p.locator('#choice0').wait_for();k=p.evaluate('session.k');print('started',k)
 for i in range(5):
  j=p.evaluate('session.q.opts.indexOf(session.q.c)');p.locator('#choice'+str(j)).click();assert p.evaluate('session.locked');p.locator('#next button').click()
 assert p.evaluate('session===null');assert p.locator('.courseResult995').count()==1;print('five actual answers completed',k,p.evaluate('HMCourse995.metrics(s,'+json.dumps(k)+')'))
 p.locator('.courseResult995 button').first.evaluate('(b)=>b.click()');assert p.locator('.course995 progress').get_attribute('value')=='1';print('course return shows one achieved')
 for width in [320,390,768]:
  p.set_viewport_size({'width':width,'height':844});p.evaluate("gradeMenu45('1','math');app.querySelector('.academyTabs746 [data-key=quick]').click()");p.locator('.courseMap995 summary').evaluate('(b)=>b.click()');assert p.locator('.course995').evaluate('(e)=>e.scrollWidth<=e.clientWidth+2');print('course width',width)
 assert not errors,errors;c.close()
