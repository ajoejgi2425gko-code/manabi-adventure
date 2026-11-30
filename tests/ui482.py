from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1];html=(root/'index.html').read_text();html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html);html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);
 for w in [320,390,768]:
  page=b.new_page(viewport={'width':w,'height':900});errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_content(html,wait_until='domcontentloaded',timeout=20000)
  for k in ['aqua','flare','flora','luna','stella']:
   for a in ['talk','gift']:
    path=page.evaluate('''([k,a])=>{hmPage('交流',hmScene('room',hmFriendReaction(k,a)));return app.querySelector('.hmScene img').getAttribute('src')}''',[k,a]);assert path==f'assets/ch-{k}-casual'+('-joy' if k in ['aqua','flare'] and a=='gift' else '')+'.webp',path; print(w,k,a,path,flush=True)
    data='data:image/webp;base64,'+base64.b64encode((root/path).read_bytes()).decode();page.evaluate('''async d=>{const i=app.querySelector('.hmScene img');i.src=d;await i.decode()}''',data);assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  for k in ['worried','surprised']:
   path=page.evaluate('''k=>{const e=HMCore.episodes.find(e=>e.lines.some(l=>l[0]==='ルーナ'&&hmLunaStoryKey(l[1])==='luna'+k));if(!e){console.log(k);return null};hmRun={owner:s,id:e.id,line:e.lines.findIndex(l=>l[0]==='ルーナ'&&hmLunaStoryKey(l[1])==='luna'+k),choice:null};hmRender();return app.querySelector('.hmScene img')?.getAttribute('src')}''',k.capitalize());print(w,k,path,flush=True);
   if path is None: raise AssertionError(k)
   assert path==f'assets/ch-luna-{k}.webp',path
   data='data:image/webp;base64,'+base64.b64encode((root/path).read_bytes()).decode();page.evaluate('''async d=>{const i=app.querySelector('.hmScene img');i.src=d;await i.decode()}''',data);assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  assert not errs,errs;print(w,'PASS',flush=True);page.close()
 b.close()
