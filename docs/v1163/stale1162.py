from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>delete Array.prototype.at;delete Array.prototype.flatMap;delete Object.hasOwn;window.structuredClone=undefined;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)










 p.evaluate("""()=>{stopStoryVoice611();s.storyAutoVoice611=false;s.voiceEnabled1107=true;window.audioLog=[];window.Audio=class{constructor(path){this.path=path;this.paused=true;this.ended=false;audioLog.push(this)}play(){this.paused=false;return Promise.resolve()}pause(){this.paused=true}};window.speechLog=[];window.cancelLog=[];hmUtterance1015=(text,who)=>({text,who});Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speak(u){speechLog.push(u)},cancel(){cancelLog.push(1)},get speaking(){return false}}});replayMagic374()}""")
 p.wait_for_timeout(150)
 p.evaluate("()=>{const d=app.querySelector('.introDialog740');speak(d.querySelector('p').innerHTML,d.querySelector('strong').textContent)}")
 assert p.evaluate("audioLog.length+speechLog.length===1");before_cancel=p.evaluate("cancelLog.length");print(p.evaluate("({audio:audioLog.length,speech:speechLog.map(x=>x.text)})"),flush=True)
 p.get_by_text('へんしん！',exact=True).click()
 p.wait_for_timeout(150)
 print("cancel before/after",before_cancel,p.evaluate("cancelLog.length"),flush=True)
 assert p.evaluate("cancelLog.length")>before_cancel,'old manual audio continues after in-place dialogue change'
 assert not errors,errors;c.close()
