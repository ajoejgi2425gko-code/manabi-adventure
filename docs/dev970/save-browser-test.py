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


 page.evaluate('()=>home()')
 page.locator('.homeExtra728 summary').click(timeout=5000)
 page.locator('[data-save969]').click(timeout=5000)
 page.evaluate('()=>{s.hmEconomy={...hmWallet295(),jewels:1234};testStorageFail=true}')
 page.locator('button[onclick="hmManualSave969(true)"]').click()
 assert page.locator('#saveStatus969').inner_text().startswith('ほぞん できなかった')
 page.evaluate('()=>{testStorageFail=false}')
 page.locator('button[onclick="hmManualSave969(false)"]').click()
 assert page.locator('#saveStatus969').inner_text()=='セーブ できたよ！'
 page.locator('button[onclick="hmManualSave969(true)"]').click()
 assert page.locator('.titleActions293 button').inner_text()=='つづきから'
 saved=page.evaluate('()=>Array.from(testStore.entries())')
 newpage=b.new_page(viewport={'width':1200,'height':800})
 newpage.on('pageerror',lambda e:errors.append(str(e)))
 restored=inline.replace('window.testStore=new Map();','window.testStore=new Map('+json.dumps(saved,ensure_ascii=False)+');',1)
 newpage.set_content(restored,wait_until='domcontentloaded',timeout=20000)
 print('restart title count',newpage.locator('.titleActions293 button').count(),flush=True)
 assert newpage.locator('.titleActions293 button').inner_text()=='つづきから'
 newpage.locator('.titleActions293 button').click()
 assert newpage.evaluate('()=>hmWallet295().jewels')==1234
 newpage.evaluate("()=>{addProfile('テスト2');hmTitle293()}")
 newpage.get_by_role('button',name='プレイヤーを えらぶ').click()
 newpage.get_by_role('button',name='テスト2',exact=True).click()
 assert newpage.evaluate("()=>family.profiles.find(p=>p.id===family.active).name")=='テスト2'
 newpage.locator('.titleActions293 button').first.click()
 newpage.evaluate("()=>{s.hmEconomy={...hmWallet295(),jewels:567};save();hmTitle293()}")
 assert newpage.locator('.saveDate970').count()==1
 before=newpage.evaluate("()=>JSON.stringify(family)")
 newpage.evaluate("()=>{testStorageFail=true;save();testStorageFail=false}")
 assert newpage.evaluate("()=>JSON.stringify(family)")==before
 newpage.get_by_role('button',name='プレイヤーを えらぶ').click()
 newpage.get_by_role('button',name='プレイヤー1').click()
 newpage.locator('.titleActions293 button').first.click()
 assert newpage.evaluate('()=>hmWallet295().jewels')==1234
 newpage.evaluate('()=>hmTitle293()')
 newpage.get_by_role('button',name='プレイヤーを えらぶ').click()
 newpage.get_by_role('button',name='テスト2').click()
 newpage.locator('.titleActions293 button').first.click()
 assert newpage.evaluate('()=>hmWallet295().jewels')==567
 assert not errors,errors
 print('PASS profile separation and saved timestamp rollback',flush=True)
 print('PASS manual save, failure, title, fresh page restored snapshot',flush=True)
 b.close()
