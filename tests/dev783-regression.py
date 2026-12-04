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
 for width,height in [(844,390),(667,375),(1366,768),(390,844)]:
  if len(sys.argv)>1 and width!=int(sys.argv[1]):continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(5000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm781.test/**',route);p.set_content('<base href="https://hm781.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("s.events740={arrival:true,school:true,shop:true,room:true};s.storyAutoVoice611=false;s.limit=999;hmTitle293()")
  assert p.locator('.title782').count()==1
  assert abs(p.locator('.title782').bounding_box()['width']-width)<3
  p.screenshot(path=str(root/f'docs/dev783-regression-title-{width}.png'))
  p.locator('.titleActions293 button').click()
  p.evaluate('playRoom()')
  p.locator('button[onclick="choose240(4)"]').click()
  assert p.locator('[data-return782]').count()==1
  print('dress geom',p.locator('.shopDetail782 .sceneView715').evaluate("""e=>({v:e.getBoundingClientRect().toJSON(),img:e.querySelector('img').getBoundingClientRect().toJSON(),css:getComputedStyle(e.querySelector('img')).objectFit})"""),flush=True)
  p.screenshot(path=str(root/f'docs/dev783-regression-dress-{width}.png'))
  p.locator('[data-return782]').click()
  assert p.locator('[data-wardrobe774=ribbon]').count()==1
  p.evaluate('hmShop()')
  assert p.locator('.shop734').count()==1
  p.evaluate('hmDressShop314()')
  p.locator('[data-return782]').click()
  assert p.locator('.shop734').count()==1
  p.evaluate('roomShop690()')
  assert p.locator('[data-return782]').count()==1
  assert not any(x.replace(' ','') in ['お店のいりぐち','お店へ','おへやへ'] for x in p.locator('.shopDetail782 button').all_text_contents())
  p.locator('[data-return782]').click()
  assert p.locator('.shop734').count()==1
  p.evaluate("s.grade='1';start('add')")
  # exact start unit may vary; use standard representative comparison if needed
  if not p.locator('.teacherHint782').count():p.evaluate("start('compare')")
  assert p.locator('.teacherHint782').count()==1
  p.locator('.teacherTalk782 button').click()
  assert p.locator('.teacherTalk782 #feedback').inner_text().strip()
  p.screenshot(path=str(root/f'docs/dev783-regression-hint-{width}.png'))
  correct=p.evaluate('session.q.opts.indexOf(session.q.c)')
  p.locator('#choice'+str(correct)).click();assert p.evaluate('session.locked')
  p.locator('#next').click();assert p.evaluate('session.i===1')
  assert p.locator('.teacherHint782').count()==1
  p.evaluate("()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);hmSave(n);hmGiftMenu('aqua')}")
  assert p.locator('.gift782').count()==1
  p.screenshot(path=str(root/f'docs/dev783-regression-gift-{width}.png'))
  p.get_by_role('button',name='プレゼントを さがす',exact=True).click()
  assert p.locator('.gift782').count()==1
  p.locator('.giftControls782 button').first.click()
  assert p.locator('.gift782').count()==1
  p.locator('.giftControls782 button').first.click()
  assert p.get_by_role('button',name='プレゼントへ',exact=True).count()==1
  p.get_by_role('button',name='プレゼントへ',exact=True).click()
  assert p.locator('.gift782').count()==1
  gift=p.locator('button[onclick^="hmKingdomAction"][disabled]').count()
  avail=p.locator('button[onclick^="hmKingdomAction"]:not([disabled])')
  assert avail.count()>0
  avail.first.click()
  assert p.get_by_role('button',name='つぎへ',exact=True).count()>0
  print('PASS',width,'title, closet return, shop return, teacher hint',flush=True)
  assert not errors,errors
  p.close()
 b.close()
