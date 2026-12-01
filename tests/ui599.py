from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
from tempfile import TemporaryDirectory
from itertools import product
root=Path(__file__).resolve().parents[1]
with TemporaryDirectory() as tmp, sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 files=[]
 for slot in ['base','top','skirt','shoes']:
  for color in ([''] if slot=='base' else ['pink','blue']):
   name='part-'+slot+'-595'+('-'+color if color else '')+'.png'; f=Path(tmp)/name
   im=Image.new('RGBA',(1024,1536)); y={'base':100,'top':400,'skirt':700,'shoes':1200}[slot]; ImageDraw.Draw(im).rectangle((200,y,800,y+100),fill={'':(100,100,100,255),'pink':(255,0,100,255),'blue':(0,100,255,255)}[color]);im.save(f);files.append(str(f))
 for w in [320,390,768]:
  page=b.new_page(viewport={'width':w,'height':900});page.set_content((root/'tools/parts598-preview.html').read_text().replace('<script src="../engine/parts595.js"></script>','<script>'+ (root/'engine/parts595.js').read_text()+'</script>'));page.locator('#files').set_input_files(files[:-1]);page.wait_for_function('document.querySelector("#status").textContent.includes("不足")');assert not page.locator('#preview').is_visible();page.locator('#files').set_input_files(files);page.wait_for_function('!document.querySelector("#preview").hidden');
  for combo in product(['pink','blue'],repeat=3):
   for slot,c in zip(['top','skirt','shoes'],combo):page.select_option('#'+slot,c)
   expected=[[255,0,100,255] if c=='pink' else [0,100,255,255] for c in combo]
   page.wait_for_function('e=>[400,700,1200].every((y,i)=>JSON.stringify(Array.from(document.querySelector("canvas").getContext("2d").getImageData(300,y,1,1).data))===JSON.stringify(e[i]))',arg=expected)
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');print(w,'8 combinations pixel checked; missing file rejected',flush=True);page.close()
 b.close()
