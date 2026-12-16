from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re,json,mimetypes
D=Path(sys.argv[1]);out=Path(sys.argv[2]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of [\'localStorage\',\'sessionStorage\']){const a=k===\'localStorage\'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'
basehtml=html
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);c=b.new_context(viewport={'width':390,'height':844},service_workers='block');p=c.new_page();p.set_default_timeout(6000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  from urllib.parse import urlsplit,unquote
  path=unquote(urlsplit(r.request.url).path).lstrip('/')
  if path in ['', 'index.html']:r.fulfill(body=html,content_type='text/html; charset=utf-8')
  elif (D/path).is_file():r.fulfill(path=str(D/path),content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')
  else:r.abort()
 p.route('https://hm-test.invalid/**',route);p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 rows=p.evaluate("""()=>{const out=[];for(let i=1;i<=6;i++)for(const k of HMCourse995.keys(String(i),'lang'))if(HMLesson996.keys().includes(k)&&(['read','read43','storylang','explainlang','readings194','read983_2','compare988'].includes(k)||/^kanji47_[2-6]$/.test(k)))out.push([String(i),k]);return out}""");assert rows
 print('reading curriculum rows',rows,flush=True)
 def show(g,k,id,owned=True,partial=False,t='lang'):
  p.evaluate("""({g,k,id,owned,partial,t})=>{s.events740={...s.events740,school:true};s.studyLimitEnabled709=false;s.grade=g;s.storyAutoVoice611=false;s.voiceEnabled1107=false;s.hmDressActive644=id;s.hmDressOwned644=owned?[id]:[];s.hmCloset866={active:partial};gradeMenu45(g,t);app.querySelector('.academyTabs746 [data-key=quick]').click();app.querySelector('.courseMap995').open=true}""",dict(g=g,k=k,id=id,owned=owned,partial=partial,t=t));p.locator(f'[data-unit995="{k}"]').click()
 def norm(s):return s.replace(' ','')
 def check(g,k,id,w,h):
  show(g,k,id);img=p.locator('.lessonReadPortrait1199');assert img.count()==1;assert img.get_attribute('src')==f'assets/exp1178/ribbon-d{id}-read.webp';assert img.evaluate('async e=>{await e.decode();return e.naturalWidth>0&&e.naturalHeight>0}')
  assert p.locator('.lessonTeacher996 img').get_attribute('src')=='assets/npc737-teacher-guide.webp'
  assert p.locator('.lessonReadText1199').inner_text().strip();assert p.locator('.lessonExample996').evaluate('e=>e.scrollWidth<=e.clientWidth+1'),(w,h,k)
  # One known unit has unambiguous choices. Other units verify preserved lock and correct UI via existing buttons.
  if k=='read':
   bs=p.locator('.lessonChoices996 button');good=bs.filter(has_text=re.compile('^ねこ$'));assert good.count()==1;bad=bs.filter(has_text=re.compile('^犬'));bad.click();assert p.locator('.lessonGo996').is_disabled();assert bad.get_attribute('data-lesson-result1201')=='retry';assert bad.get_attribute('aria-label').endswith('もういちど');assert p.locator('.lessonChoices996 [data-lesson-result1201]').count()==1;good.click();assert p.locator('.lessonGo996').is_enabled();assert good.get_attribute('data-lesson-result1201')=='correct';assert good.get_attribute('aria-label').endswith('せいかい');assert bad.get_attribute('data-lesson-result1201') is None;assert bs.evaluate_all('es=>es.every(e=>e.disabled)')
  assert p.evaluate('s.hmDressActive644')==id
  p.locator('.lesson996 button').last.click();assert p.locator('.course995').count()==1
  results.append(dict(viewport=[w,h],grade=g,key=k,dress=id,asset='decoded',map_return=True));print('PASS',w,h,g,k,id,flush=True)
 first=next((g,k) for g,k in rows if k=='read')
 for w,h in [(390,844),(320,568),(1298,519),(844,390)]:
  p.set_viewport_size({'width':w,'height':h})
  for id in range(2,7):check(*first,id,w,h)
 p.set_viewport_size({'width':390,'height':844})
 for g,k in rows:
  if (g,k)!=first:check(g,k,2,390,844)
 for id,own,part in [(1,True,False),(2,False,False),(2,True,True)]:
  show(*first,id,own,part);assert p.locator('.lessonReadPortrait1199').count()==0;assert p.locator('.lessonExample996').inner_text().strip();p.locator('.lesson996 button').last.click();results.append(dict(exclusion=[id,own,part]));print('PASS exclusion',id,own,part,flush=True)
 show('1','book1',2,t='math');assert p.locator('.lessonReadPortrait1199').count()==0;assert p.locator('.lessonExample996 svg').count()==1;bs=p.locator('.lessonChoices996 button');print('book1',bs.all_text_contents(),flush=True);p.locator('.lesson996 button').last.click();results.append(dict(exclusion='math'));print('PASS math unchanged',flush=True)
 p.route('**/assets/exp1178/ribbon-d2-read.webp',lambda r:r.abort());show(*first,2);p.wait_for_function("()=>!document.querySelector('.lessonReadPortrait1199')");assert p.locator('.lessonExample996').inner_text().strip();assert p.locator('.lessonReading1199').count()==0;results.append(dict(fallback='original example preserved'));print('PASS failed image fallback',flush=True)
 assert not errors,errors;c.close();b.close()
out.write_text(json.dumps(results,ensure_ascii=False,indent=2))
