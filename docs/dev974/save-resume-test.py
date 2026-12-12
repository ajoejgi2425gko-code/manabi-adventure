from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import tempfile,json,sys,re,base64
D=Path(sys.argv[1]) if len(sys.argv)>1 else Path('/tmp/hm973'); results=[]; errors=[]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(D)));Thread(target=server.serve_forever,daemon=True).start();url=(D/'index.html').as_uri()
profile=tempfile.mkdtemp()
def check(label,condition):
 assert condition,label
 results.append(label); print('PASS',label,flush=True)
with sync_playwright() as pw:
 store={}
 html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
 def launch():
  c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.on('pageerror',lambda e:errors.append(str(e)))
  shim='<base href="https://hm-test.invalid/"><script>window.testStore=new Map('+json.dumps(list(store.items()),ensure_ascii=False)+');for(const k of ["localStorage","sessionStorage"]){const a=k==="localStorage"?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'
  p.set_content(html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1),wait_until='domcontentloaded',timeout=30000);return c,p
 def close(c,p):
  store.clear();store.update(p.evaluate('()=>Array.from(testStore.entries())'));c.close()
 c,p=launch();print('boot',p.title(),errors,flush=True)
 check('初回タイトル',p.locator('.titleActions293 button').first.is_enabled())
 p.locator('.titleActions293 button').first.click();p.evaluate('()=>{s.hmEconomy={...hmWallet295(),jewels:1234};save()}')
 check('本体と予備一致',p.evaluate('()=>localStorage.getItem(profileKey)===localStorage.getItem(profileBackup971)'))
 check('セーブ通知表示',p.locator('#saveToast971').is_visible());p.wait_for_timeout(1600);check('セーブ通知自動消去',not p.locator('#saveToast971').is_visible())
 p.evaluate("()=>{addProfile('テスト2');switchProfile(family.profiles[1].id);s.hmEconomy={...hmWallet295(),jewels:567};save();switchProfile('first');hmStart('c1e1')}")
 print('story',p.evaluate('()=>({run:hmRun?.id,line:hmRun?.line,checkpoint:s.hmStoryResume971,buttons:[...app.querySelectorAll("button")].map(x=>x.textContent).slice(0,15)})'),flush=True)
 for i in range(2): p.locator('button[onclick="hmNext(1)"]').click()
 check('会話2回進行',p.evaluate('()=>s.hmStoryResume971?.line===2'))
 p.screenshot(path='/tmp/hm974-reg-story.png');close(c,p)
 c,p=launch();check('新ブラウザへ模擬保存データ復元後残高',p.evaluate('()=>hmWallet295().jewels===1234'));check('タイトルから物語再開',p.locator('.resumeStory971').count()==1)
 p.locator('.resumeStory971').click();check('同一会話位置',p.evaluate('()=>hmRun?.id==="c1e1"&&hmRun.line===2'))
 p.evaluate('()=>hmChapters()');check('物語一覧の再開ボタンはサイド内',p.locator('.storySide734 .resumeStory972').count()==1);p.locator('.resumeStory972').click()
 p.evaluate('()=>{const e=HMCore.episodes.find(x=>x.id===hmRun.id);while(hmRun.line<e.lines.length)hmNext(1)}');check('ミッション到達保存',p.evaluate('()=>s.hmStoryResume971.line===HMCore.episodes.find(x=>x.id===hmRun.id).lines.length&&s.hmStoryResume971.choice===0'))
 check('ミッション正答保存失敗で状態・ログ・保存が不変',p.evaluate('''()=>{const q=missionQuestion484(hmRun),before=JSON.stringify(s),run=JSON.stringify(Object.fromEntries(Object.entries(hmRun).filter(([k])=>k!=="owner"))),disk=localStorage.getItem(profileKey),orig=save;try{save=()=>false;hmMissionAnswer298(q.options.indexOf(q.answer))}finally{save=orig}return before===JSON.stringify(s)&&run===JSON.stringify(Object.fromEntries(Object.entries(hmRun).filter(([k])=>k!=="owner")))&&disk===localStorage.getItem(profileKey)&&document.querySelector('#missionStatus298')?.textContent.includes('ほぞん できなかった')}'''))
 check('ミッション誤答保存失敗で状態・ログが不変',p.evaluate('''()=>{const q=missionQuestion484(hmRun),before=JSON.stringify(s),miss=hmRun.miss486,orig=save;try{save=()=>false;hmMissionAnswer298(q.options.findIndex(x=>x!==q.answer))}finally{save=orig}return before===JSON.stringify(s)&&miss===hmRun.miss486&&document.querySelector('#missionStatus298')?.getAttribute('role')==='alert'}'''))
 p.evaluate('()=>{const q=missionQuestion484(hmRun);hmMissionAnswer298(q.options.indexOf(q.answer))}');check('ミッション正解進捗保存',p.evaluate('()=>s.hmMission485.c1e1.progress===1'));close(c,p)
 c,p=launch();p.locator('.resumeStory971').click();check('ミッション途中から再開',p.evaluate('()=>hmRun.id==="c1e1"&&hmRun.progress484===1&&!!app.querySelector(".mission298")'));check('再開だけではクリアしない',p.evaluate('()=>!hmState().completed.includes(hmRun.id)'))
 p.evaluate('()=>{const n=hmState(),es=HMCore.episodes; n.completed=es.slice(0,es.findIndex(e=>e.id==="c5e4")).map(e=>e.id);s.hmCampaign=n;hmStart("c5e4");const e=es.find(x=>x.id===hmRun.id);hmRun.line=e.lines.length;hmRender()}');check('第5章分岐選択前保存',p.evaluate('()=>s.hmStoryResume971.id==="c5e4"&&s.hmStoryResume971.choice===null&&!!app.querySelector(".branch780")'))
 p.locator('.branchControls780 button').nth(1).click();check('第5章選択結果保存',p.evaluate('()=>s.hmStoryResume971.choice===1'));close(c,p)
 c,p=launch();p.locator('.resumeStory971').click();check('第5章選択結果復元',p.evaluate('()=>hmRun.id==="c5e4"&&hmRun.choice===1&&!!app.querySelector(".branch780")'));p.locator('.branchControls780 button').last.click();check('分岐を通過した位置保存',p.evaluate('()=>s.hmStoryResume971.branchDone780===true'));close(c,p)
 c,p=launch();p.locator('.resumeStory971').click();check('分岐通過後を復元',p.evaluate('()=>hmRun.branchDone780===true&&!app.querySelector(".branch780")&&!hmState().completed.includes("c5e4")'))
 p.evaluate('()=>hmTitle293()');p.get_by_role('button',name='プレイヤーを えらぶ').click();p.get_by_role('button',name='テスト2',exact=False).click();p.locator('.titleActions293 button').first.click();check('別プロフィール独立',p.evaluate('()=>hmWallet295().jewels===567&&!s.hmStoryResume971'))
 p.evaluate("()=>{localStorage.setItem(profileKey,'broken json')}");close(c,p)
 c,p=launch();check('破損JSON復旧',p.evaluate('()=>hmWallet295().jewels===567&&localStorage.getItem(profileKey)===localStorage.getItem(profileBackup971)'));check('復旧通知',p.locator('.recovery971').inner_text().startswith('バックアップ'))
 p.evaluate("()=>{localStorage.setItem(profileKey,JSON.stringify({active:'first',profiles:[{id:'first',name:'X',record:{}}]}))}");close(c,p)
 c,p=launch();check('構造破損復旧',p.evaluate('()=>hmWallet295().jewels===567'))
 good=p.evaluate("()=>JSON.stringify({format:'manabi-family',version:1,family})");p.evaluate("()=>{localStorage.setItem(profileKey,'bad-main');localStorage.setItem(profileBackup971,'bad-backup')}");close(c,p)
 c,p=launch();check('両破損は保存停止',p.evaluate("()=>profileBlocked971&&save()===false&&localStorage.getItem(profileKey)==='bad-main'&&localStorage.getItem(profileBackup971)==='bad-backup'"));check('両破損タイトル開始抑止',p.locator('.titleActions293 button').first.is_disabled())
 p.on('dialog',lambda d:d.accept());p.locator('.recoveryImport971 summary').click();p.locator('.recoveryImport971 input').set_input_files({'name':'backup.json','mimeType':'application/json','buffer':good.encode()});p.wait_for_timeout(500);check('保護者バックアップによる明示復旧',p.evaluate('()=>!profileBlocked971&&hmWallet295().jewels===567'));
 p.evaluate("()=>{localStorage.clear();const rec=freshRecord();rec.hmEconomy={...hmWallet295(),jewels:888};localStorage.setItem('manabi-v228-profiles',JSON.stringify({active:'old',profiles:[{id:'old',name:'旧データ',record:rec}]}))}");close(c,p)
 c,p=launch();check('旧プロフィール移行',p.evaluate('()=>family.active==="old"&&hmWallet295().jewels===888'));check('旧データ続き表示',p.locator('.titleActions293 button').first.inner_text()=='つづきから');p.locator('.titleActions293 button').first.click();p.evaluate('()=>save()');check('新キーへ保存',p.evaluate('()=>!!readFamily971(localStorage.getItem(profileKey))'))
 p.evaluate("()=>{for(let i=0;i<7;i++)addProfile('プレイヤー'+(i+2));hmTitle293()}");p.get_by_role('button',name='プレイヤーを えらぶ').click();check('8人選択表示',p.locator('.profileSelect971 button').count()==9);check('横幅内に収まる',p.evaluate('()=>document.documentElement.scrollWidth<=innerWidth'));p.screenshot(path='/tmp/hm974-reg-profiles.png',full_page=True)
 close(c,p);check('実行例外なし',not errors)
print(json.dumps({'passed':results,'errors':errors},ensure_ascii=False));Path('/tmp/hm974-reg-results.json').write_text(json.dumps({'passed':results,'errors':errors},ensure_ascii=False,indent=2))
