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
  p.evaluate("()=>{const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.adventure.cleared=['pond','dream','tree','star','lantern'];s.hmCampaign=n;s.hmJewels517=['pond','star','lantern'];save();playRoom()}")
  p.locator('[data-tab761=accessory]').click()
  def color(k,v):
   p.locator(f'[data-pick863="{k}:"]').click();p.locator(f'[data-color1218={v}]').click()
   assert p.evaluate(f's.hmJewelColors1218.ribbon.{k}')==v
   if v!='original':
    im=p.locator(f'[data-edit774="{k}:"] img');assert f'color1218-{v}' in im.get_attribute('src');assert im.evaluate('(im)=>im.decode().then(()=>im.naturalWidth>0)')
  color('star','pink');color('lantern','blue');color('pond','purple')
  p.locator('[data-tab761=looks]').click();p.locator('button[onclick="saveLook355(0)"]').click();assert p.evaluate('s.hmLookColors1219[0]')=={'star':'pink','lantern':'blue','pond':'purple'}
  p.locator('[data-tab761=accessory]').click();color('star','green');color('lantern','purple');color('pond','pink')
  p.locator('[data-tab761=looks]').click();p.locator('button[onclick="saveLook355(1)"]').click();assert p.evaluate('s.hmLookColors1219[1]')=={'star':'green','lantern':'purple','pond':'pink'}
  p.locator('[data-tab761=looks]').click();p.evaluate('window.failSave=true');p.locator('button[onclick="wearLook355(0)"]').click();assert p.evaluate('s.hmJewelColors1218.ribbon.star')=='green';p.evaluate('window.failSave=false');p.locator('button[onclick="wearLook355(0)"]').click();assert p.evaluate('s.hmJewelColors1218.ribbon')=={'star':'pink','lantern':'blue','pond':'purple'}
  p.locator('[data-tab761=looks]').click();p.locator('button[onclick="wearLook355(1)"]').click();assert p.evaluate('s.hmJewelColors1218.ribbon.star')=='green';assert 'color1218-green' in p.locator('[data-edit774="star:"] img').get_attribute('src')
  p.evaluate('s.hmLookColors1219={0:s.hmLookColors1219[0]};wearLook355(1)');assert p.evaluate('s.hmJewelColors1218.ribbon.star')=='green'
  p.evaluate('s.hmJewelColors1218.aqua={star:"purple"};window.failSave=true;clearLook355(0)');assert p.evaluate('s.hmLookColors1219[0].star')=='pink';p.evaluate('saveLook355(0)');assert p.evaluate('s.hmLookColors1219[0].star')=='pink';p.evaluate('window.failSave=false;clearLook355(0)');assert p.evaluate('s.hmLookColors1219[0]===undefined');assert p.evaluate('s.hmJewelColors1218.aqua.star')=='purple'
  p.evaluate('roomVisit756("ribbon")');assert 'color1218-green' in p.locator('[data-room-jewel=star] img').first.get_attribute('src');assert not errors,errors
  print(size,'two additional accessories, image decoding, independent favorites, restore, rollback, legacy slot, delete, room, friend isolation PASS',flush=True);p.close()
 c.close()
