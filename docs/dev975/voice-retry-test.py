from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json,base64,mimetypes
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
errors=[];checks=[];store=[]
def check(label,ok):
 assert ok,label
 checks.append(label);print('PASS',label,flush=True)
with sync_playwright() as pw:
 def launch(store=[]):
  c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':1280,'height':720});p.on('pageerror',lambda e:errors.append(str(e)))
  shim='<base href="https://hm-test.invalid/"><script>window.testStore=new Map('+json.dumps(store,ensure_ascii=False)+');for(const k of ["localStorage","sessionStorage"]){const a=k==="localStorage"?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'
  p.set_content(html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1),wait_until='domcontentloaded',timeout=30000);return c,p

 c,p=launch()
 p.evaluate("""()=>{s.events740={arrival:true,shop:true,school:true,room:true};const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.life.bonds.aqua=5;s.hmCampaign=n;s.storyAutoVoice611=false;save();hmFriendStory('aqua')}""")
 p.evaluate("()=>{const old=save;try{save=()=>false;hmFriendAdvance913()}finally{save=old}}")
 check('retry warning visible',p.locator('.friendRetry974').is_visible())
 p.evaluate("()=>{window.spoken975=[];speak=t=>spoken975.push(t)}")
 p.get_by_role('button',name='よみあげ',exact=True).click()
 spoken=p.evaluate('()=>spoken975.at(-1)')
 check('only dialogue narrated',bool(spoken) and 'ほぞん できなかったよ' not in spoken)
 p.locator('button[onclick="hmFriendAdvance913()"]').click()
 check('retry successful',p.evaluate('()=>hmFriendRun.step913===1') and p.locator('.friendRetry974').count()==0)
 check('no page errors',not errors)
 c.close()
Path(sys.argv[2]).write_text(json.dumps({'passed':checks,'errors':errors},ensure_ascii=False,indent=2))
