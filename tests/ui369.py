from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html,wait_until='domcontentloaded')
 print(page.evaluate("""()=>{let seen={};for(let n=1;n<=18;n++){let k='book'+n;seen[k]=new Set();for(let i=0;i<200;i++){let q=question(k);if(!q.opts.includes(q.c)||new Set(q.opts).size!==q.opts.length)throw Error(k);if(n===10||n===15){let parts=q.v.split(' ／ ');let x=[...parts[0].slice(2)].length,y=[...parts[1].slice(2)].length;if(q.c!==(x>y?'A':'B'))throw Error(k+' compare');seen[k].add(q.c)}if(n===17){let nums=q.t.match(/\\d+/g).map(Number),add=q.t.includes('もらいました');if(q.c!==(add?nums[0]+nums[1]:nums[0]-nums[1]))throw Error(k+' arithmetic');seen[k].add(add)}let max={1:10,3:10,4:10,7:40,14:120}[n];if(max!==undefined&&q.opts.some(x=>x<0||x>max))throw Error(k+' range')}}for(let k of ['book10','book15','book17'])if(seen[k].size!==2)throw Error(k+' diversity');return '18 units x 200: 3600 questions PASS'}"""))
 page.evaluate("curriculumMenu()");page.locator('button[onclick="curriculumStart(\'book17\')"]').click();assert page.evaluate("session.k")=='book17';assert not errors,errors;print('curriculum menu to practice PASS');b.close()
