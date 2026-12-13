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
  p.evaluate("()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];n.life.bonds.aqua=5;n.life.bonds.flare=2;n.letters=[];n.keepsakes=[];hmCommit865(n);hmFriendClub()}")
  p.locator('[data-friend734="aqua"]').click()
  assert p.locator('[data-letter1010="aqua"]').count()==1
  p.locator('[data-letter1010="aqua"]').click()
  assert p.locator('.screen734 .letters1010').count()==1
  assert p.locator('[data-letter-friend1010="flare"] button').count()==0
  p.evaluate('()=>{window.oldSave1010=save;save=()=>false}')
  p.locator('[data-letter-friend1010="aqua"] button').click()
  assert p.evaluate('()=>!HMLetters.read(hmState().letters).includes("aqua")')
  assert p.locator('.friendSave865').count()==1
  p.evaluate('()=>{save=window.oldSave1010}')
  p.locator('[data-letter-friend1010="aqua"] button').click()
  assert p.evaluate('()=>HMLetters.read(hmState().letters).includes("aqua")&&HMKeepsakes.available(hmState(),"aqua")')
  assert p.locator('[data-letter-friend1010="aqua"] button').count()==0
  p.locator('.top734 button').filter(has_text="‹ なかま").click()
  assert p.locator('[data-friend734="aqua"]').get_attribute('aria-pressed')=='true'
  p.locator('[data-letter1010="aqua"]').click()
  assert p.locator('[data-letter-friend1010="aqua"] small').count()==1
  p.locator('.top734 button').filter(has_text="‹ なかま").click()
  p.locator(".roster734 button").filter(has_text="宝物たからもの箱").click()
  p.locator('button[onclick="hmKeepsakeCollect(\'aqua\')"]').click()
  assert p.evaluate('()=>HMKeepsakes.read(hmState().keepsakes).includes("aqua")')
  print(width,'letter lock, failure rollback, collect, reread, back, keepsake unlock and collect PASS',flush=True)
 assert not errors,errors
 c.close()
