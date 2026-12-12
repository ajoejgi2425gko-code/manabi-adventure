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
 snapshots={}
 for f in ['ribbon','aqua','flare','flora','luna','stella']:
  page.evaluate("""f=>{const c=HMCatalog349.read(s.hmCatalog349);c.owned=[...new Set([...c.owned,'bedmoon'])];s.hmCatalog349=c;roomShopPlace845(f,'bedmoon')}""",f)
  place=page.locator('.roomPlace926')
  if not page.evaluate("f=>roomAdapter753(f).read().positions.some(v=>v.id==='bedmoon')",f):
   before=page.evaluate('f=>roomAdapter753(f).read()',f)
   page.evaluate('()=>{testStorageFail=true}')
   place.click(timeout=3500)
   assert page.evaluate('f=>roomAdapter753(f).read()',f)==before
   page.evaluate('()=>{testStorageFail=false}')
   place.click(timeout=3500)
  initial=page.evaluate("f=>roomAdapter753(f).read().positions.find(v=>v.id==='bedmoon')",f)
  assert initial and initial['scale']>2
  page.locator('#roomBig504' if f=='ribbon' else '#friendBig551').click(timeout=3500)
  big=page.evaluate("f=>roomAdapter753(f).read().positions.find(v=>v.id==='bedmoon')",f)
  assert big['scale']>initial['scale']
  page.locator('[data-room-undo892]').click(timeout=3500)
  assert page.evaluate("f=>roomAdapter753(f).read().positions.find(v=>v.id==='bedmoon')",f)==initial
  page.evaluate("f=>roomShopPlace845(f,'bedmoon')",f)
  before=page.evaluate('f=>roomAdapter753(f).read()',f)
  page.evaluate('()=>{testStorageFail=true}')
  page.locator('#roomRemove499' if f=='ribbon' else '#friendRemove551').click(timeout=3500)
  assert page.evaluate('f=>roomAdapter753(f).read()',f)==before
  page.evaluate('()=>{testStorageFail=false}')
  page.locator('#roomRemove499' if f=='ribbon' else '#friendRemove551').click(timeout=3500)
  assert not page.evaluate("f=>roomAdapter753(f).read().positions.some(v=>v.id==='bedmoon')",f)
  page.locator('[data-room-undo892]').click(timeout=3500)
  assert page.evaluate('f=>roomAdapter753(f).read()',f)==before
  page.evaluate('f=>roomVisit756(f)',f)
  assert page.evaluate('f=>roomAdapter753(f).read()',f)==before
  snapshots[f]=before
  for other,expected in snapshots.items():
   assert page.evaluate('f=>roomAdapter753(f).read()',other)==expected
  persisted=page.evaluate('()=>JSON.parse(localStorage.getItem(profileKey)).profiles.find(p=>p.id===family.active).record')
  saved=persisted.get('roomFree499',[]) if f=='ribbon' else persisted.get('friendRooms551',{}).get(f,[])
  assert any(v['id']=='bedmoon' for v in saved)
  checks.append([f,'place/resize/undo/remove/rollback/reentry/snapshot/isolation']);print(checks[-1],flush=True)
 assert not errors,errors
 Path('/tmp/hm961-isolation.json').write_text(json.dumps(checks,ensure_ascii=False))
 b.close()
