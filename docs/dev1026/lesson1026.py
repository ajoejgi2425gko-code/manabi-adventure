from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json,re
D=Path(sys.argv[1]); html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});errors=[];p.set_default_timeout(4000);p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 rows=p.evaluate("""()=>{let out=[];for(let g=1;g<=6;g++)for(let t of ['math','lang'])for(const k of HMCourse995.keys(g,t))if(HMLesson996.keys().includes(k))out.push([String(g),t,k]);return out}""");print('reachable lessons',len(set(x[2] for x in rows)),flush=True)
 assert len(set(x[2] for x in rows))==119
 new=json.loads(Path(__file__).with_name('lesson1026.json').read_text())
 for width,height in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':width,'height':height})
  for g,t,k in rows:
   if k not in new:continue
   result=p.evaluate("""([g,t,k,answer])=>{s.events740={...s.events740,school:true};s.studyLimitEnabled709=false;gradeMenu45(g,t);app.querySelector('.academyTabs746 [data-key=quick]')?.click();const before=JSON.stringify(s);app.querySelector('[data-unit995="'+k+'"]').click();const go=app.querySelector('.lessonGo996');if(!go||!go.disabled)throw Error('initial');const buttons=[...app.querySelectorAll('.lessonChoices996 button')];const label=b=>{const c=b.cloneNode(true);c.querySelectorAll('rt,rp').forEach(x=>x.remove());return c.textContent};const correct=buttons.find(b=>label(b)===answer);if(!correct)throw Error('answer '+answer+' labels '+buttons.map(label));buttons.find(b=>b!==correct).click();if(!go.disabled)throw Error('wrong unlocked');correct.click();if(go.disabled)throw Error('correct locked');if(JSON.stringify(s)!==before)throw Error('state changed');[...app.querySelectorAll('.lesson996 button')].pop().click();if(!app.querySelector('.course995'))throw Error('return');return true}""",[g,t,k,new[k][3][new[k][4]]]);assert result
   # Re-open, select the expected answer and proceed to the actual practice renderer.
   p.evaluate("""([g,t,k,answer])=>{const unit=app.querySelector('[data-unit995="'+k+'"]');if(!unit)throw Error('missing unit');unit.click();const label=b=>{const c=b.cloneNode(true);c.querySelectorAll('rt,rp').forEach(x=>x.remove());return c.textContent};[...app.querySelectorAll('.lessonChoices996 button')].find(b=>label(b)===answer).click();app.querySelector('.lessonGo996').click();if(session?.k!==k)throw Error('practice did not start '+k);finishPartial()}""",[g,t,k,new[k][3][new[k][4]]])
   print(width,g,k,'lesson and practice PASS',flush=True)
 assert not errors,errors;c.close()
