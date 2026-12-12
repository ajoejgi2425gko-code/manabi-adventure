from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json,re
D=Path(sys.argv[1]); html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 rows=p.evaluate('''()=>{let out=[];for(let g=1;g<=6;g++)for(let t of ['math','lang'])for(const k of HMCourse995.keys(g,t))if(HMLesson996.keys().includes(k))out.push([String(g),t,k]);return out}''');print('reachable lessons',len(set(x[2] for x in rows)),rows,flush=True)
 assert len(set(x[2] for x in rows))==55
 answers=dict(zip(['count','add','sub','compare','shape','hira','kata','word','kanji','add43','carry43','sub43','borrow43','div45','frac45','area45','angle45','avg45','volume45','ratio45','circle45'],['4こ','5','4','7','△','いぬ','カ','さくら','やま','47','43','43','35','5こ','2/3','15cm²','45°','5','24cm³','2：3','3×3×3.14']))
 answers.update({k:v[4] for k,v in json.loads(Path(__file__).with_name('rows997.json').read_text()).items()})
 for g,t,k in rows:
  p.evaluate('''([g,t])=>{s.events740={...s.events740,school:true};s.studyLimitEnabled709=false;gradeMenu45(g,t);app.querySelector('.academyTabs746 [data-key=quick]')?.click()}''',[g,t]);before=p.evaluate('JSON.stringify(s)');p.locator(f'[data-unit995="{k}"]').evaluate('(b)=>b.click()');assert p.locator('.lesson996').count()==1;go=p.locator('.lessonGo996');assert go.is_disabled();buttons=p.locator('.lessonChoices996 button');correct=buttons.get_by_text(answers[k],exact=True);wrong=next(i for i in range(3) if buttons.nth(i).inner_text()!=answers[k]);buttons.nth(wrong).click();assert go.is_disabled();correct.click();assert go.is_enabled();assert p.evaluate('JSON.stringify(s)')==before;p.locator('.lesson996 button').last.click();assert p.locator('.course995').count()==1
 print('all lessons wrong/correct/back and state preservation passed',flush=True)
 for width in [320,390,768]:
  p.set_viewport_size({'width':width,'height':844});p.evaluate("gradeMenu45('1','math');app.querySelector('.academyTabs746 [data-key=quick]').click()");p.locator('[data-unit995="add"]').evaluate('(b)=>b.click()');assert p.locator('.lesson996').evaluate('(e)=>e.scrollWidth<=e.clientWidth+2');p.locator('.lesson996 button').last.click();print('width',width,flush=True)
 p.evaluate("s.studyLimitEnabled709=false;gradeMenu45('2','math');app.querySelector('.academyTabs746 [data-key=quick]').click();s.study507={...s.study507,count:5}");p.locator('[data-unit995="add43"]').evaluate('(b)=>b.click()');p.locator('.lessonChoices996 button').get_by_text('47',exact=True).click();p.locator('.lessonGo996').click();p.locator('#choice0').wait_for();assert p.evaluate("session.k==='add43'&&session.course995.k===undefined&&session.course995.g==='2'")
 for i in range(5):
  j=p.evaluate('session.q.opts.indexOf(session.q.c)');p.locator('#choice'+str(j)).click();assert p.evaluate('session.locked');p.locator('#next button').click()
 assert p.evaluate('session===null');assert p.locator('.courseResult995').count()==1;print('practice five answers and existing course result passed',flush=True)
 p.locator('.courseResult995 button').first.evaluate('(b)=>b.click()');assert p.locator('.course995 progress').get_attribute('value')=='1'
 # Unsupported unit continues directly into normal practice.
 p.evaluate("gradeMenu45('2','math');app.querySelector('.academyTabs746 [data-key=quick]').click()");k=p.evaluate("HMCourse995.keys('2','math').find(k=>!HMLesson996.keys().includes(k))");p.locator(f'[data-unit995="{k}"]').evaluate('(b)=>b.click()');assert p.evaluate('session.k')==k;assert p.locator('.lesson996').count()==0;print('unsupported lesson fallback passed',k,flush=True)
 assert not errors,errors;c.close()
