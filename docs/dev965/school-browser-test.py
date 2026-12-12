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

 generated=page.evaluate("""()=>{let counts={};for(const k of ['add','sub','add43','sub43','carry43','borrow43']){counts[k]=0;for(let i=0;i<100;i++){const q=question(k),m=q.t.match(/^(\\d+)\\s*([＋−])\\s*(\\d+)/);if(!m)continue;const c=m[2]==='＋'?+m[1]+ +m[3]:+m[1]- +m[3];if(Number(q.c)!==c)throw Error(k+': '+q.t);counts[k]++}}return counts}""")
 print('generated',generated,flush=True)
 checks=[]
 for k in ['add','sub','hira','word','kanji']:
  page.evaluate("""k=>{s.grade='1';schoolStart394(k)}""",k)
  q=page.evaluate('()=>({opts:session.q.opts,c:session.q.c,detail:session.q.detail||session.q.hint})')
  correct=q['opts'].index(q['c'])
  wrong=next(i for i,v in enumerate(q['opts']) if v!=q['c'])
  before=page.evaluate('()=>hmWallet295().jewels')
  page.locator('#choice'+str(wrong)).click(timeout=4000)
  assert page.locator('[data-explain964]').count()==0
  assert page.evaluate('()=>hmWallet295().jewels')==before
  page.evaluate('()=>{testStorageFail=true}')
  page.locator('#choice'+str(correct)).click(timeout=4000)
  assert page.locator('[data-explain964]').count()==0
  assert page.evaluate('()=>!session.locked&&hmWallet295().jewels')==before
  page.evaluate('()=>{testStorageFail=false}')
  page.locator('#choice'+str(correct)).click(timeout=4000)
  assert page.locator('[data-explain964]').inner_text()=='かんがえかた：'+q['detail']
  assert page.evaluate('()=>session.locked&&hmWallet295().jewels')==before+10
  page.evaluate('i=>answer(i)',correct)
  assert page.locator('[data-explain964]').count()==1
  assert page.evaluate('()=>hmWallet295().jewels')==before+10
  page.locator('#next button').click(timeout=4000)
  assert page.locator('[data-explain964]').count()==0
  checks.append(k);print(k,'PASS',flush=True)
 assert not errors,errors
 Path('/tmp/hm965-results.json').write_text(json.dumps(checks))
 b.close()
