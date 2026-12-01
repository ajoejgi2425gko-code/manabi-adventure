from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block')
  page.set_default_timeout(3500)
  import re,base64
  html=(root/'index.html').read_text()
  html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\/script')+'</script>',html)
  html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
  page.set_content('<script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  print(page.evaluate("""()=>{let total=0;for(const grade of ['1','2','3','4','5','6'])for(const subject of ['math','language','science','social','english'])for(const publisher of (['math','language'].includes(subject)?bookPubs103[subject==='math'?'math':'lang']:['未設定'])){const rows=studyRows555({grade,subject,publisher});if(new Set(rows.map(r=>r[1])).size!==rows.length)throw Error('duplicate');for(const [n,k] of rows){if(!n||(!k.startsWith('activity:')&&!units[k]))throw Error(k);total++}}return total}"""), 'unit references checked')
  page.evaluate('s.study507={grade:"2",subject:"math",level:1};s.study555={subject:"language",publisher:"光村図書"};hmPractice295()')
  assert page.locator('#studySubject555').input_value()=='language'
  assert page.locator('#studyBook555').input_value()=='光村図書'
  page.evaluate('s.study507={grade:"1",subject:"math",level:1};s.study555={subject:"social",publisher:"未設定",unit:"invalid"};hmPractice295()')
  assert page.locator('#studySubject555').input_value()=='math'
  assert page.locator('#studyUnit555').input_value()
  page.evaluate('hmPractice295()')
  page.locator('#studyGrade555').select_option('2')
  page.locator('#studyBook555').select_option('東京書籍')
  assert 'グラフ' in page.locator('#studyUnit555').text_content()
  page.locator('#studyGrade555').select_option('1')
  page.locator('#studySubject555').select_option('language')
  assert '漢字の書き順' in page.locator('#studyUnit555').text_content()
  page.locator('#studyUnit555').select_option('activity:strokeOpen113')
  page.get_by_role('button',name='べんきょうを はじめる').click()
  assert '書き順' in page.locator('h2').first.inner_text()
  page.evaluate('bookMenu78()')
  page.locator('#studySubject555').select_option('math')
  page.locator('#studyUnit555').select_option('add')
  page.get_by_role('button',name='べんきょうを はじめる').click()
  assert page.evaluate('session.k==="add" && session.free507===true')
  assert page.evaluate('s.study555.unit==="add"')
  assert page.evaluate("['1','2','3','4','5','6'].every(g=>schoolPlay60(g).every(([_,n,fn])=>['math','language','science','social','english'].some(subject=>studyRows555({grade:g,subject,publisher:'未設定'}).some(r=>r[1]==='activity:'+fn))))")
  page.evaluate('hmPractice295()')
  page.locator('#studyGrade555').select_option('4')
  page.locator('#studySubject555').select_option('social')
  assert '都道府県' in page.locator('#studyUnit555').text_content()
  page.locator('#studyGrade555').select_option('1')
  assert page.locator('#studySubject555').input_value()=='math'
  page.evaluate('s.hmCampaign={completed:HMCore.episodes.map(e=>e.id)};s.hmCatalog349={owned:[],active:{}};s.hmEconomy={...hmWallet295(),jewels:1000};s.roomFree499=[];s.roomFurniture501=true;friendRoom551("aqua")')
  page.locator('.roomShop555').click()
  before=page.evaluate('hmWallet295().jewels')
  price=page.evaluate('HMCatalog349.items.bedrose.price')
  page.locator('button[onclick="buy349(\'bedrose\')"]').click()
  assert page.locator('.friendRoom551').count()==1
  assert page.evaluate('hmWallet295().jewels')==before-price
  assert page.evaluate('HMCatalog349.read(s.hmCatalog349).owned.includes("bedrose") && !HMCatalog349.read(s.hmCatalog349).active.bed && s.roomFree499.length===0')
  assert page.locator('[data-fpick="bedrose"]').count()==1
  page.evaluate('s.hmEconomy={...hmWallet295(),jewels:0};friendRoom551("aqua")')
  page.locator('.roomShop555').click()
  page.evaluate('roomStyle349("rose")')
  page.locator('button[onclick="goal349(\'rose\')"]').click()
  assert page.evaluate('s.friendGoal557.friend==="aqua" && s.hmGoal349==="rose"')
  page.get_by_role('button',name=re.compile("めざしている.*を みる")).click()
  assert page.evaluate('friendShop556==="aqua"')
  page.evaluate('s.hmEconomy={...hmWallet295(),jewels:1000};roomStyle349("rose")')
  page.locator('button[onclick="buy349(\'rose\')"]').click()
  assert page.locator('.friendRoom551').count()==1
  page.evaluate('friendFinish552("aqua","wall","rose");s.hmCatalog349.active.wall="rose"')
  page.locator('.roomShop555').click()
  page.evaluate('roomStyle349("rose")')
  page.locator('button[onclick="roomOriginal548(\'wall\')"]').click()
  assert page.evaluate('s.friendFinish552.aqua.wall==="original" && s.hmCatalog349.active.wall==="rose"')
  for f in ('aqua','flare','flora','luna','stella'):
   page.evaluate('(f)=>{s.hmCatalog349={owned:[],active:{}};s.hmEconomy={...hmWallet295(),jewels:1000};friendRoom551(f)}',f)
   page.locator('.roomShop555').click()
   before=page.evaluate('hmWallet295().jewels')
   page.locator('button[onclick="buy349(\'bedrose\')"]').click()
   assert page.locator('.friendRoom551').count()==1
   assert page.evaluate('hmWallet295().jewels')==before-price
   assert page.evaluate('s.roomFree499.length===0')
   assert page.locator('[data-fpick="bedrose"]').count()==1
  print(width,'study activity coverage, subject switching, friend purchase OK',flush=True)
  page.close()
 b.close()
