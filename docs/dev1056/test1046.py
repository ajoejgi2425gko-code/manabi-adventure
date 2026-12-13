from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>delete Array.prototype.at;delete Array.prototype.flatMap;delete Object.hasOwn;window.structuredClone=undefined;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)





 assert p.evaluate("()=>[1,2].at(-1)===2&&[1,2].flatMap(x=>[x,x]).join(',')==='1,1,2,2'&&Object.hasOwn({x:1},'x')")
 for k in ['protractor993','drawAngle994','bar990','line990','rate990','frequency990']:
  g=p.evaluate("k=>[1,2,3,4,5,6].find(g=>HMCourse995.keys(g,'math').includes(k))",k)
  p.evaluate("([g,k])=>{s.logs=Array.from({length:5},()=>({k,n:1,c:1}));session=null;app.replaceChildren();return HMAssessment998.open(g,'math',k,false)}",[g,k])
  for i in range(5):
   assert p.locator('.assessment998 .lessonChoices996 button').count()>=3
   if k!='frequency990':assert p.locator('.assessment998 svg').count()==1
   p.locator('.assessment998 .lessonChoices996 button').first.click()
  print(p.locator(".assessment998").inner_text(),errors,flush=True)
  assert 'テストの結果' in p.locator('.assessment998 h3').inner_text();assert p.evaluate('()=>s.assessment998.slice(-1)[0].n===5')
  print(k,'5 clicks and result PASS',flush=True)
 assert not errors,errors
 c.close()
