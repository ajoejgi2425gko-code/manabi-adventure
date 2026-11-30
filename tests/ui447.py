from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [320,390,768]:
  page=b.new_page(viewport={'width':w,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  storage_shim="<script>Object.defineProperty(window,'localStorage',{value:{data:{},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=String(v)},removeItem(k){delete this.data[k]}}});</script>"
  page.set_content(storage_shim+html,wait_until='domcontentloaded')
  page.set_default_timeout(3000)
  page.evaluate('''()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);hmSave(n);hmAdventureHub()}''')
  for attempt in [0,1]:
   for id,friend in [('pond','aqua'),('lantern','flare'),('tree','flora'),('dream','luna'),('star','stella')]:
    before=page.evaluate('''id=>({wallet:hmWallet295(),stars:hmState().life.stars,bonds:hmState().life.bonds,memories:hmState().life.memories.length,reward:HMAdventure.find(id).reward})''',id)
    page.locator(f'button[onclick="hmAdventureStart(\'{id}\')"]').click()
    page.locator(f'button[onclick="hmAdventureChoose(\'{friend}\')"]').click()
    if page.locator('.clue398').count():
     wrong=page.evaluate('HMClue398[hmAdventureRun.run.id][4]')
     page.locator(f'.clue398 button[data-answer="{wrong}"]').click()
     assert page.locator('.clue398 [role=status]').inner_text()
     correct=page.evaluate('HMClue398[hmAdventureRun.run.id][3]')
     page.locator(f'.clue398 button[data-answer="{correct}"]').click()
    for digit in '999': page.locator(f"button[onclick=\"key338('{digit}')\"]").click()
    page.locator('button[onclick="answer338()"]').click()
    assert page.evaluate('hmAdventureRun.simple338.hp')==6
    page.locator('button[onclick="mode338(true)"]').click()
    for _ in range(2):
     for digit in page.evaluate('hmAdventureRun.simple338.q.answer'): page.locator(f"button[onclick=\"key338('{digit}')\"]").click()
     page.locator('button[onclick="answer338()"]').click()
    assert page.evaluate('hmAdventureRun.run.phase')=='done'
    page.locator('button[onclick="hmAdventureFinish()"]').click()
    assert page.evaluate(f'hmState().adventure.cleared.includes("{id}")')
    after=page.evaluate('''()=>({wallet:hmWallet295(),stars:hmState().life.stars,bonds:hmState().life.bonds,memories:hmState().life.memories.length})''')
    assert after['wallet']['jewels']-before['wallet']['jewels']==(50 if attempt==0 else 20),(before,after)
    assert after['wallet']['xp']-before['wallet']['xp']==(40 if attempt==0 else 20)
    assert after['stars']-before['stars']==(before['reward'] if attempt==0 else 0)
    assert after['bonds'][friend]-before['bonds'][friend]==(2 if attempt==0 else 0)
    assert after['memories']-before['memories']==(1 if attempt==0 else 0)
    page.evaluate('hmAdventureFinish()')
    assert page.evaluate('hmWallet295()')==after['wallet']
    stored=page.evaluate('localStorage.data')
    assert stored
    page.close()
    page=b.new_page(viewport={'width':w,'height':900});page.on('pageerror',lambda e:errors.append(str(e)))
    import json
    page.set_content(storage_shim+'<script>localStorage.data='+json.dumps(stored,ensure_ascii=True).replace('</','<\\/')+';</script>'+html,wait_until='domcontentloaded')
    page.set_default_timeout(3000)
    assert page.evaluate('''()=>({wallet:hmWallet295(),stars:hmState().life.stars,bonds:hmState().life.bonds,memories:hmState().life.memories.length})''')==after
    assert page.evaluate(f'hmState().adventure.cleared.includes("{id}")')
    page.evaluate('hmAdventureHub()')
    print(w,id,'PASS',flush=True)
  assert not errors,errors
  page.close()
 b.close()
