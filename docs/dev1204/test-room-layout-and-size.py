from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re,json,mimetypes
from urllib.parse import urlsplit,unquote
D=Path(sys.argv[1]);out=Path(sys.argv[2]);shots=Path(sys.argv[3]);shots.mkdir(parents=True,exist_ok=True)
basehtml=(D/'index.html').read_text();basehtml=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',basehtml);basehtml=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',basehtml)
shim='<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of [\'localStorage\',\'sessionStorage\']){const a=k===\'localStorage\'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'
html=basehtml.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
results=[]
mode=sys.argv[4] if len(sys.argv)>4 else "all"
def checkpoint():out.write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding="utf-8")
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);c=b.new_context(viewport={'width':320,'height':568},service_workers='block');p=c.new_page();p.set_default_timeout(6000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  path=unquote(urlsplit(r.request.url).path).lstrip('/')
  if path in ['', 'index.html']:r.fulfill(body=html,content_type='text/html; charset=utf-8')
  elif (D/path).is_file():r.fulfill(path=str(D/path),content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')
  else:r.abort()
 c.route('https://hm-test.invalid/**',route);p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate("""()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];n.life.bonds.aqua=5;hmCommit865(n);s.events740={...s.events740,room:true};s.voiceEnabled1107=false;s.hmCatalog349={owned:[...Object.keys(HMCatalog349.items).filter(k=>['wall','floor'].includes(HMCatalog349.items[k].slot)),'bedrose','bedaqua','bedmoon','furn644-1','furn662-2','window816-sea','curtainrose'],active:{}};save();roomEdit348()}""")
 tab=lambda key:p.locator(f'[data-room-category754="{key}"]').click()
 finish=lambda key:p.locator(f'[data-finish720="{key}"]').click()
 state=lambda f='ribbon':p.evaluate('(f)=>roomAdapter753(f).read()',f)
 def pos(id,f='ribbon'):return next(v for v in state(f)['positions'] if v['id']==id)
 def geometry():return p.evaluate("""()=>{const r=x=>{const b=x.getBoundingClientRect();return {x:b.x,y:b.y,w:b.width,h:b.height}};const stage=document.querySelector('.roomEditor755 .flat816'),w=stage.querySelector('.finishWall643'),f=stage.querySelector('.finishFloor643'),a=document.querySelector('.roomActions755'),controls=document.querySelector('.roomControls755');return {stage:r(stage),wall:r(w),floor:r(f),actions:r(a),actionsScroll:a.scrollHeight,controls:r(controls),wallSize:getComputedStyle(w).backgroundSize,wallRepeat:getComputedStyle(w).backgroundRepeat,wallImage:getComputedStyle(w).backgroundImage,floorRepeat:getComputedStyle(f).backgroundRepeat,wallMask:getComputedStyle(w).maskImage,wallClip:getComputedStyle(w).clipPath,floorClip:getComputedStyle(f).clipPath}}""")
 def assert_layout(w,h):
  q=geometry();s=q['stage'];assert s['w']>=min(w,320)*.75 and s['h']>=110,(w,h,q);assert q['actions']['h']>=44,(w,h,q);assert s['y']+s['h']<=q['controls']['y']+1,(w,h,q);assert q['wall']['w']==s['w'] and q['floor']['w']==s['w'];assert abs(q['wall']['y']+q['wall']['h']-q['floor']['y'])<=1;assert abs(q['floor']['y']+q['floor']['h']-(s['y']+s['h']))<=1;assert q['wallMask']=='none' and q['wallClip']=='none' and q['floorClip']=='none',q
  return q
 def image_bounds(id):
  return p.evaluate("""async id=>{const stage=document.querySelector('.roomEditor755 .flat816'),el=[...stage.querySelectorAll('[data-room-item]')].find(n=>n.dataset.roomItem===id),im=el.querySelector('img');await im.decode();const a=HMRoom901.alpha(id),s=stage.getBoundingClientRect(),r=im.getBoundingClientRect(),k=Math.min(r.width/a[0],r.height/a[1]),x=r.x+(r.width-a[0]*k)/2,y=r.y+(r.height-a[1]*k)/2;return {left:x+a[2]*k-s.x,right:x+a[4]*k-s.x,top:y+a[3]*k-s.y,bottom:y+a[5]*k-s.y,stageW:s.width,stageH:s.height,width:(a[4]-a[2])*k,height:(a[5]-a[3])*k,fit:getComputedStyle(im).objectFit,src:im.getAttribute('src'),natural:[im.naturalWidth,im.naturalHeight]}}""",id)
 def bounds_ok(v):assert v['left']>=-2 and v['right']<=v['stageW']+2 and v['top']>=-2 and v['bottom']<=v['stageH']+2 and v['bottom']>=.57*v['stageH']-2,v
 def select(id):p.locator('[data-room-placed1102]').select_option(id)
 def enlarge(id,f='ribbon'):
  for _ in range(12):
   before=pos(id,f);p.get_by_text('＋ おおきく',exact=True).click();after=pos(id,f)
   if after==before:return after
  raise AssertionError('no max reached')
 tab('bed');p.locator('[data-id=bedrose]').click();p.locator('.place721').click();start=pos('bedrose');assert start['scale']<2
 for w,h in ([(320,568),(390,844),(844,390),(1298,519)] if mode in ["all","bed"] else []):
  p.set_viewport_size(dict(width=w,height=h));p.wait_for_timeout(120);select('bedrose');p.wait_for_timeout(100);q=assert_layout(w,h);assert q['wallRepeat']=='round no-repeat' and 'room1204-heart-wall-repeat.webp' in q['wallImage'];assert p.evaluate("""async()=>{const i=new Image();i.src='assets/room1204-heart-wall-repeat.webp';await i.decode();return i.naturalWidth===302&&i.naturalHeight===941}""")
  old=pos('bedrose');oldbounds=image_bounds('bedrose');big=enlarge('bedrose');assert abs(big['scale']-3)<1e-8,big;p.wait_for_timeout(100);v=image_bounds('bedrose');bounds_ok(v);assert v['width']>=oldbounds['width']*1.5,(v,oldbounds);assert abs(v['bottom']-oldbounds['bottom'])<=2,(v,oldbounds)
  # The measured visible pixels stay in the stage even when the saved center goes to the edge.
  p.locator('[data-room-nudge891="left"]').click();p.wait_for_timeout(80);edge=image_bounds('bedrose');bounds_ok(edge)
  # Undo the move, then shrink repeatedly. Undo and re-enter preserve the exact state.
  p.locator('[data-room-undo892]').click();assert pos('bedrose')==big
  p.get_by_text('− ちいさく',exact=True).click();small=pos('bedrose');assert small['scale']<big['scale'];p.locator('[data-room-undo892]').click();assert pos('bedrose')==big
  p.screenshot(path=str(shots/f'room-large-{w}x{h}.jpg'),type='jpeg',quality=90)
  # Directly test existing room-view toggle (the editor has a visible back and no hidden controls in view).
  p.get_by_text('ひろく みる',exact=True).click();assert p.locator('.roomView755').count()==1 and not p.locator('.roomControls755').is_visible();p.get_by_text('かぐを えらぶ',exact=True).click();assert p.locator('.roomControls755').is_visible();assert pos('bedrose')==big
  p.get_by_text('できた！',exact=True).click();p.evaluate('roomEdit348()');assert pos('bedrose')==big;select('bedrose');p.wait_for_timeout(80)
  # Restore initial size for the next independent viewport using real minus clicks, not storage changes.
  for _ in range(12):
   if pos('bedrose')['scale']<=start['scale']+.01:break
   p.get_by_text('− ちいさく',exact=True).click()
  assert pos('bedrose')['scale']<2
  results.append(dict(viewport=[w,h],stage=q['stage'],actions=q['actions'],old_scale=old['scale'],max_scale=big['scale'],visible_before=oldbounds,visible_after=v,edge=edge,undo='pass',view_toggle='pass',reentry='pass'));print('PASS layout/bed',w,h,'stage',q['stage']['w'],q['stage']['h'],'scale',old['scale'],big['scale'],'visible',round(v['width'],1),round(v['height'],1),flush=True);checkpoint()
 # Every available wall/floor art must be decoded and its wall/floor join is straight in two viewports.
 finishes=p.evaluate("""()=>({wall:['original',...Object.keys(HMCatalog349.items).filter(k=>HMCatalog349.items[k].slot==='wall')],floor:['original',...Object.keys(HMCatalog349.items).filter(k=>HMCatalog349.items[k].slot==='floor')]})""")
 for w,h in ([(320,568),(844,390)] if mode in ["all","finishes"] else []):
  p.set_viewport_size(dict(width=w,height=h));count=0
  for slot,ids in finishes.items():
   tab(slot)
   for id in ids:
    p.evaluate("([slot,id])=>roomPaint753(document.querySelector('.roomEditor755 .flat816'),{...roomAdapter753().read().finish,[slot]:id})",[slot,id]);q=assert_layout(w,h)
    data=p.evaluate(r"""async slot=>{const node=document.querySelector('.flat816 .finish'+(slot==='wall'?'Wall':'Floor')+'643'),css=getComputedStyle(node),url=css.backgroundImage.match(/url\([\"']?([^\"')]+)/)?.[1];if(!url)return null;const im=new Image();im.src=url;await im.decode();return {url,width:im.naturalWidth,height:im.naturalHeight,repeat:css.backgroundRepeat,size:css.backgroundSize}}""",slot)
    assert data and data['width']>0 and data['height']>0,(w,h,slot,id,data)
    if slot=='wall' and id=='original':assert 'room1204-heart-wall-repeat.webp' in data['url'] and data['repeat']=='round no-repeat'
    if 'pattern' in id:assert data['repeat']=='round',(slot,id,data)
    count+=1
  results.append(dict(viewport=[w,h],finish_conditions=count,all_decoded=True));print('PASS finish rendering/decoding',w,h,count,flush=True);checkpoint()
 # Friend room has its own furniture/finish store. Test real buttons in small portrait and landscape.
 assert p.evaluate("friendAllowed552('aqua')")
 ribbon=state();friend_before=state('aqua');p.evaluate("friendRoom551('aqua')")
 for w,h in ([(320,568),(844,390)] if mode in ["all","friend"] else []):
  p.set_viewport_size(dict(width=w,height=h));p.wait_for_timeout(100);assert_layout(w,h);assert p.locator('[data-room-editor755=aqua]').count()==1
  tab('wall');finish('rose');tab('floor');finish('cream');assert state('aqua')['finish']=={'wall':'rose','floor':'cream'}
  tab('bed');p.locator('[data-fpick=bedaqua]').click();p.locator('.place721').click();id=next(v['id'] for v in state('aqua')['positions'] if v['id'].startswith('bedaqua') and v['id'] not in {q['id'] for q in friend_before['positions']});old=pos(id,'aqua');p.get_by_text('＋ おおきく',exact=True).click();assert pos(id,'aqua')['scale']>old['scale'];p.locator('[data-room-undo892]').click();assert pos(id,'aqua')==old;assert state()==ribbon
  # Independent view, undo, and re-entry.
  p.get_by_text('できた！',exact=True).click();p.evaluate("friendRoom551('aqua')");assert pos(id,'aqua')==old and state()==ribbon
  results.append(dict(viewport=[w,h],friend='aqua',finish='pass',furniture=id,undo='pass',ribbon_isolated=True,reentry=True));print('PASS friend isolation',w,h,id,flush=True);checkpoint()
  friend_before=state('aqua')
 # Serialize game storage via a new document. This tests actual app serialization, not browser persistence.
 expected=[state(),state('aqua')];snapshot=p.evaluate('Array.from(testStore.entries())');p.close();p=c.new_page();p.on('pageerror',lambda e:errors.append(str(e)));p.set_default_timeout(6000);restored=basehtml.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim.replace('new Map();for','new Map('+json.dumps(snapshot,ensure_ascii=True)+');for',1),1);p.set_content(restored,wait_until='domcontentloaded',timeout=30000);assert [state(),state('aqua')]==expected;results.append(dict(new_document_mock_snapshot=True,friend_and_ribbon=True));assert not errors,errors;print('PASS both rooms restored from serialized mock store',flush=True);c.close();b.close()
out.write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
