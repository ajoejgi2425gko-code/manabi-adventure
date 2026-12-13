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
   p.locator('button[onclick="friendshipFinish510()"]').click()
   p.locator(f'[data-memory1004="{f}"]').click()
   before=p.evaluate('()=>JSON.stringify(hmState().friendship510)')
   p.locator('.memory1004 button[onclick="hmDiary()"]').click()
   assert p.locator('.albumList759').count()==1
   p.locator('.albumHead759 button').get_by_text('‹ もどる',exact=True).click()
   assert p.locator('.memory1004').get_attribute('data-memory-friend1005')==f
   p.locator('.top734 button').get_by_text('‹ なかま',exact=True).click()
   assert p.locator(f'[data-friend734="{f}"]').get_attribute('aria-pressed')=='true'
   assert p.evaluate('()=>JSON.stringify(hmState().friendship510)')==before
   print(width,f,'album back PASS',flush=True)
  p.evaluate("()=>{s.hmCloset866={active:true,parts:{...HMCloset866.defaults,top:'knit',hair:'bob',leg:'pink',shoe:'socks'}};playRoom()}")
  p.wait_for_function("()=>{const e=document.querySelector('.dressStage284');return e?.dataset.partsWardrobe1005===HMCloset866.key(s.hmCloset866.parts)}")
  assert p.locator('.wardrobeCanvas1005').evaluate("e=>e.width===1024&&e.height===1536&&e.getBoundingClientRect().width>0")
  assert p.locator('.dressGrid284 button[aria-pressed=true]').count()==0
  assert p.locator('.jewelCard774:not(:disabled)').count()==0
  before=p.evaluate('()=>JSON.stringify(s.hmCloset866)')
  p.locator('[data-parts866]').click()
  p.wait_for_function("()=>!!document.querySelector('.closet866')?.dataset.ready866")
  p.locator('.top866 button').get_by_text('‹ もどる',exact=True).click()
  p.wait_for_function("()=>document.querySelector('.dressStage284')?.dataset.partsWardrobe1005===HMCloset866.key(s.hmCloset866.parts)")
  assert p.evaluate('()=>JSON.stringify(s.hmCloset866)')==before
  p.locator('[data-off866]').click()
  assert p.evaluate('()=>s.hmCloset866.active===false')
  assert p.locator('.dressStage284').get_attribute('data-parts-wardrobe1005') is None
  print(width,'parts closet display/back/off PASS',flush=True)
 assert not errors,errors
 c.close()
