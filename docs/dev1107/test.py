from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/lib/chromium/chromium',args=['--no-sandbox','--allow-file-access-from-files']);page=b.new_page(viewport={'width':390,'height':844});page.on('pageerror',lambda e:print('ERR',e));page.goto((root/'index.html').as_uri(),wait_until='domcontentloaded');page.wait_for_timeout(800);print(page.locator('#app').inner_text()[:400]);print(page.evaluate('typeof HMVoiceKey1107'));print(page.evaluate('HMCore.episodes.length'));page.evaluate('hmStart(HMCore.episodes[0].id)');page.wait_for_timeout(300);print(page.locator('#app').inner_text()[:400]);print(page.locator('.viewToggle1107').count());b.close()
