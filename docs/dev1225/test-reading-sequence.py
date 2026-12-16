from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/hm');html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text().replace('../assets/','assets/')+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(window.failSave)throw Error('test storage failure');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>''';html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
def setup(c,size):
 p=c.new_page(viewport={'width':size[0],'height':size[1]},reduced_motion='reduce');p.set_default_timeout(8000);errors=[]
 p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort())
 p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate("()=>{s.voiceEnabled1107=false;s.storyAutoVoice611=false;s.events740={arrival:true,school:true,shop:true,room:true};s.hmEconomy={...hmWallet295(),jewels:500};}");return p,errors
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for size in [(320,568),(390,844),(844,390),(1298,519)]:
  p,errors=setup(c,size)
  def click(action):p.locator('button[onclick="'+action+'"]').first.click()
  def fit():assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(size,p.evaluate('document.documentElement.scrollWidth'))
  p.evaluate("gradeMenu45('1','lang');schoolLaunch60('1','readMenu136')")
  assert p.locator('.schoolHead1222 button').evaluate_all('bs=>bs.every(b=>b.getBoundingClientRect().height>=44)');fit()
  for story in range(3):
   click(f'readStart136({story})')
   for j in range(3):
    assert p.locator('.hint784').evaluate('b=>b.getBoundingClientRect().height>=44');fit()
    assert p.locator('.readingEvidence1225').count()==0
    answer=p.evaluate('reading136[read136.story][3][read136.i][2]')
    click(f'readPick136({(answer+1)%3})');assert p.evaluate('read136.hint&&!read136.done');assert p.locator('.readingEvidence1225').count()==0
    click(f'readPick136({answer})');assert p.evaluate('read136.done');assert p.locator('.readingEvidence1225').count()==1;fit()
    click('readNext136()')
   assert p.locator('.finish805').count()==1;click('readMenu136()')
  for story in range(3):
   click(f'seqStart137({story})');assert p.locator('.sequenceReset1225').is_disabled();fit()
   for n in [2,1,0]:click(f'seqPick137({n})')
   click('seqCheck137()');assert p.locator('.sequenceRetry1225').inner_text().startswith('1ばんめ');assert p.evaluate('seq137.hint&&!seq137.done')
   p.locator('.sequenceReset1225').click();assert p.evaluate('seq137.picked.length===0&&!seq137.hint&&!seq137.done')
   for n in [0,1,2]:click(f'seqPick137({n})')
   click('seqCheck137()');assert p.evaluate('seq137.done');assert p.locator('.finish805').count()==1;fit();click('readMenu136()')
  assert not errors,errors;print(size,'PASS 9 reading questions (wrong/right/next), 3 sequencing activities (wrong/reset/right), 44px navigation and hints; no overflow/errors',flush=True);p.close()
 c.close()
