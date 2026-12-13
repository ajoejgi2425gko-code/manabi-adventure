from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)


import json
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 data=p.evaluate("""()=>{const rows=[];for(let g=1;g<=6;g++)for(let t of ['math','lang'])for(const k of HMCourse995.keys(String(g),t))rows.push({g,t,k,name:units[k][1],lesson:HMLesson996.keys().includes(k),test:HMAssessment998.keys().includes(k)});return {rows,banks:Object.fromEntries(HMAssessment998.keys().map(k=>[k,[...HMAssessment998.questions(k,true),...HMAssessment998.questions(k,false)]]))}}""")
 (D/'probe.json').write_text(json.dumps(data,ensure_ascii=False));assert not errors,errors;c.close()


from fractions import Fraction
data=json.loads((D/'probe.json').read_text())
rows,banks=data['rows'],data['banks']
assert len(rows)==166 and len(banks)==160
assert all(r['lesson'] and r['test'] for r in rows)
numeric=0
for k,qs in banks.items():
 assert len(qs)==10 and len({q['prompt'] for q in qs})==10
 for q in qs:
  assert q['c'] in q['opts'] and len(set(q['opts']))==len(q['opts'])
  try: vals=[Fraction(str(x)) for x in q['opts']]
  except (ValueError,ZeroDivisionError):continue
  assert len(set(vals))==len(vals),(k,q)
  numeric+=1
print('PASS',len(rows),len(banks),sum(map(len,banks.values())),numeric)
