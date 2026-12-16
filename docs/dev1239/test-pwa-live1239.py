from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from playwright.sync_api import sync_playwright
import json,re,sys,hashlib,os
D=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/hm1224').resolve()
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(D)))
Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
sw=(D/'sw.js').read_text();core=json.loads(re.search(r'const corePaths = (\[.*?\]);',sw)[1]);assets=json.loads(re.search(r'const assetHashes = Object.freeze\((\{.*?\})\);',sw)[1]);legacy=set(json.loads(re.search(r'const legacyVoicePaths1151=new Set\((\[.*?\])\);',sw)[1]));nonlegacy=[x for x in assets if x.endswith('.wav') and x not in legacy]
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('HM_CHROMIUM') or None,headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);c=b.new_context(viewport={'width':390,'height':844});p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(url,wait_until='domcontentloaded',timeout=30000);print('initial page loaded, waiting for actual service worker install',flush=True)
  p.wait_for_function("()=>!!navigator.serviceWorker.controller",timeout=150000)
  names=p.evaluate('()=>caches.keys()');assert len(names)==1 and 'dev1239' in names[0],names
  cached=set(p.evaluate('async name=>(await (await caches.open(name)).keys()).map(r=>r.url)',names[0]));assert all(url+x in cached for x in core),[x for x in core if url+x not in cached]
  assert url+'assets/exp1178/aqua-walk-surprise.webp' in cached
  assert url+'assets/exp1178/aqua-pajama-wave.webp' in cached
  assert url+'assets/ribbon1217-star-base.webp' in cached
  for k in ['joy','worried','think']:assert url+'assets/exp1178/aqua-pajama-'+k+'.webp' in cached
  print('real SW installed and controlling page; all',len(core),'core entries cached; total',len(cached),flush=True)
  voice=nonlegacy[0];uncached=nonlegacy[1];assert url+voice not in cached and url+uncached not in cached
  result=p.evaluate('''async path=>{const r=await fetch(path);const a=await r.arrayBuffer();const h=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),b=>b.toString(16).padStart(2,'0')).join('');return {status:r.status,size:a.byteLength,sha:h}}''',voice);assert result['status']==200 and result['sha']==assets[voice],result;print('online on-demand WAV SHA PASS',result['size'],flush=True)
  # Actual offline browser reload; no simulated cache API or network shim.
  c.set_offline(True);p.reload(wait_until='domcontentloaded',timeout=30000);p.wait_for_function('()=>document.querySelector("#app").children.length>0',timeout=10000)
  p.evaluate("()=>{s.voiceEnabled1107=false;s.events740={arrival:true,school:true,shop:true,room:true};gradeMenu45('1','lang');schoolLaunch60('1','readMenu136')}")
  assert p.locator('.schoolScene1222').count()==1;p.locator('button[onclick="readStart136(0)"]').click();p.locator('button[onclick="readPick136(0)"]').click();assert p.locator('.readingEvidence1225').count()==1
  result2=p.evaluate('''async path=>{const r=await fetch(path,{headers:{Range:'bytes=0-31'}});return [r.status,r.headers.get('Content-Range'),(await r.arrayBuffer()).byteLength]}''',voice);assert result2==[206,'bytes 0-31/'+str(result['size']),32],result2
  unavailable=p.evaluate('async path=>(await fetch(path)).status',uncached);assert unavailable==503,unavailable
  assert not errors,errors;print('offline reload, school UI and correct-answer evidence, cached voice Range 206, uncached voice 503 PASS; page errors 0',flush=True)
  c.close();b.close()
finally:server.shutdown();server.server_close()
