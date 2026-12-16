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
  p.evaluate("()=>{s.hmDressOwned644=[5];s.hmDressActive644=5;s.hmCloset866={active:false,parts:HMCloset866.defaults};teaDress377('mity')}")
  assert p.locator('.screen1047 .teaPrep1223').count()==1
  assert p.locator('.teaPrep1223 button[aria-pressed=true]').inner_text().startswith('おちゃかい服')
  p.locator('.teaPrep1223 button[onclick*=casual]').click()
  assert p.evaluate("()=>teaSeatedOutfit1223()")=='casual'
  p.evaluate("()=>{window.failSave=true}")
  p.locator('.teaPrep1223 button[aria-pressed=false]').click()
  assert p.evaluate("()=>teaSeatedOutfit1223()")=='casual'
  assert p.locator('.wardrobeFailure815').count()==1
  p.evaluate("()=>{window.failSave=false}")
  p.locator('.teaPrep1223 button[aria-pressed=false]').click()
  assert p.evaluate("()=>teaSeatedOutfit1223()")=='tea'
  p.locator('.teaPrep1223 button[onclick^=teaStart357]').click()
  assert p.locator('.teaStage622 img').first.get_attribute('src')=='assets/tea1004-ribbon-seat.webp'
  p.evaluate("()=>{s.hmDressOwned644=[];teaDress377('mity')}")
  assert p.locator('.teaPrep1223 button[aria-pressed]').count()==1
  assert p.evaluate('()=>document.documentElement.scrollWidth <= innerWidth+1')
  assert not errors,errors
  print(size,'PASS selection, failed save rollback, retry, seated asset, ownership, width, no page error',flush=True)
  p.close()
 c.close()
