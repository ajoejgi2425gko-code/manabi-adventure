from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/hm');html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text().replace('../assets/','assets/')+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(window.failSave)throw Error('test storage failure');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>''';html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
def setup(c,size):
 p=c.new_page(viewport={'width':size[0],'height':size[1]},reduced_motion='reduce');p.set_default_timeout(8000);errors=[]
 p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort())
 p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate("()=>{s.voiceEnabled1107=false;s.storyAutoVoice611=false;s.events740={arrival:true,school:true,shop:true,room:true};s.hmEconomy={...hmWallet295(),jewels:500};}");return p,errors
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for size in [(1366,900),(390,844),(844,390)]:
  p,errors=setup(c,size)
  p.evaluate("()=>{s.hmDressOwned644=[2];s.hmDressActive644=2;playRoom()}")
  def tab(): p.locator('[data-tab761=looks]').click()
  def save(i): p.locator(f'button[onclick="saveLook355({i})"]').click()
  def wear(i): p.locator(f'button[onclick="wearLook355({i})"]').click()
  tab();save(0);assert p.evaluate('s.hmLookCustom1220[0]')=={'kind':'dress','id':2}
  p.evaluate("()=>{delete s.hmDressActive644;s.hmRoomCoord638=HMCoord704.encode('pbl');playRoom()}");tab();save(1);assert p.evaluate('s.hmLookCustom1220[1]')=={'kind':'coord','code':'pbl'}
  p.evaluate("()=>{s.hmCloset866={active:true,parts:{...HMCloset866.defaults,skirt:'frill-blue'}};playRoom()}");tab();save(2);assert p.evaluate('s.hmLookCustom1220[2].parts.skirt')=='frill-blue'
  tab();p.evaluate('window.failSave=true');wear(0);assert p.evaluate('s.hmCloset866.active')==True;p.evaluate('window.failSave=false');wear(0);assert p.evaluate('s.hmDressActive644')==2;assert p.evaluate('s.hmCloset866.active')==False
  tab();wear(1);assert p.evaluate('HMCoord706.decode(s.hmRoomCoord638)')=='pbl';assert p.evaluate('s.hmDressActive644===undefined')
  tab();wear(2);assert p.evaluate('s.hmCloset866.active && s.hmCloset866.parts.skirt==="frill-blue"');assert p.evaluate('s.hmRoomCoord638===undefined');p.locator('[data-parts-wardrobe1005="cardigan/frill-blue/bare/ribbon"]').wait_for(timeout=12000)
  tab();p.evaluate('window.failSave=true');p.locator('button[onclick="clearLook355(2)"]').click();assert p.evaluate('s.hmLookCustom1220[2].kind')=='parts';p.evaluate('window.failSave=false');p.locator('button[onclick="clearLook355(2)"]').click();assert p.evaluate('s.hmLookCustom1220[2]===undefined')
  assert not errors,errors;print(size,'dress, colour coordinate, parts, restore, rollback, delete PASS',flush=True);p.close()
 c.close()
