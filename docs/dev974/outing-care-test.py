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
 c,p=launch();p.evaluate('''()=>{s.events740={arrival:true,shop:true,school:true,room:true};const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);for(const f of Object.keys(HMFriendScenes))n.life.bonds[f]=5;s.hmCampaign=n;s.storyAutoVoice611=false;save();hmFriendClub()}''')
 print(p.locator('.friendDetail734').inner_text(),flush=True)
 p.locator('[data-friend734="flora"]').click();b=p.locator('button[onclick="hmFriendStory(\'flora\')"]');print('outing',b.count(),b.is_enabled(),flush=True);b.click()
 check('長編開始・進捗表示',p.locator('.outingMeter974').count()==1)
 p.locator('button[onclick="hmFriendAdvance913()"]').click();check('1ページ進行保存',p.evaluate('()=>hmFriendRun.step913===1&&s.hmFriendResume974.flora.step913===1'))
 check('ページ移動保存失敗で進行しない',p.evaluate('''()=>{const before=JSON.stringify(s),disk=localStorage.getItem(profileKey),old=save;try{save=()=>false;hmFriendAdvance913()}finally{save=old}return hmFriendRun.step913===1&&JSON.stringify(s)===before&&localStorage.getItem(profileKey)===disk&&!!app.querySelector('.friendRetry974')}'''))
 p.locator('button[onclick="hmFriendRun=null;hmFriendClub()"]').click();check('戻ると同じ仲間',p.locator('[data-friend734="flora"]').get_attribute('aria-pressed')=='true');check('続きボタン',p.locator('button[onclick="hmFriendStory(\'flora\')"]').inner_text()=='おでかけの つづき')
 p.locator('[data-friend734="aqua"]').click();p.locator('button[onclick="hmFriendStory(\'aqua\')"]').click();p.locator('button[onclick="hmFriendAdvance913()"]').click();check('2人の独立したしおり',p.evaluate('()=>s.hmFriendResume974.flora.step913===1&&s.hmFriendResume974.aqua.step913===1'))
 store=p.evaluate('()=>Array.from(testStore.entries())');c.close();c,p=launch(store);p.evaluate('()=>hmFriendClub()');p.locator('[data-friend734="flora"]').click();p.locator('button[onclick="hmFriendStory(\'flora\')"]').click();check('別ブラウザに模擬保存を渡して復元',p.evaluate('()=>hmFriendRun.f==="flora"&&hmFriendRun.step913===1'))
 while p.locator('button[onclick="hmFriendAdvance913()"]').count():p.locator('button[onclick="hmFriendAdvance913()"]').click()
 p.locator('button[onclick="hmFriendPick(1)"]').click();check('選択結果保存',p.evaluate('()=>s.hmFriendResume974.flora.choice===1'))
 p.locator('[data-friend-back954]').click();check('前のページで選択前に戻る',p.evaluate('()=>s.hmFriendResume974.flora.choice===null'))
 p.locator('button[onclick="hmFriendPick(0)"]').click()
 while p.locator('button[onclick="hmFriendAdvance913()"]').count():p.locator('button[onclick="hmFriendAdvance913()"]').click()
 check('完了前は報酬なし',p.evaluate('()=>!hmState().kingdom.events.includes("flora")'))
 check('交流完了保存失敗で報酬・しおり保持',p.evaluate('''()=>{const before=JSON.stringify(s),old=save;try{save=()=>false;hmFriendCommit()}finally{save=old}return JSON.stringify(s)===before&&!!hmFriendRun&&!!app.querySelector('[data-friend-save963]')}'''))
 p.locator('button[onclick="hmFriendCommit()"]').click();check('交流完了としおり削除',p.evaluate('()=>hmState().kingdom.events.includes("flora")&&!s.hmFriendResume974.flora&&!!s.hmFriendResume974.aqua'))
 p.evaluate('()=>{hmFriendClub();document.querySelector(\'[data-friend734="flora"]\').click()}');p.locator('[data-replay914]').click();before=p.evaluate('()=>JSON.stringify(s)');p.locator('button[onclick="hmFriendAdvance913()"]').click();check('思い出再生では保存変更なし',p.evaluate('()=>JSON.stringify(s)')==before)
 p.evaluate('()=>{hmFriendRun=null;hmMityLife()}');print('care',p.locator('.care512').inner_text()[:800],flush=True)
 for w,h in [(1280,720),(844,390),(390,844)]:
  p.set_viewport_size({'width':w,'height':h})
  for k in ['feed','wash','play','sleep']:
   p.evaluate('''()=>{s.careNeed513={feed:60,wash:60,play:60,sleep:60};hmMityLife();save()}''');before=p.evaluate('(k)=>careRead512(s.care512).counts[k]',k);p.locator(f'button[onclick="careAct512(\'{k}\')"]').click();check(f'{w} {k} お世話開始',p.locator('.careGame722').count()==1)
   if k in ['wash','play']:
    check(f'{w} {k} 未完了確定不可',p.locator('.careFinish722').is_disabled())
    for i in range(3):p.locator('.careToken722:not(:disabled)').first.click()
    p.locator('.careFinish722').click()
   else:p.locator('.careItem722').click();p.locator('.careTarget722').click()
   check(f'{w} {k} 完了1回のみ加算',p.evaluate('(k)=>careRead512(s.care512).counts[k]',k)==before+1 and p.locator('.careDone974').count()==1)
  p.evaluate('()=>{s.careNeed513={feed:60,wash:60,play:60,sleep:60};hmMityLife();save()}');before=p.evaluate('()=>JSON.stringify(s)');p.locator('button[onclick="careAct512(\'wash\')"]').click();p.locator('.careToken722').first.click();p.locator('.careCancel722').click();check(f'{w} 中断は加算なし',p.evaluate('()=>JSON.stringify(s)')==before)
 check('お世話保存失敗で完全巻き戻し',p.evaluate('''()=>{const before=JSON.stringify(s),disk=localStorage.getItem(profileKey),old=save;try{save=()=>false;careAct512('feed')}finally{save=old}return JSON.stringify(s)===before&&disk===localStorage.getItem(profileKey)&&!!app.querySelector('.careRetry974')}'''))
 p.evaluate('()=>{s.care512={counts:{feed:12,wash:12,play:12,sleep:11}};s.careNeed513={feed:60,wash:60,play:60,sleep:60};hmMityLife();save()}');p.locator('button[onclick="careAct512(\'sleep\')"]').click();p.locator('.careItem722').click();p.locator('.careTarget722').click();check('ようせい成長境界',p.evaluate('()=>HMMityGrowth913.stage(careRead512(s.care512))===2') and p.locator('.growthReveal917').count()==1);p.locator('.growthReveal917 button').click();check('成長演出閉じる',p.locator('.growthReveal917').count()==0)
 check('ブラウザ例外なし',not errors);c.close()
Path('/tmp/test974-results.json').write_text(json.dumps({'passed':checks,'errors':errors},ensure_ascii=False,indent=2))
