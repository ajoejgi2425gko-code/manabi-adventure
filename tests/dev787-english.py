from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text();html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html);html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
shim='<script>const mem777={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem777[k]??null,setItem:(k,v)=>mem777[k]=String(v),removeItem:k=>delete mem777[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(844,390),(667,375),(1366,768)]:
  if len(sys.argv)>1 and width!=int(sys.argv[1]):continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height});p.set_default_timeout(5000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/');r.fulfill(path=str(root/path)) if path.startswith('assets/') and (root/path).is_file() else r.abort()
  p.route('https://hm777.test/**',route);p.set_content('<base href="https://hm777.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});s.grade='1';s.limit=999;s.events740={arrival:true,school:true,shop:true,room:true};s.storyAutoVoice611=false;save();hmAdventureHub()")
  p.evaluate("s.grade='3';gradeMenu45('3','english');englishMenu70()")
  assert p.locator('.travel781').count()==1
  p.locator('[data-school787]').click()
  assert p.locator('.academy776').count()==1
  p.evaluate("englishMenu70()")
  p.locator('button[onclick^="englishPreview70("]').first.click()
  p.locator('button[onclick^="englishStart70("]').first.click()
  assert p.locator('.englishTeacher787').count()==1
  before=p.evaluate('JSON.stringify(s)')
  p.locator('.englishTeacher787 button').click()
  assert p.evaluate('eng70.hint') and p.evaluate('JSON.stringify(s)')==before
  p.screenshot(path=str(root/f'docs/dev787-english-{width}.png'))
  for i in range(6):
   q=p.evaluate('eng70.options.indexOf(eng70.qs[eng70.i])')
   p.locator(f'button[onclick="englishPick70({q})"]').click()
   p.locator('button[onclick="englishNext70()"]').click()
  assert p.evaluate('eng70.i')==6
  p.locator('[data-school787]').click()
  assert p.locator('.academy776').count()==1
  assert not errors,errors
  print('PASS',width,'English theme, hint, six questions, school return',flush=True)
  p.close()
 b.close()
