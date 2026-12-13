from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys
root=Path(sys.argv[1]); html=(root/'index.html').read_text()
boot=re.search(r'<div id="hmBoot1060".*?</script>',html,re.S).group()
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(390,844),(1298,519)]:
  page=c.new_page(viewport={'width':width,'height':height})
  for mode in ['success','empty','syntax','missing']:
   page.set_content('<div id="app"></div>'+boot+({'success':'<script>document.getElementById("app").innerHTML="<p>OK</p>"</script>','empty':'','syntax':'<script>const = ;</script>','missing':'<script>var x=document.createElement("script");document.head.appendChild(x);x.dispatchEvent(new Event("error"));</script>'}[mode]))
   page.evaluate('hmBootFinish1060()')
   assert page.locator('#hmBoot1060').is_visible()==(mode!='success'),mode
   if mode!='success':assert 'セーブデータは削除しない' in page.locator('#hmBootDetail1060').inner_text()
   print(width,height,mode,'PASS')
  page.close()
 c.close()
