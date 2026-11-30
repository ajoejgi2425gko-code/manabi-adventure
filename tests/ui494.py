from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  for outfit,dress in [(2,'star'),(3,'moon'),(4,'flower')]:
   page=b.new_page(viewport={'width':width,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
   page.evaluate('o=>{s.outfit240=o;s.hmDress314=true;hmStart("c1e1");hmRun.line=HMCore.episodes[0].lines.length;hmRender()}',outfit)
   assert page.evaluate("outfit240()") == outfit
   def check(selector,mood):
    loc=page.locator(selector); path=f'assets/ch-ribbon-{dress}-{mood}.webp';assert loc.get_attribute('src')==path
    data='data:image/webp;base64,'+base64.b64encode((root/path).read_bytes()).decode()
    result=loc.evaluate('async (e,d)=>{e.src=d;await e.decode();let r=e.getBoundingClientRect();return [e.naturalWidth,r.width,r.height,r.left,r.right]}',data)
    assert result[0]>0 and result[1]>0 and result[2]>0 and result[3]>=0 and result[4]<=width+1,result
   check('#missionPortrait487','think')
   page.evaluate('()=>{let q=missionQuestion484(hmRun);hmMissionAnswer298(q.options.findIndex(v=>v!==q.answer))}')
   check('#missionPortrait487','worried')
   for i in range(5):page.evaluate('()=>{let q=missionQuestion484(hmRun);hmMissionAnswer298(q.options.indexOf(q.answer))}')
   check('#missionSuccess493','joy')
   page.evaluate("start('add')")
   for mode,mood in [("ready","think"),("retry","worried"),("success","joy")]:
    page.evaluate("m=>paintReaction27(m)",mode)
    check(".ribbonPortrait292",mood)
   assert not errors,errors
   print(width,dress,'story and normal 6 portraits decoded and within viewport',flush=True)
   page.close()
 b.close()
