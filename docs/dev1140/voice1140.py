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
   stopStoryVoice611();s.voiceEnabled1107=true;s.voiceVolume1107=80;
   window.audioLog=[];window.speechLog=[];
   window.Audio=class{constructor(path){this.path=path;this.paused=true;this.ended=false;audioLog.push(this)}play(){this.paused=false;return Promise.resolve()}pause(){this.paused=true}};
   window.hmSpeechOriginal1140=hmUtterance1015;hmUtterance1015=(text,who)=>({text,who});
   Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speak(u){speechLog.push(u)},cancel(){},get speaking(){return false}}});
   const [[who,text]]=Object.keys(HMVoice1107).map(JSON.parse);
   const u=['リボン','未収録テスト1140'];
   const verify=(v,m)=>{if(!v)throw Error(m)};
   hmSpeakLines1015([[who,text],u,[who,text]]);
   verify(audioLog.length===1&&audioLog[0].path===HMVoice1107[HMVoiceKey1107(who,text)],'recorded mapping');
   const a=audioLog[0];a.ended=true;a.onended();
   verify(speechLog.length===1&&speechLog[0].text===u[1],'fallback');
   speechLog[0].onend();verify(audioLog.length===2,'mixed queue');
   const b=audioLog[1];b.onerror();verify(b.paused&&speechLog.length===2,'failed audio stopped');speechLog[1].onend();
   verify(!HMRecordedSpeaking1109(),'finished');
   hmSpeakLines1015([[who,text],u]);const c=audioLog.at?audioLog.at(-1):audioLog[audioLog.length-1];const end=c.onended;
   stopStoryVoice611();end();verify(c.paused&&speechLog.length===2,'cancel stale callback');
   s.voiceVolume1107='bad';hmSpeakLines1015([[who,text]]);verify(audioLog[audioLog.length-1].volume===.8,'invalid volume');stopStoryVoice611();
   s.voiceEnabled1107=false;const len=audioLog.length;verify(hmSpeakLines1015([[who,text]])===false&&audioLog.length===len,'mute');
   s.voiceEnabled1107=true;s.voiceVolume1107=80;hmSpeakLines1015([[who,text],u]);window.pending1140=audioLog[audioLog.length-1];window.oldEnd1140=pending1140.onended;
   app.replaceChildren(document.createElement('div'));
  }""")
  p.wait_for_timeout(100)
  assert p.evaluate("()=>{const n=speechLog.length;oldEnd1140();return pending1140.paused&&speechLog.length===n}")
  print(w,'recorded/fallback/mixed/error/mute/volume/navigation PASS',flush=True)
 assert not errors,errors;c.close()
