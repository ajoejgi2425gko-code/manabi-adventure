from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>delete Array.prototype.at;delete Array.prototype.flatMap;delete Object.hasOwn;window.structuredClone=undefined;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)






 for width,height in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':width,'height':height})
  for f in ['aqua','flare','flora','luna','stella']:
   for choice in [0,1]:
    p.evaluate("""([f,i])=>{hmFriendRun={owner:s,f,choice:null,step913:4,end913:0,replay914:true};hmFriendStoryRender()}""",[f,choice])
    p.locator(f'button[onclick="hmFriendPick({choice})"]').click()
    for _ in range(2): p.locator('button[onclick="hmFriendAdvance913()"]').click()
    expected=p.evaluate("([f,i])=>HMFriendBranch1080[f][i]",[f,choice])
    assert all(x.split("：",1)[1] in p.locator('.friendBubble620').evaluate("e=>{const c=e.cloneNode(true);c.querySelectorAll('rt,rp').forEach(x=>x.remove());return c.textContent}") for x in expected)
    assert p.get_by_text('おはなし 8 / 10',exact=True).is_visible()
    actual=p.locator('.friendBubble620 p').all_text_contents()
    assert len(actual)==4
    assert p.evaluate("([f,i])=>HMFriendEnd913[f][2].concat(HMFriendBranch1080[f][i]).length",[f,choice])==4
    assert expected[0].split('：',1)[1] in p.locator('.friendBubble620 p').nth(2).evaluate("e=>{const c=e.cloneNode(true);c.querySelectorAll('rt,rp').forEach(x=>x.remove());return c.textContent}")
    p.locator('[data-friend-back954]').click()
    assert p.get_by_text('おはなし 7 / 10',exact=True).is_visible()
    p.locator('button[onclick="hmFriendAdvance913()"]').click()
    assert all(x.split("：",1)[1] in p.locator('.friendBubble620').evaluate("e=>{const c=e.cloneNode(true);c.querySelectorAll('rt,rp').forEach(x=>x.remove());return c.textContent}") for x in expected)
    p.locator('button[onclick="hmFriendAdvance913()"]').click()
    p.locator('button[onclick="hmFriendAdvance913()"]').click()
    assert p.get_by_text('おはなし 10 / 10',exact=True).is_visible()
  print(width,'10 branches PASS',flush=True)
 assert not errors,errors
 c.close()
