from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1]); html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testFail=false;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(testFail)throw new Error('test quota');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
checks=[]; errors=[]
def check(label,ok):
 print(label,ok,flush=True);assert ok,label;checks.append(label)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':844,'height':390});p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate('()=>{s.storyAutoVoice611=false;s.events740={arrival:true,shop:true,school:true,room:true};hmStart("c1e1")}')
 for w,h in [(1280,720),(844,390),(390,844)]:
  p.set_viewport_size({'width':w,'height':h});p.evaluate('()=>hmRender()')
  check(f'{w} all story buttons >=44px',p.evaluate('()=>[...app.querySelectorAll(".story285Controls button")].every(b=>b.getBoundingClientRect().height>=44)'))
  check(f'{w} no horizontal overflow',p.evaluate('()=>document.documentElement.scrollWidth<=innerWidth'))
  if w>560:check(f'{w} no page vertical overflow',p.evaluate('()=>document.documentElement.scrollHeight<=innerHeight'))
  p.locator('.story285Controls button').last.click();check(f'{w} next saved',p.evaluate('()=>s.hmStoryResume971.line===hmRun.line'))
  p.locator('.story285Controls button').first.click();check(f'{w} previous saved',p.evaluate('()=>s.hmStoryResume971.line===hmRun.line'))
 p.set_viewport_size({'width':844,'height':390});p.evaluate('()=>{window.before976=localStorage.getItem(profileKey);window.line976=hmRun.line;testFail=true}')
 p.locator('.story285Controls button').last.click()
 check('failed save preserves disk and checkpoint',p.evaluate('()=>localStorage.getItem(profileKey)===before976&&s.hmStoryResume971.line===line976&&hmRun.line===line976+1'))
 check('warning visible',p.locator('.storySaveRetry976').is_visible())
 p.evaluate('()=>{window.spoken976=[];window.SpeechSynthesisUtterance=function(t){this.text=t};voice519=()=>({});speechSynthesis.speak=u=>spoken976.push(u.text)}');p.locator('.story285Controls button').nth(1).click();check('warning excluded from narration',p.evaluate('()=>spoken976.at(-1)===storySpeech612(HMCore.episodes.find(e=>e.id===hmRun.id).lines[hmRun.line][1])'))
 p.locator('.storySaveRetry976 button').click();check('retry failure retains warning',p.locator('.storySaveRetry976').count()==1)
 p.evaluate('()=>{testFail=false}');p.locator('.storySaveRetry976 button').click();check('retry success persists without moving',p.evaluate('()=>hmRun.line===line976+1&&JSON.parse(localStorage.getItem(profileKey)).profiles.find(x=>x.id===family.active).record.hmStoryResume971.line===hmRun.line') and p.locator('.storySaveRetry976').count()==0)
 p.evaluate('()=>{hmTitle293()}');p.locator('.resumeStory971').click();check('resume exact saved line',p.evaluate('()=>hmRun.line===line976+1'))
 # unlock chapter 5 but leave its episode incomplete; invoke authored branch controls.
 p.evaluate('()=>{const n=hmState();n.completed=HMCore.episodes.filter(e=>e.id!=="c5e4").map(e=>e.id);s.hmCampaign=n;save();hmStart("c5e4");const e=HMCore.episodes.find(x=>x.id==="c5e4");hmRun.line=e.lines.length;hmRender();testFail=true}')
 p.locator('.branchControls780 button').first.click();check('branch failure warning',p.locator('.storySaveRetry976').is_visible() and p.evaluate('()=>s.hmStoryResume971.choice===null&&hmRun.choice===0'))
 p.evaluate('()=>{testFail=false}');p.locator('.storySaveRetry976 button').click();check('branch retry persists selection',p.evaluate('()=>s.hmStoryResume971.choice===0') and p.locator('.storySaveRetry976').count()==0)
 check('no page errors',not errors);c.close()
Path(sys.argv[2]).write_text(json.dumps({'passed':checks,'errors':errors},ensure_ascii=False,indent=2))
