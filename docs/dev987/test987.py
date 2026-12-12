from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1]); html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testFail=false;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(testFail)throw new Error('test quota');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)


with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 result=p.evaluate("""()=>{let n=0;for(const [id,path] of Object.entries(HMDev987.art)){s.hmDressOwned644=[Number(id)];s.hmDressActive644=Number(id);s.hmCloset866={active:false};if(learningPortrait292(outfit240(),'success')!==path)throw Error(id+' success');for(const [mode,mood] of [['ready','think'],['hint','think'],['retry','worried']])if(learningPortrait292(outfit240(),mode)!==HMDev984.art[id][mood])throw Error(id+mode);n+=4;s.hmDressOwned644=[];if(learningPortrait292(outfit240(),'success')===path)throw Error('unowned');n++}return n}""");assert not errors,errors;print(result);c.close()
