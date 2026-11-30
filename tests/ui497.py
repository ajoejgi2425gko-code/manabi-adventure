from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:"<style>"+(root/m[1]).read_text()+"</style>",html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  def check(name):
   loc=page.locator('.hmCG259 img');path='assets/'+name+'.webp';assert loc.get_attribute('src')==path
   d='data:image/webp;base64,'+base64.b64encode((root/path).read_bytes()).decode()
   r=loc.evaluate('async(e,d)=>{e.src=d;await e.decode();let r=e.getBoundingClientRect();return [e.naturalWidth,r.width,r.height,r.left,r.right]}',d)
   assert r[0]>0 and r[1]>0 and r[2]>0 and r[3]>=0 and r[4]<=width+1,r
  lines=page.evaluate('HMCore.episodes.flatMap(e=>e.lines.map((l,i)=>l[0]==="エクリプス"?[e.id,i]:null).filter(Boolean))')
  for ep,i in lines:
   page.evaluate('([id,line])=>{hmRun={owner:s,id,line,choice:null};hmRender()}',[ep,i]);check('cg-eclipse');assert page.locator('.story285Frame .hmDialog').count()==1
  for f in ['aqua','flare','flora']:
   page.evaluate('f=>{hmFriendRun={owner:s,f,choice:null};hmFriendStoryRender()}',f);assert page.locator('.hmCG259').count()==0
   page.evaluate('hmFriendPick(0)');check('cg-friend-'+f)
  for id,f in [('lantern','flare'),('tree','flora')]:
   page.evaluate('([id,friend])=>{hmAdventureRun={owner:s,run:{id,friend,phase:"done",step:3}};hmAdventureRender()}',[id,f]);check('cg-'+f+'-magic')
  page.evaluate('hmAdventureRun={owner:s,run:{id:"tree",friend:"flare",phase:"done",step:3}};hmAdventureRender()');assert page.locator('.hmCG259').count()==0
  assert not errors,errors
  print(width,'eclipse lines',len(lines),'friend 3 adventure 2 and mismatched fallback passed',flush=True);page.close()
 b.close()
