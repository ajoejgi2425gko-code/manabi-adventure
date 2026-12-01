from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block');page.set_default_timeout(5000)
  import re,base64
  def asset(m):
   f=root/m[1];return 'data:image/'+('webp' if f.suffix=='.webp' else 'png')+';base64,'+base64.b64encode(f.read_bytes()).decode() if f.is_file() else m[0]
  html=(root/'index.html').read_text()
  html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\/script')+'</script>',html)
  html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ re.sub(r'\.\./(assets/[\w.-]+)',asset,(root/m[1]).read_text())+'</style>',html)
  page.set_content('<script>let store565={};Object.defineProperty(window,"localStorage",{value:{getItem(k){return store565[k]||null},setItem(k,v){store565[k]=v},removeItem(k){delete store565[k]}}})</script>'+html,wait_until='domcontentloaded')

  result=page.evaluate("""()=>{let count=0,fail=[];for(const [ch,paths] of Object.entries({...kanjiStroke113,...kata126})){for(let i=0;i<paths.length;i++){let host=document.createElement('div');host.innerHTML=traceGuide122(ch,i+1);document.body.append(host);let p=host.querySelector('path.stroke113'),dot=host.querySelector('circle');let pts=Array.from({length:81},(_,j)=>{let q=p.getPointAtLength(p.getTotalLength()*j/80);return [q.x*400/110,q.y*400/110]});if(!dot||!traceMatch600(pts,pts)||traceMatch600([pts[0],pts[0]],pts)||traceMatch600(pts.slice().reverse(),pts))fail.push([ch,i+1]);count++;host.remove()}}return {count,fail}}""")
  print(width,result,flush=True);assert not result['fail'];page.close()
 b.close()
