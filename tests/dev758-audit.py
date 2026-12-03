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
 before=p.evaluate('JSON.stringify([s.explore248,s.journeys,hmState().kingdom])')
 for call in ['journeyMap()','all230()','explore248()','find248(0,0)','exploreAlbum248()','album242()','hmKingdomAction("explore","garden","pond")']:
  p.evaluate(call);check(call)
 assert p.evaluate('JSON.stringify([s.explore248,s.journeys,hmState().kingdom])')==before
 print('PASS retired direct routes and preserved legacy data',flush=True)
 # Inspect each grade / subject menu, launch every unique visible unit and activity through its real button handler.
 menus=0;launches=0;failures=[]
 for g in ['prep','1','2','3','4','5','6']:
  for tab in ['math','lang','social','science','english']:
   p.evaluate('([g,t])=>gradeMenu45(g,t)',[g,tab]);check((g,tab));menus+=1
   entries=p.evaluate(r"""()=>[...app.querySelectorAll('.academyBody746 button[onclick]')].map(b=>b.getAttribute('onclick')).filter(a=>/^(start|schoolLaunch60)\(/.test(a))""")
   for a in dict.fromkeys(entries):
    try:
     p.evaluate('([g,t])=>gradeMenu45(g,t)',[g,tab]) # DOM button click, including collapsed sections
     ok=p.evaluate('a=>{const b=[...app.querySelectorAll(".academyBody746 button[onclick]")].find(x=>x.getAttribute("onclick")===a);if(!b||b.disabled)return false;b.click();return true}',a)
     if not ok:continue
     assert p.locator(".academy291").count()==0, (g,tab,a,"did not leave academy")
     check((g,tab,a));launches+=1
    except Exception as e:failures.append([g,tab,a,str(e)[:250]])
   print('MENU',g,tab,'launches',launches,'failures',len(failures),flush=True)
 print('RESULT menus',menus,'launches',launches,'failures',failures,'JS errors',errors,flush=True)
 assert not failures and not errors
 # Enumerate the registered activity handlers in addition to the unit button scan.
 activities=p.evaluate("()=>['1','2','3','4','5','6'].flatMap(g=>schoolPlay60(g).map(x=>[g,x[2]]))")
 for g,fn in activities:
  p.evaluate('([g,fn])=>{gradeMenu45(g);schoolLaunch60(g,fn)}',[g,fn]);check((g,fn));assert p.locator('.academy291').count()==0,(g,fn,'no activity screen')
 print('PASS registered school activity launches',len(activities),flush=True)
 b.close()
