from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1]); html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testFail=false;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(testFail)throw new Error('test quota');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
checks=[]; errors=[]
def check(label,ok):
 print(label,ok,flush=True);assert ok,label;checks.append(label)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':844,'height':390});p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate('()=>{s.storyAutoVoice611=false;s.events740={arrival:true,shop:true,school:true,room:true};const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);s.hmCampaign=n;save();hmFriendClub()}')
 for w,h in [(844,390),(390,844),(1280,720)]:
  p.set_viewport_size({'width':w,'height':h})
  p.evaluate('()=>{s.grade="2";gradeMenu45("2","math")}');p.locator('.academyTabs746 [data-key="games"]').click()
  # existing school launcher, no simulated session state
  p.evaluate('()=>schoolLaunch60("2","cakeStart94")')
  for i,(n,k) in enumerate([(2,1),(4,1),(4,2)]):
   check(f'{w} cake {i} displayed',p.locator('.cakeSlice979').count()==n and p.locator('.fractionBar979 span').count()==n)
   p.locator('.cakePicture94').scroll_into_view_if_needed();pt=p.evaluate('()=>{const svg=app.querySelector(".cakePicture94");const n=tasks94[cake94.i][0],t=-Math.PI/2+Math.PI/n;const p=new DOMPoint(100+50*Math.cos(t),100+50*Math.sin(t)).matrixTransform(svg.getScreenCTM());return [p.x,p.y]}');p.mouse.click(*pt);check(f'{w} cake {i} direct select',p.evaluate('()=>cake94.selected.length')==1)
   p.locator('.cakePicture94').scroll_into_view_if_needed();pt=p.evaluate('()=>{const svg=app.querySelector(".cakePicture94");const n=tasks94[cake94.i][0],t=-Math.PI/2+Math.PI/n;const p=new DOMPoint(100+50*Math.cos(t),100+50*Math.sin(t)).matrixTransform(svg.getScreenCTM());return [p.x,p.y]}');p.mouse.click(*pt);check(f'{w} cake {i} direct undo',p.evaluate('()=>cake94.selected.length')==0)
   p.locator('button[onclick="cakeCheck94()"]').click();check(f'{w} cake {i} wrong',p.evaluate('()=>cake94.hint&&!cake94.ok'))
   for j in range(k):p.locator(f'button[onclick="cakePick94({j})"]').click()
   p.locator('button[onclick="cakeCheck94()"]').click();check(f'{w} cake {i} correct',p.evaluate('()=>cake94.ok') and p.locator('.fractionBar979 .selected979').count()==k)
   p.locator('button[onclick="cakeNext94()"]').click()
  check(f'{w} cake finished',p.evaluate('()=>cake94.i===3'))
  p.evaluate('()=>schoolLaunch60("2","shopStart53")');q=p.evaluate('()=>shop53.order');print('shop',w,q,flush=True)
  for v in [q['total'],q['change']]:
   for digit in str(v):p.locator(f'button[onclick="shopKey53(\'{digit}\')"]').click()
   p.locator('button[onclick="shopKey53(\'決定\')"]').click()
  check(f'{w} shop payment not finished',p.locator('.coinProgress979').count()==1 and p.locator('.finish805').count()==0)
  p.locator('button[onclick="coinTap54(1)"]').click();check(f'{w} shop add',p.evaluate('()=>coinTotal54(shop53.coins)')==1)
  p.locator('button[onclick="coinRemove54(0)"]').click();check(f'{w} shop remove',p.evaluate('()=>coinTotal54(shop53.coins)')==0)
  p.locator('button[onclick="coinPay54()"]').click();check(f'{w} shop wrong',p.evaluate('()=>!shop53.paid'))
  left=q['change']
  for coin in [50,10,5,1]:
   for _ in range(left//coin):p.locator(f'button[onclick="coinTap54({coin})"]').click()
   left%=coin
  check(f'{w} shop amount',p.evaluate('()=>coinTotal54(shop53.coins)===shop53.order.change'))
  p.locator('button[onclick="coinPay54()"]').click();check(f'{w} shop paid',p.evaluate('()=>shop53.paid') and p.locator('.coinProgress979').count()==0)
 p.evaluate("()=>{s.grade='2';hmAdventureStart('pond');hmAdventureTransform();hmAdventureChoose('aqua')}")
 if p.locator('.clue398').count():p.locator('.clue398 [data-answer="泉"]').click()
 for i in range(7):
  if p.evaluate('()=>hmAdventureRun.run.phase')=='done':break
  p.evaluate('()=>{document.getElementById("answer338").value=hmAdventureRun.simple338.q.answer}');p.locator('.combatCast708').click()
 check('victory display',p.locator('.victoryStars979 span').count()==6 and p.locator('.finish979').count()==1)
 before=p.evaluate('()=>hmWallet295().jewels');p.evaluate('()=>{testFail=true}');p.locator('.finish979').click();check('finish failure no reward',p.evaluate('()=>hmAdventureRun?.run.phase==="done"&&hmWallet295().jewels')==before and p.locator('.finished979').count()==0)
 p.evaluate('()=>{testFail=false}');p.locator('.finish979').click();check('finish success',p.locator('.finished979').count()==1 and p.evaluate('()=>hmWallet295().jewels')==before+30)
 check('all grades and both modes seed calculation',p.evaluate("""()=>{for(const g of ['prep','1','2','3','4','5','6']){s.grade=g;for(const hard of [false,true])for(let seed=0;seed<90;seed++){const q=HMBattle338.question(hard,seed),m=q.text.match(/^(\\d+) ([＋−×÷]) (\\d+) = \?$/);if(!m)return false;const a=+m[1],b=+m[3],x=m[2]==='＋'?a+b:m[2]==='−'?a-b:m[2]==='×'?a*b:a/b;if(x!==Number(q.answer)||q.damage!==(hard?3:1))return false;}}return true;}"""))
 check('no page errors',not errors);c.close()
Path(sys.argv[2]).write_text(json.dumps({'passed':checks,'errors':errors},ensure_ascii=False,indent=2))
