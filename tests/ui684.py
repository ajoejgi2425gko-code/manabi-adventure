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
  page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});s.grade='1';hmAdventureStart('pond');hmAdventureChoose(HMAdventure.find('pond').friend)")
  page.evaluate("if(app.querySelector('.clue398'))clueAnswer398(app.querySelector('.clue398 [data-answer=泉]'));$('answer338').value=hmAdventureRun.simple338.q.answer;answer338()")
  before=page.evaluate("({hp:hmAdventureRun.simple338.hp,q:hmAdventureRun.simple338.q.text,j:hmWallet295().jewels})")
  page.get_by_role('button',name='いったん おやすみ（つづきから あそべる）').click();assert page.get_by_role('button',name='ぼうけんの つづき').count()==1
  page.get_by_role('button',name='ぼうけんの つづき').click();assert page.evaluate("({hp:hmAdventureRun.simple338.hp,q:hmAdventureRun.simple338.q.text,j:hmWallet295().jewels})")==before
  page.locator('.nav299 button[onclick="home()"]').click();page.evaluate('hmAdventureHub()');page.get_by_role('button',name='ぼうけんの つづき').click();assert page.evaluate('hmAdventureRun.simple338.hp')==before['hp']
  page.evaluate('window.confirm=()=>true;leaveBattle683()');assert page.get_by_role('button',name='ぼうけんの つづき').count()==0
  for g in ['prep','1','2','3','4','5','6']:
   page.evaluate("g=>s.grade=g",g)
   assert page.evaluate(r"()=>[false,true].every(h=>Array.from({length:90},(_,i)=>HMBattle338.question(h,i)).every(q=>/^\d{1,3}$/.test(q.answer)&&q.damage===(h?3:1)))")
  page.evaluate("s.friendLooks552={flora:0,luna:0};teaStart357('flora')")
  guest=page.locator('.teaStage622 img').nth(1);assert 'think684' in guest.get_attribute('src');assert guest.evaluate('(e)=>e.decode().then(()=>e.naturalWidth>0)')
  if w==390:page.screenshot(path=str(root/'docs/dev684-flora.png'),full_page=True)
  page.evaluate("teaStart357('luna');for(const f of HMTea357.foods)teaServe357(f)");guest=page.locator('.teaStage622 img').nth(1);assert 'cast684' in guest.get_attribute('src');assert guest.evaluate('(e)=>e.decode().then(()=>e.naturalWidth>0)')
  if w==390:page.screenshot(path=str(root/'docs/dev684-luna.png'),full_page=True)
  page.evaluate("s.friendLooks552.luna=1;teaStart357('luna');for(const f of HMTea357.foods)teaServe357(f)");assert 'cast684' not in page.locator('.teaStage622 img').nth(1).get_attribute('src')
  page.evaluate('hmMityLife()');assert 'レベル' in page.locator('.care512 .journey330').last.inner_text()
  if w==390:
   audit=page.evaluate("""()=>{const rows=[];for(const [ch] of writingPool59('1')){const guides=kanjiStroke113[ch].map(d=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const l=p.getTotalLength();return Array.from({length:40},(_,i)=>{const q=p.getPointAtLength(l*i/39);return [q.x*400/110,q.y*400/110]})});rows.push({ch,exact:wholeMatch683(guides,guides).ok,missing:!wholeMatch683(guides.slice(1),guides).ok})}return rows}""");assert len(audit)==80 and all(x['exact'] and x['missing'] for x in audit);(root/'docs/dev684-kanji-audit.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2));print('80 kanji exact and missing stroke PASS',flush=True)
  print(w,'pause/resume/dock/exit/7 grades/2 art/alternate outfit/care PASS',flush=True);page.close()
 b.close()
