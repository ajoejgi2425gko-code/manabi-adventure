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
  p.evaluate("()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];s.events740={...s.events740,room:true};n.keepsakes=['aqua'];n.displayKeepsakes=[];hmCommit865(n);hmFriendClub()}")
  for f in ['aqua','flare','flora','luna','stella']:
   p.evaluate("f=>{s.friendLooks552={...s.friendLooks552,[f]:1};hmFriendClub()}",f)
   p.locator(f'[data-friend734="{f}"]').click()
   before=p.evaluate('()=>JSON.stringify([s.friendLooks552,s.hmDressActive644,s.hmRoomCoord638,s.outfit240])')
   p.get_by_role('button',name='おちゃかい',exact=True).click()
   for food in ['cake','cookie','fruit']:
    assert p.locator('.teaStage622 > img.seat688').count()==2
    assert p.locator('.teaStage622 > img.seat688').evaluate_all('async a=>{await Promise.all(a.map(x=>x.decode()));return a.every(x=>x.naturalWidth>0)}')
    p.locator(f'button[onclick="teaServe357(\'{food}\')"]').click()
   assert p.locator('.teaStage622 > img.seat688').count()==2
   assert p.evaluate('()=>JSON.stringify([s.friendLooks552,s.hmDressActive644,s.hmRoomCoord638,s.outfit240])')==before
   print('tea',width,f,'PASS',flush=True)
  p.evaluate('()=>hmFriendClub()')
  p.locator('[data-friend734="aqua"]').click()
  p.locator('.roster734 > button:not([data-friend734])').last.click()
  assert p.locator('.screen734 .treasure1004').count()==1
  p.locator('button[onclick="hmGiftDisplay505(\'aqua\')"]').click()
  assert p.evaluate("()=>HMDisplay.read(hmState().displayKeepsakes,hmState().keepsakes).includes('aqua')")
  assert p.locator('.screen734 .treasure1004').count()==1
  p.locator('button[onclick="hmGiftDisplay505(\'aqua\')"]').click()
  assert not p.evaluate("()=>HMDisplay.read(hmState().displayKeepsakes,hmState().keepsakes).includes('aqua')")
  p.locator('.top734 button').get_by_text('‹ もどる',exact=True).click()
  assert p.locator('[data-friend734="aqua"]').get_attribute('aria-pressed')=='true'
  p.locator('[data-friend734="flare"]').click()
  p.get_by_role('button',name='おへやに よぶ',exact=True).click()
  assert p.locator('.screen734 .treasure1004').count()==1
  assert p.locator('.treasureList1004 button').count()==2
  p.locator('.top734 button').get_by_text('‹ もどる',exact=True).click()
  p.locator('[data-friend734="aqua"]').click()
  p.get_by_role('button',name='おへやに よぶ',exact=True).click()
  assert p.locator('.screen734 .outing1004').count()==1
  assert p.evaluate("()=>s.roomFriend736==='aqua'&&hmState().roomGuests.includes('aqua')&&HMDisplay.read(hmState().displayKeepsakes,hmState().keepsakes).includes('aqua')")
  p.get_by_role('button',name='おへやで あそぶ',exact=True).click()
  assert p.locator('[data-room-resident755="aqua"]').count()==1
  print('treasure/invite',width,'PASS',flush=True)
 assert not errors,errors
 c.close()
