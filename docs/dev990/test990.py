from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1]); html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testFail=false;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(testFail)throw new Error('test quota');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)





with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 result=p.evaluate("""()=>{let n=0;for(const [g,rs] of Object.entries(HMDev990.rows))for(const [k] of rs){if(!gradeGroups100(g).math.includes(k))throw Error(k);for(let i=0;i<100;i++){let q=question(k);if(q.opts.length!==3||!q.opts.includes(q.c)||!q.v.includes('hmGraph990')||!q.hint)throw Error(k+JSON.stringify(q));n++}}return n}""");print('generated',result)
 for k in ['bar990','line990','rate990','frequency990']:
  p.evaluate("k=>{s.studyLimitEnabled709=false;start(k)}",k);p.locator('.hmGraph990').wait_for();wrong=p.evaluate('session.q.opts.findIndex(x=>x!==session.q.c)');p.locator('#choice'+str(wrong)).click();correct=p.evaluate('session.q.opts.indexOf(session.q.c)');p.locator('#choice'+str(correct)).click();assert p.evaluate('session.locked');print('DOM wrong/correct',k)
 assert not errors,errors;c.close()
