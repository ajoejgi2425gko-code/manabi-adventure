from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':900});page.set_default_timeout(3000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html,wait_until='domcontentloaded')
 assert page.evaluate('hmState().completed.length')==0
 def click(sel):page.locator(sel).first.click()
 for i in range(40):
  route=page.evaluate('hmJourney330().route');print(i,route,flush=True)
  page.evaluate(route)
  if page.evaluate('!!hmAdventureRun && hmAdventureRun.owner===s'):
   click('button[onclick^="hmAdventureChoose("]')
   wrong=page.locator('.clue398 button').locator('xpath=self::*[@data-answer='+repr(page.evaluate('HMClue398[hmAdventureRun.run.id][4]'))+']').first;wrong.click();assert page.locator('.battle338').is_hidden()
   page.locator('.clue398 button').locator('xpath=self::*[@data-answer='+repr(page.evaluate('HMClue398[hmAdventureRun.run.id][3]'))+']').first.click();assert page.locator('.battle338').is_visible();click('button[onclick="mode338(true)"]')
   page.locator('#answer338').fill('999');click('button[onclick="answer338()"]');assert page.locator('.magic399').count()==0
   for j in range(2):
    page.locator('#answer338').fill(page.evaluate('hmAdventureRun.simple338.q.answer'));click('button[onclick="answer338()"]');assert page.locator('.magic399').count()==1;assert page.locator('.magic399').get_attribute('data-magic')==page.evaluate('magicStyle418(magicXP339())');assert page.locator('.fx418 span').count()==7
   click('button[onclick="hmAdventureFinish()"]')
  else:
   while page.locator('button[onclick="hmNext(1)"]').count():
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert page.locator(".hmDialog > p ruby").count()>0 or not page.evaluate("/\\p{Script=Han}/u.test(HMCore.episodes.find(e=>e.id===hmRun.id).lines[hmRun.line][1])")
    if page.locator('.finaleChoices411').count():
     i=page.evaluate('hmRun.finale411||0');q=page.evaluate('[HMFinale411.reading,...HMFinale411.questions(String(s.grade))][hmRun.finale411||0]');page.locator('.finaleChoices411 button').locator('xpath=self::*[@data-answer='+repr(q[2][1])+']').click();assert page.evaluate('hmRun.finale411||0')==i;page.locator('.finaleChoices411 button').locator('xpath=self::*[@data-answer='+repr(q[1])+']').click()
     assert page.evaluate('s.hmFinale412')==i+1
     page.evaluate('hmRun.finale411=0;hmRender()');assert page.evaluate('hmRun.finale411')==i+1
    else:
     if page.locator('.finaleDone412').count():assert page.locator('.rainbow412 span').count()==7
     click('button[onclick="hmNext(1)"]')
   if page.locator('button[onclick="hmGarden(true)"]').count():
    click('button[onclick="hmGarden(true)"]');click('button[onclick="hmWater(true)"]');click('button[onclick="hmRender()"]')
   click('button[onclick="hmFinish()"]')
  assert not errors,errors
 assert page.evaluate('hmState().completed.length')==35
 assert page.evaluate('hmState().adventure.cleared.length')==5
 assert page.locator('button[onclick="hmPractice295()"]').count()>0
 click('button[onclick="hmPersonalRoom()"]');assert page.locator('.room348').count()>0
 print('fresh campaign: 35 episodes and 5 adventures completed');b.close()
