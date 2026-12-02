"""Chromium real localStorage at intercepted origin; SW disabled, not a real HTTP test."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import tempfile
root=Path(__file__).resolve().parents[1];url='http://hm.test/'
with sync_playwright() as p,tempfile.TemporaryDirectory() as profile:
 def launch():
  c=p.chromium.launch_persistent_context(profile,executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'],viewport={'width':390,'height':900},service_workers='block')
  def route(r):
   f=root/(r.request.url.split(url,1)[1].split('?',1)[0] or 'index.html');r.fulfill(path=str(f)) if f.is_file() else r.abort()
  c.route(url+'**',route);page=c.pages[0];page.goto(url,wait_until='domcontentloaded');page.wait_for_function('typeof hmState==="function"');return c,page
 c,page=launch()
 page.evaluate("s.storyAutoVoice611=false;s.stars=137;s.grade='2';s.hmCampaign=HMCore.read({completed:['c1e3','c2e2','c3e2','c4e2','c5e2']});s.friendLooks552={flora:4};save()")
 assert page.evaluate("JSON.parse(localStorage.getItem(profileKey)).profiles[0].record.stars") ==137
 page.reload(wait_until='domcontentloaded');assert page.evaluate("s.stars===137 && String(s.grade)==='2' && s.friendLooks552.flora===4");print('real localStorage reload PASS',flush=True)
 for w in [320,390,768]:
  page.set_viewport_size({'width':w,'height':900});result=page.evaluate('''async()=>{const data=[];for(const id of ['pond','lantern','tree','dream','star']){const div=document.createElement('div');div.innerHTML=shadowArt323(id);const im=div.querySelector('img');if(im){await im.decode();data.push([id,im.naturalWidth,im.getAttribute('src')])}else data.push([id,!!div.querySelector('svg')])}for(const [p,n] of [['furn662',8],['flora663',6]])for(let i=1;i<=n;i++){const im=new Image();im.src='assets/'+p+'-'+i+'.webp';await im.decode()}return data}''');assert result[2][2]=='assets/en-tree-shadow679.webp' and result[3][2]=='assets/en-dream-shadow679.webp' and result[4]==['star',True];print(w,'enemy renderer + 14 asset decode PASS',result,flush=True)
 page.set_viewport_size({'width':390,'height':900})
 for id in ['tree','dream']:
  page.evaluate('''id=>{const d=HMAdventureData.find(d=>d.id===id);s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});hmAdventureStart(id);hmAdventureChoose(d.friend)}''',id)
  img=page.locator(f'img[src="assets/en-{id}-shadow679.webp"]').first;img.wait_for(timeout=5000);img.evaluate('(i)=>i.decode()');page.screenshot(path=str(root/f'docs/dev679-{id}-screen.png'));print(id,'actual battle screen PASS',flush=True)
 page.evaluate("s.stars=137;s.friendLooks552={flora:4};save()");c.close();c,page=launch();assert page.evaluate('s.stars===137 && s.friendLooks552.flora===4');print('browser close/reopen persistence PASS',flush=True);c.close()
