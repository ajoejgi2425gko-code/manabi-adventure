from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json,os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
D=Path(sys.argv[1] if len(sys.argv)>1 else '.').resolve()
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(D)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
def setup(c,size):
 context=c.new_context(viewport={'width':size[0],'height':size[1]},reduced_motion='reduce',service_workers='block')
 p=context.new_page();p.set_default_timeout(8000);errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)));p.goto(url,wait_until='domcontentloaded',timeout=30000)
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
  # Real origin storage, no shim. Re-open from persisted checkpoint after page reload.
  assert p.evaluate("friendCheckpoint974('aqua').step913") == 1
  p.reload(wait_until='domcontentloaded');p.evaluate("hmFriendStory('aqua')")
  assert p.evaluate("hmFriendRun.step913") == 1 and art().get_attribute('src')==worried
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
  # Test selected pajama greeting in its existing unlocked invitation route.
  p.evaluate("""()=>{let n=hmState();n.keepsakes=['aqua'];n.displayKeepsakes=['aqua'];s.hmCampaign=n;s.friendLooks552={aqua:friendLooks552.aqua.indexOf('art703-3099-02.webp')};s.friendJewels553={};save()}""")
  assert p.evaluate("hmGuestVisit('aqua')") is True
  assert art().get_attribute('src')=='assets/exp1178/aqua-pajama-wave.webp'
  assert art().evaluate("async e=>{await e.decode();return e.naturalWidth===980&&e.naturalHeight===1691}")
  # Indoor short story: the CG ending remains unchanged.
  p.evaluate("()=>{friendshipRun510={owner:s,f:'aqua',i:0,choice:null};friendshipRender510()}")
  short=lambda:p.locator('.friendScene716 .hmScene > img').nth(1)
  assert short().get_attribute('src')=='assets/exp1178/aqua-pajama-worried.webp'
  p.locator('button[onclick="friendshipPick510(0)"]').click()
  assert short().get_attribute('src')=='assets/exp1178/aqua-pajama-joy.webp'
  p.evaluate("()=>{friendshipRun510={owner:s,f:'aqua',i:1,choice:null};friendshipRender510()}")
  assert short().get_attribute('src')=='assets/exp1178/aqua-pajama-think.webp'
  p.locator('button[onclick="friendshipPick510(1)"]').click()
  assert p.locator('.friendScene716 .hmCG259 img').count()==1
  # Star wardrobe: same index; actual decode and aspect ratio. Test profile only.
  p.evaluate("()=>{s.outfit240=2;s.hmDressActive644=0;s.hmRoomCoord638='';s.hmCloset866={active:false};s.hmJewels517=[];s.hmEarActive774=false;save();playRoom()}")
  star=p.locator('.dressStage284 img[src="assets/ribbon1217-star-base.webp"]').first
  assert star.evaluate("async e=>{await e.decode();return e.naturalWidth===1568&&e.naturalHeight===1568}")
  assert p.evaluate("outfit240()") == 2
  assert not errors,errors;print(size,'PASS walk joy/worried continuity, surprise decode, previous page, failed image fallback, casual exclusion, CG and replay',flush=True);p.context.close()
 c.close()
