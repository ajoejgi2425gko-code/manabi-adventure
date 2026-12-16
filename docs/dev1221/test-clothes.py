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
  p.evaluate("()=>{playRoom();HMClosetOpen866()}")
  def ready(key):p.locator('[data-ready866="'+key+'"]').wait_for(timeout=15000)
  def choose(slot,item):
   p.locator('[data-slot866="'+slot+'"]').click();p.locator('[data-item866="'+item+'"]').click()
  ready('cardigan/jewel/bare/ribbon')
  for top,skirt,shoe in [('sailor-blue','jewel-blue','strap-blue'),('sailor-purple','jewel-purple','strap-purple'),('sailor-purple','frill-purple','strap-blue'),('sailor-blue','frill-blue','strap-purple')]:
   choose('top',top);choose('skirt',skirt);choose('shoe',shoe);ready('/'.join([top,skirt,'bare',shoe]))
  p.locator('.wear866').click();p.wait_for_function('s.hmCloset866?.active && s.hmCloset866.parts.shoe==="strap-purple"')
  p.evaluate('playRoom()');p.locator('[data-tab761=looks]').click();p.locator('button[onclick="saveLook355(0)"]').click();assert p.evaluate('s.hmLookCustom1220[0].parts.top')=='sailor-blue'
  p.evaluate("()=>{s.hmCloset866={active:true,parts:{...HMCloset866.defaults}};playRoom()}");p.locator('[data-tab761=looks]').click();p.locator('button[onclick="wearLook355(0)"]').click();assert p.evaluate('s.hmCloset866.parts.shoe')=='strap-purple'
  assert p.evaluate("()=>{const old=save,was=JSON.stringify(s.hmCloset866);save=()=>{throw Error('test thrown storage error')};try{return wardrobeCommit815(['hmCloset866'],()=>{s.hmCloset866={active:false}})===false&&JSON.stringify(s.hmCloset866)===was}finally{save=old}}")
  assert p.evaluate("()=>{const was=JSON.stringify(s);wearLook355('length');return JSON.stringify(s)===was}")
  assert not errors,errors;print(size,'4 combinations, wear, favorite, thrown save rollback, invalid slot PASS',flush=True);p.close()
 c.close()
