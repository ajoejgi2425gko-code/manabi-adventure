/* dev711: one academy entrance, grade/subject before settings; retain legacy lesson engines. */
(function(){
const names={math:'さんすう',lang:'こくご',social:'しゃかい',science:'りか',english:'えいご'};
const grade=gradeMenu45;
function bookSection(g,tab){
 if(g==='prep'||!bookPubs103[tab])return null;
 const p=bookPrefs103(),b={g,subject:tab,publisher:p.pubs[tab],year:p.year};book78=b;
 const d=document.createElement('details');d.className='book711';d.innerHTML='<summary>きょうかしょの たんげん</summary><div class="bookFields711"><label>きょうかしょの 会社<select aria-label="出版社"></select></label><label>つかう 年<select aria-label="使用年度"></select></label></div><div class="bookRows711"></div>';
 const [pub,year]=d.querySelectorAll('select');for(const n of bookPubs103[tab])pub.add(new Option(n,n));for(let n=2024;n<=2030;n++)year.add(new Option(n,n));pub.value=b.publisher;year.value=b.year;
 const rows=d.querySelector('.bookRows711');
 function button(parent,title,action){const e=document.createElement('button');e.className='tile';e.textContent=title;e.onclick=action;parent.append(e)}
 function render(){rows.replaceChildren();const text=document.createElement('p');const mapped=mapped104(b)||mapped155(b);text.textContent=mapped?'きょうかしょの じゅんばん（参考）。一部の もんだいに 対応。':'会社ごとの じゅんばんは 未確認。学年共通の もんだいだよ。';rows.append(text);
 const add=(title,ks,games=[])=>{const sec=document.createElement('section');sec.className='bookUnit711';const h=document.createElement('h4');h.textContent=title;sec.append(h);for(const k of ks)if(units[k])button(sec,units[k][1],()=>start(k));for(const [,n,fn] of games)button(sec,n,()=>schoolLaunch60(g,fn));if(!ks.length&&!games.length)sec.append('まだ じゅんびちゅう');rows.append(sec)};
 if(mapped155(b)){for(const [n,k] of tokyoPlan)add(n,[k],unitLinks155(k))}
 else if(mapped104(b)){for(const [i,[n,ks]] of tokyo2_104.entries()){const fn={7:'gemStart106',13:'longStart107',14:'storyStart108',16:'boxStart105'}[i];add((i+1)+'. '+n,ks,fn?bookGames104(g,tab).filter(x=>x[2]===fn):[])}const a=document.createElement('a');a.href='https://ten.tokyo-shoseki.co.jp/text/shou/sansu/data/sansu_keikaku_ryakuan_2_20240131.pdf';a.target='_blank';a.rel='noopener noreferrer';a.textContent='出典：東京書籍 年間指導計画（2024年2月版）';rows.append(a)}
 else{const grid=document.createElement('div');grid.className='grid';for(const [n,k] of bookRows78(g,tab,b.publisher,b.year))if(units[k])button(grid,n,()=>start(k));rows.append(grid)}
 }
 const owner=s,notice=document.createElement('p');
 notice.setAttribute('role','status');notice.hidden=true;rows.before(notice);
 function change(){
  if(owner!==s||!d.isConnected)return;
  const had=Object.hasOwn(s,'bookPrefs103'),old=s.bookPrefs103,prefs=bookPrefs103();
  const next={...prefs,g,subject:tab,year:Number(year.value),pubs:{...prefs.pubs,[tab]:pub.value}};
  s.bookPrefs103=next;
  let ok=false;
  try{ok=save()!==false}catch{}
  if(!ok){
   if(had)owner.bookPrefs103=old;else delete owner.bookPrefs103;
   pub.value=b.publisher;year.value=b.year;
   notice.textContent='保存できなかったよ。もう一度 えらんでね。';notice.hidden=false;
   return;
  }
  notice.hidden=true;b.publisher=next.pubs[tab];b.year=next.year;render();
 }
 pub.onchange=year.onchange=change;render();return d;
}
const actKey=b=>{const a=b.getAttribute('onclick')||'';return a.match(/schoolLaunch60\('[^']+','([^']+)'\)/)?.[1]||a.match(/^([a-zA-Z0-9_]+)\(\)$/)?.[1]||a};
gradeMenu45=function(g=s.grade,tab='math'){
 g=String(g);if(!Object.hasOwn(grades45,g))g='1';if(!names[tab])tab='math';grade(g,tab);const p=app.querySelector('.academy291');if(!p)return;p.classList.add('academy711');p.querySelector('.academyNav291')?.remove();p.querySelectorAll('button[onclick="bookMenu78()"]').forEach(b=>b.remove());const hero=p.querySelector('.academyHero291');hero.querySelector('h2').textContent='まほう学校';hero.querySelector('small').textContent='七色の王国・まほうの教室';hero.querySelector('p').textContent='もんだいを といて、まほうの ちからを そだてよう！';hero.querySelector('img').src='assets/ch-ribbon-magic.webp';
 const grids=[...p.querySelectorAll(':scope > .grid')],ggrid=grids[0],unitsGrid=grids[1];if(ggrid){ggrid.classList.add('grades711');const h=document.createElement('h3');h.textContent='1. がくねんを えらぶ';ggrid.before(h)}
 const tabs=p.querySelector('.gradeTabs100');if(tabs){const h=document.createElement('h3');h.textContent='2. きょうかを えらぶ';const old=tabs.previousElementSibling;if(old?.tagName==='H3')old.replaceWith(h);else tabs.before(h)}
 const mix=p.querySelector('.free691');if(mix&&!mix.hidden)mix.querySelector('p').textContent='いろいろな もんだいで まほうを れんしゅう。ふくしゅうも できるよ。';
 if(!p.querySelector('.difficulty691')){const count=p.querySelector('.count620');if(count&&!['math','lang'].includes(tab))count.hidden=true;const note=document.createElement('p');note.className='levelNote711';note.textContent=['math','lang'].includes(tab)?'この きょうかは いまの がくねんの むずかしさで あそべるよ。':'この きょうかは たいけんゲームから えらぼう。';(count&&!count.hidden?count:tabs)?.after(note)}
 // Collect every unique existing activity; use one entry for duplicate aliases, not two grade menus.
 const seen=new Set();const sections=[...p.querySelectorAll('.subjectGames142,.studyActivities630')];for(const sec of sections){for(const b of sec.querySelectorAll('button')){const k=actKey(b);if(seen.has(k)||['libraryMenu55','writingMenu59'].includes(k)&&g!=='prep'&&tab==='lang')b.remove();else seen.add(k)}if(!sec.querySelector('button'))sec.remove()}
 if(tab==='lang'&&g!=='prep'){
 const kan=document.createElement('section');kan.className='kanji711';kan.innerHTML='<h3><ruby>漢字<rt>かんじ</rt></ruby>の まほう</h3><p>よむ・かく・かきじゅんを ここで えらぼう。</p><div class="grid"></div>';const kg=kan.querySelector('.grid');
 for(const [fn,label] of [['libraryStart55','📖 かんじを よむ'],['writingOpen59','✏️ かんじを かく'],['strokeOpen113','👀 かきじゅん（1年）']]){const btn=[...p.querySelectorAll('button')].find(b=>actKey(b)===fn);if(btn){btn.textContent=label;kg.append(btn)}}
 if(!kg.querySelector('button[onclick*="libraryStart55"]')){const b=document.createElement('button');b.textContent='📖 かんじを よむ';b.onclick=()=>libraryStart55(g);kg.append(b)}if(!kg.querySelector('button[onclick*="writingOpen59"]')){const b=document.createElement('button');b.textContent='✏️ かんじを かく';b.onclick=()=>writingOpen59(g,0);kg.append(b)}
 if(g!=='1'){const note=document.createElement('small');note.textContent='かきじゅん・一画ずつの判定は 1年の漢字に対応。';kan.append(note)}
 if(unitsGrid)for(const btn of [...unitsGrid.querySelectorAll('button')])if(/start\('(kanji|read43|readings194|kanji47_[^']+|reverse48_[^']+)'\)/.test(btn.getAttribute('onclick')||''))kg.append(btn);
 const anchor=unitsGrid||p.querySelector('.subjectGames142,.studyActivities630');if(anchor)anchor.before(kan);else p.append(kan);
 for(const sec of sections)if(sec.isConnected&&!sec.querySelector('button'))sec.remove();
 }
 if(unitsGrid){const h=document.createElement('h3');h.textContent='すきな もんだい';unitsGrid.before(h)}
 const old=[...p.querySelectorAll(':scope > p')].find(e=>e.textContent.includes('学年別'));if(old)old.remove();const book=bookSection(g,tab);if(book){const anchor=p.querySelector('.subjectGames142,.studyActivities630')||p.querySelector('button[onclick="home()"]');if(anchor)anchor.before(book);else p.append(book)}
 const back=[...p.querySelectorAll(':scope > button')];for(const b of back)p.append(b);
};
bookMenu78=function(){const p=bookPrefs103();gradeMenu45(p.g,p.subject);const d=app.querySelector('.book711');if(d)d.open=true};
bookRender78=function(){const b=book78||bookPrefs103();gradeMenu45(b.g,b.subject);const d=app.querySelector('.book711');if(d)d.open=true};
// Reuse the existing spell portrait and effects in the ordinary learning scene; no scoring changes.
const renderQ711=renderQ;renderQ=function(){renderQ711();const p=app.querySelector('.study687'),z=session;if(!p||!z)return;const bar=p.querySelector('.studyProgress687');if(!bar)return;const stage=document.createElement('div');stage.className='lessonMagic711';stage.innerHTML='<img class="lessonRibbon711" src="assets/ch-ribbon-magic.webp" alt="リボン"><img class="lessonLight711" src="assets/fx-heart.webp" alt=""><span role="status">まほうの れんしゅう</span>';bar.after(stage);};
const answer711=answer;answer=function(i){const z=session,was=z?.locked;answer711(i);const stage=app.querySelector('.lessonMagic711');if(!stage||!z||session!==z||was)return;if(z.locked){stage.classList.add('spell711');stage.querySelector('span').textContent='まほうの ひかりが ふえたよ！'}else stage.querySelector('span').textContent='もういちど いっしょに！';};
// Keep old item identity, price and ownership. The original rose asset depicted a pet cushion.
HMCatalog349.items.bedrose.image='assets/bed711-pink.webp';
const shop=roomStyle349;roomStyle349=function(id='rose'){shop(id);const item=HMCatalog349.items[id],p=app.querySelector('.style349');if(!p||!item)return;const stage=p.querySelector('.preview544');if(stage&&['bed','petbed'].includes(item.slot)){stage.classList.add('bedPreview711',item.slot==='petbed'?'pet711':'human711');const img=stage.querySelector('img');if(img)img.alt=item.name}for(const b of p.querySelectorAll('.tabs350 button'))if(b.getAttribute('onclick')?.includes("'bedrose'"))b.textContent='リボンの ベッド';p.classList.add('shop711');};
})();
