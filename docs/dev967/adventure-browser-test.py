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
 for id in ['pond','dream','star']:
  page.evaluate("""id=>{delete s.hmAdventure685;hmAdventureRun=null;hmAdventureStart(id)}""",id)
  friend=page.evaluate('id=>HMAdventure.find(id).friend',id)
  page.locator('button[onclick="hmAdventureChoose(\\\''+friend+'\\\')"]').click(timeout=4000)
  if page.locator('.clue398').count():
   clue=page.evaluate('id=>HMClue398[id][3]',id)
   page.locator('.clue398 button[data-answer='+json.dumps(clue,ensure_ascii=False)+']').click(timeout=4000)
  q=page.evaluate('()=>hmAdventureRun.simple338.q')
  hp=page.evaluate('()=>hmAdventureRun.simple338.hp')
  wallet=page.evaluate('()=>hmWallet295().jewels')
  wrong=str((int(q['answer'])+1)%1000)
  for digit in wrong:page.locator('button[onclick="key338(\\\''+digit+'\\\')"]').click(timeout=3000)
  page.locator('button[onclick="answer338()"]').click(timeout=3000)
  assert page.evaluate('()=>hmAdventureRun.simple338.hp')==hp
  assert page.evaluate('()=>hmWallet295().jewels')==wallet
  for digit in q['answer']:page.locator('button[onclick="key338(\\\''+digit+'\\\')"]').click(timeout=3000)
  page.evaluate('()=>{testStorageFail=true}')
  page.locator('button[onclick="answer338()"]').click(timeout=3000)
  assert page.evaluate('()=>hmAdventureRun.simple338.hp')==hp
  assert page.evaluate('()=>hmWallet295().jewels')==wallet
  assert page.locator('#answer338').input_value()==q['answer']
  assert page.locator('.saveRetry856').count()>=1
  page.evaluate('()=>{testStorageFail=false}')
  page.locator('button[onclick="answer338()"]').click(timeout=3000)
  assert page.evaluate('()=>hmAdventureRun.simple338.hp')<hp
  assert page.evaluate('()=>hmWallet295().jewels')>wallet
  checks.append(id);print(id,'PASS',flush=True)
 assert not errors,errors
 Path('/tmp/hm967-results.json').write_text(json.dumps(checks))
 b.close()
