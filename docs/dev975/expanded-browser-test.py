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
 for f in ['aqua','flare','flora','luna','stella']:
  for choice in [0,1]:
   p.evaluate("""f=>{s.events740={arrival:true,shop:true,school:true,room:true};const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.life.bonds[f]=5;n.kingdom.events=n.kingdom.events.filter(x=>x!==f);s.hmCampaign=n;s.hmFriendResume974={};s.storyAutoVoice611=false;save();hmFriendClub()}""",f)
   p.locator(f'[data-friend734="{f}"]').click()
   p.locator(f'button[onclick="hmFriendStory(\'{f}\')"]').click()
   for _ in range(4):p.locator('button[onclick="hmFriendAdvance913()"]').click()
   p.locator(f'button[onclick="hmFriendPick({choice})"]').click()
   check(f'{f}/{choice} branch saved',p.evaluate('(f)=>s.hmFriendResume974[f].choice',f)==choice)
   p.locator('button[onclick="hmFriendRun=null;hmFriendClub()"]').click()
   p.locator(f'button[onclick="hmFriendStory(\'{f}\')"]').click()
   check(f'{f}/{choice} resumed',p.evaluate('()=>hmFriendRun.choice')==choice)
   for _ in range(2):p.locator('button[onclick="hmFriendAdvance913()"]').click()
   p.locator('button[onclick="hmFriendCommit()"]').click()
   check(f'{f}/{choice} finished',p.evaluate('f=>hmState().kingdom.events.includes(f)&&!s.hmFriendResume974[f]',f))
 for k in ['feed','wash','play','sleep']:
  p.evaluate("()=>{s.care512={counts:{feed:12,wash:12,play:12,sleep:12}};s.careNeed513={feed:60,wash:60,play:60,sleep:60};hmMityLife();save()}")
  p.locator(f'button[onclick="careAct512(\'{k}\')"]').click()
  im=p.locator('.careFace722');n=im.get_attribute('src')
  check(k+' correct grown art',n==f'assets/mity917qa2-{k}.webp')
  uri='data:image/webp;base64,'+base64.b64encode((D/n).read_bytes()).decode()
  dim=im.evaluate("async(i,u)=>{i.src=u;await i.decode();return [i.naturalWidth,i.naturalHeight]}",uri)
  check(k+' grown actual image decode',min(dim)>0)
  if k in ['wash','play']:
   for _ in range(3):p.locator('.careToken722:not(:disabled)').first.click()
   p.locator('.careFinish722').click()
  else:p.locator('.careItem722').click();p.locator('.careTarget722').click()
  check(k+' completion exactly once',p.evaluate('(k)=>careRead512(s.care512).counts[k]',k)==13)
 check('browser errors zero',not errors)
 c.close()
Path(sys.argv[2]).write_text(json.dumps({'passed':checks,'errors':errors},ensure_ascii=False,indent=2))
