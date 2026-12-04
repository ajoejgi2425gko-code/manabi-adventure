from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
shim='<script>const mem772={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem772[k]??null,setItem:(k,v)=>mem772[k]=String(v),removeItem:k=>delete mem772[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(844,390),(667,375),(1366,768)]:
  if len(sys.argv)>1 and int(sys.argv[1])!=width:continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(5000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm773.test/**',route);p.set_content('<base href="https://hm773.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("""()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.adventure={...n.adventure,cleared:['pond','star']};hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.hmCatalog349={owned:Object.keys(HMCatalog349.items),active:{}};s.roomMity735=true;s.roomFriend736='aqua';save();}""")
  p.evaluate("s.storyAutoVoice611=false;s.limit=999")
  cases=[('shape', 'shapeStart149()', 'button[onclick="shapeCheck149()"]'), ('ribbon', 'ribbonStart150()', 'button[onclick="ribbonAlign150()"]'), ('area', 'areaStart151()', 'button[onclick="areaFill151(0)"]'), ('water', 'waterStart152()', 'button[onclick="waterPour152(0)"]'), ('carry', 'carryStart145()', 'button[onclick="carryCheck145()"]'), ('borrow', 'borrowStart146()', 'button[onclick="borrowCheck146()"]'), ('parade', 'paradeStart156()', 'button[onclick^="paradePick156"]'), ('bus', 'busStart157()', 'button[onclick="busCheck157()"]'), ('place', 'placeStart158()', 'button[onclick="placeCheck158()"]'), ('exchange', 'exchangeStart164()', 'button[onclick^="exchangePredict166"]'), ('ten', 'tenStart143()', 'button[onclick="tenCheck143()"]'), ('scene', 'sceneStart147()', 'button[onclick^="scenePick147"]'), ('fruit', 'fruitStart153()', 'button[onclick^="fruitSort153"]'), ('library', 'libraryStart55("3")', 'button[onclick^="libraryAnswer55"]'), ('column', 'columnStart58()', 'button[onclick^="columnAnswer58"]'), ('castle', 'castleStart56()', '.castleGrid56 button'), ('potion', 'potionStart110()', 'button[onclick="potionMove110(1)"]'), ('money', 'shopStart53()', 'button[onclick^="shopKey53"]'), ('kana', 'shopKanaStart130()', 'button[onclick^="shopKanaPick130"]'), ('reading', 'readStart136(0)', 'button[onclick^="readPick136"]'), ('sequence', 'seqStart137(0)', 'button[onclick^="seqPick137"]'), ('particle', 'partStart138()', 'button[onclick^="partPick138"]'), ('sentence', 'sentStart139()', 'button[onclick^="sentPick139"]'), ('feeling', 'feelStart140()', 'button[onclick^="feelPick140"]')]
  for kind,expr,selector in cases:
   p.evaluate(expr)
   q=p.locator('.hands-'+kind+'763.teacher784');assert q.count()==1,kind
   assert q.locator('.handsActions763 button[onclick="adventureMenu57()"]',has_text='王国へ戻る').count()==0
   assert q.locator('.teacherPortrait784').evaluate('i=>i.decode().then(()=>i.naturalWidth>0)')
   assert q.locator('.ribbon784').evaluate('i=>i.decode().then(()=>i.naturalWidth>0)')
   hint=q.locator('.hint784')
   before=p.evaluate('JSON.stringify(s)')
   hint.click()
   assert hint.get_attribute('aria-expanded')=='true'
   assert q.locator('.teacherMessage784').inner_text()!='こまったら ヒントを きいてね。'
   assert p.evaluate('JSON.stringify(s)')==before
   hint.click();assert hint.get_attribute('aria-expanded')=='false';assert p.evaluate('JSON.stringify(s)')==before
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1&&document.documentElement.scrollHeight<=innerHeight+1')
   if width==844 and kind in ['shape','reading','fruit','column','potion','sequence']:p.screenshot(path=str(root/f'docs/dev786-{kind}.png'))
   q.locator(selector).first.click()
   assert p.locator('.hands-'+kind+'763.teacher784').count()==1,kind
   assert not errors,errors
   print('PASS',width,kind,'hint + input',flush=True)
  p.close()
 b.close()
