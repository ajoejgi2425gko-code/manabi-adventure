from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block');page.set_default_timeout(6000)
  page.route('http://hm.test/**',lambda route: route.fulfill(path=str(root/route.request.url.split('http://hm.test/',1)[1])) if (root/route.request.url.split('http://hm.test/',1)[1]).is_file() else route.abort())
  page.set_content('<base href="http://hm.test/"><script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate("""window.voiceCalls611=[]; Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[],cancel(){voiceCalls611.push('cancel')},speak(u){voiceCalls611.push(u.text);window.lastVoice611=u;u.onstart?.()}}}); window.SpeechSynthesisUtterance=function(t){this.text=t}""")
  page.evaluate('hmStart(HMCore.episodes[0].id)')
  assert page.locator('.voiceRow611 button').get_attribute('aria-pressed')=='false'
  page.locator('.voiceRow611 button').click()
  assert page.locator('.story285').evaluate("e=>e.classList.contains('talking611')")
  page.evaluate('window.oldVoice611=lastVoice611;hmNext(1)')
  assert page.evaluate('lastVoice611.text===storySpeech612(HMCore.episodes[0].lines[1][1])')
  assert page.evaluate('storySpeech612("<ruby>魔法<rt>まほう</rt></ruby>だよ！")==="まほうだよ！"')
  page.evaluate('oldVoice611.onend()')
  assert page.locator('.story285').evaluate("e=>e.classList.contains('talking611')")
  page.emulate_media(reduced_motion='reduce')
  assert page.locator('.speaking608').evaluate('e=>getComputedStyle(e).animationName')=='none'
  page.locator('.voiceRow611 button').click()
  assert not page.locator('.story285').evaluate("e=>e.classList.contains('talking611')")
  assert page.locator('.voiceStatus611').inner_text()==''
  page.locator('.voiceRow611 button').click()
  page.evaluate("app.innerHTML='<div>home</div>'")
  page.wait_for_function("voiceCalls611.at(-1)==='cancel'")
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  print(width,'PASS',flush=True);page.close()
 b.close()
