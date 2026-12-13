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
 keys=json.loads(Path(__file__).with_name("units1022.json").read_text())
 for k,grades in mapping.items():
  if k not in keys:continue
  g,t=grades[0];p.evaluate("([g,t])=>{s.events740={...s.events740,school:true};s.studyLimitEnabled709=false;gradeMenu45(g,t);app.querySelector('.academyTabs746 [data-key=quick]').click();app.querySelector('.courseMap995').open=true}",[g,t])
  assert p.locator(f'[data-test998="{k}"]').count()==0
  p.evaluate("k=>{s.logs.push(...Array.from({length:5},()=>({k,n:1,c:1,date:day(),seconds:1}))) }",k)
  p.evaluate("([g,t])=>{gradeMenu45(g,t);app.querySelector('.academyTabs746 [data-key=quick]').click();app.querySelector('.courseMap995').open=true}",[g,t])
  # deterministic question draw: capture actual draw from identical random sequence
  qs=p.evaluate("k=>{const old=Math.random;Math.random=()=>.42;const q=HMAssessment998.questions(k,true);Math.random=old;return q}",k)
  assert len(qs)==5 and len({q['prompt'] for q in qs})==5
  assert all(len(set(q['opts']))==len(q['opts']) and q['c'] in q['opts'] for q in qs)
  ts=p.evaluate("k=>{const old=Math.random;Math.random=()=>.42;const q=HMAssessment998.questions(k,false);Math.random=old;return q}",k)
  assert len(ts)==5 and len({q["prompt"] for q in ts+qs})==10
  assert all(len(set(q["opts"]))==3 and q["c"] in q["opts"] for q in ts+qs)
  p.evaluate("window.r1001=Math.random;Math.random=()=>.42")
  p.locator(f'[data-challenge1003="{k}"]').click();p.evaluate('Math.random=window.r1001')
  assert p.locator('.assessmentProgress1022 progress').count()==1
  assert p.locator('.assessmentGuide1022 img').get_attribute('src')=='assets/npc737-teacher-guide.webp'
  before=p.evaluate('JSON.stringify([s.stars,s.xp,s.logs,s.units])')
  for i,q in enumerate(qs):
   assert p.locator('.assessment998 h2').evaluate("e=>{const c=e.cloneNode(true);c.querySelectorAll('rt,rp').forEach(x=>x.remove());return c.textContent}")==q['prompt'],(k,i,p.locator('.assessment998 h2').evaluate("e=>{const c=e.cloneNode(true);c.querySelectorAll('rt,rp').forEach(x=>x.remove());return c.textContent}"),q['prompt'])
   v=q['c'] if i else next(v for v in q['opts'] if v!=q['c'])
   p.locator('.assessment998 .lessonChoices996 button').get_by_text(str(v),exact=True).click(timeout=5000)
   p.locator('.assessment998 button').get_by_text('結果を みる' if i==4 else 'つぎの もんだい',exact=True).click()
  assert '4 / 5' in p.locator('.assessment998').inner_text()
  assert not p.evaluate('k=>HMAssessment998.certified(k)',k)
  assert p.evaluate('()=>s.assessment998.at(-1).mode==="challenge" && s.assessment998.at(-1).n===0')
  p.evaluate("window.r1001=Math.random;Math.random=()=>.42")
  p.locator('.assessment998 button').get_by_text(re.compile("④ 確認.*テストへ")).click()
  p.evaluate("Math.random=window.r1001")
  assert "④" in p.locator(".assessment998 h3").inner_text()
  for q in ts:
   assert p.locator('.assessment998 h2').evaluate("e=>{const c=e.cloneNode(true);c.querySelectorAll('rt,rp').forEach(x=>x.remove());return c.textContent}")==q['prompt']
   p.locator('.assessment998 .lessonChoices996 button').get_by_text(str(q['c']),exact=True).click()
  assert p.evaluate('k=>HMAssessment998.certified(k)',k)
  assert '5 / 5' in p.locator('.assessment998').inner_text()
  p.locator('.assessment998 button').get_by_text(re.compile('学習.*マップへ.*もどる')).click()
  assert p.evaluate('JSON.stringify([s.stars,s.xp,s.logs,s.units])')==before
  print(k,g,t,'PASS',flush=True)
 assert not errors,errors;c.close()
