from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1];html=(root/'index.html').read_text();html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html);html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [320,390,768]:
  page=b.new_page(viewport={'width':w,'height':900});errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_content(html,wait_until='domcontentloaded')
  for k,jp in [('flora','フローラ'),('stella','ステラ')]:
   for emotion in ['Worried','Surprised']:
    result=page.evaluate("""([k,jp,emotion])=>{const fn=k==='flora'?hmFloraStoryKey:hmStellaStoryKey;const e=HMCore.episodes.find(e=>e.lines.some(l=>l[0]===jp&&fn(l[1])===k+emotion));if(!e)return null;hmRun={owner:s,id:e.id,line:e.lines.findIndex(l=>l[0]===jp&&fn(l[1])===k+emotion),choice:null};hmRender();return app.querySelector('.hmScene img')?.getAttribute('src')}""",[k,jp,emotion]);assert result==f'assets/ch-{k}-{emotion.lower()}.webp',result
    data='data:image/webp;base64,'+base64.b64encode((root/result).read_bytes()).decode();page.evaluate("async d=>{const i=app.querySelector('.hmScene img');i.src=d;await i.decode()}",data);assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1');print(w,k,emotion,'PASS')
  assert not errs,errs;page.close()
 b.close()
