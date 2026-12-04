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
  def bounds(loc):
   r=loc.bounding_box();assert r and r['width']>0 and r['height']>0 and r['x']>=-2 and r['y']>=-2 and r['x']+r['width']<=width+2 and r['y']+r['height']<=height+2,r;return r
  for kind,expr in [('kanji','writingOpen59("1",0)'),('stroke','traceOpen122("一",1)'),('guide','strokeOpen113("一",1)'),('kata','kataOpen126("ア",1)'),('kana','kanaTrace19(0)'),('number','traceOpen17(0)')]:
   p.evaluate(expr);assert p.locator('.writing773').count()==1,kind
   visual=p.locator('.writingStage773 > :first-child');r=bounds(visual);assert abs(r['width']-r['height'])<3,r
   if kind=='stroke':
    c=p.locator('#trace122');r=bounds(c);nxt=p.locator('#traceNext600');assert nxt.is_disabled();pts=p.evaluate("()=>{const q=document.querySelector('#trace122').parentElement.querySelector('path.stroke113');return Array.from({length:41},(_,i)=>{let a=q.getPointAtLength(q.getTotalLength()*i/40);return [a.x/110,a.y/110]})}")
    def draw(pts):
     p.mouse.move(r['x']+pts[0][0]*r['width'],r['y']+pts[0][1]*r['height']);p.mouse.down()
     for x,y in pts[1:]:p.mouse.move(r['x']+x*r['width'],r['y']+y*r['height'])
     p.mouse.up()
    draw(pts[::-1]);assert nxt.is_disabled();draw(pts);assert nxt.is_enabled(),p.locator('#hint123').inner_text();p.locator('#clear122').click();assert nxt.is_disabled()
   elif kind=='kanji':
    p.locator('#writingToggle59').click();assert p.locator('#writingGuide59').evaluate("e=>e.style.visibility==='hidden'");p.locator('#writingToggle59').click()
    p.locator('#writingClear59').click()
   elif kind in ['kana','number']:
    c=p.locator('.writingStage773 canvas');r=bounds(c);p.mouse.move(r['x']+r['width']*.3,r['y']+r['height']*.3);p.mouse.down();p.mouse.move(r['x']+r['width']*.7,r['y']+r['height']*.7,steps=5);p.mouse.up();assert c.evaluate("e=>e.getContext('2d').getImageData(0,0,400,400).data.some(x=>x>0)")
   if width==844:p.screenshot(path=str(root/f'docs/dev776-reg773-{kind}.png'))
   print('PASS',width,kind,'scene and practice',flush=True)
  for grade in '23456':
   p.evaluate(f'writingOpen59("{grade}",0)');assert p.locator('.writing773').count()==1;assert p.locator('#wholeCheck683').is_hidden();bounds(p.locator('#writingCanvas59'));p.locator('#writingToggle59').click();assert p.locator('#writingGuide59').evaluate("e=>e.style.visibility==='hidden'");print('PASS',width,'kanji grade',grade,flush=True)
  for kind,expr,button in [('library','libraryStart55("3")','button[onclick^="libraryAnswer55"]'),('column','columnStart58()','button[onclick^="columnAnswer58"]'),('castle','castleStart56()','.castleGrid56 button'),('potion','potionStart110()','button[onclick="potionMove110(1)"]'),('money','shopStart53()','button[onclick^="shopKey53"]'),('kana','shopKanaStart130()','button[onclick^="shopKanaPick130"]'),('reading','readStart136(0)','button[onclick^="readPick136"]'),('sequence','seqStart137(0)','button[onclick^="seqPick137"]'),('particle','partStart138()','button[onclick^="partPick138"]'),('sentence','sentStart139()','button[onclick^="sentPick139"]'),('feeling','feelStart140()','button[onclick^="feelPick140"]')]:
   p.evaluate(expr);assert p.locator('.hands-'+kind+'763').count()==1,kind
   p.locator(button).first.click();assert p.locator('.hands-'+kind+'763').count()==1,kind
   if width==844:p.screenshot(path=str(root/f'docs/dev776-reg773-activity-{kind}.png'))
   print('PASS',width,kind,'activity input',flush=True)
  assert not errors,errors;p.close()
 b.close()
