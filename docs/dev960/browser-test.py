from pathlib import Path
import re,json,base64,sys
from playwright.sync_api import sync_playwright
D=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[2];html=(D/'index.html').read_text();errors=[]
# actual image bytes are passed through the native img.src setter, limited to two CGs.
uris={f'assets/{n}':'data:image/webp;base64,'+base64.b64encode((D/'assets'/n).read_bytes()).decode() for n in ['cg957-selenite-team.webp','cg796-c7e3.webp']}
storage='''<base href="https://hm-test.invalid/"><script>window.testStorageFail=false;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(testStorageFail)throw new Error('test quota');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}});}const testURIs='''+json.dumps(uris)+''';const sd=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');Object.defineProperty(HTMLImageElement.prototype,'src',{get:sd.get,set(v){if(testURIs[v]){this.dataset.testOriginal=v;sd.set.call(this,testURIs[v])}else sd.set.call(this,v)}});</script>'''
inline=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+storage,1)
inline=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',inline)
inline=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',inline)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(viewport={'width':1200,'height':800});page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content(inline,wait_until='domcontentloaded',timeout=20000)
 print('boot',page.title(),errors,flush=True)
 page.evaluate('()=>{s.hmCampaign={...hmState(),completed:HMCore.episodes.map(e=>e.id)};s.hmEconomy={...hmWallet295(),jewels:10000};save()}')
 checks=[]
 for w,h in [(1200,800),(844,390),(390,844)]:
  page.set_viewport_size({'width':w,'height':h})
  page.evaluate('()=>{s.eventCG710=[];save();testStorageFail=true;hmRun={owner:s,id:"c7e3",line:2,choice:null};hmRender()}')
  page.locator('.cgRetry959').wait_for(timeout=5000)
  assert page.evaluate('()=>!cgRead710(s.eventCG710).includes("cg957-selenite-team.webp")')
  page.locator('.cgRetry959').click(timeout=2500);assert page.locator('.cgRetry959').count()==1
  page.evaluate('()=>{testStorageFail=false}');page.locator('.cgRetry959').click(timeout=2500)
  assert page.evaluate('()=>cgRead710(s.eventCG710).includes("cg957-selenite-team.webp")&&document.getElementById("notice").textContent===""&&JSON.parse(localStorage.getItem(profileKey)).profiles.find(p=>p.id===family.active).record.eventCG710.includes("cg957-selenite-team.webp")')
  assert page.locator('.cgRetry959').count()==0
  checks.append([w,h,'CG failure/retry/saved']);print('CG',checks[-1],flush=True)
 # Album replay opens through actual buttons. The CG is not yet unlocked.
 page.set_viewport_size({'width':844,'height':390})
 page.evaluate('()=>{s.eventCG710=[];save();hmDiary()}');page.get_by_role('button',name='おはなしを よむ').click(timeout=2500)
 title=page.evaluate('()=>HMCore.episodes.find(e=>e.id==="c7e3").title')
 for _ in range(30):
  bt=page.get_by_role('button',name=title,exact=True)
  if bt.count():bt.first.click(timeout=2500);break
  page.get_by_role('button',name='つぎ ›',exact=True).click(timeout=2500)
 page.get_by_role('button',name='つぎへ',exact=True).click(timeout=2500)
 page.evaluate('()=>{testStorageFail=true}');page.get_by_role('button',name='つぎへ',exact=True).click(timeout=2500)
 page.locator('.cgRetry959').wait_for(timeout=5000)
 page.locator('.cgRetry959').click(timeout=2500)
 page.evaluate('()=>{testStorageFail=false}');page.locator('.cgRetry959').click(timeout=2500)
 assert page.evaluate('()=>cgRead710(s.eventCG710).includes("cg957-selenite-team.webp")')
 checks.append(['album replay','failure/retry/saved']);print('OK',checks[-1],flush=True)
 page.set_viewport_size({'width':1200,'height':800})
 for f,id in zip(['ribbon','aqua','flare','flora','luna','stella'],['pearl','aqua','lemon','mint','moon','lavender']):
  page.evaluate("""([f,id])=>{friendShop556=f==='ribbon'?null:f;roomStyle349(id)}""",[f,id])
  btn=page.locator(f'button[onclick="buy349(\'{id}\')"]')
  print('purchase',f,id,btn.count(),flush=True)
  if not btn.count():raise RuntimeError('no purchase button '+f)
  old=page.evaluate('()=>hmWallet295().jewels');price=page.evaluate('id=>HMCatalog349.items[id].price',id)
  page.evaluate('()=>{testStorageFail=true}');btn.click(timeout=2500);page.get_by_role("button",name="うん、かう！").click(timeout=2500)
  assert page.evaluate('id=>!HMCatalog349.read(s.hmCatalog349).owned.includes(id)',id)
  assert page.evaluate('()=>hmWallet295().jewels')==old
  page.evaluate('()=>{testStorageFail=false}');btn.click(timeout=2500);page.get_by_role("button",name="うん、かう！").click(timeout=2500)
  assert page.evaluate('id=>HMCatalog349.read(s.hmCatalog349).owned.includes(id)',id)
  assert page.evaluate('()=>hmWallet295().jewels')==old-price
  assert page.evaluate('f=>roomAdapter753(f).read().finish.wall',f)==id
  page.evaluate('f=>roomVisit756(f)',f)
  assert page.evaluate('f=>roomAdapter753(f).read().finish.wall',f)==id
  assert page.evaluate('()=>app.querySelector(".flat816").dataset.flatwall816')=='wide947'
  checks.append([f,id,'purchase fail/rollback/success/reentry']);print('OK',checks[-1],flush=True)
 print('errors',errors,flush=True);assert not errors
 Path('/tmp/hm960-test-results.json').write_text(json.dumps(checks,ensure_ascii=False,indent=2))
 b.close()
