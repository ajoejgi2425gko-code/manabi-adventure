from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/v745-logs';out.mkdir(exist_ok=True)
w,h=map(int,sys.argv[1:3])
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':w,'height':h},service_workers='block');errors=[];page.set_default_timeout(8000);page.on('pageerror',lambda e:errors.append(str(e)))
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 if page.locator('.turn724').is_visible():page.locator('[data-skip724]').click()
 page.evaluate("s.storyAutoVoice611=false;s.events740={arrival:true};gradeMenu45('2','math')")
 for _ in range(2):page.locator('.introDialog740 button').first.click()
 page.wait_for_function("document.querySelector('.schoolCG745')?.naturalWidth>0 && s.eventCG710?.includes('cg745-school.webp')")
 def layout(art,dialog):
  a=page.locator(art).bounding_box();d=page.locator(dialog).bounding_box();assert a and d,(a,d);assert a['width']>0 and a['height']>0;assert a['x']+a['width']<=d['x']+1 or a['y']+a['height']<=d['y']+1,(a,d);assert d['y']+d['height']<=h+2,(a,d,h)
 layout('.schoolCG745','.introDialog740');page.screenshot(path=str(out/f'school-{w}.png'));page.locator('.introDialog740 button').first.click();assert page.evaluate('s.events740.school');assert page.locator('.academy291').count()
 page.evaluate("s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});s.storyAutoVoice611=false")
 before=page.evaluate('JSON.stringify(hmState())');mapping=page.evaluate('storyArt745')
 for i,(id,(file,line,title)) in enumerate(mapping.items()):
  print('scene',id,line,flush=True);page.evaluate('(a)=>{hmRun={owner:s,id:a[0],line:a[1],choice:null};hmRender()}',[id,line]);page.wait_for_function('(f)=>document.querySelector(".storyCG745")?.getAttribute("src")==="assets/"+f && s.eventCG710?.includes(f)',arg=file);layout('.storyCG745','.hmDialog');assert page.locator('button[onclick="hmNext(1)"]').is_visible();
  if i in (0,3,7):page.screenshot(path=str(out/f'{id}-{w}.png'))
  page.locator('button[onclick="hmNext(1)"]').click();assert not page.locator('.storyCG745').count()
 assert before==page.evaluate('JSON.stringify(hmState())')
 page.evaluate('hmDiary()');assert page.locator('.galleryGrid739 button:not(:disabled)').count()>=9
 page.locator('.galleryGrid739 button:has(img[src="assets/cg745-school.webp"])').click();assert page.locator('.galleryFull739').get_attribute('src')=='assets/cg745-school.webp'
 page.evaluate("s.friendLooks552={};teaRun357={friend:'luna',served:['cake','cookie','fruit'],finished:true}");assert page.evaluate("teaGuest650('luna',true)")=='assets/art745-luna-cheer.webp';page.evaluate("s.friendLooks552={luna:1}");assert page.evaluate("teaGuest650('luna',true)")!='assets/art745-luna-cheer.webp';page.evaluate("s.friendLooks552={};teaRun357={friend:'luna',served:['cake','fruit','cookie'],finished:true}");assert page.evaluate("teaGuest650('luna',true)")=='assets/art743-luna-reaction.webp'
 assert not errors,errors;print('PASS 9 CGs, gallery, no campaign state changes, dialogue non-overlap, school completion and Luna conditions',w,h,flush=True);b.close()
