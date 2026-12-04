from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
shim='<script>const mem772={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem772[k]??null,setItem:(k,v)=>mem772[k]=String(v),removeItem:k=>delete mem772[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(844,390),(667,375),(1366,768)]:
  if len(sys.argv)>1 and int(sys.argv[1])!=width:continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(5000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm776.test/**',route);p.set_content('<base href="https://hm776.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("""()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.adventure={...n.adventure,cleared:['pond','star']};hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.hmCatalog349={owned:Object.keys(HMCatalog349.items),active:{}};s.roomMity735=true;s.roomFriend736='aqua';save();}""")
  p.evaluate("s.storyAutoVoice611=false;s.limit=999")
  for grade in ['prep','1','2','3','4','5','6']:
   p.evaluate(f"gradeMenu45('{grade}','math')")
   assert p.locator('.academy776').count()==1
   assert 'classroom778.webp' in p.locator('.academy776').evaluate('(e)=>getComputedStyle(e).backgroundImage')
   assert p.locator('.gradePicker776').count()==1
   assert p.locator('.academyBody746').bounding_box()['height']>100
   title=p.locator('.schoolTitle776').bounding_box();assert title and title['y']<60,title
   p.locator('.gradePicker776 summary').click();assert p.locator('.grades711 button').first.is_visible();p.locator('.gradePicker776 summary').click()
   for tab in ['math','lang','social','science','english']:
    # use actual subject buttons, preserving the handlers
    idx=['math','lang','social','science','english'].index(tab);p.locator('.gradeTabs100 button').nth(idx).click()
    assert p.locator('.academy776').count()==1
    assert p.locator('.gradeTabs100 button').nth(idx).get_attribute('aria-pressed')=='true'
    for k in ['quick','units','games','books']:
     btn=p.locator(f'.academyTabs746 [data-key={k}]')
     if not btn.is_disabled():
      btn.click();assert p.locator(f'[data-view746={k}]').is_visible()
    p.locator('.academyTabs746 [data-key=quick]').click()
   print('PASS',width,grade,'5 subject menus and available tabs',flush=True)
  p.evaluate("gradeMenu45('1','math')");p.locator('.academyTabs746 [data-key=quick]').click()
  assert p.locator('.quick776 .artButton776').is_visible();assert p.locator('.studySettings776').count()==1
  p.screenshot(path=str(root/f'docs/dev778-school-{width}.png'))
  p.locator('.studySettings776 summary').click();p.locator('.count620 button').nth(1).click();assert p.locator('.count620 button').nth(1).get_attribute('aria-pressed')=='true'
  p.locator('.academyTabs746 [data-key=units]').click();p.screenshot(path=str(root/f'docs/dev778-units-{width}.png'))
  p.locator('button[onclick="start(\'add\')"]').click();c=p.evaluate('session.q.opts.indexOf(session.q.c)');wrong=p.evaluate('session.q.opts.findIndex(x=>x!==session.q.c)');p.locator('#choice'+str(wrong)).click();assert not p.evaluate('session.locked');p.locator('#choice'+str(c)).click();assert p.evaluate('session.locked');p.locator('#next').click();assert p.evaluate('session.i===1');note=p.locator('.teacher739').bounding_box();controls=p.locator('.practiceControls712').bounding_box();assert note['x']+note['width']<=controls['x']+1,(note,controls);p.screenshot(path=str(root/f'docs/dev778-quiz-{width}.png'))
  p.evaluate("gradeMenu45('1','math')");p.locator('.academyTabs746 [data-key=games]').click();p.screenshot(path=str(root/f'docs/dev778-games-{width}.png'));p.locator('button[onclick="schoolLaunch60(\'1\',\'shapeStart149\')"]').click();assert p.locator('.hands-shape763').count()==1;p.locator('.handsActions763 button:not([disabled])').first.click();p.screenshot(path=str(root/f'docs/dev778-shape-{width}.png'))
  assert not errors,errors;print('PASS',width,'settings, quiz answer and activity launch',flush=True);p.close()
 b.close()
