from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1]; html=(root/'index.html').read_text(); w=int(sys.argv[1]) if len(sys.argv)>1 else 390
base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':740},service_workers='block');page.set_default_timeout(8000); errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  path=root/r.request.url.split(base,1)[1].split('?',1)[0];r.fulfill(path=str(path)) if path.is_file() else r.abort()
 page.route(base+'**',route)
 page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+html,wait_until='load',timeout=30000)
 page.evaluate("s.storyAutoVoice611=false;s.limit=999;s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});save()")
 # Mixed review: due-first, correct updates the individual unit, mistake resets it.
 page.evaluate("s.due={mul44:{stage:1,at:1,last:'2000-01-01'},add344:{stage:2,at:2,last:'2000-01-01'}};gradeMenu45('2','math');setCount620(10)")
 page.locator('.mix691').click();assert page.evaluate("session.k==='mul44'")
 page.evaluate('answer(session.q.opts.indexOf(session.q.c))');assert page.evaluate('s.due.mul44.stage===2&&s.due.mul44.at>Date.now()')
 page.evaluate('next()');assert page.evaluate("session.k==='add344'")
 page.evaluate('answer(session.q.opts.findIndex(x=>x!==session.q.c));answer(session.q.opts.indexOf(session.q.c))');assert page.evaluate('s.due.add344.stage===0&&s.due.add344.at>Date.now()')
 page.evaluate('next()');assert page.evaluate('session.i===2')
 page.evaluate('while(session){answer(session.q.opts.indexOf(session.q.c));next()}');assert page.evaluate('s.due.add344.stage===0&&s.due.mul44.stage===2')
 # Do not allow an unfinished baking session to take over the home screen.
 page.evaluate("teaStart357('mity');bakeStart359();bakeAdd359('flour');home();bakeAdd359('egg');bakeFinish359();bakeServe359()")
 assert page.locator('.dock231').count()==1
 assert page.evaluate("bake359.recipe.mixed.join(',')==='flour'")
 # Profile switch must invalidate old party and recipe, without granting records.
 page.evaluate("teaStart357('mity');bakeStart359();bakeAdd359('flour');addProfile('second');switchProfile(family.profiles.find(p=>p.id!=='first').id);bakeAdd359('egg');bakeFinish359();bakeServe359();teaServe357('cake')")
 assert page.evaluate('bake359===null&&teaRun357===null&&teaMemory361===null&&HMMemory361.read(s.hmTeaMemory361).length===0')
 page.evaluate("switchProfile('first');teaStart357('mity');bakeStart359();for(const k of HMBake359.ingredients)bakeAdd359(k);bakeFinish359();bakeServe359();teaServe357('cookie');teaServe357('fruit')")
 assert page.evaluate('HMMemory361.read(s.hmTeaMemory361).length===1&&HMMemory361.read(s.hmTeaMemory361)[0].baked')
 page.evaluate('teaServe357("fruit")');assert page.evaluate('HMMemory361.read(s.hmTeaMemory361).length===1')
 page.evaluate("s.care512={counts:{feed:5,wash:1,play:5,sleep:5}};s.careNeed513={feed:20,wash:90,play:40,sleep:40};hmMityLife()")
 assert page.locator('button.careRecommend692').count()==1
 assert page.locator('button.careRecommend692').get_attribute('onclick')=="careAct512('wash')"
 page.evaluate("writingOpen59('2',0)");assert page.locator('#wholeCheck683').is_hidden();assert 'まだ' in page.locator('#wholeStatus683').inner_text()
 page.evaluate("writingOpen59('1',0)");assert page.locator('#wholeCheck683').is_visible()
 # All grade/difficulty combinations have arithmetic-consistent, inputtable answers.
 count=page.evaluate(r"""(()=>{let n=0;for(const g of ['prep','1','2','3','4','5','6']){s.grade=g;for(const hard of [false,true])for(let i=0;i<90;i++){const q=HMBattle338.question(hard,i),m=q.text.match(/^(\d+) ([＋−×÷]) (\d+) = \?$/);if(!m)throw Error(q.text);const a=+m[1],b=+m[3],x=m[2]==='＋'?a+b:m[2]==='−'?a-b:m[2]==='×'?a*b:a/b;if(!Number.isInteger(x)||x<0||x>999||x!==+q.answer||q.damage!==(hard?3:1))throw Error(JSON.stringify({g,q}));n++}}return n})()""");assert count==1260
 assert not errors,errors
 print(w,'mixed review update/reset, stale baking navigation, profile isolation, tea memory once, care priority, kanji scope PASS',flush=True);b.close()
