from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in (320,390,768):
  page=b.new_page(viewport={'width':w,'height':900},service_workers='block');page.set_default_timeout(6000)
  page.route('http://hm.test/**',lambda r:r.fulfill(path=str(root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html'))) if (root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html')).is_file() else r.abort())
  page.on('pageerror',lambda e:print('PAGEERROR',e,flush=True))
  page.set_content('<base href="http://hm.test/"><script>window.store={};window.failSave=false;Object.defineProperty(window,"localStorage",{value:{getItem(k){return store[k]??null},setItem(k,v){if(failSave)throw Error("quota");store[k]=v},removeItem(k){delete store[k]}}});window.confirm=()=>true;window.alert=()=>{};</script>'+html,wait_until='domcontentloaded')
  page.evaluate("gradeMenu45('1','lang');writingOpen59('1',writingPool59('1').findIndex(x=>x[0]==='名'))")
  page.locator('#writingRecall192').click();assert page.locator('#writingGuide59').evaluate('(e)=>getComputedStyle(e).visibility')=='hidden'
  page.locator('#wholeCheck683').click();assert '6' in page.locator('#wholeStatus683').inner_text()
  c=page.locator('#writingCanvas59');c.scroll_into_view_if_needed();box=c.bounding_box();pts=page.evaluate('''()=>Array.from(document.querySelectorAll('#writingGuide59 path'),p=>Array.from({length:25},(_,i)=>{let q=p.getPointAtLength(p.getTotalLength()*i/24);return [q.x/110,q.y/110]}))''')
  def draw(st):
   page.mouse.move(box['x']+st[0][0]*box['width'],box['y']+st[0][1]*box['height']);page.mouse.down()
   for x,y in st[1:]:page.mouse.move(box['x']+x*box['width'],box['y']+y*box['height'])
   page.mouse.up()
  for st in pts:draw(st)
  page.locator('#wholeCheck683').click();assert 'いいね' in page.locator('#wholeStatus683').inner_text(),page.locator('#wholeStatus683').inner_text()
  if w==390:page.screenshot(path=str(root/'docs/dev683-kanji.png'),full_page=True)
  page.locator('#wholeUndo683').click();page.locator('#wholeCheck683').click();assert '6' in page.locator('#wholeStatus683').inner_text()
  page.locator('#writingClear59').click();c.scroll_into_view_if_needed();box=c.bounding_box()
  for st in pts[::-1]:draw(st)
  page.locator('#wholeCheck683').click();assert 'いいね' not in page.locator('#wholeStatus683').inner_text()
  page.evaluate("writingOpen59('2',0)");assert page.locator('#wholeCheck683').count()==0
  # All 80 guides: check geometry, not pedagogical correctness.
  assert page.evaluate('''()=>writingPool59('1').every(([ch])=>kanjiStroke113[ch]?.length>0)''')
  page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});s.friendLooks552={aqua:0};teaStart357('aqua');teaServe357(HMTea357.foods[0])")
  guest=page.locator('.teaStage622 img').nth(1);assert 'surprise683' in guest.get_attribute('src'),guest.get_attribute('src');assert guest.evaluate('(e)=>e.decode().then(()=>e.naturalWidth>0)')
  if w==390:page.screenshot(path=str(root/'docs/dev683-tea.png'),full_page=True)
  page.evaluate("teaServe357(HMTea357.foods[1])");assert 'surprise683' not in page.locator('.teaStage622 img').nth(1).get_attribute('src')
  page.evaluate("s.stars=123;save();addProfile('test');window.failSave=true;window.addFailed683=addProfile('fail');switchProfile(family.profiles[1].id)");assert page.evaluate("family.active==='first' && s.stars===123 && addFailed683===false && family.profiles.length===2")
  page.evaluate("window.failSave=false;switchProfile(family.profiles[1].id);s.stars=456;save();switchProfile('first')");assert page.evaluate('s.stars===123')
  page.evaluate("hmAdventureStart('pond');hmAdventureChoose(HMAdventure.find('pond').friend);window.confirm=()=>false;leaveBattle683()")
  assert page.locator('.battle338').count()==1
  page.evaluate('window.confirm=()=>true;leaveBattle683()');assert page.locator('.battle338').count()==0
  if w==390:
   audit=page.evaluate('''()=>{let old=s.grade,rows=[];for(let g of ['prep','1','2','3','4','5','6']){s.grade=g;for(let k of gradeKeys45(g)){let issues=[];for(let n=0;n<30;n++){try{let q=question(k);if(!q||typeof q.t!=='string'||!Array.isArray(q.opts)||!q.opts.some(x=>x===q.c)||new Set(q.opts.map(String)).size!==q.opts.length)issues.push({n,q})}catch(e){issues.push({n,error:String(e)})}}rows.push({g,k,issues})}}s.grade=old;return rows}''');(root/'docs/dev683-study-audit.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2));print('study generation',len(audit),'grade/unit pairs',sum(len(x['issues']) for x in audit),'issues',flush=True)
  print(w,'whole-character check / undo / wrong order / grade2 / art decode / failed save / battle exit PASS',flush=True);page.close()
 b.close()
