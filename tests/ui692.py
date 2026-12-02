from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json
root=Path(__file__).resolve().parents[1]; html=(root/'index.html').read_text(); w=int(sys.argv[1]) if len(sys.argv)>1 else 390
base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':740},service_workers='block'); page.set_default_timeout(8000); errors=[]; failed=[]; loaded=set()
 page.on('pageerror',lambda e:errors.append(str(e)));page.on('requestfailed',lambda r:failed.append(r.url));page.on('response',lambda r:loaded.add(r.url) if r.status==200 else None)
 def route(r):
  path=root/r.request.url.split(base,1)[1].split('?',1)[0];r.fulfill(path=str(path)) if path.is_file() else r.abort()
 page.route(base+'**',route)
 page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+html,wait_until='load',timeout=30000)
 page.evaluate("s.storyAutoVoice611=false;s.limit=999;gradeMenu45('1','math')")
 for name,body in [
 ('ten',"tenStart143();for(let i=0;i<3;i++){tenCheck143();if(!ten143.hint)throw Error('hint');for(let j=0;j<10;j++)tenPick143(j);tenCheck143();tenAnswer143(ten143.tasks[ten143.i]-10);tenNext143()}"),
 ('carry',"carryStart145();for(let i=0;i<3;i++){const [a,b]=carry145.tasks[carry145.i];carryCheck145();if(!carry145.hint)throw Error('hint');for(let j=a;j<10;j++)carryMove145(1);carryCheck145();carryAnswer145(a+b);carryNext145()}"),
 ('borrow',"borrowStart146();for(let i=0;i<3;i++){const [a,b]=borrow146.tasks[borrow146.i];borrowCheck146();if(!borrow146.hint)throw Error('hint');for(let j=0;j<b;j++)borrowMove146(1);borrowCheck146();borrowAnswer146(a-b);borrowNext146()}"),
 ('scene',"sceneStart147();for(let i=0;i<scene147.tasks.length;i++){const q=scene147.tasks[scene147.i];scenePick147(q[4]==='+'?'−':'+');if(!scene147.hint)throw Error('hint');scenePick147(q[4]);sceneAnswer147(q[4]==='+'?q[2]+q[3]:q[2]-q[3]);sceneNext147()}"),
 ('fruit',"fruitStart153();fruitSort153((fruit153.pile[0]+1)%3);if(!fruit153.hint)throw Error('hint');for(const k of fruit153.pile)fruitSort153(k);fruitAnswer153(fruit153.counts.indexOf(Math.max(...fruit153.counts)));fruitAnswer153(Math.max(...fruit153.counts)-Math.min(...fruit153.counts))")]:
  page.evaluate(body);assert page.locator('.activityBuddy691').count()==1,name
  assert page.locator('.activityBuddy691 p').inner_text()=='ぜんぶ できたね！',name
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),name
  page.locator('.activity691 .studyNav630 button').first.click();assert page.locator('.academy291').count()==1,name
 page.evaluate('fruitStart153()');assert page.locator('.fruitRow692').count()==3;assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 if w==390:page.screenshot(path=str(root/'docs/dev692-fruit.png'),full_page=True)
 page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});s.friendLooks552={aqua:0,luna:0};s.hmRoomCoord638='ppp';delete s.hmDressActive644;save()")
 for f in ['aqua','luna']:
  page.evaluate(f"teaStart357('{f}')")
  guest=page.locator('.teaStage622 > img').nth(1);assert f'{f}-casual-seat692' in guest.get_attribute('src'),guest.get_attribute('src');assert guest.evaluate('(e)=>e.decode().then(()=>e.naturalWidth>0)')
  if w==390:page.screenshot(path=str(root/f'docs/dev692-{f}.png'),full_page=True)
  page.evaluate("for(const f of HMTea357.foods)teaServe357(f)");assert page.locator('.teaProgress669').inner_text().startswith('3 / 3')
  page.evaluate(f"s.friendLooks552.{f}=1;teaStart357('{f}')");assert 'seat692' not in page.locator('.teaStage622 > img').nth(1).get_attribute('src')
 page.evaluate("s.care512={counts:{feed:3,wash:2,play:0,sleep:1}};s.careNeed513={feed:100,wash:70,play:40,sleep:50};hmMityLife()")
 assert page.locator('.careRecommend692').get_attribute('onclick')=="careAct512('play')"
 assert page.locator('.careTag692').count()==2
 page.locator('button[onclick="careAct512(\'play\')"]').click();assert page.evaluate('careRead512(s.care512).counts.play===1')
 page.evaluate("careAct512('feed');careAct512('feed')");assert page.evaluate('careState513(s.careNeed513).feed===100')
 if w==390:page.screenshot(path=str(root/'docs/dev692-care.png'),full_page=True)
 assert not errors,errors
 print(w,'5 activities full completion, fruit layout, two seated guests, alternate outfits, care recommendation PASS',flush=True);b.close()
