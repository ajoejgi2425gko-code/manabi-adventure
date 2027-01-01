/* Home interaction: purely presentation, no rewards or save mutations. */
(()=>{
const old=home; const lines={"ribbon":["ありがとう！","いっしょに 作ってみようよ。","いっしょに さがそう！","また いっしょに ぼうけんしようね！"],"mity":["いっしょに あそぶと たのしいね！","いっしょに いてくれて ありがとう！","おかえり！ いっしょに すごそうね。"]};
HMAudio.patterns.homeRibbon=[784,1047,1175];HMAudio.patterns.homeMity=[1047,1319];
home=function(...a){old(...a);const p=app.querySelector('.sceneHome714'),stage=p?.querySelector('.stage231'),portrait=stage?.querySelector('.portrait230'),r=portrait?.querySelector('img');if(!p||!r)return;const owner=s;const selected=!owner.hmCloset866?.active&&HMDress644.items.find(d=>d.id===owner.hmDressActive644&&HMDress644.read(owner.hmDressOwned644).includes(d.id));
if(selected)r.src=selected.art;
const initial=r.getAttribute('src');let timer=0,serial=0;const count={ribbon:0,mity:0};p.classList.add('home744');const bubble=document.createElement('div');bubble.className='homeSpeech744';bubble.setAttribute('role','status');bubble.hidden=true;p.append(bubble);const make=(name,cls,fn)=>{const b=document.createElement('button');b.type='button';b.className=cls;b.setAttribute('aria-label',name);b.onclick=fn;return b};const m=document.createElement('img');m.src='assets/mity-normal.webp';m.alt='';const pet=make('ミティに はなしかける','homeMity744',()=>react('mity'));pet.append(m);p.append(pet);const target=make('リボンちゃんに はなしかける','homeRibbon744',()=>react('ribbon'));portrait.append(target);function reset(){r._homePose1253=null;if(!owner.hmCloset866?.active)r.src=initial;m.src='assets/mity-normal.webp';r.classList.remove('homeBounce744');m.classList.remove('homeBounce744');}
function react(who){if(owner!==s||!p.isConnected)return;clearTimeout(timer);reset();const n=count[who]++,ticket=++serial;const img=who==='ribbon'?r:m;const file=initial.split('/').pop();if(who==='mity')m.src='assets/'+['mity-happy.webp','mity-wink.webp','mity-excited.webp'][n%3];else if(owner.hmCloset866?.active){/* keep the composite */}else if(file==='ch-ribbon-casual.webp'||/^ribbon-casual-/.test(file))r.src='assets/ribbon-casual-'+['joy','shy','wink','smile'][n%4]+'.webp';else if(file==='ch-ribbon-magic.webp'||/^ribbon-magic-/.test(file))r.src='assets/ribbon-magic-'+['joy','shy','wink','smile'][n%4]+'.webp';else window.hmHomePose1253?.(r,initial,n);img.classList.add('homeBounce744');bubble.hidden=false;p.classList.add("reacting744");bubble.textContent=(who==='ribbon'?'リボン：':'ミティ：')+lines[who][n%lines[who].length];HMAudio.play(who==='ribbon'?'homeRibbon':'homeMity');if(typeof hmSpeakLines1015==='function')hmSpeakLines1015([[who==='ribbon'?'リボン':'ミティ',lines[who][n%lines[who].length]]]);timer=setTimeout(()=>{if(ticket===serial&&owner===s&&p.isConnected){reset();bubble.hidden=true;p.classList.remove("reacting744")}},2600);}
};
})();
/* Replace only presentation of existing rose bed; ownership and coordinates remain unchanged. */
(()=>{
HMCatalog349.items.bedrose.image='assets/bed744-rose.webp';
const size=roomSize526;roomSize526=function(id){return id==='bedrose'?[44,38]:size(id)};
const old=roomOpen61;roomOpen61=function(...a){old(...a);const icon=app.querySelector('[data-category720=bed] img');if(icon)icon.src='assets/bed744-rose.webp'};
const shop=hmShop;hmShop=function(...a){shop(...a);const icon=app.querySelector('.shopButtons734 button:nth-child(2) .shopIcon735');if(icon)icon.src='assets/bed744-rose.webp'};
})();
