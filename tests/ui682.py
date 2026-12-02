from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
def init(page,store={}):
 page.set_content('<base href="http://hm.test/"><script>window.store='+json.dumps(store,ensure_ascii=False)+';Object.defineProperty(window,"localStorage",{value:{getItem(k){return store[k]??null},setItem(k,v){store[k]=v},removeItem(k){delete store[k]}}});window.confirm=()=>true;window.alert=()=>{};</script>'+html,wait_until='domcontentloaded')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in (320,390,768):
  page=b.new_page(viewport={'width':w,'height':900},service_workers='block');page.set_default_timeout(7000)
  page.route('http://hm.test/**',lambda r:r.fulfill(path=str(root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html'))) if (root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html')).is_file() else r.abort());init(page)
  page.evaluate("gradeMenu45('1','lang')")
  page.locator('button[onclick="schoolLaunch60(\'1\',\'writingOpen59\')"]').first.click()
  page.locator('#writingPick59').select_option('38');page.locator('#writingRecall192').click()
  assert page.locator('#writingGuide59').evaluate('(e)=>getComputedStyle(e).visibility')=='hidden'
  assert page.locator('#writingLinks193 button').last.is_visible()
  if w==390:page.screenshot(path=str(root/'docs/dev682-kanji.png'),full_page=True)
  page.locator('#writingLinks193 button').last.click();assert page.locator('#trace122').is_visible();assert page.locator('#traceNext600').is_disabled()
  c=page.locator('#trace122');c.scroll_into_view_if_needed();box=c.bounding_box();pts=page.evaluate('''()=>{let p=document.querySelector('#trace122').parentElement.querySelector('path.stroke113');return Array.from({length:41},(_,i)=>{let q=p.getPointAtLength(p.getTotalLength()*i/40);return [q.x/110,q.y/110]})}''')
  def draw(pts):
   page.mouse.move(box['x']+pts[0][0]*box['width'],box['y']+pts[0][1]*box['height']);page.mouse.down()
   for x,y in pts[1:]:page.mouse.move(box['x']+x*box['width'],box['y']+y*box['height'])
   page.mouse.up()
  draw([pts[0]]);assert page.locator('#traceNext600').is_disabled();draw(pts[::-1]);assert page.locator('#traceNext600').is_disabled();draw(pts);assert page.locator('#traceNext600').is_enabled(),page.locator('#hint123').inner_text()
  if w==390:page.screenshot(path=str(root/'docs/dev682-trace.png'),full_page=True)
  page.locator('.writingNav682 button').first.click();assert page.locator('.gradeTabs100 button[aria-pressed="true"]').evaluate('(e)=>{let c=e.cloneNode(true);c.querySelectorAll("rt,rp").forEach(x=>x.remove());return c.textContent.trim()}')=='国語'
  page.evaluate("s.hmEconomy={...hmWallet295(),jewels:500};s.hmRoomCoord638='bpb';hmPersonalRoom()")
  assert page.locator('.room348 button').filter(has_text=re.compile('^きせかえ$')).count()==1
  page.locator('button[onclick="roomWardrobe682()"]').click();assert page.locator('.roomWardrobe682 .choice301').count()==3
  if w==390:page.screenshot(path=str(root/'docs/dev682-wardrobe.png'),full_page=True)
  page.locator('.roomWardrobe682 button[onclick="roomCoordOpen638()"]').click();assert page.locator('.coordRow638').count()==3
  page.evaluate("roomCoordPick638(0,'p');roomCoordSave638()");assert page.evaluate("s.hmRoomCoord638==='ppb'")
  page.locator('button[onclick="roomWardrobe682()"]').click();page.locator('.roomWardrobe682 button[onclick="dressRoom644()"]').click();page.evaluate('dressBuy644(1)');assert page.evaluate('s.hmDressActive644===1 && HMDress644.read(s.hmDressOwned644).includes(1)')
  page.locator('button[onclick="roomWardrobe682()"]').click();page.locator('button[onclick="dressReset644()"]').click();assert page.evaluate('!s.hmDressActive644 && HMDress644.read(s.hmDressOwned644).includes(1)')
  if w==390:page.screenshot(path=str(root/'docs/dev682-room.png'),full_page=True)
  page.evaluate("s.hmIntro302=undefined;hmIntro302()")
  r,m=page.locator('.introScene682 img').evaluate_all('(es)=>es.map(e=>[e.getBoundingClientRect().width,e.getBoundingClientRect().height])');assert m[1]/r[1]<.55 and m[0]/r[0]<.65
  if w==390:page.screenshot(path=str(root/'docs/dev682-intro.png'),full_page=True)
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1');print(w,'kanji recall, trace rejection/acceptance, return, wardrobe, color save, dress ownership/reset, intro scale PASS',flush=True);page.close()
 b.close()
