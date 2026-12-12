from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys
D=Path(sys.argv[1]);h=(D/'index.html').read_text();h=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',h);h=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',h)
shim='<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ["localStorage","sessionStorage"]){const a=k==="localStorage"?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'
h=h.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1);checks=[];errors=[]
def check(label,ok):
 print(label,ok,flush=True);assert ok,label;checks.append(label)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':844,'height':390});p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(h,wait_until='domcontentloaded',timeout=30000)
 p.evaluate('()=>{s.storyAutoVoice611=false;hmStart("c1e1");const e=HMCore.episodes.find(x=>x.id===hmRun.id);while(hmRun.line<e.lines.length)hmNext(1)}')
 for _ in range(5):
  p.evaluate('''()=>{const q=missionQuestion484(hmRun);if(q.options.length)hmMissionAnswer298(q.options.indexOf(q.answer));else{document.querySelector('#number298').value=q.answer;hmMissionAnswer298(0)}}''')
 check('本編ミッション5問完了',p.evaluate('()=>hmRun.mission298&&!!app.querySelector(\'button[onclick="hmFinish()"]\')'))
 print('before',p.evaluate('()=>({id:hmRun.id,progress:hmRun.progress484,jewels:hmWallet295().jewels,completed:hmState().completed,checkpoint:s.hmStoryResume971})'),flush=True)
 check('本編完了の保存失敗時に報酬・完了・ディスク不変',p.evaluate('''()=>{const before=hmWallet295().jewels,old=save,disk=localStorage.getItem(profileKey);try{save=()=>false;hmFinish()}finally{save=old}return !!hmRun&&hmRun.id==='c1e1'&&hmWallet295().jewels===before&&!hmState().completed.includes('c1e1')&&localStorage.getItem(profileKey)===disk&&!!app.querySelector('.saveRetry856')}'''))
 p.locator('button[onclick="hmFinish()"]').click();check('本編完了が保存される',p.evaluate('()=>hmState().completed.includes("c1e1")&&JSON.parse(localStorage.getItem(profileKey)).profiles.find(x=>x.id===family.active).record.hmCampaign.completed.includes("c1e1")'))
 check('完了後の二重押しで報酬増加なし',p.evaluate('()=>{const b=hmWallet295().jewels;hmFinish();return hmWallet295().jewels===b}'))
 p.evaluate('()=>{hmTitle293()}');check('完了済み本編の再開ボタン非表示',p.locator('.resumeStory971').count()==0)
 check('例外なし',not errors);c.close()
Path('/tmp/test974-story-results.json').write_text(json.dumps({'passed':checks,'errors':errors},ensure_ascii=False,indent=2))
