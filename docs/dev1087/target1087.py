from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)

import json
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844});p.set_default_timeout(5000);errors=[]
 p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort())
 p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 units=p.evaluate("""()=>{const out=[];for(let g=1;g<=6;g++)for(const t of ['math','lang'])for(const k of HMCourse995.keys(String(g),t))if(HMAssessment998.keys().includes(k))out.push([String(g),t,k]);return out}""")
 assert len(units)==166
 for index,(g,t,k) in enumerate([u for u in units if u[2] in ["book2","book9","book16","book17"]]):
  w,h=(390,844) if (index+int(sys.argv[2] if len(sys.argv)>2 else 0))%2==0 else (1298,519)
  p.set_viewport_size({'width':w,'height':h})
  result=p.evaluate("""([g,t,k])=>{
    const assert=(v,msg)=>{if(!v)throw Error(k+': '+msg)};
    const label=b=>{const c=b.cloneNode(true);c.querySelectorAll('rt,rp').forEach(x=>x.remove());return c.textContent.trim()};
    s.events740={...s.events740,school:true};s.studyLimitEnabled709=false;s.grade=g;s.assessment998=[];
    s.logs=[];s.logs.push(...Array.from({length:5},()=>({k,n:1,c:1,date:day(),seconds:1})));
    gradeMenu45(g,t);app.querySelector('.academyTabs746 [data-key=quick]').click();app.querySelector('.courseMap995').open=true;
    const snapshot=JSON.stringify([s.logs,s.units,s.stars,s.xp,s.due]);
    const qs=HMAssessment998.questions(k,true),ts=HMAssessment998.questions(k,false);
    assert(qs.length===5&&ts.length===5&&new Set([...qs,...ts].map(q=>q.prompt)).size===10,'banks not distinct');
    assert([...qs,...ts].every(q=>new Set(q.opts).size===q.opts.length&&q.opts.includes(q.c)),'invalid choices');
    app.querySelector('[data-challenge1003="'+k+'"]').click();
    const seen=new Set();let missed;
    function answer(bank,j,challenge){
     const panel=app.querySelector('.assessment998');assert(panel,'missing panel');
     assert(!panel.querySelector('.assessmentReview1025'),'answer revealed early');
     if(['kanji','read43','readings194'].includes(k)||/^kanji47_\\d+$/.test(k))assert(![...panel.querySelectorAll('button')].some(b=>b.textContent.includes('もんだいを きく')),'reading answer leaked');
     if(k==='rate990')assert([...panel.querySelectorAll('svg text')].map(x=>x.textContent).join('')==='赤青','chart labels missing');
     const heading=label(panel.querySelector('h2'));
     const q=bank.find(q=>{
      if(q.prompt===heading)return true;
      if(['bar990','line990','rate990','frequency990','table79'].includes(k)&&q.prompt.split('。').slice(1).join('。')===heading){
       const nums=[...panel.querySelectorAll('table td')].map(x=>x.textContent.trim());
       const expected=k==='table79'?[...q.prompt.split('。')[0].matchAll(/(\d+)こ/g)].map(x=>x[1]):q.prompt.split('。')[0].split('、').map(x=>x.split(':')[1]);
       return JSON.stringify(nums)===JSON.stringify(expected);
      }return false;
     });assert(q,'unexpected prompt');
     if(k==='book1'){
      const m=q.prompt.match(/(\d+)この りんごと (\d+)この みかん/);
      const groups=[...panel.querySelectorAll('[data-fruit1075]')];
      assert(groups.length===2&&groups[0].children.length===Number(m[1])&&groups[1].children.length===Number(m[2]),'fruit count mismatch');
     }
     if(k==='book5'||k==='book15'){
      const m=q.prompt.match(k==='book5'?/(\d+)cm と (\d+)cm/:/ますが (\d+)こ と (\d+)こ/);
      const groups=[...panel.querySelectorAll('[data-compare1075]')];
      assert(groups.length===2&&groups[0].querySelectorAll('[data-tile1075]').length===Number(m[1])&&groups[1].querySelectorAll('[data-tile1075]').length===Number(m[2]),'comparison visual mismatch');
     }
     if(k==='book6'){const m=q.prompt.match(/赤 (\d+)こ、青 (\d+)こ/);const groups=[...panel.querySelectorAll('[data-count1076]')];assert(groups.length===2&&groups[0].children.length===Number(m[1])&&groups[1].children.length===Number(m[2])&&q.c===Number(m[2])-Number(m[1]),'count mismatch')}
     if(k==='book8'){const h=Number(q.prompt.match(/はりが (\d+)/)[1]);const half=q.prompt.includes('ながい はりが 6。');const hour=panel.querySelector('[data-clock1076=hour]'),minute=panel.querySelector('[data-clock1076=minute]');const angle=(h+(half?0.5:0))*Math.PI/6;assert(hour&&minute&&Math.abs(Number(hour.getAttribute('x2'))-(90+39*Math.sin(angle)))<.001&&Math.abs(Number(hour.getAttribute('y2'))-(90-39*Math.cos(angle)))<.001&&Math.abs(Number(minute.getAttribute('x2'))-90)<.001&&Math.abs(Number(minute.getAttribute('y2'))-(half?148:32))<.001&&q.c===h+(half?'じはん':'じ'),'clock mismatch')}
     if(['book3','book4','book7'].includes(k)){const ns=q.prompt.match(/\d+/g).map(Number),groups=[...panel.querySelectorAll('[data-dots1078]')];const expected=k==='book3'?ns:k==='book4'?[ns[0]]:[10,ns[0]-10];assert(JSON.stringify(groups.map(x=>x.children.length))===JSON.stringify(expected),'dots mismatch');assert(q.c===(k==='book3'?ns[0]+ns[1]:k==='book4'?ns[0]-ns[1]:ns[0]-10),'answer mismatch');if(k==='book4')assert([...groups[0].children].filter(x=>x.textContent==='×').length===ns[1],'removed count')}
     if(['book2','book10','book14'].includes(k)){const ns=q.prompt.match(/\d+/g).map(Number),groups=[...panel.querySelectorAll('[data-visual1083]')];const expected=k==='book2'?[ns[0]]:k==='book10'?ns:[ns[1],ns[2]];assert(JSON.stringify(groups.map(x=>x.children.length))===JSON.stringify(expected),'visual mismatch');assert(q.c===(k==='book2'?ns[0]-ns[1]+1:k==='book10'?ns[0]-ns[1]:10*ns[1]+ns[2]),'answer mismatch');if(k==='book2')assert(groups[0].children[ns[1]-1].hasAttribute('data-target1083'),'target mismatch')}
     if(k==='book2'){const cells=[...panel.querySelectorAll('[data-visual1083] > span')];assert(cells.every(x=>Math.abs(x.getBoundingClientRect().y-cells[0].getBoundingClientRect().y)<1),'wrapped row')}
     if(k==='book16'){const n=Number(q.prompt.match(/\d+/)[0]),m=panel.querySelector('[data-clock1076=minute]'),a=n*Math.PI/6;assert(m&&!panel.querySelector('[data-clock1076=hour]')&&Math.abs(Number(m.getAttribute('x2'))-(90+58*Math.sin(a)))<.001&&Math.abs(Number(m.getAttribute('y2'))-(90-58*Math.cos(a)))<.001&&q.c===n*5,'minute hand mismatch')}
     if(['book9','book17'].includes(k)){const ns=q.prompt.match(/\d+/g).map(Number),groups=[...panel.querySelectorAll('[data-dots1078]')];assert(JSON.stringify(groups.map(x=>x.children.length))===JSON.stringify(k==='book9'?ns:ns.slice(0,2)),'group count');assert(q.c===ns[0]+ns[1]+(k==='book9'?ns[2]:-ns[2]),'answer mismatch');assert(groups.flatMap(x=>[...x.children]).filter(x=>x.textContent==='×').length===(k==='book9'?0:ns[2]),'cross count')}
     assert(!seen.has(q.prompt),'duplicate prompt');seen.add(q.prompt);
     const bs=[...panel.querySelectorAll('.lessonChoices996 button')];
     const good=bs.find(b=>label(b)===String(q.c));assert(good,'correct choice absent');
     const pick=j===0?bs.find(b=>b!==good):good;assert(pick,'wrong choice absent');
     if(!challenge&&j===0)missed={prompt:q.prompt,correct:String(q.c),chosen:label(pick)};
     pick.click();
     if(challenge){assert(bs.every(b=>b.disabled),'challenge not locked');[...panel.querySelectorAll('button')].at(-1).click()}
    }
    for(let j=0;j<5;j++)answer(qs,j,true);
    assert(s.assessment998.length===1&&s.assessment998[0].mode==='challenge'&&s.assessment998[0].challengeCorrect===4,'challenge save');
    assert(!HMAssessment998.certified(k),'challenge certified');
    assert(JSON.stringify([s.logs,s.units,s.stars,s.xp,s.due])===snapshot,'challenge changed practice/reward');
    [...app.querySelectorAll('.assessment998 button')].at(-1).click();seen.clear();
    for(let j=0;j<5;j++)answer(ts,j,false);
    assert(s.assessment998.length===2&&s.assessment998[1].n===5&&s.assessment998[1].correct===4,'test save');
    assert(HMAssessment998.certified(k),'not certified');
    const review=app.querySelector('.assessmentReview1025');assert(review?.tagName==='DETAILS'&&!review.open,'review initial');
    assert(review.querySelectorAll('li').length===1,'wrong review count');
    if(['book1','book5','book15','book6','book3','book4','book7','book2','book10','book14','book9','book17'].includes(k))assert(review.querySelectorAll('li .assessmentVisual1028').length===1,'review illustration missing');

    if(['protractor993','drawAngle994','bar990','line990','rate990','book8','book16'].includes(k))assert(review.querySelectorAll('li svg').length===1,'review diagram missing'); if(['bar990','line990','rate990','frequency990','table79'].includes(k))assert(review.querySelectorAll('li table').length===1,'review table missing');
    review.querySelector('summary').click();assert(review.open,'review not opening');
    const reviewText=label(review.querySelector('li'));assert(reviewText.includes(missed.prompt)&&reviewText.includes('えらんだ こたえ：'+missed.chosen)&&reviewText.includes('せいかい：'+missed.correct),'review mismatch '+reviewText);
    assert(JSON.stringify([s.logs,s.units,s.stars,s.xp,s.due])===snapshot,'test changed practice/reward');
    const rect=review.getBoundingClientRect();assert(rect.width>0,'review invisible');
    [...app.querySelectorAll('.assessment998 button')].at(-1).click();assert(app.querySelector('.course995'),'return missing');
    return true;
  }""",[g,t,k])
  assert result;print(w,g,t,k,'challenge + assessment + review PASS',flush=True)
 assert not errors,errors
 c.close()
