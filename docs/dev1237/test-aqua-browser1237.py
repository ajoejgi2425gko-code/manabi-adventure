from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json,os
D=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/hm');html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text().replace('../assets/','assets/')+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(window.failSave)throw Error('test storage failure');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>''';html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
def setup(c,size):
 p=c.new_page(viewport={'width':size[0],'height':size[1]},reduced_motion='reduce');p.set_default_timeout(8000);errors=[]
 p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort())
 p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate("()=>{s.voiceEnabled1107=false;s.storyAutoVoice611=false;s.events740={arrival:true,school:true,shop:true,room:true};s.hmEconomy={...hmWallet295(),jewels:500};}");return p,errors
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path=os.environ.get('HM_CHROMIUM') or None,headless=True)
 for size in [(320,568),(390,844),(844,390),(1298,519)]:
  p,errors=setup(c,size)
  normal='assets/art703-3099-01.webp';surprise='assets/exp1178/aqua-walk-surprise.webp';joy='assets/exp1178/aqua-walk-joy.webp';worried='assets/exp1178/aqua-walk-worried.webp'
  p.evaluate("()=>{const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.life.bonds.aqua=4;n.kingdom.events=[];s.hmCampaign=n;s.friendLooks552={aqua:friendLooks552.aqua.indexOf('art703-3099-01.webp')};s.friendJewels553={};s.hmFriendResume974={};save()}")
  p.evaluate("hmFriendStory('aqua')"); assert p.locator('.outing924').count()==1
  def art():return p.locator('.outing924 .hmScene > img').nth(1)
  def next_page():p.locator('button[onclick="hmFriendAdvance913()"]').click()
  assert art().get_attribute('src')==joy
  next_page();assert art().get_attribute('src')==worried
  next_page();assert art().get_attribute('src')==surprise;assert art().get_attribute('data-aqua-walk1225')=='surprise';assert art().evaluate('async e=>{await e.decode();return e.naturalWidth===959&&e.naturalHeight===1688}')
  assert not p.locator('main > header').is_visible();assert p.locator('.top734 > button').evaluate_all('bs=>bs.every(b=>b.getBoundingClientRect().height>=44)');assert 'ほんとうだ！' in p.locator('.friendBubble620').inner_text();assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+2');
  if size==(390,844): assert art().is_visible()
  p.locator('[data-friend-back954]').click();assert art().get_attribute('src')==worried;next_page();assert art().get_attribute('src')==surprise
  # Failed image request reverts to the exact selected outfit; no change to checkpoint.
  p.route('**/assets/exp1178/aqua-walk-surprise.webp',lambda r:r.abort());p.locator('[data-friend-back954]').click();next_page();p.wait_for_function("()=>document.querySelector('.outing924 .hmScene > img:nth-of-type(2)').getAttribute('src')==='assets/art703-3099-01.webp'")
  assert p.evaluate('hmFriendRun.step913===2');p.unroute('**/assets/exp1178/aqua-walk-surprise.webp')
  next_page();assert art().get_attribute('src')==joy
  # Existing other costumes and default casual expression are not replaced.
  p.evaluate("s.friendLooks552={aqua:0};hmFriendRun.step913=2;hmFriendStoryRender()");assert art().get_attribute('src') not in (normal,surprise)
  p.evaluate("s.friendLooks552={aqua:friendLooks552.aqua.indexOf('art703-3099-01.webp')};hmFriendRun.step913=HMFriendLong913.aqua.length;hmFriendStoryRender()");p.locator('button[onclick="hmFriendPick(0)"]').click();assert p.locator('.outing924 .hmCG259 img').count()==1;assert p.locator('[data-aqua-walk1225]').count()==0
  # Completed outing replay: same appearance with no added write to completed event.
  p.evaluate("()=>{const n=hmState();n.kingdom.events=['aqua'];s.hmCampaign=n;friendReplay914('aqua')}")
  next_page();next_page();assert art().get_attribute('src')==surprise;assert p.evaluate('hmState().kingdom.events.includes("aqua")&&hmFriendRun.replay914===true')
  assert not errors,errors;print(size,'PASS walk joy/worried continuity, surprise decode, previous page, failed image fallback, casual exclusion, CG and replay',flush=True);p.close()
 c.close()
