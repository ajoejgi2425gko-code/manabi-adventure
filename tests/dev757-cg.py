from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64,json
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
arts={p.name:'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode() for p in (root/'assets').glob('cg757-*.webp')}
shim='<script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}});window.confirm=()=>true;window.alert=()=>{};const art='+json.dumps(arts)+';const src=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,"src");Object.defineProperty(HTMLImageElement.prototype,"src",{get:src.get,set(v){const a=art[v.replace(/^assets\\//,"")];if(a){this.dataset.testAsset=v;src.set.call(this,a)}else src.set.call(this,v)}});</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':844,'height':390},service_workers='block');p.set_default_timeout(5000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content('<base href="https://hm757.test/">'+shim+html,wait_until='domcontentloaded');p.evaluate("()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.storyAutoVoice611=false;save()}")
 for eid in ['c2e5','c3e1','c3e3','c4e1']:
  spec=p.evaluate('id=>storyArt753[id]',eid);e=p.evaluate('id=>HMCore.episodes.find(e=>e.id===id)',eid);print('scene',eid,e['title'],e['lines'][spec[1]],flush=True)
  p.evaluate('id=>{hmStart(id);hmRun.line=storyArt753[id][1];hmRender()}',eid)
  im=p.locator('.cgScene749 img[data-test-asset="assets/'+spec[0]+'"]');im.wait_for();assert im.evaluate('i=>i.naturalWidth>0');assert p.evaluate('f=>cgRead710(s.eventCG710).includes(f)',spec[0]);before=p.evaluate('JSON.stringify(hmState())');p.evaluate('hmRender()');im.wait_for();assert p.evaluate('JSON.stringify(hmState())')==before;assert p.evaluate('f=>cgRead710(s.eventCG710).filter(x=>x===f).length===1',spec[0]);print('PASS',eid,'decode / display / unlock / repeat unchanged',flush=True)
 p.evaluate("hmFriendClub();hmGiftMenu('aqua')");p.get_by_role('button',name='プレゼントを さがす',exact=True).click();assert p.locator('[data-gift-recipient757=aqua]').count()==1
 p.evaluate('gradeMenu45()');p.evaluate('hmExploreMap()');assert p.locator('.roster734').count()==1;assert p.locator('[data-gift-recipient757]').count()==0
 print('PASS gift exploration cannot reopen from unrelated screen',flush=True)
 print('JS errors',errors);assert not errors;b.close()
