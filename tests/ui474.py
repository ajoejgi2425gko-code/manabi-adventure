from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1];html=(root/'index.html').read_text();html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html);html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);
 for w in [320,390,768]:
  page=b.new_page(viewport={'width':w,'height':900});errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_content(html,wait_until='domcontentloaded',timeout=20000)
  for k in ['worried','surprised','determined']:
   result=page.evaluate('''k=>{const e=HMCore.episodes.find(e=>e.lines.some(l=>l[0]==='フレア'&&hmFlareStoryKey(l[1])==='flare'+k));if(!e)return null;hmRun={owner:s,id:e.id,line:e.lines.findIndex(l=>l[0]==='フレア'&&hmFlareStoryKey(l[1])==='flare'+k),choice:null};hmRender();return [app.querySelector('.hmScene img')?.getAttribute('src'),e.id,e.lines[hmRun.line][1]]}''',k.capitalize());print(w,k,result,flush=True);assert result and result[0]==f'assets/ch-flare-{k}.webp',result
   data='data:image/webp;base64,'+base64.b64encode((root/result[0]).read_bytes()).decode();page.evaluate('''async d=>{const i=app.querySelector('.hmScene img');i.src=d;await i.decode()}''',data);assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1');
   if w==390:page.screenshot(path=f'/mnt/data/v474-flare-{k}.png')
  assert not errs,errs;print(w,'PASS',flush=True);page.close()
 b.close()
