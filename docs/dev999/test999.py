from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 def map():p.evaluate("s.events740={...s.events740,school:true};s.studyLimitEnabled709=false;gradeMenu45('1','math');app.querySelector('.academyTabs746 [data-key=quick]').click();app.querySelector('.courseMap995').open=true")
 def ready(k):p.evaluate("k=>{s.logs.push(...Array.from({length:5},()=>({k,n:1,c:1,date:day(),seconds:1}))) }",k)
 def start(k):map();p.locator(f'[data-test998="{k}"]').click();assert p.locator('.assessment998').count()==1
 def answer(k,wrong=False):
  prompt=p.locator('.assessment998 h2').inner_text();a,b=mapnums(prompt);v=a+b if k=='add' else a-b if k=='sub' else max(a,b);bs=p.locator('.assessment998 .lessonChoices996 button');target=next(x for x in bs.all_inner_texts() if (int(x)!=v if wrong else int(x)==v));bs.get_by_text(target,exact=True).click()
 def mapnums(prompt):return [int(x) for x in re.findall(r'\d+',prompt)]
 map();assert p.locator('[data-test998="add"]').count()==0
 for k in ['add','sub','compare']:
  ready(k);start(k);before=p.evaluate('JSON.stringify([s.stars,s.xp,s.logs,s.units])');
  for i in range(5):answer(k,i==0)
  assert p.locator('.assessment998').inner_text().find('4 / 5')>=0;assert p.evaluate('k=>HMAssessment998.certified(k)',k);assert p.evaluate('JSON.stringify([s.stars,s.xp,s.logs,s.units])')==before;print(repr(p.locator('.assessment998').inner_text()),flush=True);assert p.locator('.assessment998').inner_text().find('したよ。')>=0
  print(k,'4/5 pass, no reward or practice log mutation',flush=True)
 start('add');n=p.evaluate('s.assessment998.length');
 for i in range(5):answer('add',True)
 assert '0 / 5' in p.locator('.assessment998').inner_text();assert p.evaluate('s.assessment998.length')==n+1;assert p.evaluate('HMAssessment998.certified("add")');print('failed retest does not erase prior pass',flush=True)
 start('sub');n=p.evaluate('s.assessment998.length');answer('sub');p.get_by_text('テストを やめる',exact=True).click();assert p.evaluate('s.assessment998.length')==n+1;assert p.evaluate('s.assessment998.at(-1).n===0&&s.assessment998.at(-1).interrupted==="abort"');print('abort records time without certification',flush=True)
 start('compare');p.evaluate('window.realSave998=save;save=()=>false');n=p.evaluate('s.assessment998.length');
 for i in range(5):answer('compare')
 assert p.evaluate('s.assessment998.length')==n;assert 'できなかった' in p.locator('.assessment998').inner_text();p.evaluate('save=window.realSave998');p.locator('.assessment998 button').first.click();assert p.evaluate('s.assessment998.length')==n+1;print('save failure rollback and retry passed',flush=True)
 for w in [320,390,768]:
  p.set_viewport_size({'width':w,'height':844});start('add');assert p.locator('.assessment998').evaluate('(e)=>e.scrollWidth<=e.clientWidth+2');p.get_by_text('テストを やめる',exact=True).click()
 print('320/390/768 widths passed',flush=True)
 # actual practice to test transition
 map();p.locator('[data-unit995="add"]').click();p.locator('.lessonChoices996 button').get_by_text('5',exact=True).click();p.locator('.lessonGo996').click()
 for i in range(5):
  j=p.evaluate('session.q.opts.indexOf(session.q.c)');p.locator('#choice'+str(j)).click();p.locator('#next button').click()
 p.locator('.courseResult995 button').last.click();assert p.locator('.assessment998').count()==1;print('practice result to assessment passed',flush=True)
 # additional time-limit and rollback cases
 map();start('add');n=p.evaluate('s.assessment998.length')
 p.evaluate("window.realNow999=Date.now;window.offset999=0;Date.now=()=>realNow999()+offset999;s.studyLimitEnabled709=true;s.limit=1;offset999=61000")
 p.wait_for_function("!document.querySelector('.assessment998') && app.textContent.includes('べんきょうじかん')",timeout=5000)
 assert p.evaluate("s.assessment998.length") == n+1
 assert p.evaluate("s.assessment998.at(-1).interrupted==='limit'&&s.assessment998.at(-1).n===0&&s.assessment998.at(-1).seconds>=60")
 print('idle time limit and partial record passed',flush=True)
 p.evaluate('Date.now=window.realNow999;s.studyLimitEnabled709=false')
 start('add');n=p.evaluate('s.assessment998.length');p.evaluate('window.realSave999=save;save=()=>false')
 p.get_by_text('テストを やめる',exact=True).click()
 assert p.evaluate('s.assessment998.length')==n
 assert p.locator('.assessment998 button').last.is_disabled(timeout=3000)
 p.evaluate('save=window.realSave999')
 p.locator('.assessment998 button').first.click(timeout=3000)
 assert p.evaluate('s.assessment998.length')==n+1
 assert p.locator('.assessment998').count()==0
 print('abort rollback/retry without duplicate passed',flush=True)
 assert not errors,errors;c.close()
