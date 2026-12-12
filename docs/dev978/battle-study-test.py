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
 for k in ['word44','length44','time44','volume44']:
  check(k+' 100 questions',p.evaluate("""k=>{for(let i=0;i<100;i++){const q=question(k);let n=q.t.match(/\d+/g).map(Number),c=k==='word44'?n[0]*n[2]:k==='length44'?n[0]*10+n[1]:k==='time44'?n[0]*60+n[1]:n[0]*(q.t.includes('dL は')?100:10);if(q.c!==c||!q.answerDetail977?.includes(String(c))||!q.opts.includes(c))return false}return true}""",k))
  p.evaluate('k=>{s.grade="2";schoolStart394(k)}',k);q=p.evaluate('()=>({opts:session.q.opts,c:session.q.c,detail:session.q.answerDetail977})');correct=q['opts'].index(q['c']);wrong=next(i for i,v in enumerate(q['opts']) if v!=q['c']);before=p.evaluate('()=>hmWallet295().jewels')
  p.evaluate('()=>{hint();hint()}');check(k+' hint no answer explanation',p.evaluate('()=>!document.getElementById("feedback").textContent.includes(session.q.answerDetail977)'));p.locator('#choice'+str(wrong)).click();check(k+' wrong no explanation or reward',p.locator('[data-explain964]').count()==0 and p.evaluate('()=>hmWallet295().jewels')==before)
  p.evaluate('()=>{testFail=true}');p.locator('#choice'+str(correct)).click();check(k+' save failure no reward',p.locator('[data-explain964]').count()==0 and p.evaluate('()=>hmWallet295().jewels')==before)
  p.evaluate('()=>{testFail=false}');p.locator('#choice'+str(correct)).click();check(k+' correct explanation',p.locator('[data-explain964]').inner_text()=='かんがえかた：'+q['detail'] and p.evaluate('()=>hmWallet295().jewels')==before+10);p.locator('#next button').click();check(k+' next clears explanation',p.locator('[data-explain964]').count()==0)
 p.evaluate("()=>{s.grade='2';hmAdventureStart('pond');hmAdventureTransform();hmAdventureChoose('aqua')}")
 if p.locator('.clue398').count():p.locator('.clue398 [data-answer="泉"]').click()
 print(p.evaluate('()=>({phase:hmAdventureRun?.run?.phase,body:app.innerText.slice(0,1600)})'),flush=True)
 check('battle ready',p.locator('.battleHelp978 button').count()==1)
 for w,h in [(844,390),(390,844),(1280,720)]:
  p.set_viewport_size({'width':w,'height':h});p.evaluate('()=>hmAdventureRender()');b=p.locator('.battleHelp978 button');before=p.evaluate('()=>JSON.stringify(s)');b.click();check(str(w)+' hint visible no mutation',p.locator('.battleHelp978 p').is_visible() and p.evaluate('()=>JSON.stringify(s)')==before);b.click();check(str(w)+' hint closes',not p.locator('.battleHelp978 p').is_visible());check(str(w)+' reward visible',p.locator('.rewardVisible978').is_visible());check(str(w)+' all keypad buttons >=44',p.evaluate('()=>[...app.querySelectorAll(".battle338 .keys296 button")].every(b=>b.getBoundingClientRect().height>=44)'))
 p.evaluate('()=>{const z=hmAdventureRun.simple338;document.getElementById("answer338").value=String(Number(z.q.answer)+1)}');hp=p.evaluate('()=>hmAdventureRun.simple338.hp');before=p.evaluate('()=>hmWallet295().jewels');p.locator('.combatCast708').click();check('wrong leaves hp and wallet',p.evaluate('()=>hmAdventureRun.simple338.hp')==hp and p.evaluate('()=>hmWallet295().jewels')==before)
 p.evaluate('()=>{document.getElementById("answer338").value=hmAdventureRun.simple338.q.answer;testFail=true}');p.locator('.combatCast708').click();check('failed save leaves hp and wallet',p.evaluate('()=>hmAdventureRun.simple338.hp')==hp and p.evaluate('()=>hmWallet295().jewels')==before)
 p.evaluate('()=>{testFail=false;document.getElementById("answer338").value=hmAdventureRun.simple338.q.answer}');p.locator('.combatCast708').click();check('success changes hp and wallet',p.evaluate('()=>hmAdventureRun.simple338.hp')<hp and p.evaluate('()=>hmWallet295().jewels')>before)
 check('no page errors',not errors);c.close()
Path(sys.argv[2]).write_text(json.dumps({'passed':checks,'errors':errors},ensure_ascii=False,indent=2))
