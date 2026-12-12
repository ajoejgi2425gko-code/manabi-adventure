from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1]); html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testFail=false;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(testFail)throw new Error('test quota');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
checks=[]; errors=[]
def check(label,ok):
 print(label,ok,flush=True);assert ok,label;checks.append(label)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':844,'height':390});p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate('()=>{s.storyAutoVoice611=false;s.events740={arrival:true,shop:true,school:true,room:true};const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);s.hmCampaign=n;save();hmFriendClub()}')
 for f in ['aqua','flare','flora','luna','stella']:
  check(f+' 7 complete episodes',p.evaluate('f=>friendship510[f].length===7&&replies512[f].length===7&&scenes514[f].length===7',f))
  p.evaluate('f=>{const n=hmState();n.friendship510[f]=[0,1,0,1,0];n.life.bonds[f]=5;s.hmCampaign=n;save();hmFriendClub()}',f)
  for i in [5,6]:
   p.locator(f'[data-friend734="{f}"]').click();p.locator(f'button[onclick="friendshipOpen510(\'{f}\')"]').click(timeout=4000)
   check(f+str(i)+' actual next episode',p.evaluate('([f,i])=>friendshipRun510?.f===f&&friendshipRun510.i===i&&app.querySelector(".friendProgress977").textContent===`おはなし ${i+1} / 7`',[f,i]))
   before=p.evaluate('()=>JSON.stringify(s)');p.locator('button[onclick="friendshipPick510(0)"]').click();check(f+str(i)+' branch zero',p.evaluate('()=>{const el=app.querySelector(".friendReply512").cloneNode(true);el.querySelectorAll("rt,rp").forEach(x=>x.remove());return el.textContent.includes(replies512[friendshipRun510.f][friendshipRun510.i][0])}'))
   p.locator('[data-choice894]').click();p.locator('button[onclick="friendshipPick510(1)"]').click();check(f+str(i)+' branch one',p.evaluate('()=>{const el=app.querySelector(".friendReply512").cloneNode(true);el.querySelectorAll("rt,rp").forEach(x=>x.remove());return el.textContent.includes(replies512[friendshipRun510.f][friendshipRun510.i][1])}'))
   if i==5:
    p.evaluate('()=>{testFail=true}');p.locator('button[onclick="friendshipFinish510()"]').click();check(f+' save failure keeps choice',p.evaluate('b=>JSON.stringify(s)===b&&friendshipRun510.choice===1',before));p.evaluate('()=>{testFail=false}')
   p.locator('button[onclick="friendshipFinish510()"]').click();check(f+str(i)+' commit retains original choices',p.evaluate('([f,i])=>{const n=hmState();return n.friendship510[f].length===i+1&&n.friendship510[f].slice(0,5).join()==="0,1,0,1,0"&&n.friendship510[f][i]===1&&n.life.bonds[f]===i+1}',[f,i]))
   p.evaluate('()=>hmFriendClub()')
  p.evaluate('f=>friendshipReplay540(f,6)',f);before=p.evaluate('()=>JSON.stringify(s)');p.locator('button[onclick="friendshipPick510(0)"]').click();p.locator('button[onclick="friendshipFinish510()"]').click();check(f+' replay no state changes',p.evaluate('b=>JSON.stringify(s)===b',before));p.evaluate('()=>hmFriendClub()')
 for k,g in [('mul44','2'),('div45','3')]:
  check(k+' 100 question explanations',p.evaluate("""k=>{for(let i=0;i<100;i++){const q=question(k),m=q.t.match(/(\d+)\s*([×÷])\s*(\d+)/);if(!m)return false;const a=+m[1],b=+m[3],c=m[2]==='×'?a*b:a/b;if(q.c!==c||!q.answerDetail977?.includes('＝')||!q.answerDetail977.includes(String(c))||!q.opts.includes(c))return false}return true}""",k))
  p.evaluate('([k,g])=>{s.grade=g;schoolStart394(k)}',[k,g]);q=p.evaluate('()=>({opts:session.q.opts,c:session.q.c,detail:session.q.answerDetail977})');correct=q['opts'].index(q['c']);wrong=next(i for i,v in enumerate(q['opts']) if v!=q['c']);before=p.evaluate('()=>hmWallet295().jewels');p.evaluate('()=>{hint();hint()}');check(k+' repeated hint does not reveal answer explanation',p.evaluate('()=>!document.getElementById("feedback").textContent.includes(session.q.answerDetail977)'));p.locator('#choice'+str(wrong)).click();check(k+' no answer explanation on wrong',p.locator('[data-explain964]').count()==0 and p.evaluate('()=>hmWallet295().jewels')==before)
  p.evaluate('()=>{testFail=true}');p.locator('#choice'+str(correct)).click();check(k+' failed save no explanation/reward',p.locator('[data-explain964]').count()==0 and p.evaluate('()=>hmWallet295().jewels')==before)
  p.evaluate('()=>{testFail=false}');p.locator('#choice'+str(correct)).click();check(k+' correct explanation',p.locator('[data-explain964]').inner_text()=='かんがえかた：'+q['detail'] and p.evaluate('()=>hmWallet295().jewels')==before+10)
  p.locator('#next button').click();check(k+' next question resets explanation',p.locator('[data-explain964]').count()==0)
 check('no page errors',not errors);c.close()
Path(sys.argv[2]).write_text(json.dumps({'passed':checks,'errors':errors},ensure_ascii=False,indent=2))
