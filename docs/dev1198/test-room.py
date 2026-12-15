from playwright.sync_api import sync_playwright
from pathlib import Path
import re,json
root=Path('/mnt/data/base')
html=(root/'index.html').read_text()
html=re.sub(r'<script\s+src="([^"]+)"\s*></script>',lambda m:'<script>\n'+(root/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
html=re.sub(r'<link\s+rel="stylesheet"\s+href="([^"]+)"\s*>',lambda m:'<style>\n'+(root/m[1]).read_text()+'\n</style>',html)
html=html.replace('<html lang="ja">','<html lang="ja"><base href="http://hm.test/"><script>Object.defineProperty(window,"localStorage",{value:(()=>{const m=new Map();return {getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),clear:()=>m.clear()}})()});</script>',1)
results=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for w,h in [(844,390),(1298,519),(390,844)]:
  c=b.new_context(viewport={'width':w,'height':h},service_workers='block');page=c.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded',timeout=30000);page.evaluate('roomEdit348()')
  page.locator('[data-id="rug565"]').click();page.locator('.place721').click()
  item=lambda:page.evaluate('roomAdapter753().read().positions.find(x=>x.id==="rug565")')
  initial=item(); a=page.locator('.roomActions755');a.evaluate('e=>e.scrollTop=e.scrollHeight');before=a.evaluate('e=>e.scrollTop')
  page.get_by_text('＋ おおきく',exact=True).click();big=item();after=a.evaluate('e=>e.scrollTop');assert big['scale']>initial['scale'];assert abs(after-before)<=1,(before,after)
  page.get_by_text('− ちいさく',exact=True).click();small=item();assert small['scale']<big['scale']
  page.locator('[data-room-nudge891="right"]').click();moved=item();assert moved['x']>small['x']
  page.locator('[data-room-undo892]').click();assert item()==small
  heights=a.evaluate('e=>Array.from(e.querySelectorAll(":scope > button")).filter(b=>b.getBoundingClientRect().height>0).map(b=>[b.textContent,b.getBoundingClientRect().height])')
  if w>=700:assert all(v>=44 for _,v in heights),heights
  page.get_by_text('できた！',exact=True).click();page.evaluate('roomEdit348()');assert item()==small;assert not errs,errs
  results.append({'viewport':[w,h],'scroll_before':before,'scroll_after':after,'buttons':heights,'scale_initial':initial['scale'],'scale_big':big['scale'],'scale_small':small['scale'],'nudge_undo_reentry':'pass','page_errors':errs});print(results[-1],flush=True);c.close()
 b.close()
Path('/mnt/data/test1198-results.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
