from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);
 for w in (320,390,768):
  ctx=b.new_context(viewport={'width':w,'height':850},service_workers='block');page=ctx.new_page();page.set_default_timeout(7000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  ctx.route('http://hm.test/**',lambda r:r.fulfill(path=str(root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html'))) if (root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html')).is_file() else r.abort())
  def load(store={}):
   page.set_content('<base href="http://hm.test/"><script>window.store='+json.dumps(store,ensure_ascii=False)+';Object.defineProperty(window,"localStorage",{value:{getItem(k){return store[k]??null},setItem(k,v){store[k]=v},removeItem(k){delete store[k]}}});window.confirm=()=>true;window.alert=()=>{};</script>'+html,wait_until='domcontentloaded')
  load()
  page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});s.friendLooks552={flora:0,flare:0,stella:0};s.hmRoomCoord638='ppp';delete s.hmDressActive644;s.storyAutoVoice611=false;save();teaStart357('flare')")
  for f in ['flare','flora','stella']:
   page.evaluate(f"teaStart357('{f}')")
   # Flora opening retains thinking pose, then uses seat on subsequent serving.
   if f=='flora':page.evaluate("teaServe357('cake')")
   guest=page.locator('.teaStage622 > img').nth(1);assert f'{f}-casual-seat688' in guest.get_attribute('src'),guest.get_attribute('src');assert guest.evaluate('(e)=>e.decode().then(()=>e.naturalWidth>0)');assert 'ribbon-casual-seat688' in page.locator('.teaStage622 > img').first.get_attribute('src')
   if w==390 and f=='flare':page.screenshot(path=str(root/'docs/dev688-tea.png'),full_page=True)
   page.evaluate("for(const f of HMTea357.foods)teaServe357(f)");assert page.locator('.teaProgress669').inner_text().startswith('3 / 3')
  page.evaluate("s.friendLooks552.stella=1;teaStart357('stella')");assert 'seat688' not in page.locator('.teaStage622 > img').nth(1).get_attribute('src')
  result=page.evaluate("""()=>{const out=[];for(const g of ['prep','1','2','3','4','5','6']){s.grade=g;const ops=new Set(),answers=new Set();for(const hard of [false,true])for(let seed=0;seed<90;seed++){const q=HMBattle338.question(hard,seed);const m=q.text.match(/^(\d+) ([＋−×÷]) (\d+) = \?$/);if(!m)throw Error(q.text);const x=+m[1],y=+m[3],v=m[2]==='＋'?x+y:m[2]==='−'?x-y:m[2]==='×'?x*y:x/y;if(v!==+q.answer||!Number.isInteger(v)||v<0||v>999||q.damage!==(hard?3:1))throw Error(JSON.stringify(q));if(g==='prep'&&hard&&m[2]==='−')answers.add(v);if(!hard)ops.add(m[2]);}out.push([g,[...ops],answers.size]);}return out}""");assert result[0][2]>1 and '−' in result[2][1] and '−' in result[3][1],result
  page.evaluate("s.grade='1';start('add');session.q={...session.q,t:'2 ＋ 3 は？',v:'🍎🍎 ＋ 🍎🍎🍎',c:5,opts:[4,5,6],game:null,gamePractice:null};renderQ()")
  assert page.locator('.addGroup688 button').count()==5;page.locator('.addGroup688 button').first.click();assert '1' in page.locator('.touchCount688').inner_text();page.locator('.addGroup688 button').first.click();assert '0' in page.locator('.touchCount688').inner_text();
  if w==390:page.screenshot(path=str(root/'docs/dev688-study.png'),full_page=True)
  page.locator('#choice0').click();assert not page.evaluate('session.locked');page.locator('#choice1').click();assert page.evaluate('session.locked');assert page.locator('.addGroup688 button:disabled').count()==5
  page.evaluate('finishPartial();hmMityLife()');assert page.locator('.careGrowth688').count()==1,page.locator('#app').inner_text()
  if w==390:page.screenshot(path=str(root/'docs/dev688-care.png'),full_page=True)
  page.evaluate("s.hmCatalog349={owned:['rose','sky'],active:{wall:'rose',floor:'sky'}};s.friendFinish552={flora:{wall:'rose',floor:'sky'}};friendRoom551('flora');save()")
  assert page.locator('select[onchange^="friendFinish552"]').first.input_value()=='rose';assert page.locator('select[onchange^="friendFinish552"]').nth(1).input_value()=='sky'
  store=page.evaluate('store');page.close();page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));load(store);assert page.evaluate("s.hmCatalog349.active.wall==='rose' && s.friendFinish552.flora.floor==='sky'")
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors
  print(w,'seat art, costume guard, tea, addition touch, care, friend finishes, mock storage reload PASS',flush=True);ctx.close()
 b.close()
