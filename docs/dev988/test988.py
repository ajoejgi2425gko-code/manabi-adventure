from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1]); html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testFail=false;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(testFail)throw new Error('test quota');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)



with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 result=p.evaluate("""()=>{let n=0,unique=0;for(const [g,rs] of Object.entries(HMDev988.rows))for(const [k,name,b] of rs){const group=gradeGroups100(g);if(!group.lang.includes(k)||group.math.includes(k))throw Error(k+' menu');let seen=new Set(),last;for(let i=0;i<100;i++){let q=question(k),row=b.find(r=>r[0]===q.t);if(!row||q.c!==row[1]||!q.opts.includes(q.c)||new Set(q.opts).size!==q.opts.length||q.hint!==row[3]||last===q.t)throw Error(k+JSON.stringify(q));last=q.t;seen.add(q.t);n++}if(seen.size!==b.length)throw Error(k+' coverage');unique+=seen.size}return {n,unique}}""");assert not errors,errors;print(result);c.close()
