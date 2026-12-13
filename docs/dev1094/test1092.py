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

 for w,h in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':w,'height':h})
  p.evaluate("s.garden245={steps:3,blooms:1};s.bouquet246=[false,false,false];hmRoomMenu301()")
  p.get_by_text('ミティのおせわ',exact=True).click()
  assert p.locator('[data-garden1092]').count()==1
  p.locator('[data-garden1092] button').click()
  assert p.locator('.garden245.screen734').count()==1
  p.evaluate('window.oldSave1091=save;save=()=>false')
  p.locator('button[onclick="flowerAction245()"]').click()
  assert p.evaluate('s.garden245.blooms')==1
  assert 'ほぞん' in p.locator('#gardenReply245').inner_text()
  p.evaluate('save=window.oldSave1091')
  p.locator('button[onclick="flowerAction245()"]').click()
  assert p.evaluate('s.garden245.blooms')==2
  p.get_by_text('はなたばを つくる',exact=True).click()
  assert p.locator('.bouquet246.screen734').count()==1
  p.evaluate('save=()=>false')
  p.locator('button[onclick="gift246(0)"]').click()
  assert p.evaluate('s.garden245.blooms===2&&!s.bouquet246[0]')
  assert 'ほぞん' in p.locator('#giftReply246').inner_text()
  p.evaluate('save=window.oldSave1091')
  p.locator('button[onclick="gift246(0)"]').click()
  assert p.evaluate('s.garden245.blooms===0&&s.bouquet246[0]')
  assert p.get_by_role('button',name='おくったよ',exact=True).is_disabled()
  p.get_by_text('‹ おにわへ',exact=True).click()
  assert p.locator('.garden245.screen734').count()==1
  p.get_by_text('‹ ミティへ',exact=True).click()
  assert '0 ほん' in p.locator('[data-garden1092]').inner_text()
  p.locator('[data-garden1092] button').click()
  p.get_by_text('⌂ トップへ',exact=True).click()
  assert not p.locator('.garden245').count()
  print(w,'garden and bouquet navigation, failure rollback, retry PASS')
 assert not errors,errors
 c.close()
