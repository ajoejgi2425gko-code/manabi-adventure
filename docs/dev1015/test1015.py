from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
shim+="""<script>window.voiceLog1015=[];window.mockVoiceState1015={speaking:false,pending:false};window.mockVoices1015=[{name:'Haruka',lang:'ja-JP',voiceURI:'j1',localService:true},{name:'Nanami Natural',lang:'ja-JP',voiceURI:'j2',localService:true},{name:'English',lang:'en-US',voiceURI:'en',localService:true}];Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>mockVoices1015,cancel:()=>{mockVoiceState1015.speaking=false},speak:u=>{voiceLog1015.push({text:u.text,voice:u.voice.voiceURI,rate:u.rate,pitch:u.pitch});mockVoiceState1015.speaking=true},addEventListener(){},get speaking(){return mockVoiceState1015.speaking},get pending(){return mockVoiceState1015.pending}}});window.SpeechSynthesisUtterance=class{constructor(t){this.text=t;this.rate=1;this.pitch=1;this.volume=1}};</script>"""
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844},has_touch=True);p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)






 if p.locator("[data-skip724]").is_visible():p.locator("[data-skip724]").click()
 names=['リボン','ミティ','アクア','フレア','フローラ','ルーナ','ステラ']
 for width,height in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':width,'height':height})
  p.evaluate("()=>{s.voiceCast1015={};s.voiceURI519='j1';s.voiceStyle519='cute';s.musicLevel1015=65;hmAudioSettings()}")
  selector=p.get_by_role('combobox',name='こえを えらぶ キャラクター');voice=p.get_by_role('combobox',name='日本語の こえ')
  selector.select_option('アクア');voice.select_option('j2')
  assert p.evaluate('()=>s.voiceCast1015.アクア')=='j2'
  assert p.evaluate('()=>s.voiceURI519')=='j1'
  for who in names:
   p.get_by_role('button',name=who+'の こえを きく',exact=True).click()
   got=p.evaluate('()=>voiceLog1015.at(-1)');expect=p.evaluate('who=>storyDelivery830(who,s.voiceStyle519)',who)
   assert got['voice']==('j2' if who=='アクア' else 'j1') and abs(got['rate']-expect['rate'])<1e-6 and abs(got['pitch']-expect['pitch'])<1e-6,(who,got,expect)
  p.get_by_role('combobox',name='こえの ふんいき').select_option('natural')
  p.get_by_role('button',name='アクアの こえを きく',exact=True).click();got=p.evaluate('()=>voiceLog1015.at(-1)');assert got['rate']==1 and got['pitch']==1
  p.get_by_role('combobox',name='こえの ふんいき').select_option('cute')
  # Failed save must not change voice assignment or BGM level.
  p.evaluate('()=>{window.save1015old=save;save=()=>false}')
  voice.select_option('j1');assert p.evaluate('()=>s.voiceCast1015.アクア')=='j2';assert voice.input_value()=='j2'
  volume=p.get_by_role('combobox',name='BGMの おおきさ');volume.select_option('35');assert p.evaluate('()=>HMMusic.level1015()')==65;assert volume.input_value()=='65'
  p.evaluate('()=>{save=save1015old}')
  volume.select_option('35');assert p.evaluate('()=>HMMusic.level1015()')==35
  p.get_by_role('button',name='こえを とめる',exact=True).click();assert not p.evaluate('()=>speechSynthesis.speaking')
  # Actual friend scene: automatic tea narration, manual replay and response use identical settings.
  p.evaluate("()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];hmCommit865(n);s.storyAutoVoice611=true;hmFriendClub()}")
  p.locator('[data-friend734="aqua"]').click();p.get_by_role('button',name='おちゃかい',exact=True).click()
  got=p.evaluate('()=>voiceLog1015.at(-1)');assert got['voice']=='j2',got
  expect=p.evaluate("()=>storyDelivery830('アクア','cute')");assert abs(got['pitch']-expect['pitch'])<1e-6
  p.locator('.teaReplay628').click();assert p.evaluate('()=>voiceLog1015.at(-1).voice')=='j2'
  p.locator('button[onclick="teaServe357(\'cake\')"]').click();assert p.evaluate('()=>voiceLog1015.at(-1).voice')=='j2'
  p.locator('.teaBack739').click()
  print(width,'7 previews, character override, natural, save failure, stop, actual tea voice/replay/response PASS',flush=True)
 # Actual long outing: each character has its own voice, including manual read and page advance.
 p.evaluate("()=>{const n=hmState();n.life.bonds.aqua=4;n.kingdom.events=[];hmCommit865(n);s.hmFriendResume974={};s.storyAutoVoice611=true;hmFriendClub()}")
 p.locator('[data-friend734="aqua"]').click();p.locator('button[onclick="hmFriendStory(\'aqua\')"]').click()
 got=p.evaluate('()=>voiceLog1015.slice(-2)');assert [x['voice'] for x in got]==['j2','j1'],got
 assert not got[0]['text'].startswith('アクア：') and not got[1]['text'].startswith('リボン：'),got
 p.get_by_role('button',name='よみあげ',exact=True).click();assert p.evaluate('()=>voiceLog1015.slice(-2).map(x=>x.voice)')==['j2','j1']
 p.locator('button[onclick="hmFriendAdvance913()"]') .click();assert p.evaluate('()=>voiceLog1015.slice(-2).map(x=>x.voice)')==['j2','j1']
 p.locator('.top734 button').get_by_text('‹ なかま',exact=True).click()
 assert not p.evaluate('()=>speechSynthesis.speaking')
 # Actual Mity screen and manual replay share the same character-specific setting.
 p.evaluate("()=>{s.voiceCast1015.ミティ='j2';s.storyAutoVoice611=true;hmMityLife()}")
 got=p.evaluate('()=>voiceLog1015.at(-1)');assert got['voice']=='j2',got
 p.get_by_role('button',name='🔊 もういちど きく',exact=True).click();assert p.evaluate('()=>voiceLog1015.at(-1).voice')=='j2'
 print('actual long outing auto/manual/advance/exit and Mity auto/manual PASS',flush=True)
 # Voice fallback if the device no longer provides a chosen voice; do not erase the preference.
 p.evaluate("()=>{mockVoices1015=mockVoices1015.filter(v=>v.voiceURI!=='j2');speak('こんにちは','アクア')}")
 assert p.evaluate('()=>voiceLog1015.at(-1).voice')=='j1';assert p.evaluate('()=>s.voiceCast1015.アクア')=='j2'
 # Verify named utterances individually, without reading character names aloud.
 p.evaluate("()=>{mockVoices1015.push({name:'Nanami Natural',lang:'ja-JP',voiceURI:'j2',localService:true});hmSpeakLines1015([['リボン','こんにちは'],['アクア','よろしくね']])}")
 assert p.evaluate('()=>voiceLog1015.slice(-2).map(v=>[v.text,v.voice])')==[['こんにちは','j1'],['よろしくね','j2']]
 # Use genuine WebAudio rendering, independently of the fake speech voices.
 levels=p.evaluate("""async()=>{const out={};for(const speaking of [false,true]){mockVoiceState1015.speaking=speaking;const c=new OfflineAudioContext(1,22050*4,22050);HMMusic.ctx=c;s.musicLevel1015=65;for(let i=0;i<8;i++)HMMusic.schedule('room',i,.05+i*.43);const a=(await c.startRendering()).getChannelData(0);out[speaking]=Math.sqrt(a.reduce((sum,x)=>sum+x*x,0)/a.length)}HMMusic.ctx=null;HMMusic.nodes=[];mockVoiceState1015.speaking=false;return out}""")
 assert levels['false']>0.001 and .24<levels['true']/levels['false']<.26,levels
 print('fallback, two-speaker sequence, WebAudio ducking RMS:',levels,flush=True)
 assert not errors,errors
 c.close()
