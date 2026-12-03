from pathlib import Path
from playwright.sync_api import sync_playwright
import re
import json
root=Path(__file__).resolve().parents[1]
base='https://hm754.test/'
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
def load(page,store):
 page.set_content('<base href="'+base+'"><script>window.store754='+json.dumps(store)+';Object.defineProperty(window,"localStorage",{value:{getItem:k=>store754[k]??null,setItem:(k,v)=>store754[k]=String(v),removeItem:k=>delete store754[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'+html,wait_until='domcontentloaded')
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':844,'height':390},service_workers='block');errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 load(p,{});p.evaluate("""()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.keepsakes=['aqua'];n.displayKeepsakes=['aqua'];hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.hmEconomy={...hmWallet295(),jewels:1000};let c=HMCatalog349.read(s.hmCatalog349);c.owned=[...new Set([...c.owned,'rose','sky','wallpattern1','floorpattern1','wallpattern2','wallpattern3','wallpattern4','wallpattern5','wallpattern6'])];s.hmCatalog349=c;save();roomStyle349('moon')}""")
 p.locator('button[onclick="buy349(\'moon\')"]').click();assert p.evaluate("roomAdapter753().read().finish.wall==='moon' && HMCatalog349.read(s.hmCatalog349).owned.includes('moon') && hmWallet295().jewels===940")
 p.evaluate('roomEdit348()');p.locator('#roomUndo499').click();assert p.evaluate("!roomAdapter753().read().finish.wall && HMCatalog349.read(s.hmCatalog349).owned.includes('moon') && hmWallet295().jewels===940")
 p.evaluate("roomStyle349('rose')");p.locator('button[onclick=\"equip349(\'rose\')\"]').click();assert p.evaluate("roomAdapter753().read().finish.wall==='rose'")
 p.evaluate("roomStyle349('rose')");p.locator('button[onclick=\"roomOriginal548(\'wall\')\"]').click();assert p.evaluate("!roomAdapter753().read().finish.wall")
 p.evaluate('roomEdit348()');p.locator('#roomUndo499').click();assert p.evaluate("roomAdapter753().read().finish.wall==='rose'")
 p.evaluate("friendRoom551('aqua')");p.locator('.roomShop555').click();p.evaluate("roomStyle349('moon')");assert p.locator('.finishPreview547[data-room753=aqua]').count()==1
 p.locator('button[onclick=\"equip349(\'moon\')\"]').click();assert p.evaluate("roomAdapter753('aqua').read().finish.wall==='moon' && roomAdapter753().read().finish.wall==='rose'")
 p.evaluate("""()=>{let i=0;for(const f of ['ribbon','aqua','flare','flora','luna','stella']){const a=roomAdapter753(f);HMRoom753.finish(a,'wall','wallpattern'+(++i));HMRoom753.finish(a,'floor',i%2?'sky':'floorpattern1');HMRoom753.change(a,v=>({...v,positions:[{id:'rug565',x:12+i*9,y:78,scale:1}]}))}s.roomMity735=true;save();hmGuestVisit('aqua');hmPersonalRoom()}""")
 read="Object.fromEntries(['ribbon','aqua','flare','flora','luna','stella'].map(f=>[f,roomAdapter753(f).read()]))"
 expected=p.evaluate(read);assert len({v['finish']['wall'] for v in expected.values()})==6;assert len({v['positions'][0]['x'] for v in expected.values()})==6
 assert p.locator('.mityGuest734').count()==1 and p.locator('.friendGuest736').count()==1
 saved=p.evaluate('store754');p.close();p=b.new_page(viewport={'width':844,'height':390},service_workers='block');p.on('pageerror',lambda e:errs.append(str(e)));load(p,saved);assert p.evaluate(read)==expected;p.evaluate('hmPersonalRoom()');assert p.locator('.mityGuest734').count()==1 and p.locator('.friendGuest736').count()==1
 p.evaluate("addProfile('別プロフィール');switchProfile(family.profiles.at(-1).id)");assert p.evaluate("!roomAdapter753().read().finish.wall && !HMCatalog349.read(s.hmCatalog349).owned.includes('moon')")
 p.evaluate("switchProfile('first')");assert p.evaluate(read)==expected;assert p.evaluate('hmWallet295().jewels')==940
 p.evaluate("friendRoom551('aqua')");p.evaluate('roomEdit348()')
 p.evaluate("let n=hmState();n.life.stars=123;hmSave(n);s.hmEconomy={...hmWallet295(),jewels:1000};save();hmKingdomAction('buy','lamp')");assert p.evaluate("hmState().life.stars===123 && hmState().kingdom.owned.includes('lamp') && hmWallet295().jewels===1000-HMEconomy.prices.lamp");
 assert not errs,errs;print('PASS serialized mock localStorage fresh document / six distinct rooms / profile separation / purchase undo preserves ownership & jewels / friend shop / guests / legacy purchase uses jewels, old stars retained / JS errors 0');b.close()

