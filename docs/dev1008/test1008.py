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
  p.evaluate("()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];hmCommit865(n);s.hmDressOwned644=[5];s.hmDressActive644=5;s.hmCloset866={active:false};s.friendLooks552={aqua:friendLooks552.aqua.indexOf('art703-3099-06.webp'),flare:friendLooks552.flare.indexOf('art703-3100-06.webp'),flora:friendLooks552.flora.indexOf('flora663-6.webp'),luna:friendLooks552.luna.indexOf('art703-3102-06.webp'),stella:1};hmFriendClub()}")
  for f in ['aqua','flare','flora','luna','stella']:
   p.locator(f'[data-friend734="{f}"]').click()
   assert p.locator('.portrait734 img').get_attribute('src')==p.evaluate("f=>'assets/'+friendLook552(f)",f)
   before=p.evaluate('()=>JSON.stringify([s.friendLooks552,s.hmDressActive644,s.hmRoomCoord638,s.hmCloset866])')
   p.get_by_role('button',name='おちゃかい',exact=True).click()
   assert p.locator('.teaStage622 > img.host688').get_attribute('src')=='assets/tea1004-ribbon-seat.webp'
   assert p.locator('.teaStage622 > img.seat688').evaluate_all('async a=>{await Promise.all(a.map(x=>x.decode()));return a.length===2&&a.every(x=>x.naturalWidth>0)}')
   if f in ['aqua','flare','flora','luna']:
    assert p.locator('.teaStage622 > img.guest688').get_attribute('src')=='assets/tea1004-'+f+'-seat.webp'
   assert p.evaluate('()=>{const a=app.querySelector(".teaStage622").getBoundingClientRect(),b=app.querySelector(".sceneTeaControls714").getBoundingClientRect();return a.right<=b.left+1||a.bottom<=b.top+1}')
   if f=='aqua':
    assert p.locator('.teaStage622 > img.guest688').get_attribute('src')=='assets/tea1004-aqua-seat.webp'
    p.screenshot(path=str(D/'docs/dev1008'/f'tea-{width}.png'))
   p.locator('button[onclick="teaServe357(\'cake\')"]').click()
   assert p.evaluate('()=>JSON.stringify([s.friendLooks552,s.hmDressActive644,s.hmRoomCoord638,s.hmCloset866])')==before
   p.locator('.teaBack739').click()
   assert p.locator(f'[data-friend734="{f}"]').get_attribute('aria-pressed')=='true'
   print(width,f,'portrait/seat/decode/save/back PASS',flush=True)
  p.evaluate('()=>{s.hmCloset866.active=true;s.friendLooks552.aqua=1;hmFriendClub()}')
  p.locator('[data-friend734="aqua"]').click();p.get_by_role('button',name='おちゃかい',exact=True).click()
  assert p.locator('.teaStage622 > img.host688').get_attribute('src')=='assets/ch-ribbon-casual-seat688.webp'
  assert p.locator('.teaStage622 > img.guest688').get_attribute('src')=='assets/ch-aqua-casual-seat692.webp'
  p.locator('.teaBack739').click()
  print(width,'parts fallback PASS',flush=True)
  p.evaluate("()=>{s.eventCG710=Object.keys(HMCG710).slice(0,12);hmDiary()}")
  p.locator('.albumGrid759 button').first.click()
  for _ in range(7): p.locator('.albumNext860').click()
  file=p.locator('.albumFull759').get_attribute('data-cg')
  p.locator('.albumHead759 button').get_by_text('‹ もどる',exact=True).click()
  assert p.locator('.albumGrid759 img').evaluate_all('(a,f)=>a.some(x=>x.src.endsWith(f))',file)
  p.locator('.albumHead759 button').get_by_text('‹ もどる',exact=True).click()
  assert p.locator('[data-friend734="aqua"]').get_attribute('aria-pressed')=='true'
  print(width,'album current image page/back PASS',flush=True)
 assert not errors,errors
 c.close()
