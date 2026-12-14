from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>delete Array.prototype.at;delete Array.prototype.flatMap;delete Object.hasOwn;window.structuredClone=undefined;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)








 for w,h in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':w,'height':h})
  for f in ['aqua','flare','flora','luna','stella']:
   for step,mood in [(1,'resolve'),(2,'think')]:
    p.evaluate("([f,step])=>{s.outfit240=0;s.storyAutoVoice611=false;hmFriendRun={owner:s,f,choice:null,step913:step,end913:0};hmFriendStoryRender()}",[f,step])
    pic=p.locator('img[src="assets/ribbon-casual-'+mood+'.webp"]')
    if pic.count()==0:
     # Use the normal clothing explicitly, through the game wardrobe state.
     print('current wardrobe',p.evaluate('outfit240()'),flush=True)
     raise AssertionError('missing ribbon portrait')
    assert pic.first.evaluate('async i=>{await i.decode();return i.naturalWidth>0}')
    if step==1 and f in ['aqua','flare']:
     friend=p.locator('img[src="assets/ch-'+f+'-casual-worried.webp"]')
     assert friend.first.evaluate('async i=>{await i.decode();return i.naturalWidth>0}')
    print(w,f,step,'portrait decoded PASS',flush=True)
 assert not errors,errors;c.close()
