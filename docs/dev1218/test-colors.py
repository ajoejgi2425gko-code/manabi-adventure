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
  p.evaluate("()=>{const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.adventure.cleared=['pond','dream','tree'];s.hmCampaign=n;s.hmJewels517=['pond','dream','tree'];save();playRoom()}")
  p.locator('[data-tab761=accessory]').click();p.locator('[data-pick863="pond:"]').click();p.locator('[data-color1218=pink]').click();assert p.evaluate('s.hmJewelColors1218.ribbon.pond')=='pink';im=p.locator('[data-edit774="pond:"] img');assert 'color1218-pink' in im.get_attribute('src');p.wait_for_function("()=>document.querySelector('[data-edit774=\"pond:\"] img').naturalWidth>0");
  p.evaluate('window.failSave=true');p.locator('[data-color1218=green]').click();assert p.evaluate('s.hmJewelColors1218.ribbon.pond')=='pink';assert 'color1218-pink' in im.get_attribute('src');p.evaluate('window.failSave=false');p.locator('[data-color1218=green]').click();assert 'color1218-green' in im.get_attribute('src');
  p.locator('[data-pick863="dream:"]').click();p.locator('[data-color1218=blue]').click();p.locator('[data-pick863="tree:"]').click();p.locator('[data-color1218=purple]').click();assert p.evaluate('s.hmJewelColors1218.ribbon.dream')=='blue';assert p.evaluate('s.hmJewelColors1218.ribbon.tree')=='purple';
  p.evaluate('playRoom()');assert 'color1218-green' in p.locator('[data-edit774="pond:"] img').get_attribute('src');p.locator('[data-tab761=dress]').click();p.locator('.dressGrid284 button[onclick="choose240(2)"]').click();p.wait_for_function('()=>!document.querySelector(".tryWear895").disabled');assert 'color1218-green' in p.locator('[data-preview-jewel898=pond] img').get_attribute('src');p.locator('.tryActions895 button.secondary').click();
  p.evaluate('roomVisit756("ribbon")');assert 'color1218-green' in p.locator('[data-room-jewel=pond] img').first.get_attribute('src');
  p.evaluate('friendDress552("aqua")');p.locator('[data-tab761=accessory]').click();p.locator('[data-jewel-card774=pond]').click();p.locator('[data-pick863="pond:"]').click();p.locator('[data-color1218=purple]').click();assert p.evaluate('s.hmJewelColors1218.aqua.pond')=='purple';assert p.evaluate('s.hmJewelColors1218.ribbon.pond')=='green';p.locator('[data-color1218=original]').click();assert 'color1218' not in p.locator('[data-edit774="pond:"] img').get_attribute('src');assert not errors,errors;print(size,'color / image load / save rollback / 3 independent items / reopen / try on / room / friend isolation / reset PASS',flush=True);p.close()
 c.close()
