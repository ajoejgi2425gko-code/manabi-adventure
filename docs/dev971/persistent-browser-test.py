from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import tempfile,json,sys
D=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[2]; results=[]; errors=[]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(D)));Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/index.html'
profile=tempfile.mkdtemp()
def check(label,condition):
 assert condition,label
 results.append(label); print('PASS',label,flush=True)
with sync_playwright() as pw:
 def launch():
  c=pw.chromium.launch_persistent_context(profile,executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'],viewport={'width':390,'height':844},service_workers='block');p=c.pages[0];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(url,wait_until='load',timeout=60000);return c,p
 c,p=launch();print('boot',p.title(),errors,flush=True)
 check('初回タイトル',p.locator('.titleActions293 button').first.is_enabled())
 p.locator('.titleActions293 button').first.click();p.evaluate('()=>{s.hmEconomy={...hmWallet295(),jewels:1234};save()}')
 check('本体と予備一致',p.evaluate('()=>localStorage.getItem(profileKey)===localStorage.getItem(profileBackup971)'))
 check('セーブ通知表示',p.locator('#saveToast971').is_visible());p.wait_for_timeout(1600);check('セーブ通知自動消去',not p.locator('#saveToast971').is_visible())
 p.evaluate("()=>{addProfile('テスト2');switchProfile(family.profiles[1].id);s.hmEconomy={...hmWallet295(),jewels:567};save();switchProfile('first');hmStart('c1e1')}")
 print('story',p.evaluate('()=>({run:hmRun?.id,line:hmRun?.line,checkpoint:s.hmStoryResume971,buttons:[...app.querySelectorAll("button")].map(x=>x.textContent).slice(0,15)})'),flush=True)
 for i in range(2): p.locator('button[onclick="hmNext(1)"]').click()
 check('会話2回進行',p.evaluate('()=>s.hmStoryResume971?.line===2'))
 p.screenshot(path='/tmp/hm971-story.png');c.close()
 c,p=launch();check('実ブラウザ再起動後残高',p.evaluate('()=>hmWallet295().jewels===1234'));check('タイトルから物語再開',p.locator('.resumeStory971').count()==1)
 p.locator('.resumeStory971').click();check('同一会話位置',p.evaluate('()=>hmRun?.id==="c1e1"&&hmRun.line===2'))
 p.evaluate('()=>hmTitle293()');p.get_by_role('button',name='プレイヤーを えらぶ').click();p.get_by_role('button',name='テスト2',exact=False).click();p.locator('.titleActions293 button').first.click();check('別プロフィール独立',p.evaluate('()=>hmWallet295().jewels===567&&!s.hmStoryResume971'))
 p.evaluate("()=>{localStorage.setItem(profileKey,'broken json')}");c.close()
 c,p=launch();check('破損JSON復旧',p.evaluate('()=>hmWallet295().jewels===567&&localStorage.getItem(profileKey)===localStorage.getItem(profileBackup971)'));check('復旧通知',p.locator('.recovery971').inner_text().startswith('バックアップ'))
 p.evaluate("()=>{localStorage.setItem(profileKey,JSON.stringify({active:'first',profiles:[{id:'first',name:'X',record:{}}]}))}");c.close()
 c,p=launch();check('構造破損復旧',p.evaluate('()=>hmWallet295().jewels===567'))
 p.evaluate("()=>{localStorage.setItem(profileKey,'bad-main');localStorage.setItem(profileBackup971,'bad-backup')}");c.close()
 c,p=launch();check('両破損は保存停止',p.evaluate("()=>profileBlocked971&&save()===false&&localStorage.getItem(profileKey)==='bad-main'&&localStorage.getItem(profileBackup971)==='bad-backup'"));check('両破損タイトル開始抑止',p.locator('.titleActions293 button').first.is_disabled())
 p.evaluate("()=>{localStorage.clear();const rec=freshRecord();rec.hmEconomy={...hmWallet295(),jewels:888};localStorage.setItem('manabi-v228-profiles',JSON.stringify({active:'old',profiles:[{id:'old',name:'旧データ',record:rec}]}))}");c.close()
 c,p=launch();check('旧プロフィール移行',p.evaluate('()=>family.active==="old"&&hmWallet295().jewels===888'));check('旧データ続き表示',p.locator('.titleActions293 button').first.inner_text()=='つづきから');p.locator('.titleActions293 button').first.click();p.evaluate('()=>save()');check('新キーへ保存',p.evaluate('()=>!!readFamily971(localStorage.getItem(profileKey))'))
 p.evaluate("()=>{for(let i=0;i<7;i++)addProfile('プレイヤー'+(i+2));hmTitle293()}");p.get_by_role('button',name='プレイヤーを えらぶ').click();check('8人選択表示',p.locator('.profileSelect971 button').count()==9);check('横幅内に収まる',p.evaluate('()=>document.documentElement.scrollWidth<=innerWidth'));p.screenshot(path='/tmp/hm971-profiles.png',full_page=True)
 c.close();check('実行例外なし',not errors)
print(json.dumps({'passed':results,'errors':errors},ensure_ascii=False));Path('/tmp/hm971-results.json').write_text(json.dumps({'passed':results,'errors':errors},ensure_ascii=False,indent=2))
