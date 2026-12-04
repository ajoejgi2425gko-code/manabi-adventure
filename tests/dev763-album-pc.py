from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
# CSS inline base URLs point to actual assets through the route.
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
shim='<script>const mem762={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem762[k]??null,setItem:(k,v)=>mem762[k]=String(v),removeItem:k=>delete mem762[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(1366,768)]:
  if len(sys.argv)>1 and width!=int(sys.argv[1]):continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(4000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm763.test/**',route)
  p.set_content('<base href="https://hm763.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.eventCG710=['cg757-c2e5.webp','cg757-c3e1.webp','cg-school749.webp'];s.storyAutoVoice611=false;save();hmChapters()}")
  p.get_by_role('button',name='おもいで アルバム',exact=True).click();assert p.locator('.albumCard759').count()==6;assert p.locator('.albumCard759:disabled').count()==4
  assert p.evaluate('cgMigrate710().length')==3
  # first CG has real image, next/previous and back do not change state
  before=p.evaluate('JSON.stringify(s)');p.locator('.albumCard759').first.click();p.locator('.albumFull759').evaluate('i=>i.decode()');assert p.locator('.albumFull759').evaluate('i=>i.naturalWidth>0');p.get_by_role('button',name='つぎの え',exact=True).click();p.locator('.albumFull759').evaluate('i=>i.decode()');assert p.locator('.albumFull759').get_attribute('data-cg')=='cg757-c3e1.webp';p.get_by_role('button',name='まえの え',exact=True).click();assert p.evaluate('JSON.stringify(s)')==before
  p.screenshot(path=str(root/'docs/dev763-pc-cg.png'))
  p.get_by_role('button',name='‹ もどる',exact=True).click();p.get_by_role('button',name='おはなしを よむ',exact=True).click();assert p.locator('.albumCard759').count()==6
  p.screenshot(path=str(root/'docs/dev763-pc-album.png'))
  # school replay, back/next, actual CG load, no duplicated reward
  p.get_by_role('button',name='はじめての まほう学校',exact=True).click();print(p.locator('.intro740').evaluate("e=>[e.getAttribute('style'),getComputedStyle(e).backgroundImage,getComputedStyle(e).backgroundColor]"),flush=True);assert p.locator('.intro740').evaluate("e=>getComputedStyle(e).backgroundImage.includes('magic-library.webp')");assert p.locator('.intro740').evaluate("e=>getComputedStyle(e).backgroundColor!=='rgb(255, 255, 255)'")
  p.get_by_role('button',name='つぎへ',exact=True).click();p.get_by_role('button',name='まえへ',exact=True).click();p.get_by_role('button',name='つぎへ',exact=True).click();p.get_by_role('button',name='つぎへ',exact=True).click();p.locator('.eventArt750').wait_for();assert p.locator('.eventArt750').evaluate('i=>i.decode().then(()=>i.naturalWidth>0)');
  
  p.get_by_role('button',name='おしまい',exact=True).click();assert p.locator('.albumList759').count()==1;assert p.evaluate('JSON.stringify(s)')==before
  # replay first completed story without entering missions or changing progression
  p.locator('.albumCard759').last.click();assert p.locator('.replay759').count()==1
  count=p.evaluate("HMCore.episodes[0].lines.length");old=p.evaluate('JSON.stringify(hmState())')
  for i in range(count-1):p.get_by_role('button',name='つぎへ',exact=True).click()
  p.get_by_role('button',name='おしまい',exact=True).click();assert p.locator('.albumList759').count()==1;assert p.evaluate('JSON.stringify(hmState())')==old
  assert p.locator('.albumList759').evaluate('(e)=>e.scrollHeight<=e.clientHeight+2')
  p.get_by_role('button',name='‹ もどる',exact=True).click();assert p.locator('.storySide734').count()==1
  # initial school: same UI, missing CG fallback remains a colored background
  p.evaluate('delete s.events740.school;gradeMenu45()');assert p.locator('.introDialog740.dialog759').count()==1;print(p.locator('.intro740').evaluate("e=>[e.getAttribute('style'),getComputedStyle(e).backgroundImage,getComputedStyle(e).backgroundColor]"),flush=True);assert p.locator('.intro740').evaluate("e=>getComputedStyle(e).backgroundImage.includes('magic-library.webp')");p.get_by_role('button',name='つぎへ',exact=True).click();p.get_by_role('button',name='つぎへ',exact=True).click();p.locator('.eventArt750').wait_for();p.get_by_role('button',name='おしまい',exact=True).click();assert p.evaluate('s.events740.school===true')
  p.evaluate("hmRun={owner:s,id:'c1e1',line:0,choice:null};hmRender()")
  assert p.locator('.hmDialog.dialog759').count()==1
  print('PASS',width,height,'album locks, CG viewer, return, intro replay, story replay, first school, shared dialogue',flush=True);p.close()
  assert not errors,errors
 b.close()
