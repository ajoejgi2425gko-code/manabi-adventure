from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>delete Array.prototype.at;delete Array.prototype.flatMap;delete Object.hasOwn;window.structuredClone=undefined;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)










 for w,h in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':w,'height':h})
  p.evaluate("""()=>{
   stopStoryVoice611();s.storyAutoVoice611=true;s.voiceEnabled1107=true;
   window.audioLog=[];window.Audio=class{constructor(path){this.path=path;this.paused=true;this.ended=false;audioLog.push(this)}play(){this.paused=false;return Promise.resolve()}pause(){this.paused=true}};
   window.speechLog=[];hmUtterance1015=(text,who)=>({text,who});
   Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speak(u){speechLog.push(u)},cancel(){},get speaking(){return false}}});
   s.events740={...s.events740,arrival:true};HMIntro759.replay('arrival',()=>home());
  }""")
  def count():return p.evaluate('audioLog.length+speechLog.length')
  def last():return p.evaluate("()=>audioLog.length?audioLog[audioLog.length-1].path:null")
  p.wait_for_timeout(200)
  assert count()==1,('intro start',count(),errors)
  p.locator('.introDialog740').get_by_text('つぎへ',exact=True).click()
  p.wait_for_timeout(150);assert count()==2,('intro next',count())
  p.locator('.viewToggle1107').click();p.locator('.viewToggle1107').click()
  p.wait_for_timeout(150);assert count()==2,('intro toggle',count())
  p.locator('.introDialog740').get_by_text('まえへ',exact=True).click()
  p.wait_for_timeout(150);assert count()==3,('intro prev',count())
  p.evaluate('replayMagic374()')
  p.wait_for_timeout(150);assert count()==4,('transform start',count())
  p.get_by_text('へんしん！',exact=True).click()
  p.wait_for_timeout(200);assert count()==5,('transform changed',count())
  p.evaluate("""()=>{const n=hmState();n.completed=['c1e1'];s.hmCampaign=n;s.events740={};s.hmFirstMagic373=false;hmDiary()}""")
  p.locator('.albumTabs759 button').nth(1).click()
  p.locator('.albumCard759:not([disabled])').last.click()
  p.wait_for_timeout(200)
  assert p.locator('.replay759').count()==1, p.locator('#app').inner_text()[:200]
  assert count()==6,('album initial',count())
  p.locator('.replayDialog759').get_by_text('つぎへ',exact=True).click()
  p.wait_for_timeout(150);assert count()==7,('album next',count())
  p.locator('.viewToggle1107').click();p.locator('.viewToggle1107').click()
  p.wait_for_timeout(150);assert count()==7,('album toggle',count())
  print(w,'intro/transform/album audio sequence PASS',flush=True)
 assert not errors,errors;c.close()
