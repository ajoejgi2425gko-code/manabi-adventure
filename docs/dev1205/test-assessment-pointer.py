from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re,json,mimetypes,zipfile
D=Path(sys.argv[1]);out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
with zipfile.ZipFile('/mnt/data/v1200.zip') as base,zipfile.ZipFile('/mnt/data/heart-mineral-v1200-to-dev1201-delta.zip') as delta:
 overrides={'engine/dev998.js':base.read('engine/dev998.js').decode(),'engine/ui996.css':delta.read('engine/ui996.css').decode()}
def markup(before=False):
 html=(D/'index.html').read_text()
 def content(n):return overrides[n] if before and n in overrides else (D/n).read_text()
 html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+content(m[1])+'</style>',html)
 html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+content(m[1]).replace('</script','<\\/script')+'\n</script>',html)
 return html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);ctx=b.new_context(service_workers='block');p=ctx.new_page();p.set_default_timeout(6000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  from urllib.parse import urlsplit,unquote
  path=unquote(urlsplit(r.request.url).path).lstrip('/')
  if (D/path).is_file():r.fulfill(path=str(D/path),content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')
  else:r.abort()
 p.route('https://hm-test.invalid/**',route)
 def load(before=False,fail_teacher=False):
  global p
  p.close();p=ctx.new_page();p.set_viewport_size(current_viewport);p.set_default_timeout(6000);p.on('pageerror',lambda e:errors.append(str(e)));p.route('https://hm-test.invalid/**',route)
  if fail_teacher:p.route('**/assets/npc737-teacher-guide.webp',lambda r:r.abort())
  p.set_content(markup(before),wait_until='domcontentloaded',timeout=30000)
 def start(k='book1'):
  p.evaluate("""k=>{s.events740={...s.events740,school:true};s.studyLimitEnabled709=false;s.grade='1';s.assessment998=[];s.logs=Array.from({length:5},()=>({k,n:1,c:1,date:day(),seconds:1}));s.storyAutoVoice611=false;s.voiceEnabled1107=false;gradeMenu45('1','math');app.querySelector('.academyTabs746 [data-key=quick]').click();app.querySelector('.courseMap995').open=true} """,k)
  p.evaluate("()=>{let seed=42;Math.random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)}");p.locator(f'[data-challenge1003={k}]').click();assert p.locator('.assessment998').count()==1
 def expected(k='book1',challenge=True):
  return p.evaluate("""([k,challenge])=>{const t=app.querySelector('.assessmentQuestion1022').textContent.trim();const q=HMAssessment998.questions(k,challenge).find(q=>q.prompt===t);return String(q.c)}""",[k,challenge])
 def choose(right=True,k='book1',challenge=True):
  v=expected(k,challenge);bs=p.locator('.assessment998 .lessonChoices996 button');idx=next(i for i in range(bs.count()) if (bs.nth(i).inner_text().strip()==v)==right);bs.nth(idx).click();return v
 for w,h in [(320,568),(844,390),(390,844),(1298,519)]:
  current_viewport=dict(width=w,height=h)
  if w in (320,844):
   load(True);start();p.locator('.assessmentGuide1022 img').evaluate('e=>e.decode()');choose(False);p.screenshot(path=str(out/f'before-{w}.jpg'),type='jpeg',quality=90,full_page=True)
  load();start();p.locator('.assessmentGuide1022 img').evaluate('e=>e.decode()');assert p.locator('.assessmentGuideText1205 strong').inner_text()=='レイディ先生'
  assert p.locator('.lessonChoices996 button').evaluate_all('es=>es.every(e=>e.getBoundingClientRect().height>=52)')
  v=choose(False);assert p.locator('[data-assessment-result1205=correct]').count()==1;assert p.locator('[data-assessment-result1205=retry]').count()==1;assert p.locator('.assessmentFeedback1205').is_visible();assert v in p.locator('.assessmentFeedback1205').inner_text();assert p.locator('.assessmentNext1205').evaluate('e=>e.getBoundingClientRect().height>=48')
  if w in (320,844):p.screenshot(path=str(out/f'after-{w}.jpg'),type='jpeg',quality=90,full_page=True)
  p.locator('.assessmentNext1205').click()
  for j in range(4):choose();assert p.locator('[data-assessment-result1205=correct]').count()==1;p.locator('.assessmentNext1205').click()
  assert p.evaluate('s.assessment998[0].challengeCorrect')==4;assert p.evaluate('!HMAssessment998.certified("book1")')
  p.locator('.assessment998 button').last.click()
  for j in range(5):
   assert p.locator('[data-assessment-result1205]').count()==0;assert p.locator('.assessmentFeedback1205').is_hidden();choose(j>0,challenge=False)
  assert p.evaluate('s.assessment998[1].correct')==4;assert p.evaluate('HMAssessment998.certified("book1")')
  p.locator('.assessmentReview1025 summary').click();assert p.locator('.assessmentReview1025 li').count()==1;p.locator('.assessment998 button').last.click();assert p.locator('.course995').count()==1
  results.append(dict(viewport=[w,h],challenge='pass',test='pass',review='pass',record='pass',touch_size='pass'));print('PASS pointer',w,h,flush=True)
 # Real asset error, not a synthetic event. Text guidance must remain usable.
 load(fail_teacher=True);start();p.wait_for_function("()=>!document.querySelector('.assessmentGuide1022 img')");assert p.locator('.assessmentGuideText1205 strong').is_visible();choose();assert p.locator('.assessmentNext1205').is_visible();p.locator('.assessmentAbort1205').click();assert p.locator('.course995').count()==1;assert p.evaluate("s.assessment998[0].interrupted==='abort'&&s.assessment998[0].n===0&&!HMAssessment998.certified('book1')");results.append(dict(image_failure='pass',interrupted_record='pass'));print('PASS image failure and abort',flush=True)
 # Simulate a failed save return only at the end of a completed challenge. Retry must persist exactly once.
 load();start()
 for j in range(5):
  choose()
  if j==4:p.evaluate("()=>{window.realSave1205=save;save=()=>false}")
  p.locator('.assessmentNext1205').click()
 assert p.locator('.assessmentRetry1205').is_visible();assert p.locator('.assessmentReturn1205').is_disabled();assert p.evaluate('s.assessment998.length')==0
 p.evaluate('()=>{save=window.realSave1205}');p.locator('.assessmentRetry1205').click();assert p.locator('.assessmentRetry1205').is_hidden();assert p.locator('.assessmentReturn1205').is_enabled();assert p.evaluate('s.assessment998.length===1&&s.assessment998[0].challengeCorrect===5')
 results.append(dict(simulated_save_failure='pass',retry='pass',duplicate_record='none'));print('PASS simulated save failure and retry',flush=True)
 assert not errors,errors;ctx.close();b.close()
(out/'pointer-results.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
