from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)




 rows=p.evaluate("()=>[1,2,3,4,5,6].flatMap(g=>['math','lang'].flatMap(t=>HMCourse995.keys(g,t)))")
 keys=p.evaluate("()=>HMAssessment998.keys()")
 print('coverage',len(rows),sum(k in keys for k in rows))
 for k in ['read', 'sentence', 'storylang', 'explainlang', 'readings194', 'bar990', 'line990', 'rate990', 'frequency990', 'read983_2', 'feel988', 'table79', 'read983_4', 'read983_5']:
  a,b=p.evaluate("k=>[HMAssessment998.questions(k,false),HMAssessment998.questions(k,true)]",k)
  assert len(a)==len(b)==5 and len({q['prompt'] for q in a+b})==10
  assert all(q['c'] in q['opts'] and len(set(q['opts']))==len(q['opts']) for q in a+b)
  if k=='table79':
   for q in a+b:
    nums=list(map(int,re.findall(r'\d+',q['prompt'])))
    assert q['c']==(str(sum(nums)) if 'ぜんぶ' in q['prompt'] else ['赤','青','黄'][nums.index(max(nums))])
  print(k,'PASS')
 assert not errors,errors
 c.close()
