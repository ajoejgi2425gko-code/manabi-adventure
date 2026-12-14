from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>delete Array.prototype.at;delete Array.prototype.flatMap;delete Object.hasOwn;window.structuredClone=undefined;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)








 import json
 result=p.evaluate("""()=>{
 const out=[];const add=(who,text)=>{const [speaker,t]=JSON.parse(HMVoiceKey1107(who,text));if(t)out.push([speaker,t])};
 for(const e of HMCore.episodes)for(const l of e.lines)add(l[0],l[1]);
 s.storyAutoVoice611=false;
 const old=hmSpeakLines1015;hmSpeakLines1015=(lines)=>{for(const [who,text] of lines)add(who,text);return true};
 try{for(const f of Object.keys(HMFriendLong913)){
 const capture=()=>{hmFriendStoryRender();const b=app.querySelector('.friendBubble620');if(b)hmReadFriendBubble1015(b)};
 for(let step=0;step<=HMFriendLong913[f].length;step++){hmFriendRun={owner:s,f,choice:null,step913:step,end913:0};capture()}
 for(let choice=0;choice<2;choice++)for(let end=0;end<=HMFriendEnd913[f].length;end++){hmFriendRun={owner:s,f,choice,step913:HMFriendLong913[f].length,end913:end};capture()}
 }}finally{hmSpeakLines1015=old;hmFriendRun=null}
 return out
 }""")
 (D/'voice-keys.json').write_text(json.dumps(result,ensure_ascii=False))
 assert not errors,errors;c.close()
