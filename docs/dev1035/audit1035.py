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
assert len(rows)==166 and len({r['k'] for r in rows})==160
assert sum(r['lesson'] for r in rows)==166 and sum(r['test'] for r in rows)==123 and len(banks)==121
numeric=0;independent=0
for k,qs in banks.items():
 assert len(qs)==10 and len({q['prompt'] for q in qs})==10
 for q in qs:
  assert q['c'] in q['opts'] and len(set(q['opts']))==len(q['opts'])
  try: values=[Fraction(str(x)) for x in q['opts']]
  except (ValueError,ZeroDivisionError):continue
  assert len(set(values))==len(values),(k,q)
  numeric+=1
for k in ['unlike46','clock46','half79','book8']:
 for q in banks[k]:
  nums=[int(x) for x in re.findall(r'\d+',q['prompt'])]
  if k=='unlike46':
   expected=Fraction(nums[0],nums[1])+Fraction(nums[2],nums[3]);assert Fraction(q['c'])==expected
  elif k=='clock46':assert q['c']==(nums[2]*60+nums[3])-(nums[0]*60+nums[1])
  elif k=='half79':assert q['c']==Fraction(nums[0],nums[1])
  else:assert q['c']==str(nums[0])+'じはん'
  independent+=1
print('123 slots / 121 IDs; 1210 distinct-per-unit questions; exact numeric options',numeric,'independent repaired questions',independent)
