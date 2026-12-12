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
 for f in ['ribbon','aqua','flare','flora','luna','stella']:
  page.evaluate("""f=>{const c=HMCatalog349.read(s.hmCatalog349);c.owned=[...new Set([...c.owned,'bedmoon','curtainrose'])];s.hmCatalog349=c;roomShopPlace845(f,'bedmoon')}""",f)
  if not page.evaluate("f=>roomAdapter753(f).read().positions.some(v=>v.id==='bedmoon')",f):
   page.locator('.roomPlace926').click(timeout=3500)
  big=page.locator('#roomBig504' if f=='ribbon' else '#friendBig551')
  small=page.locator('#roomSmall504' if f=='ribbon' else '#friendSmall551')
  big.click(timeout=3500)
  before=page.evaluate('f=>roomAdapter753(f).read()',f)
  hist=page.evaluate('f=>HMRoom753.count(roomAdapter753(f))',f)
  big.click(timeout=3500)
  assert page.locator('.roomStatus755').inner_text()=='これいじょうは おおきく できないよ。'
  assert page.evaluate('f=>roomAdapter753(f).read()',f)==before
  assert page.evaluate('f=>HMRoom753.count(roomAdapter753(f))',f)==hist
  small.click(timeout=3500)
  assert page.evaluate("f=>roomAdapter753(f).read().positions.find(v=>v.id==='bedmoon').scale",f)<2.5
  page.evaluate("f=>roomShopPlace845(f,'curtainrose')",f)
  if not page.evaluate("f=>roomAdapter753(f).read().positions.some(v=>v.id==='curtainrose')",f):
   page.locator('.roomPlace926').click(timeout=3500)
  page.evaluate("f=>roomShopPlace845(f,'window816-basic')",f)
  old=page.evaluate("f=>roomAdapter753(f).read().positions.find(v=>v.id==='window816-basic')",f)
  assert old
  box=page.locator('[data-room-item="window816-basic"]').bounding_box()
  stage=page.locator('.flat816').bounding_box()
  x=box['x']+box['width']/2;y=box['y']+box['height']/2
  dx=stage['width']*.12 if old['x']<60 else -stage['width']*.12
  page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+dx,y,steps=5);page.mouse.up()
  v=page.evaluate('f=>roomAdapter753(f).read().positions',f)
  w=next(a for a in v if a['id']=='window816-basic');c=next(a for a in v if a['id']=='curtainrose')
  assert abs(w['x']-old['x'])>1,(f,old,w)
  assert all(w[k]==c[k] for k in ['x','y','scale'])
  page.locator('[data-room-undo892]').click(timeout=3500)
  v=page.evaluate('f=>roomAdapter753(f).read().positions',f)
  w=next(a for a in v if a['id']=='window816-basic');c=next(a for a in v if a['id']=='curtainrose')
  assert w==old and all(w[k]==c[k] for k in ['x','y','scale'])
  checks.append([f,'scale limit/shrink/window drag/curtain link/undo']);print(checks[-1],flush=True)
 assert not errors,errors
 Path('/tmp/hm962-results.json').write_text(json.dumps(checks,ensure_ascii=False))
 b.close()
