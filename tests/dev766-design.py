from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
shim='<script>const mem766={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem766[k]??null,setItem:(k,v)=>mem766[k]=String(v),removeItem:k=>delete mem766[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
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
  p.evaluate("()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};save();home()}")
  for label,key,selector in [('home',None,'.sceneHome714'),('school','school','.academyHero291'),('story','story','.screen734'),('friends','friends','.friends734'),('life','life','.life734'),('shop','shop','.shopButtons734')]:
   if key:
    p.evaluate('home()');p.locator(f'[data-home728="{key}"]').click()
   if key=='friends':p.locator('[data-friend734="aqua"]').click()
   p.locator(selector).wait_for();
   if key is None:
    assert p.locator('.homeNav728 button').count()==5;assert p.locator('.homeNav728 .medal766').count()==5
    assert max(p.locator('.homeNav728 button').evaluate_all('a=>a.map(e=>e.getBoundingClientRect().bottom)'))-min(p.locator('.homeNav728 button').evaluate_all('a=>a.map(e=>e.getBoundingClientRect().bottom)'))<3
   if key=='friends':assert p.locator('.roster734 .card734').count()==6;assert p.locator('.friendDetail734 button').count()>=7
   if key=='story':assert p.locator('.chapterArt766').count()==7
   if key=='shop':assert p.locator('.shopButtons734 button').count()==4
   p.locator('img:visible').evaluate_all('a=>Promise.all(a.map(i=>i.decode().catch(()=>null)))');p.wait_for_timeout(120)
   if len(sys.argv)>2 and sys.argv[2]=='inspect':
    print(label,p.locator('#app').evaluate('e=>[...e.querySelectorAll("*" )].filter(x=>x.tagName==="BUTTON"||x.parentElement===e.firstElementChild).map(x=>[x.tagName,x.className,x.textContent.slice(0,50)]).slice(0,55)'),flush=True)
   p.screenshot(path=str(root/f'docs/dev766-{label}-{width}.png'))
  if width==844:
   p.evaluate("s.eventCG710=['cg-school749.webp','cg757-c2e5.webp','cg757-c3e1.webp'];save();hmChapters();hmDiary()")
   p.locator('.albumCard759').first.wait_for();p.locator('img:visible').evaluate_all('a=>Promise.all(a.map(i=>i.decode().catch(()=>null)))');p.screenshot(path=str(root/'docs/dev766-album-844.png'))
   p.evaluate("hmRun={owner:s,id:'c1e1',line:0,choice:null};hmRender()");p.locator('.hmDialog').wait_for();p.locator('img:visible').evaluate_all('a=>Promise.all(a.map(i=>i.decode().catch(()=>null)))');p.screenshot(path=str(root/'docs/dev766-dialog-844.png'));p.evaluate('hmRun=null;hmPersonalRoom()');p.locator('.roomVisit756').wait_for();p.locator('img:visible').evaluate_all('a=>Promise.all(a.map(i=>i.decode().catch(()=>null)))');p.screenshot(path=str(root/'docs/dev766-room-844.png'));p.get_by_role('button',name='もようがえ',exact=True).click();p.locator('.roomEditor755').wait_for();p.locator('img:visible').evaluate_all('a=>Promise.all(a.map(i=>i.decode().catch(()=>null)))');p.screenshot(path=str(root/'docs/dev766-room-edit-844.png'));p.evaluate('playRoom()');p.locator('.closet761').wait_for();p.locator('img:visible').evaluate_all('a=>Promise.all(a.map(i=>i.decode().catch(()=>null)))');p.screenshot(path=str(root/'docs/dev766-closet-844.png'));p.evaluate('clockStart96()');p.locator('.clock765').wait_for();p.locator('img:visible').evaluate_all('a=>Promise.all(a.map(i=>i.decode().catch(()=>null)))');p.screenshot(path=str(root/'docs/dev766-clock-844.png'))
  assert not errors,errors;print('PASS navigation screenshots',width,height,flush=True);p.close()
 b.close()
