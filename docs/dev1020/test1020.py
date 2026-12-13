from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json,re
D=Path(sys.argv[1]); html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 rows=p.evaluate("""()=>{let out=[];for(let g=1;g<=6;g++)for(let t of ['math','lang'])for(const k of HMCourse995.keys(g,t))if(HMLesson996.keys().includes(k))out.push([String(g),t,k]);return out}""");print('reachable lessons',len(set(x[2] for x in rows)),flush=True)
 assert len(set(x[2] for x in rows))==81
 new=json.loads(Path(__file__).with_name('lesson1020.json').read_text())
 for g,t,k in rows:
  if k not in new:continue
  p.evaluate("""([g,t])=>{s.events740={...s.events740,school:true};s.studyLimitEnabled709=false;gradeMenu45(g,t);app.querySelector('.academyTabs746 [data-key=quick]')?.click()}""",[g,t]);before=p.evaluate('JSON.stringify(s)');p.locator(f'[data-unit995="{k}"]').evaluate('(b)=>b.click()');assert p.locator('.lesson996').count()==1;go=p.locator('.lessonGo996');assert go.is_disabled();buttons=p.locator('.lessonChoices996 button');answer=new[k][3][new[k][4]];wrong=next(i for i in range(3) if buttons.nth(i).inner_text()!=answer);buttons.nth(wrong).click();assert go.is_disabled();buttons.get_by_text(answer,exact=True).click();assert go.is_enabled();assert p.evaluate('JSON.stringify(s)')==before;p.locator('.lesson996 button').last.click();assert p.locator('.course995').count()==1;print(g,k,'PASS',flush=True)
 outfits=p.evaluate('()=>friendOutfits703');Path(__file__).with_name('衣装一覧.json').write_text(json.dumps(outfits,ensure_ascii=False,indent=2));print('outfit count',sum(map(len,outfits.values())),flush=True)
 assert not errors,errors;c.close()
