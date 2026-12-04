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
  p.route('https://hm772.test/**',route);p.set_content('<base href="https://hm772.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("""()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.adventure={...n.adventure,cleared:['pond','star']};hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.hmCatalog349={owned:Object.keys(HMCatalog349.items),active:{}};s.roomMity735=true;s.roomFriend736='aqua';save();}""")
  p.evaluate("s.storyAutoVoice611=false;s.limit=999")
  for grade in ['prep','1','2','3','4','5','6']:
   for tab in ['math','lang']:
    p.evaluate(f"gradeMenu45('{grade}','{tab}')")
    # Select an ordinary multiple-choice unit from the actual menu.
    keys=p.evaluate("""()=>[...app.querySelectorAll('button[onclick^="start("]')].map(e=>e.getAttribute('onclick').split("'")[1]).filter(k=>{try{let q=question(k);return q.opts?.length>=2&&q.opts.includes(q.c)&&!q.game&&!q.gamePractice&&!q.audio&&!['trace','clock','listenread','readings194'].includes(k)}catch{return false}})""")
    assert keys,(grade,tab)
    k=keys[0];p.locator(f'button[onclick="start(\'{k}\')"]').first.evaluate('e=>e.click()');assert p.locator('.study772').count()==1,(grade,tab,k)
    c=p.evaluate('session.q.opts.indexOf(session.q.c)');wrong=p.evaluate('session.q.opts.findIndex(x=>x!==session.q.c)');p.locator('#choice'+str(wrong)).click();assert not p.evaluate('session.locked');p.locator('#choice'+str(c)).click();assert p.evaluate('session.locked');p.locator('#next').click();assert p.evaluate('session.i===1');assert p.locator('.study772').count()==1
    if width==844 and grade in ['1','6']:p.screenshot(path=str(root/f'docs/dev776-reg772-quiz-{grade}-{tab}.png'))
    print('PASS',width,grade,tab,k,'wrong correct next',flush=True)
  assert not errors,errors;p.close()
 b.close()
