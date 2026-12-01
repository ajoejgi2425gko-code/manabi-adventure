from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block');page.set_default_timeout(5000)
  import re,base64
  def asset(m):
   f=root/m[1];return 'data:image/'+('webp' if f.suffix=='.webp' else 'png')+';base64,'+base64.b64encode(f.read_bytes()).decode() if f.is_file() else m[0]
  html=(root/'index.html').read_text()
  html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\/script')+'</script>',html)
  html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ re.sub(r'\.\./(assets/[\w.-]+)',asset,(root/m[1]).read_text())+'</style>',html)
  page.set_content('<script>let store565={};Object.defineProperty(window,"localStorage",{value:{getItem(k){return store565[k]||null},setItem(k,v){store565[k]=v},removeItem(k){delete store565[k]}}})</script>'+html,wait_until='domcontentloaded')

  for ch in ['一','口','山']:
   page.evaluate('(ch)=>traceOpen122(ch,1)',ch)
   c=page.locator('#trace122'); c.scroll_into_view_if_needed(); box=c.bounding_box(); nxt=page.locator('#traceNext600'); assert nxt.is_disabled()
   pts=page.evaluate('''()=>{let p=document.querySelector('#trace122').parentElement.querySelector('path.stroke113');return Array.from({length:41},(_,i)=>{let q=p.getPointAtLength(p.getTotalLength()*i/40);return [q.x/110,q.y/110]})}''')
   def draw(pts):
    page.mouse.move(box['x']+pts[0][0]*box['width'],box['y']+pts[0][1]*box['height']);page.mouse.down()
    for x,y in pts[1:]:page.mouse.move(box['x']+x*box['width'],box['y']+y*box['height'])
    page.mouse.up()
   draw([pts[0]]);assert nxt.is_disabled()
   draw(pts[::-1]);assert nxt.is_disabled()
   draw(pts);assert nxt.is_enabled(),page.locator('#hint123').text_content()
   page.locator('#clear122').click();assert nxt.is_disabled()
  print(width,'3 kanji: blank, tap, reverse rejected; correct accepted; clear resets',flush=True);page.close()
 b.close()
