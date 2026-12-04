from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
shim='<script>const mem766={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem766[k]??null,setItem:(k,v)=>mem766[k]=String(v),removeItem:k=>delete mem766[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'

ANCHORS={'ribbon': [[37, 25, 63, 25], [39, 24, 62, 24], [43, 23, 60, 23], [43, 25, 58, 25]], 'aqua': [[46, 28, 70, 27], [39, 27, 66, 27], [41, 29, 70, 28], [40, 29, 69, 29], [45, 29, 66, 28], [39, 29, 67, 28], [42, 29, 69, 28], [43, 29, 70, 28]], 'flare': [[40, 27, 60, 26], [39, 27, 60, 27], [38, 28, 63, 27], [43, 28, 67, 27], [43, 26, 60, 26], [40, 28, 62, 27], [42, 28, 67, 28], [43, 28, 66, 28]], 'flora': [[45, 23, 67, 23], [44, 22, 65, 22], [44, 25, 67, 24], [43, 25, 68, 24], [45, 24, 60, 24], [44, 25, 68, 24], [44, 25, 67, 24], [44, 25, 66, 24]], 'luna': [[41, 25, 64, 24], [41, 25, 64, 25], [42, 26, 65, 25], [44, 26, 68, 25], [43, 25, 59, 24], [41, 26, 64, 25], [43, 26, 65, 25], [42, 26, 64, 25]], 'stella': [[37, 25, 60, 24], [37, 25, 60, 24], [38, 25, 63, 24], [42, 26, 65, 25], [41, 26, 64, 25], [42, 26, 67, 25]]}
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(844,390),(667,375),(1366,768)]:
  if len(sys.argv)>1 and width!=int(sys.argv[1]):continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(5000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm766.test/**',route)
  p.set_content('<base href="https://hm766.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.adventure={...n.adventure,cleared:['pond','star']};hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.eventCG710=['cg-school749.webp','cg757-c2e5.webp','cg757-c3e1.webp'];s.roomMity735=true;s.roomFriend736='aqua';s.hmJewels517=[];delete s.hmRoomCoord638;delete s.hmDressActive644;let i=0;for(const f of HMRoom755.ids){const a=roomAdapter753(f);HMRoom753.change(a,v=>({...v,positions:[{id:'rug565',x:25+8*i++,y:78,scale:1}]}));}save();hmPersonalRoom()}")
  p.evaluate("()=>{s.outfit240=0;s.hmJewels517=[];s.friendJewels553={};s.hmEarPositions774={};delete s.hmEarActive774;save()}")

  for f in ['ribbon','aqua','flare','flora','luna','stella']:
   count=p.evaluate("4" if f=='ribbon' else f"friendLooks552['{f}'].length")
   for i in range(count):
    p.evaluate(f"s.hmEarActive774=false;choose240({i})" if f=='ribbon' else f"friendDress552('{f}',{i})")
    panel=p.locator('[data-wardrobe774='+f+']');panel.locator('[data-tab761=accessory]').click()
    card=panel.locator('[data-jewel-card774="a703-3"]')
    if card.get_attribute('aria-pressed')!='true':card.click()
    ears=panel.locator('[data-ear774]');assert ears.count()==2,(f,i)
    a=ears.evaluate_all("a=>a.map(x=>[parseFloat(x.style.left),parseFloat(x.style.top)])")
    expected=ANCHORS[f][i];assert a==[expected[:2],expected[2:]],(f,i,a)
    assert ears.locator('img').evaluate_all('a=>Promise.all(a.map(i=>i.decode().then(()=>i.naturalWidth>0)))')==[True,True]
    left=panel.locator('[data-ear774=left]');left.focus();left.press('ArrowLeft')
    assert p.evaluate(f"s.hmEarPositions774['{f}'][{i}].left[0]")==expected[0]-1
    p.evaluate('playRoom()' if f=='ribbon' else f"friendDress552('{f}')")
    panel.locator('[data-tab761=accessory]').click()
    assert panel.locator('[data-ear774=left]').evaluate('e=>parseFloat(e.style.left)')==expected[0]-1
    left=panel.locator('[data-ear774=left]');left.focus();panel.locator('.jewelAdjust774').get_by_role('button',name='もとの ばしょ',exact=True).click()
    assert left.evaluate('e=>parseFloat(e.style.left)')==expected[0]
    if i==0 and width==844:p.screenshot(path=str(root/f'docs/dev786-{f}.png'))
    print('PASS',width,f,i,'anchor, adjust, rerender, reset',flush=True)
  assert not errors,errors
  p.close()
 b.close()
