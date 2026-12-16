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
  p.evaluate("()=>{s.hmCampaign={...hmState(),completed:['c1e3','c2e2','c3e2','c4e2','c5e2']};s.hmDressOwned644=[5];s.hmDressActive644=5;s.hmCloset866={active:true,parts:HMCloset866.defaults};teaDress377('mity')}")
  original=p.evaluate('()=>JSON.stringify(s.hmCloset866)')
  p.evaluate('()=>{window.failSave=true}')
  p.locator('.teaPrep1223 button[onclick*=teaWear377][onclick*=tea\']').click() if False else p.locator('.teaPrep1223 button[aria-pressed=false]').click()
  assert p.evaluate('()=>JSON.stringify(s.hmCloset866)')==original
  p.evaluate('()=>{window.failSave=false}')
  p.locator('.teaPrep1223 button[aria-pressed=false]').click()
  assert p.evaluate("()=>teaSeatedOutfit1223()==='tea'&&!s.hmCloset866.active")
  assert p.evaluate('()=>JSON.stringify(s.hmCloset866.parts)')==p.evaluate('()=>JSON.stringify(HMCloset866.defaults)')
  p.locator('.teaPrep1223 button[onclick^=teaStart357]').click()
  assert p.locator('.teaStage622 img').first.get_attribute('src')=='assets/tea1004-ribbon-seat.webp'
  for f in ['aqua','flare','flora','luna','stella']:
   p.evaluate("f=>{teaDress377(f)}",f)
   assert p.locator('.teaPrep1223 button[onclick^=teaStart357]').count()==1,f
   p.locator('.teaPrep1223 button[onclick^=teaStart357]').click()
   assert p.locator('.teaStage622 img').first.get_attribute('src')=='assets/tea1004-ribbon-seat.webp',f
   assert p.locator('.teaStage622 img').nth(1).get_attribute('src').endswith(('seat688.webp','seat692.webp','seat.webp')),f
  assert not errors,errors
  print(size,'PASS active parts rollback, tea outfit retry, parts retained, six guest starts',flush=True)
  p.close()
 c.close()
