from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
shim='<script>const mem756={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem756[k]??null,setItem:(k,v)=>mem756[k]=String(v),removeItem:k=>delete mem756[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);errors=[]
 p=b.new_page(viewport={'width':844,'height':390},service_workers='block');p.on('pageerror',lambda e:errors.append(str(e)));p.set_default_timeout(3500)
 p.set_content('<base href="https://hm758.test/">'+shim+html,wait_until='domcontentloaded')
 p.evaluate("()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};save();home()}")
 # Legacy entry functions must not create old screens; saves and inventory remain unchanged.
 audit=".worldmap,.explore248,.nav230,.nav301,.nav299,.hmNav,button[onclick^='hmWorldMap('],button[onclick^='hmJournal299('],button[onclick^='hmRoutineWait('],button[onclick^='hmPlay301('],button[onclick^='journeyMap('],button[onclick^='explore248('],button[onclick^='exploreAlbum248(']"
 def check(where):
  p.wait_for_timeout(5)
  a=p.locator(audit);assert a.count()==0,(where,a.evaluate_all('(xs)=>xs.map(x=>x.outerHTML.slice(0,160))'))
 p.evaluate('s.storyAutoVoice611=false;save()');episodes=p.evaluate('HMCore.episodes.map(e=>[e.id,e.lines.length])');screens=0
 for eid,count in episodes:
  for line in range(count+1):
   p.evaluate('([id,i])=>{hmRun={owner:s,id,line:i,choice:null};hmRender()}',[eid,line]);check((eid,line));screens+=1
  p.evaluate('hmChapters()');check(eid+' return')
 print('PASS story episodes',len(episodes),'dialogue/choice renders',screens,flush=True)
 assert not errors,errors
 b.close()
