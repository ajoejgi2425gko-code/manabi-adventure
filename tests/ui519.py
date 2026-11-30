from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
mock='''<script>Object.defineProperty(window,'localStorage',{value:{getItem(){return null},setItem(){},removeItem(){}}});window.vs=[{name:'Keita',lang:'ja-JP',voiceURI:'m'},{name:'Nanami Natural',lang:'ja-JP',voiceURI:'f'},{name:'English Female',lang:'en-US',voiceURI:'e'}];window.spoken=[];Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>vs,cancel(){},speak(u){spoken.push(u)},addEventListener(){}}});window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};</script>'''
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in (320,390,768):
  page=b.new_page(viewport={'width':w,'height':900},service_workers='block');page.set_content(mock+html,wait_until='domcontentloaded');page.evaluate('speak("こんにちは")');assert page.evaluate('spoken.at(-1).voice.voiceURI')=='f';page.evaluate('parent()');page.locator('#voice519select').select_option('m');page.locator('#voice519style').select_option('bright');page.locator('#voice519preview').click();assert page.evaluate('spoken.at(-1).voice.voiceURI')=='m';assert page.evaluate('spoken.at(-1).pitch')==1.32;page.evaluate('vs=[];speak("こんにちは")');assert page.evaluate('spoken.at(-1).lang')=='ja-JP';print(w,'auto, selection, preview, pitch, fallback PASS');page.close()
 b.close()
