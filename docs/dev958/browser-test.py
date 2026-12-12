from pathlib import Path
import re,json,base64,mimetypes,sys
from playwright.sync_api import sync_playwright
D=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[2];html=(D/'index.html').read_text();errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(viewport={'width':844,'height':390});page.on('pageerror',lambda e:errors.append(str(e)))
 storage='''<base href="https://hm-test.invalid/"><script>for(const k of ['localStorage','sessionStorage']){const a=new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}});}</script>'''
 inline=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+storage,1)
 inline=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',inline)
 inline=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',inline)
 # Browser test with inlined runtime, intercept asset requests locally.
 def serve(route):
  path=route.request.url.split('hm-test.invalid/',1)[-1].split('?',1)[0]
  f=D/path
  if f.is_file() and f.resolve().is_relative_to(D):route.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream')
  else:route.abort()
 page.route('https://hm-test.invalid/**',serve)
 page.set_content(inline,wait_until='domcontentloaded',timeout=20000)
 print('boot',page.title(),errors,flush=True)
 cg=page.evaluate('''()=>{const e=HMCore.episodes.find(x=>x.id==='c7e3');return {speaker:e.lines[2][0],team:storyCG775(e,2),rainbow:storyCG775(e,10),registered:HMCG710['cg957-selenite-team.webp']}}''')
 assert cg['speaker']=='セレナイト' and cg['team']=='cg957-selenite-team.webp' and cg['rainbow']=='cg796-c7e3.webp' and cg['registered'][0]=='月の門を支えるふたり'
 src='data:image/webp;base64,'+base64.b64encode((D/'assets/cg957-selenite-team.webp').read_bytes()).decode()
 dim=page.evaluate('''async src=>{let i=new Image();i.src=src;await i.decode();return [i.naturalWidth,i.naturalHeight]}''',src)
 assert dim==[1672,941]
 print('CG mapping and decode',cg,dim,flush=True)

 page.evaluate("()=>{s.hmCampaign={...hmState(),completed:HMCore.episodes.map(e=>e.id)};let c=HMCatalog349.read(s.hmCatalog349);c.owned=[...new Set([...c.owned,'aqua','rose','mint','lavender','lemon','moon','peach','pearl','bedmoon','rug565','chandelier565'])];s.hmCatalog349=c}")
 results=[]
 for wh in [(844,390),(390,844),(1200,800)]:
  page.set_viewport_size(dict(width=wh[0],height=wh[1]))
  for f in ['ribbon','aqua','flare','flora','luna','stella']:
   page.evaluate('f=>roomVisit756(f)',f)
   for w in ['aqua','rose','mint','lavender','lemon','moon','peach','pearl','original','wallpattern1']:
    r=page.evaluate('''w=>{const e=app.querySelector('.flat816');roomPaint753(e,{wall:w,floor:'original'});const wall=e.querySelector('.finishWall643'),floor=e.querySelector('.finishFloor643'),c=getComputedStyle(wall);return {mode:e.dataset.flatwall816,size:c.backgroundSize,repeat:c.backgroundRepeat,bg:c.backgroundImage,floor:getComputedStyle(floor).backgroundImage,wallHeight:wall.getBoundingClientRect().height}}''',w)
    if w in ['aqua','rose','mint','lavender','lemon','moon','peach','pearl']:assert r['mode']=='wide947' and r['size']=='100% 100%' and r['repeat']=='no-repeat' and (f'flat951-wall-{w}' if w in ['lavender','lemon','moon','peach','pearl'] else f'flat945-wall-{w}') in r['bg'],r
    elif w=='original':assert r['repeat']=='round no-repeat',r
    else:assert r['repeat']=='round repeat',r
    assert 'room819-pink-floor' in r['floor'] and r['wallHeight']>0,r
    results.append([wh,f,w,r['size'],r['repeat']])
 print('room style cases',len(results),flush=True)
 # Browser decode all new assets with actual bytes; inline image data URIs independent of routing.
 assets=['flat945-wall-aqua.webp','flat945-wall-rose.webp','flat945-wall-mint.webp','flat951-wall-lavender.webp','ch-selenite-mask.webp','ch-selenite-unmasked.webp','selenite950-warning.webp','selenite951-smile.webp','selenite951-farewell.webp','selenite951-guard.webp']
 dims={}
 for n in assets:
  uri='data:image/webp;base64,'+base64.b64encode((D/'assets'/n).read_bytes()).decode()
  dims[n]=page.evaluate('''async src=>{let i=new Image();i.src=src;await i.decode();return [i.naturalWidth,i.naturalHeight]}''',uri)
 print('decode',dims,flush=True)
 # normal story and read-only album use the same selector, actual line-by-line DOM checks.
 story=[]
 cases=page.evaluate("()=>HMCore.episodes.flatMap(e=>e.lines.map((l,i)=>({id:e.id,i,speaker:l[0],text:l[1]})).filter(l=>hmKnightSpeaker580(l.speaker)))")
 for c in cases:
  r=page.evaluate('''c=>{hmRun={owner:s,id:c.id,line:c.i,choice:null};hmRender();const k=hmKnightPortrait949(c.id,c.i,c.speaker,c.text);return {key:k,expected:HMArt254[k][0],imgs:[...app.querySelectorAll('img')].map(i=>i.getAttribute('src'))}}''',c)
  story.append({**c,**r,'in_dom':r['expected'] in r['imgs']})
 print('story',[(r['id'],r['i'],r['key'],r['in_dom']) for r in story],flush=True)
 # navigate album UI, open first chapter episode, click forward, check knight images before async CG overlay.
 page.evaluate('()=>hmDiary()');page.get_by_role('button',name='おはなしを よむ').click();print('album first',page.locator('.albumGrid759').inner_text()[:300],flush=True)
 replay=[]
 for eid in ['c1e2','c2e1','c4e1','c6e1','c7e3']:
  title=page.evaluate('id=>HMCore.episodes.find(e=>e.id===id).title',eid)
  # restart listing per episode, next through pages
  page.evaluate('()=>hmDiary()');page.get_by_role('button',name='おはなしを よむ').click()
  for _ in range(30):
   bt=page.get_by_role('button',name=title,exact=True)
   if bt.count():bt.first.click();break
   nb=page.get_by_role('button',name='つぎ ›',exact=True)
   if not nb.count() or nb.is_disabled():raise RuntimeError('missing album '+title)
   nb.click()
  n=page.evaluate('id=>HMCore.episodes.find(e=>e.id===id).lines.length',eid)
  for i in range(n):
   c=next((x for x in cases if x['id']==eid and x['i']==i),None)
   if c:
    r=page.evaluate('''c=>{const k=hmKnightPortrait949(c.id,c.i,c.speaker,c.text);return {key:k,expected:HMArt254[k][0],imgs:[...app.querySelectorAll('.replayArt759 img')].map(i=>i.getAttribute('src'))}}''',c)
    replay.append({**c,**r,'in_dom':r['expected'] in r['imgs']})
   if i<n-1:page.get_by_role('button',name='つぎへ',exact=True).click()
  page.get_by_role('button',name='‹ もどる',exact=True).last.click()
 print('replay',[(r['id'],r['i'],r['key'],r['in_dom']) for r in replay],flush=True)
 assert len(story)==len(replay)==8 and all(r['in_dom'] for r in story+replay) and not errors; assert len({r['key'] for r in story})==6; print('errors',errors,flush=True)
 Path('/tmp/qa958-retest.json').write_text(json.dumps({'wall_cases':results,'decode':dims,'story':story,'replay':replay,'errors':errors},ensure_ascii=False,indent=2));b.close()
