from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64,json,mimetypes
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
# Embed real image bytes in this isolated document, including CSS backgrounds.
files=['magic-library.webp','npc737-teacher.webp','npc737-teacher-guide.webp','mity-normal.webp','cg-school749.webp','cg757-c2e5.webp','cg757-c3e1.webp','cg-arrival742.webp','royal-garden.webp','ch-ribbon-casual.webp','cg745-c1e1.webp','cg-transform743.webp','ch-ribbon-magic.webp']
arts={f:'data:image/webp;base64,'+base64.b64encode((root/'assets'/f).read_bytes()).decode() for f in files}
shim='<script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}});window.confirm=()=>true;window.alert=()=>{};const art='+json.dumps(arts)+';const src=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,"src");Object.defineProperty(HTMLImageElement.prototype,"src",{get:src.get,set(v){const a=art[v.replace(/^assets\\//,"")];if(a){this.dataset.testAsset=v;src.set.call(this,a)}else src.set.call(this,v)}});</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);errors=[]
 for width,height in [(844,390),(667,375),(1366,768)]:
  p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(4000);p.on('pageerror',lambda e:errors.append(str(e)))
  p.set_content('<base href="https://hm759.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.eventCG710=['cg757-c2e5.webp','cg757-c3e1.webp','cg-school749.webp'];s.storyAutoVoice611=false;save();hmChapters()}")
  p.get_by_role('button',name='おもいで アルバム',exact=True).click();assert p.locator('.albumCard759').count()==6;assert p.locator('.albumCard759:disabled').count()==4
  assert p.evaluate('cgMigrate710().length')==3
  # first CG has real image, next/previous and back do not change state
  before=p.evaluate('JSON.stringify(s)');p.locator('.albumCard759').first.click();p.locator('.albumFull759').evaluate('i=>i.decode()');assert p.locator('.albumFull759').evaluate('i=>i.naturalWidth>0');p.get_by_role('button',name='つぎの え',exact=True).click();p.locator('.albumFull759').evaluate('i=>i.decode()');assert p.locator('.albumFull759').get_attribute('data-cg')=='cg757-c3e1.webp';p.get_by_role('button',name='まえの え',exact=True).click();assert p.evaluate('JSON.stringify(s)')==before
  if width==844:p.screenshot(path='/mnt/data/dev759-cg.png')
  p.get_by_role('button',name='‹ もどる',exact=True).click();p.get_by_role('button',name='おはなしを よむ',exact=True).click();assert p.locator('.albumCard759').count()==6
  if width==844:p.screenshot(path='/mnt/data/dev759-album.png')
  # school replay, back/next, actual CG load, no duplicated reward
  p.get_by_role('button',name='はじめての まほう学校',exact=True).click();print(p.locator('.intro740').evaluate("e=>[e.getAttribute('style'),getComputedStyle(e).backgroundImage,getComputedStyle(e).backgroundColor]"),flush=True);assert p.locator('.intro740').evaluate("e=>getComputedStyle(e).backgroundImage.includes('magic-library.webp')");assert p.locator('.intro740').evaluate("e=>getComputedStyle(e).backgroundColor!=='rgb(255, 255, 255)'")
  p.get_by_role('button',name='つぎへ',exact=True).click();p.get_by_role('button',name='まえへ',exact=True).click();p.get_by_role('button',name='つぎへ',exact=True).click();p.get_by_role('button',name='つぎへ',exact=True).click();p.locator('.eventArt750').wait_for();assert p.locator('.eventArt750').evaluate('i=>i.naturalWidth>0');
  if width==844:p.screenshot(path='/mnt/data/dev759-school.png')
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
 print('JS errors',errors);assert not errors;b.close()
