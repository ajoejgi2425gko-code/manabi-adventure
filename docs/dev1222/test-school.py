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
  p,errors=setup(c,size);counts={}
  def scene(k):
   assert p.locator('.schoolScene1222').count()==1,(size,k,p.locator('#app').inner_text()[:150]);assert p.locator('.schoolScene1222').get_attribute('data-activity')==k
   assert p.locator('.schoolHead1222 button').count()==2
   assert p.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+2"),(size,k,'horizontal overflow',p.evaluate('document.documentElement.scrollWidth'))
   assert p.locator('.schoolArt1222 img').evaluate("e=>e.complete&&e.naturalWidth>0") or p.locator('.schoolArt1222 img').evaluate("e=>new Promise(r=>{e.onload=()=>r(true);e.onerror=()=>r(false)})")
   counts[k]=counts.get(k,0)+1
  def click(action):p.locator('button[onclick="'+action+'"]').first.click()
  def headerback():p.locator('.schoolHead1222 button').nth(1).click()
  def launch(grade,fn,tab='math'):
   p.evaluate('(a)=>{gradeMenu45(a[0],a[2]);schoolLaunch60(a[0],a[1])}',[grade,fn,tab])
  launch('1','readMenu136','lang');scene('readMenu136');assert p.locator('button[onclick^="seqStart137("]').count()>0
  click('readStart136(0)');assert p.locator('button[onclick^="readPick136("]').count()>0; p.evaluate('readMenu136()');scene('readMenu136');headerback();assert p.locator('.schoolScene1222').count()==0
  launch('4','geoMenu65');scene('geoMenu65');click('geoRegion65(0)');scene('geoRegion65');headerback();scene('geoMenu65');click('geoStart65()');scene('geoRender65');correct=p.evaluate('regions65.findIndex(x=>x[0]===geo65.qs[geo65.i].region)');click(f'geoAnswer65({(correct+1)%8})');assert p.evaluate('geo65.hint&&!geo65.answered');click(f'geoAnswer65({correct})');assert p.evaluate('geo65.answered');click('geoNext65()');scene('geoRender65');headerback();scene('geoMenu65');click('mapStart66()');scene('mapRender66');p.locator('.schoolControls1222 button[onclick="trip66.hint=true;mapRender66()"]').click();assert p.evaluate('trip66.hint');p.locator('.map66 button').filter(has_not_text='').count();correct=p.evaluate('trip66.qs[trip66.i].name');p.locator('.map66 button').filter(has_text=correct.replace('県','').replace('府','').replace('東京都','東京')).first # use aria label
  p.locator('.map66 button[aria-label="'+correct+'"]').click();assert p.evaluate('trip66.done');click('mapNext66()');scene('mapRender66');headerback();scene('geoMenu65')
  launch('6','dialogMenu73');scene('dialogMenu73');click('dialogStart73(0)');scene('dialogRender73');click('dialogHint73()');assert p.evaluate('dialog73.hint');correct=p.evaluate('dialog73.options.indexOf(2)');click(f'dialogPick73({correct})');assert p.evaluate('dialog73.ok');click('dialogNext73()');scene('dialogRender73');headerback();scene('dialogMenu73')
  launch('6','englishMenu70');scene('englishMenu70');click('englishPreview70(0)');scene('englishPreview70');click('englishStart70(0)');scene('englishRender70');click('englishHint70()');assert p.evaluate('eng70.hint');correct=p.evaluate('eng70.options.indexOf(eng70.qs[eng70.i])');click(f'englishPick70({correct})');assert p.evaluate('eng70.ok');click('englishNext70()');scene('englishRender70');headerback();scene('englishMenu70')
  launch('5','plantStart67');scene('plantRender67');click('plantAnswer67(1)');assert p.evaluate('grow67.hint&&!grow67.ok');click('plantAnswer67(0)');click('plantNext67()');scene('plantRender67');headerback();assert p.locator('.schoolScene1222').count()==0
  launch('5','labStart68');scene('labRender68');click('labPredict68(1)');assert p.evaluate('experiment68.phase===1');click('labNext68()');scene('labRender68');headerback()
  launch('3','bugStart69');scene('bugRender69');click('bugPick69(1)');assert p.evaluate('bug69.hint');n=p.evaluate('insects69[bug69.n].stages.length');
  for j in range(n):click(f'bugPick69({j})')
  click('bugBody69(1)');assert p.evaluate('bug69.done');scene('bugRender69');p.screenshot(path=f'/tmp/scene1222-{size[0]}.jpg',type='jpeg');p.locator('.schoolHead1222 button').first.click();assert p.locator('.schoolScene1222').count()==0
  assert not errors,errors;print(size,'PASS',len(counts),'routes',counts,flush=True);p.close()
 c.close()
