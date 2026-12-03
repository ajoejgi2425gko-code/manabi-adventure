from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
mapping={'c4e3': ['cg760-c4e3.webp', 3, 'ルルの鈴'], 'c5e1': ['cg760-c5e1.webp', 1, '星の手紙'], 'c5e3': ['cg760-c5e3.webp', 0, '騎士の灯台']}
arts={f:'data:image/webp;base64,'+base64.b64encode((root/'assets'/f).read_bytes()).decode() for f,_,_ in mapping.values()}
def load(p,store):
 shim='<script>window.store760='+json.dumps(store)+';Object.defineProperty(window,"localStorage",{value:{getItem:k=>store760[k]??null,setItem:(k,v)=>store760[k]=String(v),removeItem:k=>delete store760[k]}});window.confirm=()=>true;window.alert=()=>{};const art='+json.dumps(arts)+';const src=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,"src");Object.defineProperty(HTMLImageElement.prototype,"src",{get:src.get,set(v){const a=art[v.replace(/^assets\\//,"")];if(a){this.dataset.testAsset=v;src.set.call(this,a)}else src.set.call(this,v)}});</script>'
 p.set_content('<base href="https://hm760.test/">'+shim+html,wait_until='domcontentloaded')
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']); errs=[]
 out=root/'docs/v760rc-screens';out.mkdir(exist_ok=True)
 for width,height in [(390,844),(844,390),(768,1024),(1366,768)]:
  p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(6000);p.on('pageerror',lambda e:errs.append(str(e)));load(p,{})
  p.evaluate("""()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.keepsakes=['aqua'];n.displayKeepsakes=['aqua'];hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};let c=HMCatalog349.read(s.hmCatalog349);c.owned=[...new Set([...c.owned,'rug565','curtainrose','rose','sky','wallpattern1','wallpattern2','wallpattern3','wallpattern4','wallpattern5','wallpattern6','floorpattern1'])];s.hmCatalog349=c;s.storyAutoVoice611=false;save()}""")
  read="Object.fromEntries(['ribbon','aqua','flare','flora','luna','stella'].map(f=>[f,roomAdapter753(f).read()]))"
  p.evaluate("""()=>{let i=0;for(const f of ['ribbon','aqua','flare','flora','luna','stella']){const a=roomAdapter753(f);HMRoom753.finish(a,'wall','wallpattern'+(++i));HMRoom753.finish(a,'floor',i%2?'sky':'floorpattern1');HMRoom753.change(a,v=>({...v,positions:[{id:'rug565',x:15+i*10,y:78,scale:0.8+i*0.1},{id:'curtainrose',x:72,y:30,scale:1}]}))}}""")
  expected=p.evaluate(read)
  assert len({v['finish']['wall'] for v in expected.values()})==6
  assert len({v['positions'][0]['x'] for v in expected.values()})==6
  assert len({v['positions'][0]['scale'] for v in expected.values()})==6
  store=p.evaluate('store760');p.close()
  p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.on('pageerror',lambda e:errs.append(str(e)));load(p,store)
  assert p.evaluate(read)==expected
  before=p.evaluate('JSON.stringify(hmState())')
  for eid,(file,line,title) in mapping.items():
   assert p.evaluate(f"cgRead710(s.eventCG710).includes('{file}')")==False
   p.evaluate('([id,i])=>{hmRun={owner:s,id,line:i,choice:null};hmRender()}',[eid,line])
   im=p.locator(f'.cgScene749 img[data-test-asset="assets/{file}"]');im.wait_for();assert im.evaluate('i=>i.naturalWidth>0')
   assert p.evaluate(f"cgRead710(s.eventCG710).includes('{file}')")
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+2")
   assert p.evaluate('JSON.stringify(hmState())')==before
   if eid=='c5e3' or width==844:p.screenshot(path=str(out/f'{eid}-{width}x{height}.png'),timeout=8000)
  print('PASS',width,height,'6 separate rooms persisted in serialized mock storage; 3 new scene CG decoded and unlocked; progression unchanged',flush=True)
  p.close()
 assert not errs,errs;print('JS errors',errs);b.close()
