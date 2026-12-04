from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
shim='<script>const mem766={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem766[k]??null,setItem:(k,v)=>mem766[k]=String(v),removeItem:k=>delete mem766[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':844,'height':390},service_workers='block');errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_default_timeout(5000)
 def route(r):
  path=unquote(urlsplit(r.request.url).path).lstrip('/')
  if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
  else:r.abort()
 p.route('https://hm775.test/**',route);p.set_content('<base href="https://hm775.test/">'+shim+html,wait_until='domcontentloaded')
 episodes=p.evaluate('HMCore.episodes.map(e=>({id:e.id,title:e.title,lines:e.lines.map((l,i)=>({line:i+1,speaker:l[0],text:l[1],cg:storyCG775(e,i)}))}))');assert len(episodes)==35
 for ep in episodes:
  for l in ep['lines']:
   if l['cg']:assert (root/'assets'/l['cg']).is_file(),l
 assert [l['line'] for l in episodes[1]['lines'] if l['cg']]==[8]
 (root/'docs/dev775-story-cg-audit.json').write_text(json.dumps(episodes,ensure_ascii=False,indent=2))
 print('PASS CG resolver',len(episodes),'episodes',sum(len(e['lines']) for e in episodes),'lines',sum(bool(l['cg']) for e in episodes for l in e['lines']),'CG occurrences',flush=True)
 # New completion UI still calls existing adventure gate instead of skipping it.
 p.evaluate("()=>{let n=hmState();n.completed=['c1e1','c1e2','c1e3'];n.garden=true;hmSave(n);s.storyAutoVoice611=false;s.events740={arrival:true,shop:true,room:true};hmStart('c1e3')}")
 # Completed episode can finish again but reward must not increase.
 p.evaluate("hmRun.line=HMCore.episodes.find(e=>e.id==='c1e3').lines.length;hmRender()")
 before=p.evaluate('JSON.stringify(hmState())');j=p.evaluate('hmWallet295().jewels');p.locator('button[onclick="hmFinish()"]').click();assert p.locator('.storyClear775').count()==1;assert p.evaluate('JSON.stringify(hmState())')==before;assert p.evaluate('hmWallet295().jewels')==j;p.locator('.clearNext775').click();assert p.evaluate('hmAdventureRun?.run?.id')=='pond';print('PASS replay completion no reward, next episode adventure gate',flush=True)
 # School introduction also uses delivered dialogue art; controls remain usable.
 p.evaluate('gradeMenu45()');assert p.locator('.introDialog740.dialog759').count()==1
 p.get_by_role('button',name='つぎへ',exact=True).click();p.get_by_role('button',name='つぎへ',exact=True).click();p.locator('.eventArt750').wait_for();p.screenshot(path=str(root/'docs/dev775-school-844.png'))
 p.get_by_role('button',name='おしまい',exact=True).click();assert p.evaluate('s.events740.school===true');assert p.locator('.academy291').count()==1;p.screenshot(path=str(root/'docs/dev775-school-menu-844.png'))
 print('PASS school introduction and school entry',flush=True);assert not errors,errors;b.close()
