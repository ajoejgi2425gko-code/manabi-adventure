from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
D=Path(sys.argv[1]); html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testFail=false;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(testFail)throw new Error('test quota');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)

import base64
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 p=c.new_page(viewport={'width':844,'height':390});errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 checks=[];captures=[]
 def snap(w,id,mode,expected):
  im=p.locator('.rehearsalRibbon712')
  path=im.get_attribute('src')
  assert path==expected,(w,id,mode,path,expected)
  data='data:image/webp;base64,'+base64.b64encode((D/path).read_bytes()).decode()
  result=im.evaluate("""async(i,u)=>{const src=i.getAttribute('src');i.src=u;await i.decode();const r=i.getBoundingClientRect();const out=[i.naturalWidth,i.naturalHeight,r.width,r.height,getComputedStyle(i).visibility];i.setAttribute('src',src);return out}""",data)
  assert result[0]>0 and result[1]>0 and result[2]>0 and result[3]>0 and result[4]=='visible',(w,id,mode,result)
  checks.append([w,id,mode,path,result])
  if w>=560:
   assert im.evaluate("i=>{const r=i.getBoundingClientRect(),m=document.querySelector('.rehearsalMeter712').getBoundingClientRect(),s=i.closest('.rehearsal712').getBoundingClientRect();return r.top>=m.bottom&&r.left>=s.left&&r.bottom<=s.bottom}"),(w,id,mode,'portrait overlaps header or stage edge')
  if w==844 and id in [5,6] and mode in ['ready','retry']:
   im.evaluate("""async(i,u)=>{i.src=u;await i.decode()}""",data)
   im.screenshot(path=str(D/f'd{id}-{mode}.png'))
   im.evaluate("(i,src)=>i.setAttribute('src',src)",path)
 for w,h in [(844,390),(390,844),(1280,720)]:
  p.set_viewport_size({'width':w,'height':h})
  for id in range(1,7):
   p.evaluate("""id=>{s.grade='3';s.hmDressOwned644=[1,2,3,4,5,6];s.hmDressActive644=id;s.hmCloset866={active:false};s.storyAutoVoice611=false;start('subdec980')}""",id)
   art=p.evaluate('id=>HMDev984.art[id]',id);base=p.evaluate('id=>HMDress644.items.find(d=>d.id===id).art',id)
   snap(w,id,'ready',art['think'])
   p.get_by_role('button',name='ヒントを きく').click(timeout=3000);snap(w,id,'hint',art['think'])
   i=p.evaluate('()=>session.q.opts.findIndex(x=>x!==session.q.c)');p.locator(f'#choice{i}').click(timeout=3000);snap(w,id,'retry',art['worried'])
   i=p.evaluate('()=>session.q.opts.indexOf(session.q.c)');p.locator(f'#choice{i}').click(timeout=3000);snap(w,id,'success',base)
 # default / unowned: keep the prior magic rehearsal rather than equip unowned dress
 p.evaluate("()=>{s.hmDressOwned644=[];s.hmDressActive644=5;start('subdec980')}")
 assert p.locator('.rehearsalRibbon712').get_attribute('src')=='assets/sprite879/guard.webp'
 # Other grades and all recently added question banks: membership, options and correct answer.
 q=p.evaluate("""()=>{let n=0;for(const [g,ids] of Object.entries(HMDev980.entries))for(const k of ids){if(!gradeGroups100(g).math.includes(k))throw Error(k);for(let i=0;i<30;i++){const q=question(k);if(!q.opts.includes(q.c)||new Set(q.opts).size!==q.opts.length)throw Error(k+JSON.stringify(q));n++}}for(const [g,rs] of Object.entries(HMDev983.rows))for(const [k] of rs){if(!gradeGroups100(g).lang.includes(k)||gradeGroups100(g).math.includes(k))throw Error(k);for(let i=0;i<10;i++){const q=question(k);if(!q.opts.includes(q.c)||new Set(q.opts).size!==q.opts.length)throw Error(k);n++}}return n}""")
 assert not errors,errors
 print(json.dumps({'stage_checks':len(checks),'details':checks,'unowned_fallback':True,'question_structure':q,'errors':errors},ensure_ascii=False))
 c.close()
