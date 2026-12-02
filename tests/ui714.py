from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/dev714-logs';out.mkdir(exist_ok=True)
width=int(sys.argv[1]) if len(sys.argv)>1 else 390;height={320:640,390:740,768:900,1280:720}[width]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':width,'height':height},service_workers='block');errs=[];page.on('pageerror',lambda e: errs.append(str(e)));page.set_default_timeout(5000)
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 page.evaluate("s.storyAutoVoice611=false;gradeMenu45('2','math');start('book3')")
 assert page.locator('.practice712').count()==1
 print(width,'question',page.evaluate('session.q.t'),'layout',page.locator('.practiceControls712').evaluate('e=>[e.clientHeight,e.scrollHeight]'),flush=True)
 assert page.locator('.rehearsalRibbon712').evaluate('e=>e.complete&&e.naturalWidth>0');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
 assert page.locator('.rehearsal712').evaluate('e=>e.getBoundingClientRect().bottom<=innerHeight')
 page.screenshot(path=str(out/f'practice{width}.png'))
 for i in range(5):
  k=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator(f'#choice{k}').click();assert page.evaluate('session.locked');assert page.locator('.rehearsalGems712 .lit712').count()==i+1;assert page.locator('.rehearsalFx712.cast712').count()==1
  assert page.locator('.rehearsal712').evaluate('e=>e.getBoundingClientRect().top>=-1&&e.getBoundingClientRect().bottom<=innerHeight+1')
  if width==390 and i==0:page.wait_for_timeout(850);page.screenshot(path=str(out/'success390.png'))
  page.locator('#next button').click()
 assert page.locator('.practiceResult712 .great712').count()==1
 assert page.locator('.resultCount712').inner_text().endswith('5/5もん')
 if width==390:page.wait_for_timeout(850);page.screenshot(path=str(out/'great390.png'))
 assert not errs,errs;print('PASS',width,'5/5 and final scene',flush=True)
 if width==390:
  for count in (10,20):
   page.evaluate("gradeMenu45('2','math')");page.locator('.count620 button').nth(1 if count==10 else 2).click();page.locator('.mix691').click();assert page.evaluate('session.count610')==count
   for i in range(count):
    if i==0:
     wrong=page.evaluate('session.q.opts.findIndex(x=>x!==session.q.c)');page.locator(f'#choice{wrong}').click();assert not page.evaluate('session.locked');assert page.locator('.rehearsal712[data-state=retry]').count()==1;assert page.locator('.rehearsalGems712 .lit712').count()==0
     if count==10:page.screenshot(path=str(out/'retry390.png'))
    k=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator(f'#choice{k}').click();assert page.locator('.rehearsalGems712 .lit712').count()==i+1;page.locator('#next button').click()
   assert page.locator('.practiceResult712 .complete712').count()==1;assert page.locator('.resultCount712').inner_text().endswith(f'{count-1}/{count}もん');print('PASS',count,'mixed, retry and normal completion',flush=True)
  page.evaluate("gradeMenu45('1','lang');start('kanji')");assert page.locator('.practice712').count()==1;page.locator('button[onclick="hint()"]').click();assert page.locator('.rehearsal712[data-state=retry]').count()==1;page.evaluate('leaveStudy630()');assert page.locator('.academy711').count()==1;print('PASS hint, return',flush=True)
 assert not errs,errs;b.close()
