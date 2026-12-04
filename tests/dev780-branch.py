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
  p.evaluate("""()=>{let n=hmState();n.completed=HMCore.episodes.slice(0,23).map(e=>e.id);n.adventure.cleared=['pond','lantern','tree','dream','star'];hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.eventCG710=[];s.storyAutoVoice611=false;s.limit=999;save();hmStart('c5e4')}""")
  for i in range(p.evaluate("HMCore.episodes.find(e=>e.id==='c5e4').lines.length")):
   p.locator('button[onclick="hmNext(1)"]').click();assert p.locator('.branchCG780').count()==0
  assert p.locator('.branch780').count()==1
  p.get_by_role('button',name='歌を きかせて',exact=True).click();assert p.locator('.branchCG780').count()==0;assert not p.evaluate("s.eventCG710.includes('cg780-c5e4.webp')")
  p.locator('.branchHead780 button').click();p.locator('button[onclick="hmNext(1)"]').click()
  p.get_by_role('button',name='いっしょに 歌おう',exact=True).click();p.locator('.branchCG780').wait_for();assert p.evaluate("s.eventCG710.includes('cg780-c5e4.webp')")
  r=p.locator('.branchBox780').bounding_box();assert r['y']>=0 and r['y']+r['height']<=height+1,r
  p.screenshot(path=str(root/f'docs/dev780-song-{width}.png'))
  p.get_by_role('button',name='つぎへ',exact=True).click()
  for _ in range(5):
   q=p.evaluate('missionQuestion484(hmRun)')
   if q['options']:p.locator(f'button[onclick="hmMissionAnswer298({q["options"].index(q["answer"])})"]').click()
   else:p.locator('#number298').fill(q['answer']);p.locator('button[onclick="hmMissionAnswer298()"]').click()
  p.locator('button[onclick="hmFinish()"]').click();assert p.evaluate("hmState().choices.c5e4===1&&hmState().completed.includes('c5e4')")
  p.locator('.clearNext775').click();assert p.evaluate("hmRun.id==='c5e5'")
  p.evaluate('hmChapters();hmDiary()');p.get_by_role('button',name='おはなしを よむ',exact=True).click()
  for _ in range(20):
   card=p.get_by_role('button',name='黒薔薇の歌',exact=True)
   if card.count():break
   p.get_by_role('button',name='つぎ ›',exact=True).click()
  card.click();old=p.evaluate('JSON.stringify(hmState())');wallet=p.evaluate('JSON.stringify(hmWallet295())')
  for _ in range(p.evaluate("HMCore.episodes.find(e=>e.id==='c5e4').lines.length")):p.get_by_role('button',name='つぎへ',exact=True).click()
  p.get_by_role('button',name='歌を きかせて',exact=True).click();assert p.locator('.branchCG780').count()==0
  p.locator('.branchHead780 button').click();p.get_by_role('button',name='いっしょに 歌おう',exact=True).click();p.locator('.branchCG780').wait_for();p.get_by_role('button',name='おしまい',exact=True).click();assert p.evaluate('JSON.stringify(hmState())')==old;assert p.evaluate('JSON.stringify(hmWallet295())')==wallet
  # Legacy completed save: no CG flag, old choice 0. Replay may reveal the new artwork, not rewrite history or grant rewards.
  p.evaluate("()=>{let n=hmState();n.choices.c5e4=0;hmSave(n);s.eventCG710=s.eventCG710.filter(x=>x!=='cg780-c5e4.webp');save()}")
  old=p.evaluate('JSON.stringify(hmState())');wallet=p.evaluate('JSON.stringify(hmWallet295())')
  p.get_by_role('button',name='黒薔薇の歌',exact=True).click()
  for _ in range(p.evaluate("HMCore.episodes.find(e=>e.id==='c5e4').lines.length")):p.get_by_role('button',name='つぎへ',exact=True).click()
  assert not p.evaluate("s.eventCG710.includes('cg780-c5e4.webp')")
  p.get_by_role('button',name='いっしょに 歌おう',exact=True).click();p.locator('.branchCG780').wait_for();assert p.evaluate("s.eventCG710.includes('cg780-c5e4.webp')")
  p.get_by_role('button',name='おしまい',exact=True).click();assert p.evaluate('JSON.stringify(hmState())')==old;assert p.evaluate('JSON.stringify(hmWallet295())')==wallet
  print('PASS legacy completed save: image unlock only, recorded choice preserved',width,flush=True)
  assert not errors,errors;print('PASS',width,'choice, song image unlock, mission, next chapter, both replay branches, unchanged rewards',flush=True);p.close()
 b.close()
