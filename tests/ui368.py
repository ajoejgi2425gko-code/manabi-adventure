from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html,wait_until='domcontentloaded')
 print(page.evaluate('''()=>{let keys=Object.keys(kanjiStroke113);for(let ch of keys){let a=kanjiStroke113[ch];if(!a.length||!a.every(x=>strokeStart121(x)))throw Error(ch);if(!writingPool59('1').some(x=>x[0]===ch))throw Error('missing '+ch)}return keys.length+' guides: valid starts and writing links PASS'}'''))
 page.evaluate("strokeOpen113('生',3)");assert page.locator('progress').get_attribute('value')=='3';page.locator('button[onclick="strokeStep113(1)"]').click();assert page.locator('progress').get_attribute('value')=='4';page.locator('button[onclick="traceOpen122(strokeState113.ch,strokeState113.n)"]').click();assert page.locator('#trace122').count()==1;assert not errors,errors;print('guide progress, next stroke, trace link PASS')
 page.evaluate("strokeOpen113('生',4)");page.locator('button[onclick="strokeReplay368()"]').click();assert page.locator('progress').get_attribute('value')=='1';assert page.locator('svg[role=img] circle.start368').count()==1;page.wait_for_timeout(1250);assert page.locator('progress').get_attribute('value')=='2';page.locator('button[onclick="strokeStep113(-1)"]').click();page.wait_for_timeout(1250);assert page.locator('progress').get_attribute('value')=='1';assert not errors,errors;print('replay, start marker, manual cancellation PASS');b.close()
