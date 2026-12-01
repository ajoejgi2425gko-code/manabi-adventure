from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block');page.set_default_timeout(5000)
  import re,base64
  def asset(m):
   f=root/m[1];return 'data:image/'+('webp' if f.suffix=='.webp' else 'png')+';base64,'+base64.b64encode(f.read_bytes()).decode() if f.is_file() else m[0]
  html=(root/'index.html').read_text()
  html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\/script')+'</script>',html)
  html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ re.sub(r'\.\./(assets/[\w.-]+)',asset,(root/m[1]).read_text())+'</style>',html)
  page.set_content('<script>let store565={};Object.defineProperty(window,"localStorage",{value:{getItem(k){return store565[k]||null},setItem(k,v){store565[k]=v},removeItem(k){delete store565[k]}}})</script>'+html,wait_until='domcontentloaded')

  page.evaluate('Object.defineProperty(window.speechSynthesis,"getVoices",{value:()=>[{name:"Microsoft Naoki",lang:"ja-JP",voiceURI:"m"},{name:"Microsoft Nanami",lang:"ja-JP",voiceURI:"f"}]});s.voiceURI519=""')
  assert page.evaluate('voice519().voiceURI==="f"')
  page.evaluate('s.voiceURI519="m"');assert page.evaluate('voice519().voiceURI==="m"')
  page.evaluate('s.care512=null;s.careNeed513=null;hmMityLife()')
  assert 'ごはん' in page.locator('.careMessage513').text_content()
  page.locator('button[onclick="careAct512(\'feed\')"]').click()
  assert page.evaluate('s.care512.counts.feed===1 && s.careNeed513.feed===100')
  assert page.locator('button[onclick="careAct512(\'feed\')"]').is_disabled()
  assert 'おいしい' in page.locator('.mity287Dialogue p').text_content()
  assert 'おなかが ばっちり！' in page.locator('.mity287Dialogue p').text_content()
  assert '★' in page.locator('button[onclick="careAct512(\'wash\')"] small').text_content()
  assert page.locator('.careGuide585').is_visible()
  assert 'おふろ' in page.locator('.careMessage513').text_content()
  page.evaluate('window.spoken567=[];window.speak=t=>spoken567.push(t)')
  page.get_by_role('button',name='🔊 ミティの こえ').click()
  assert page.evaluate('spoken567.some(t=>typeof t==="string" && t.includes("おいしい"))')
  for k in ['wash','play','sleep']:
   page.locator(f'button[onclick="careAct512(\'{k}\')"]').click()
  assert page.evaluate('careRead512(s.care512).total===4 && careLevel518()>=3')
  assert 'レベルアップ' in page.locator('.mity287Dialogue p').text_content()
  page.evaluate('save();s=JSON.parse(localStorage.getItem("manabi-v229"));hmMityLife()')
  assert page.evaluate('careRead512(s.care512).total===4')
  print(width,'care guidance, four actions, voice button and mock save OK',flush=True);page.close()
 b.close()
