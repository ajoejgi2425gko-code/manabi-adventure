from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>delete Array.prototype.at;delete Array.prototype.flatMap;delete Object.hasOwn;window.structuredClone=undefined;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)





 for width,height in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':width,'height':height})
  for f in ['hmAudioSettings','hmDanceAlbum319','hmMityAlbum','hmHideStart','hmTraining','hmGarden','parentGate']:
   p.evaluate("()=>{s.pin='';"+f+"()}");p.wait_for_timeout(80)
   assert p.locator('.top1047').count()==1,f
   assert p.locator('.top1047 button').first.bounding_box()['height']>=44,f
   if f=='hmAudioSettings':
    p.locator('.voice1012 select').last.select_option('35');assert p.evaluate('s.musicLevel1015')==35
   if f=='hmHideStart':
    p.evaluate('hmHideRound.target=0');p.locator('button[onclick="hmHideGuess(0)"]').click();assert p.evaluate('hmHideRound.won');assert p.locator('.screen1047').count()==1
   if f=='hmGarden':
    p.locator('button[onclick="hmWater(false)"]').click();assert p.locator('.screen1047').count()==1;assert p.evaluate('hmState().garden')
   p.locator('.top1047 button').filter(has_text='トップへ').click();assert p.locator('.homeNav728').count()==1
   print(width,f,'PASS',flush=True)
  p.evaluate("()=>{s.pin='1234';parentGate()}");p.locator('#pincheck').fill('9999');p.locator('button[onclick="unlock()"]').click();assert p.locator('#err').inner_text();p.locator('#pincheck').fill('1234');p.locator('button[onclick="unlock()"]').click();assert p.locator('#year').count()==1;assert p.locator('.parent1047').count()==1;print(width,'PIN PASS',flush=True)
 assert not errors,errors
 c.close()
