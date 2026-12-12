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
 for f in ['aqua','flare','flora','luna','stella']:
  page.evaluate("""f=>{const n=hmState();n.life.bonds[f]=4;n.kingdom.events=n.kingdom.events.filter(x=>x!==f);s.hmCampaign=n;save();hmFriendStory(f)}""",f)
  for i in range(4):page.get_by_role('button',name='つぎへ',exact=True).click(timeout=3000)
  page.locator('button[onclick="hmFriendPick(0)"]').click(timeout=3000)
  page.get_by_role('button',name='まえの ページ').click(timeout=3000)
  page.locator('button[onclick="hmFriendPick(1)"]').click(timeout=3000)
  for i in range(2):page.get_by_role('button',name='つぎへ',exact=True).click(timeout=3000)
  before=page.evaluate('()=>JSON.stringify(hmState())')
  page.evaluate('()=>{testStorageFail=true}')
  page.get_by_role('button',name='おはなしを おえる').click(timeout=3000)
  assert page.locator('[data-friend-save963]').count()==1
  assert page.evaluate('()=>JSON.stringify(hmState())')==before
  page.get_by_role('button',name='もういちど ほぞん').click(timeout=3000)
  assert page.locator('[data-friend-save963]').count()==1
  page.evaluate('()=>{testStorageFail=false}')
  page.get_by_role('button',name='もういちど ほぞん').click(timeout=3000)
  assert page.evaluate('f=>hmState().kingdom.events.includes(f)',f)
  assert page.evaluate('()=>hmFriendRun===null')
  after=page.evaluate('()=>JSON.stringify(hmState())')
  page.evaluate("f=>friendReplay914(f,'club')",f)
  for i in range(4):page.get_by_role('button',name='つぎへ',exact=True).click(timeout=3000)
  page.locator('button[onclick="hmFriendPick(0)"]').click(timeout=3000)
  for i in range(2):page.get_by_role('button',name='つぎへ',exact=True).click(timeout=3000)
  page.get_by_role('button',name='おもいでを とじる').click(timeout=3000)
  assert page.evaluate('()=>JSON.stringify(hmState())')==after
  checks.append(f);print(f,'PASS',flush=True)
 assert not errors,errors
 Path('/tmp/hm963-results.json').write_text(json.dumps(checks))
 b.close()
