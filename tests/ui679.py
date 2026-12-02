"""Real localhost Chromium: actual localStorage, service worker and image decoding."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import threading,http.server,functools,tempfile
root=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p,tempfile.TemporaryDirectory() as profile:
 c=p.chromium.launch_persistent_context(profile,executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'],viewport={'width':390,'height':900})
 page=c.pages[0];page.goto(url,wait_until='domcontentloaded');page.wait_for_function('typeof hmState==="function"');
 page.evaluate("s.storyAutoVoice611=false;s.stars=137;s.grade='2';s.hmCampaign=HMCore.read({completed:['c1e3','c2e2','c3e2','c4e2','c5e2']});s.friendLooks552={flora:4};save()")
 assert page.evaluate("JSON.parse(localStorage.getItem(profileKey)).profiles[0].record.stars") ==137
 page.reload(wait_until='domcontentloaded');page.wait_for_function('typeof hmState==="function"');assert page.evaluate("s.stars===137 && String(s.grade)==='2' && s.friendLooks552.flora===4");print('real localStorage reload PASS',flush=True)
 # all accepted image assets and actual renderer, on three viewport widths
 for w in [320,390,768]:
  page.set_viewport_size({'width':w,'height':900});
  result=page.evaluate('''async()=>{const data=[];for(const id of ['pond','lantern','tree','dream','star']){const div=document.createElement('div');div.innerHTML=shadowArt323(id);const im=div.querySelector('img');if(im){await im.decode();data.push([id,im.naturalWidth,im.getAttribute('src')])}else data.push([id,!!div.querySelector('svg')])}for(const [p,n] of [['furn662',8],['flora663',6]])for(let i=1;i<=n;i++){const im=new Image();im.src='assets/'+p+'-'+i+'.webp';await im.decode()}return data}''')
  assert result[2][2]=='assets/en-tree-shadow679.webp' and result[3][2]=='assets/en-dream-shadow679.webp' and result[4]==['star',True]
  print(w,'enemy renderer + 14 asset decode PASS',result,flush=True)
 page.set_viewport_size({'width':390,'height':900})
 for id in ['tree','dream']:
  page.evaluate('''id=>{const d=HMAdventureData.find(d=>d.id===id);s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});hmAdventureStart(id);hmAdventureChoose(d.friend)}''',id)
  img=page.locator(f'img[src="assets/en-{id}-shadow679.webp"]').first;img.wait_for();img.evaluate('(i)=>i.decode()');page.screenshot(path=str(root/f'docs/dev679-{id}-screen.png'));print(id,'actual battle screen PASS',flush=True)
 page.evaluate("s.stars=137;s.friendLooks552={flora:4};save()")
 # real SW, cache new images; navigation while offline
 page.wait_for_function("navigator.serviceWorker.controller!==null",timeout=90000)
 cache=page.evaluate('''async()=>{const keys=await caches.keys();const k=keys.find(k=>k.includes('dev679'));if(!k)return null;const c=await caches.open(k);return [await c.match(new URL('assets/en-tree-shadow679.webp',location.href).href)!=null,await c.match(new URL('assets/en-dream-shadow679.webp',location.href).href)!=null,(await c.keys()).length]}''')
 assert cache and cache[:2]==[True,True];print('real service worker cache PASS',cache,flush=True)
 c.set_offline(True);page.reload(wait_until='domcontentloaded');page.wait_for_function('typeof hmState==="function"');assert page.evaluate('s.stars===137 && s.friendLooks552.flora===4');assert page.evaluate('''async()=>{for(const id of ['tree','dream']){const i=new Image();i.src='assets/en-'+id+'-shadow679.webp';await i.decode()}return true}''');print('offline reload + persistence + two new assets PASS',flush=True);c.close()
 # reopen browser profile, actual persistent disk storage
 c=p.chromium.launch_persistent_context(profile,executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=c.pages[0];page.goto(url,wait_until='domcontentloaded');page.wait_for_function('typeof hmState==="function"');assert page.evaluate('s.stars===137 && s.friendLooks552.flora===4');print('browser close/reopen persistence PASS',flush=True);c.close()
server.shutdown()
