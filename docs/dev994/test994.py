from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1]); html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testFail=false;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(testFail)throw new Error('test quota');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)





with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 result=p.evaluate("""()=>{let n=0;for(const [g,rs] of Object.entries(HMDev990.rows))for(const [k] of rs){if(!gradeGroups100(g).math.includes(k))throw Error(k);for(let i=0;i<100;i++){let q=question(k);if(q.opts.length!==3||!q.opts.includes(q.c)||!q.v.includes('hmGraph990')||!q.hint)throw Error(k+JSON.stringify(q));n++}}return n}""");print('generated',result)
 stats=p.evaluate("""()=>{let kinds=new Set(),shapes=new Set(),zero=false;for(let i=0;i<1000;i++){let q=question('line990');let v=[...q.v.matchAll(/<circle cx="\d+" cy="(\d+)"/g)].map(x=>(180-Number(x[1]))/14);if(v.length!==3)throw Error('graph');let expected=q.t.includes('差')?Math.abs(v[2]-v[0]):q.t.includes('いちばん')?Math.max(...v):v[1];if(q.c!==expected||q.opts.length!==3||new Set(q.opts).size!==3||!q.opts.includes(q.c)||q.opts.some(x=>x<0))throw Error(JSON.stringify(q));kinds.add(q.t);shapes.add(v[0]<v[1]&&v[1]<v[2]?'up':v[0]>v[1]&&v[1]>v[2]?'down':v[0]===v[1]&&v[1]===v[2]?'flat':'mixed');if(q.c===0)zero=true}if(kinds.size!==3||shapes.size!==4||!zero)throw Error('coverage');return {n:1000,kinds:[...kinds],shapes:[...shapes],zero}}""");print(stats)
 for k in ['bar990','line990','rate990','frequency990']:
  p.evaluate("k=>{s.studyLimitEnabled709=false;start(k)}",k);p.locator('.hmGraph990').wait_for();wrong=p.evaluate('session.q.opts.findIndex(x=>x!==session.q.c)');p.locator('#choice'+str(wrong)).click();correct=p.evaluate('session.q.opts.indexOf(session.q.c)');p.locator('#choice'+str(correct)).click();assert p.evaluate('session.locked');print('DOM wrong/correct',k)
 for k in ['circle3986','areaL986','rhombus986','parallel992']:
  p.evaluate("k=>{for(let i=0;i<100;i++){let q=question(k);if(!q.v.includes('<svg')||!q.opts.includes(q.c)||q.opts.length!==3)throw Error(k)};start(k)}",k)
  if k=='parallel992':
   p.locator('.hmShape992').wait_for(); correct=p.evaluate('session.q.c'); wrong=next(x for x in 'ABC' if x!=correct);p.get_by_role('button',name='図'+wrong,exact=True).click();assert not p.evaluate('session.locked');p.get_by_role('button',name='図'+correct,exact=True).click();assert p.evaluate('session.locked')
  print('geometry 100',k)
 stats=p.evaluate("""()=>{let sides=new Set(),angles=new Set();for(let i=0;i<500;i++){let q=question('protractor993');let b=Number(q.v.match(/data-bearing="(\d+)"/)[1]),l=q.v.includes('data-left="true"');if(q.c!==(l?180-b:b)||q.opts.length!==3||new Set(q.opts).size!==3||!q.opts.includes(q.c))throw Error(JSON.stringify(q));sides.add(l);angles.add(q.c)}if(sides.size!==2||angles.size!==17||!gradeGroups100('4').math.includes('protractor993'))throw Error('coverage');return {n:500,sides:sides.size,angles:angles.size}}""");print('protractor',stats)
 p.evaluate("start('protractor993')");p.locator('.hmAngle993').wait_for();wrong=p.evaluate('session.q.opts.findIndex(x=>x!==session.q.c)');p.locator('#choice'+str(wrong)).click();assert not p.evaluate('session.locked');correct=p.evaluate('session.q.opts.indexOf(session.q.c)');p.locator('#choice'+str(correct)).click();assert p.evaluate('session.locked');print('protractor DOM wrong/correct passed')
 stats=p.evaluate("""()=>{let n=0;for(let i=0;i<200;i++){let q=question('prism994');let a=+q.v.match(/data-a="(\d+)"/)[1],b=+q.v.match(/data-b="(\d+)"/)[1],h=+q.v.match(/data-h="(\d+)"/)[1];if(q.c!==a*b*h||new Set(q.opts).size!==3||!q.opts.includes(q.c))throw Error('prism');q=question('drawAngle994');if(q.c!==+q.v.match(/data-target="(\d+)"/)[1]||!q.opts.includes(q.c))throw Error('angle');n+=2}return n}""");print('new independent question checks',stats)
 p.evaluate("start('drawAngle994')");p.locator('.hmDraw994').wait_for();p.locator('.hmDraw994 input').fill('0');p.get_by_role('button',name='この角度で決定').click();assert not p.evaluate('session.locked');assert p.locator('.hmFeedback994').inner_text();target=p.evaluate('session.q.c');p.locator('.hmDraw994 input').fill(str(target));p.get_by_role('button',name='この角度で決定').click();assert p.evaluate('session.locked');print('angle range wrong/correct DOM passed')
 p.evaluate("start('prism994')");p.locator('.hmPrism994').wait_for();p.locator('#choice'+str(p.evaluate('session.q.opts.indexOf(session.q.c)'))).click();assert p.evaluate('session.locked');print('prism DOM correct passed')
 assert not errors,errors;c.close()
