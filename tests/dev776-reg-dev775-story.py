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
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(844,390),(667,375),(1366,768)]:
  if len(sys.argv)>1 and width!=int(sys.argv[1]):continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(5000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm775.test/**',route);p.set_content('<base href="https://hm775.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("()=>{let n=hmState();n.completed=['c1e1'];n.garden=true;hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.eventCG710=[];s.storyAutoVoice611=false;save();hmStart('c1e2')}")
  p.locator('button[onclick="hmNext(1)"]').click();assert p.locator('.cgScene749').count()==0
  for i in range(6):p.locator('button[onclick="hmNext(1)"]').click()
  cg=p.locator('.cgScene749 img');cg.wait_for();assert cg.evaluate('i=>i.getAttribute("src").endsWith("cg-garden749.webp")');assert p.evaluate('s.eventCG710.includes("cg-garden749.webp")')
  dialog=p.locator('.hmDialog');r=dialog.bounding_box();assert r['y']>=0 and r['y']+r['height']<=height+1,r
  p.screenshot(path=str(root/f'docs/dev776-reg775-story-{width}.png'))
  for i in range(5):p.locator('button[onclick="hmNext(1)"]').click()
  # completion gate may require garden activity, already set in test profile
  for _ in range(5):
   q=p.evaluate("missionQuestion484(hmRun)");
   if q["options"]:p.locator(f'button[onclick="hmMissionAnswer298({q["options"].index(q["answer"])})"]').click()
   else:p.locator("#number298").fill(q["answer"]);p.locator('button[onclick="hmMissionAnswer298()"]').click()
  f=p.locator('button[onclick="hmFinish()"]');print('finish buttons',f.count(),p.locator('.hmPanel').inner_text()[-300:],flush=True);f.click()
  assert p.locator('.storyClear775').count()==1;assert p.evaluate('hmState().completed.includes("c1e2")');p.screenshot(path=str(root/f'docs/dev776-reg775-clear-{width}.png'))
  p.locator('.clearNext775').click();assert p.evaluate('hmRun.id')=='c1e3';p.locator('.cgScene749 img').wait_for();assert p.locator('.cgScene749 img').evaluate('i=>i.getAttribute("src").endsWith("cg-aqua749.webp")')
  p.evaluate('hmChapters();hmDiary()');p.get_by_role('button',name='おはなしを よむ',exact=True).click()
  # Intro entries on first pages; advance until completed garden card appears.
  for _ in range(5):
   card=p.get_by_role('button',name='色をなくした庭',exact=True)
   if card.count():break
   p.get_by_role('button',name='つぎ ›',exact=True).click()
  card.click();assert p.locator('.replayArt759>img').count()==0;old=p.evaluate('JSON.stringify(hmState())')
  for i in range(7):p.get_by_role('button',name='つぎへ',exact=True).click()
  p.locator('.replayArt759>img').wait_for();assert p.locator('.replayArt759>img').evaluate('i=>i.getAttribute("src").endsWith("cg-garden749.webp")');assert p.evaluate('JSON.stringify(hmState())')==old
  p.screenshot(path=str(root/f'docs/dev776-reg775-replay-{width}.png'))
  assert not errors,errors;print('PASS',width,'story scene timing, clear, next episode, replay state',flush=True);p.close()
 b.close()
