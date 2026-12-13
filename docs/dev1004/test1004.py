from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)

 for width,height in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':width,'height':height})
  p.evaluate("()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];n.friendship510={};if(!hmCommit865(n))throw Error('setup save');hmFriendClub()}")
  for f in ['aqua','flare','flora','luna','stella']:
   p.locator(f'[data-friend734="{f}"]').click()
   p.locator(f'button[onclick="friendshipOpen510(\'{f}\')"]').click()
   p.locator('button[onclick="friendshipPick510(0)"]').click()
   finish=p.locator('button[onclick="friendshipFinish510()"]')
   assert 'おえる' in finish.inner_text(),finish.inner_text()
   before=p.evaluate('f=>hmState().life.bonds[f]',f)
   finish.click()
   assert p.locator('.friends734').count()==1,(f,p.locator('#app').inner_text()[:400])
   assert p.locator(f'[data-friend734="{f}"]').get_attribute('aria-pressed')=='true'
   assert p.evaluate('f=>friendshipRead510(hmState().friendship510)[f].length===1',f)
   assert p.evaluate('f=>hmState().life.bonds[f]',f)==min(20,before+1)
   p.locator(f'[data-memory1004="{f}"]').click()
   assert p.locator('.screen734 .memory1004').count()==1
   assert p.locator('.memoryPortrait1004 img').evaluate('e=>e.decode().then(()=>e.naturalWidth>0)')
   p.locator(f'button[onclick="friendshipReplay540(\'{f}\',0)"]').click()
   p.locator('button[onclick="friendshipPick510(1)"]').click()
   p.locator('button[onclick="friendshipFinish510()"]') .click()
   assert p.locator('.screen734 .memory1004').count()==1
   assert p.evaluate('f=>friendshipRead510(hmState().friendship510)[f].length===1',f)
   assert p.evaluate('f=>hmState().life.bonds[f]',f)==min(20,before+1)
   p.locator('.top734 button').get_by_text('‹ なかま',exact=True).click()
   assert p.locator(f'[data-friend734="{f}"]').get_attribute('aria-pressed')=='true'
   print(width,f,'PASS',flush=True)
 assert not errors,errors
 c.close()
