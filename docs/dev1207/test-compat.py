from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim+'<script>delete Object.fromEntries;delete Object.hasOwn;delete Array.prototype.at;delete Array.prototype.flat;delete Array.prototype.flatMap;delete Element.prototype.replaceChildren;delete DocumentFragment.prototype.replaceChildren;</script>',1)

import json
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[]
 p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort())
 p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)

 p.evaluate("""()=>{if(Object.fromEntries([['x',2]]).x!==2||Object.fromEntries([['__proto__',7]])['__proto__']!==7||[1,[2,[3]]].flat(2).join()!=='1,2,3'||[1,2].flatMap(x=>[x,x]).join()!=='1,1,2,2'||[1,2].at(-1)!==2||[1].at(Infinity)!==undefined||!Object.hasOwn({a:1},'a'))throw Error('compat API');const e=document.createElement('div');e.appendChild(document.createElement('b'));e.replaceChildren('abc');if(e.textContent!=='abc'||e.children.length)throw Error('replaceChildren');}""")
 print('PASS compat APIs',flush=True)
 for w,h in [(320,568),(390,844),(844,390),(1298,519)]:
  p.set_viewport_size({'width':w,'height':h})
  r=p.evaluate("""()=>{s.events740={...s.events740,school:true};s.studyLimitEnabled709=false;s.grade='1';start('book1');return {k:session?.k,q:session?.q,marked:!!app.querySelector('.practice1206')}}""")
  print(w,r,flush=True)
  assert r['marked']
  p.evaluate("""()=>{const z=session;const good=z.q.opts.indexOf(z.q.c),bad=z.q.opts.findIndex(x=>x!==z.q.c);const b=document.getElementById('choice'+bad);b.click();if(b.dataset.answer1206!=='retry')throw Error('retry marker');document.getElementById('choice'+good).click();if(document.getElementById('choice'+good).dataset.answer1206!=='correct')throw Error('correct marker');if(!z.locked)throw Error('not locked');if(b.dataset.answer1206!=='retry')throw Error('retry lost');if([...document.querySelectorAll('.choices button[id^=choice]')].some(x=>!x.disabled))throw Error('choice unlocked');if(document.querySelector('#feedback').dataset.state1206!=='correct')throw Error('feedback');if(document.querySelector('#next button')!==document.activeElement)throw Error('focus');if(document.getElementById('choice'+good).getBoundingClientRect().height<51)throw Error('button size');}""")
  print('PASS',w,flush=True)
 p.evaluate("""()=>{start('book8');if(session.q.game&&app.querySelector('.practice1206'))throw Error('special activity styled');}""")
 print('clock exclusion condition',p.evaluate('()=>({game:session.q.game,marked:!!app.querySelector(".practice1206")})'),flush=True)
 print('errors',errors,flush=True);assert not errors
 c.close()
