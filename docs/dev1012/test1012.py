from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)



 def state():return p.evaluate('()=>roomAdapter753().read()')
 def item(id):return next(v for v in state()['positions'] if v['id']==id)
 def stagepoint(x,y):
  b=p.locator('.roomEditor755 .roomFree499').bounding_box();return (b['x']+b['width']*x/100,b['y']+b['height']*y/100)
 def clickstage(x,y):p.mouse.click(*stagepoint(x,y))
 def drag(x,y,x2,y2):
  p.mouse.move(*stagepoint(x,y));p.mouse.down();p.mouse.move(*stagepoint(x2,y2),steps=8);p.mouse.up()
 def pick(id):p.locator(f'.roomItems755 [data-id="{id}"]').click()
 def cat(key):p.locator(f'.roomTab755[data-room-category754="{key}"]').click()
 for width,height in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':width,'height':height})
  p.evaluate("()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];n.kingdom.owned=[...new Set([...n.kingdom.owned,'lamp'])];hmCommit865(n);s.hmCatalog349={owned:['furn644-1','furn644-4','bedrose','curtainrose'],active:{}};s.roomFree499=[];s.roomFurniture501=true;s.roomFigures1012={};s.events740={...s.events740,room:true};roomEdit348()}")
  assert not p.get_by_role('button',name='かぐを まとめる',exact=True).count()
  pick('furn644-1');clickstage(30,78);assert item('furn644-1')
  pick('d2');clickstage(30,78);assert abs(item('d2')['y']-78)<1,item('d2')
  p.locator('[data-room-layer1012="front"]').click();assert item('d2')['layer1012']==109
  assert int(p.locator('[data-room-item="d2"]').evaluate('(e)=>getComputedStyle(e).zIndex'))>int(p.locator('[data-room-item="furn644-1"]').evaluate('(e)=>getComputedStyle(e).zIndex'))
  p.locator('[data-room-layer1012="back"]').click();assert item('d2')['layer1012']==6
  p.locator('[data-room-undo892]').click();assert item('d2')['layer1012']==109
  if not p.locator('[data-room-copy1012="d2-copy1012"]').count():pick('d2')
  p.locator('[data-room-copy1012="d2-copy1012"]').click();clickstage(75,40);assert item('d2-copy1012')['y']<45,item('d2-copy1012')
  pick('lamp');clickstage(20,40);assert item('lamp')['y']<50
  p.locator('[data-room-copy1012="lamp-copy1012"]').click();clickstage(85,35);assert item('lamp-copy1012')
  assert len([v for v in state()['positions'] if v['id'].startswith('lamp')])==2
  pick('furn644-4');clickstage(1,99);assert item('furn644-4')['x']<3,item('furn644-4')
  cat('bed');pick('bedrose');clickstage(99,99);assert item('bedrose')['x']>97,item('bedrose')
  for id,side in [('furn644-4','left'),('bedrose','right')]:
   info=p.locator(f'[data-room-item="{id}"]').evaluate('''(e)=>{const r=e.closest('.roomFree499').getBoundingClientRect(),a=e.getBoundingClientRect();return {left:(a.left-r.left)/r.width*100,right:(r.right-a.right)/r.width*100,desired:parseFloat(e.style.left)}}''')
   print(width,id,side,info,flush=True)
   assert abs(info[side])<12,info
  if p.locator('[data-room-figure-move1012]').get_attribute('aria-pressed')!='true':p.locator('[data-room-figure-move1012]').click()
  ch=p.locator('.roomEditor755 [data-room-resident755="ribbon"]');b=ch.bounding_box();r=p.locator('.roomEditor755 .roomFree499').bounding_box();cx=(b['x']+b['width']/2-r['x'])/r['width']*100;cy=(b['y']+b['height']*.45-r['y'])/r['height']*100
  print(width,'character before',cx,cy,'pointer',ch.evaluate('(e)=>getComputedStyle(e).pointerEvents'),flush=True)
  drag(cx,cy,45,cy+5);assert 'ribbon' in state()['figures'],state()
  moved=state()['figures']['ribbon'];assert abs(moved['x']-45)<3,moved
  p.locator('[data-room-undo892]').click();assert 'ribbon' not in state()['figures'],state()['figures']
  if p.locator('[data-room-figure-move1012]').get_attribute('aria-pressed')!='true':p.locator('[data-room-figure-move1012]').click()
  ch=p.locator('.roomEditor755 [data-room-resident755="ribbon"]');b=ch.bounding_box();r=p.locator('.roomEditor755 .roomFree499').bounding_box();cx=(b['x']+b['width']/2-r['x'])/r['width']*100;cy=(b['y']+b['height']*.45-r['y'])/r['height']*100
  drag(cx,cy,43,cy+3);assert 'ribbon' in state()['figures'];saved=state()
  p.get_by_role('button',name='できた！',exact=True).click();assert p.locator('[data-room-visit756="ribbon"]').count()==1
  assert p.locator('[data-room-resident755="ribbon"]').evaluate('(e)=>parseFloat(e.style.left)')>40
  p.get_by_role('button',name='もようがえ',exact=True).click();assert state()==saved
  assert p.locator('.roomFree499 [data-room-item] img').evaluate_all('async a=>{await Promise.all(a.map(x=>x.decode()));return a.length>=7&&a.every(x=>x.naturalWidth>0)}')
  cat('furniture');pick('d2-copy1012');clickstage(73,90)
  pick('lamp');p.locator('[data-room-layer1012="front"]').click()
  node=p.locator('[data-room-item="lamp"]');bb=node.bounding_box();rr=p.locator('.roomEditor755 .roomFree499').bounding_box();sx=(bb['x']+bb['width']/2-rr['x'])/rr['width']*100;sy=(bb['y']+bb['height']/2-rr['y'])/rr['height']*100
  drag(sx,sy,10,63);assert abs(item('lamp')['x']-10)<3 and abs(item('lamp')['y']-63)<3,item('lamp')
  pick('lamp-copy1012');clickstage(77,85);p.locator('[data-room-layer1012="front"]').click();pick('lamp-copy1012')
  p.wait_for_timeout(400)
  p.screenshot(path=str(D/'docs/dev1012'/f'room-{width}.png'))
  pick('d2-copy1012');p.locator('#roomRemove499').click();assert any(v['id']=='d2' for v in state()['positions']) and not any(v['id']=='d2-copy1012' for v in state()['positions'])
  p.locator('[data-room-undo892]').click();assert item('d2-copy1012')
  print(width,'sofa placement, layers/undo, two bears/lamps, independent storage, edges, character drag/undo/reopen PASS',flush=True)
 p.set_viewport_size({'width':390,'height':844})
 ribbon_before=state()['figures']
 for f in ['aqua','flare','flora','luna','stella']:
  p.evaluate("f=>{s.friendRooms551={...s.friendRooms551,[f]:[]};friendRoom551(f)}",f)
  assert p.locator(f'[data-room-editor755="{f}"]').count()==1,f
  p.locator('[data-room-figure-move1012]').click()
  ch=p.locator(f'.roomEditor755 [data-room-resident755="{f}"]');b=ch.bounding_box();r=p.locator('.roomEditor755 .roomFree499').bounding_box();cx=(b['x']+b['width']/2-r['x'])/r['width']*100;cy=(b['y']+b['height']*.45-r['y'])/r['height']*100
  drag(cx,cy,35,cy+3)
  assert p.evaluate('f=>Math.abs(roomAdapter753(f).read().figures[f].x-35)<3',f)
  assert p.evaluate('()=>roomAdapter753().read().figures')==ribbon_before
  p.get_by_role('button',name='できた！',exact=True).click()
  assert p.locator(f'[data-room-visit756="{f}"]').count()==1
  p.get_by_role('button',name='もようがえ',exact=True).click()
  assert p.evaluate('f=>Math.abs(roomAdapter753(f).read().figures[f].x-35)<3',f)
  print(f,'resident move / independent room / revisit PASS',flush=True)
 p.evaluate('()=>{roomEdit348();window.testPersist1012=save;save=()=>false}')
 before=state();count=p.evaluate('()=>HMRoom753.count(roomAdapter753())')
 if p.locator('[data-room-figure-move1012]').get_attribute('aria-pressed')!='true':p.locator('[data-room-figure-move1012]').click()
 ch=p.locator('.roomEditor755 [data-room-resident755="ribbon"]');b=ch.bounding_box();r=p.locator('.roomEditor755 .roomFree499').bounding_box();cx=(b['x']+b['width']/2-r['x'])/r['width']*100;cy=(b['y']+b['height']*.45-r['y'])/r['height']*100
 drag(cx,cy,65,cy+3);assert state()==before;assert p.evaluate('()=>HMRoom753.count(roomAdapter753())')==count
 p.evaluate('()=>{save=window.testPersist1012;delete window.testPersist1012}')
 print('character save failure rollback PASS',flush=True)
 waves=p.evaluate('''async()=>{const result={};for(const theme of Object.keys(HMMusic.themes)){const c=new OfflineAudioContext(1,22050*15,22050);HMMusic.ctx=c;for(let i=0;i<32;i++)HMMusic.schedule(theme,i,.05+i*.43);const b=await c.startRendering(),a=b.getChannelData(0);let peak=0,sum=0;for(const x of a){peak=Math.max(peak,Math.abs(x));sum+=x*x}result[theme]={peak,rms:Math.sqrt(sum/a.length)}}HMMusic.ctx=null;HMMusic.nodes=[];return result}''')
 assert all(.001<x['rms']<.2 and .01<x['peak']<.5 for x in waves.values()),waves
 print('offline audio waveform',waves,flush=True)
 import wave,base64
 audio=p.evaluate("""async()=>{const c=new OfflineAudioContext(1,22050*15,22050);HMMusic.ctx=c;for(let i=0;i<32;i++)HMMusic.schedule('room',i,.05+i*.43);const a=(await c.startRendering()).getChannelData(0),b=new Int16Array(a.length);for(let i=0;i<a.length;i++)b[i]=Math.round(Math.max(-1,Math.min(1,a[i]))*32767);HMMusic.ctx=null;HMMusic.nodes=[];const bytes=new Uint8Array(b.buffer);let chunks=[];for(let i=0;i<bytes.length;i+=8192)chunks.push(String.fromCharCode(...bytes.subarray(i,i+8192)));return btoa(chunks.join(''))}""")
 with wave.open(str(D/'docs/dev1012/room-bgm-sample.wav'),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(22050);w.writeframes(base64.b64decode(audio))
 p.evaluate('()=>hmAudioSettings()');assert p.locator('.voice1012 select').count()==2
 p.get_by_role('combobox',name='こえの ふんいき').select_option('cute');assert p.evaluate('()=>s.voiceStyle519')=='cute'
 p.get_by_role('button',name='リボンの こえを きく',exact=True).click()
 p.get_by_role('button',name='ミティの こえを きく',exact=True).click()
 print('voice menu, profile style selection, preview handlers PASS; real installed Japanese voice not asserted',flush=True)
 assert not errors,errors
 c.close()
