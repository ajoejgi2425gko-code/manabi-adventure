from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re,json
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 mapping=p.evaluate("()=>Object.fromEntries(HMAssessment998.keys().map(k=>[k,[1,2,3,4,5,6].flatMap(g=>['math','lang'].filter(t=>HMCourse995.keys(String(g),t).includes(k)).map(t=>[String(g),t]))]))")
 print(mapping,flush=True)
 assert all(mapping.values()) and len(mapping)==47
 keys=p.evaluate("()=>HMAssessment998.keys().filter(k=>!"+json.dumps(json.loads((D/'docs/dev1022/units1022.json').read_text())+json.loads((D/'docs/dev1021/units1021.json').read_text()))+".includes(k))")
 assert len(keys)==25,keys
 for k in keys:
  for attempt in range(10):
   qs,ts=p.evaluate("k=>[HMAssessment998.questions(k,true),HMAssessment998.questions(k,false)]",k)
   assert len(qs)==len(ts)==5 and len({q['prompt'] for q in qs+ts})==10,(k,qs,ts)
   assert all(len(set(q['opts']))==len(q['opts']) and q['c'] in q['opts'] for q in qs+ts),k
  print(k,'10 draws PASS',flush=True)
 assert not errors,errors
 c.close()
