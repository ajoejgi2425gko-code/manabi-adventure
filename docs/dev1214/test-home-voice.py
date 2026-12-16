from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)

import json
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[]
 p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort())
 p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)

 p.evaluate("()=>{s.events740={...s.events740,school:true};s.voiceEnabled1107=true;home();window.played=[];const old=Audio.prototype.play;Audio.prototype.play=function(){window.played.push(this.src);return old.call(this)} }")
 for who,n in [('Ribbon',4),('Mity',3)]:
  for i in range(n):
   p.locator('.home'+who+'744').click(force=True);p.wait_for_timeout(150)
   print(who,i,p.locator('.homeSpeech744').inner_text(),p.evaluate('played.at(-1)'),flush=True)
   assert p.evaluate('played.length')== (i+1 if who=='Ribbon' else 5+i)
 p.evaluate('s.voiceEnabled1107=false');p.locator('.homeRibbon744').click(force=True);assert p.evaluate('played.length')==7
 print('errors',errors,flush=True);assert not errors;c.close()
