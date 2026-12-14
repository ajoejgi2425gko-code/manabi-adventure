from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>delete Array.prototype.at;delete Array.prototype.flatMap;delete Object.hasOwn;window.structuredClone=undefined;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)








 import json
 lessons=json.loads((D/'lesson1123.json').read_text())
 for w,h in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':w,'height':h})
  for k,l in lessons.items():
   p.evaluate("""([k,answer])=>{s.events740={...s.events740,school:true};s.studyLimitEnabled709=false;gradeMenu45('1','math');app.querySelector('.academyTabs746 [data-key=quick]').click();app.querySelector('[data-unit995="'+k+'"]').click();const go=app.querySelector('.lessonGo996');if(!go?.disabled)throw Error('initial');const svg=app.querySelector('.lessonExample996 svg');if(!svg||!svg.getBoundingClientRect().width)throw Error('diagram');if(k==='book18'&&svg.querySelectorAll('polygon').length!==2)throw Error('triangles');if(k==='book13'&&!svg.textContent.includes('2 + 3 = 5'))throw Error('subtraction');const buttons=[...app.querySelectorAll('.lessonChoices996 button')];const label=b=>{const c=b.cloneNode(true);c.querySelectorAll('rt,rp').forEach(x=>x.remove());return c.textContent.trim()};const good=buttons.find(b=>label(b)===answer);if(!good)throw Error('answer');buttons.find(b=>b!==good).click();if(!go.disabled)throw Error('wrong unlocked');good.click();if(go.disabled)throw Error('right locked');[...app.querySelectorAll('.lesson996 button')].pop().click();if(!app.querySelector('.course995'))throw Error('return')}""",[k,l[3][l[4]]])
   print(w,k,'lesson diagram and answer PASS',flush=True)
 assert not errors,errors;c.close()
