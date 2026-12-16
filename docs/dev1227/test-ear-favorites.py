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
  p.evaluate("()=>{const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.adventure.cleared=['pond','dream','tree','star','lantern'];s.hmCampaign=n;s.hmJewels517=['star'];s.hmEarActive774=false;save();playRoom()}")
  def tab(k):p.locator('[data-tab761='+k+']').click()
  def save(i):tab('looks');p.locator(f'button[onclick="saveLook355({i})"]').click()
  def wear(i):tab('looks');p.locator(f'button[onclick="wearLook355({i})"]').click()
  def ear():return p.evaluate('HMWardrobe774.earSnapshot()')
  def clickEar():tab('accessory');p.locator('[data-jewel-card774="a703-3"]').click()
  clickEar()
  assert ear()['active']
  for side,delta in [('left','←'),('right','→')]:
   p.locator(f'[data-pick863="a703-3:{side}"]').click()
   p.locator(f'[data-move863="{delta}"]').click()
  p.locator('[data-pick863="star:"]').click();p.locator('[data-color1218=purple]').click()
  first=ear();save(0)
  assert p.evaluate('s.hmLookLayout520[0].ears')==first
  assert 'むらさき' in p.locator('.look355').nth(0).inner_text()
  clickEar();assert not ear()['active'];save(1)
  assert not p.evaluate('s.hmLookLayout520[1].ears.active')
  p.evaluate("s.hmEarPositions774.ribbon[outfit240()].left=[1,2,1.5]")
  changed=ear();p.evaluate('window.failSave=true');wear(0);assert ear()==changed
  p.evaluate('window.failSave=false');wear(0);assert ear()==first
  assert p.locator('[data-edit774="a703-3:left"]').count()==1
  assert p.locator('[data-edit774="a703-3:right"]').count()==1
  wear(1);assert not ear()['active'];assert p.locator('[data-edit774="a703-3:left"]').count()==0
  # Older slots did not record earrings; do not change the user's current settings.
  p.evaluate('delete s.hmLookLayout520[1].ears');clickEar();prior=ear();wear(1);assert ear()==prior
  # Invalid snapshot is ignored, rather than setting arbitrary values.
  p.evaluate('s.hmLookLayout520[1].ears={active:false,left:[0,0,"x"],right:[1,1,1]}');wear(1);assert ear()==prior
  tab('looks');p.locator('button[onclick="clearLook355(0)"]').click();assert p.evaluate('s.hmLookLayout520[0]===undefined')
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  assert not errors,errors
  print(size,'ear toggle, left/right independent positions, color label, two slots, rollback, legacy, invalid snapshot, delete PASS',flush=True);p.close()
 c.close()
