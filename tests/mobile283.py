from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
# Inline actual scripts and styles; no network navigation needed.
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [320,390,768,1280]:
  page=b.new_page(viewport={'width':w,'height':844}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded'); print('init',w,errors,flush=True)
  for fn in ['home()','hmHub()','hmShop()','hmCollection()','hmWorldMap()','hmPersonalRoom()','companion247()','hmChapters()','hmAdventureHub()','bookMenu78()','gradeMenu45()','libraryMenu55()','playRoom()','roomOpen61()','explore248()','friend241()','hmMityLife()','hmMityAlbum()','hmHideStart()','hmStart("c1e1")']:
   try:
    page.evaluate(fn); result=page.evaluate('({width:document.documentElement.scrollWidth,viewport:innerWidth,text:document.querySelector("#app").innerText.length})'); assert result['width']<=w and result['text']>0,result; print(w,fn,result,flush=True)
   except Exception as e: raise RuntimeError((w,fn)) from e
  assert not errors,errors
  page.close()
 b.close()
