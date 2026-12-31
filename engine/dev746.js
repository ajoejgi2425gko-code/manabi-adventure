/* Separate academy activities into four compact views without changing lesson handlers. */
(()=>{
 const practice=hmPractice295;
 hmPractice295=function(...args){view='quick';landing=true;owner=s;return practice.apply(this,args)};
 function rememberActivity(body){
  const profile=s,back=studyReturn630;
  let origin=null;
  body.addEventListener('click',event=>{
   if(profile!==s||!body.isConnected||!['games','books'].includes(view))return;
   const entry=event.target.closest('button');
   if(!entry||entry.disabled||!body.contains(entry))return;
   const label=entry.textContent.trim();
   const peers=[...body.querySelectorAll('[data-view746="'+view+'"] button')].filter(b=>b.textContent.trim()===label);
   origin={key:view,top:body.scrollTop,label,index:peers.indexOf(entry),count:peers.length};
  },true);
  studyReturn630=()=>{
   if(profile!==s)return gradeMenu45(s.grade);
   const from=origin;origin=null;
   if(from)view=from.key;
   const result=back();
   if(!from||profile!==s)return result;
   const list=app.querySelector('.academyBody746');
   const panel=list?.querySelector('[data-view746="'+from.key+'"]');
   if(panel&&!panel.hidden){
    list.scrollTop=from.top;
    const matches=[...panel.querySelectorAll('button')].filter(b=>b.textContent.trim()===from.label);
    if(matches.length===from.count&&from.index>=0)matches[from.index].focus({preventScroll:true});
   }
   return result;
  };
 }
 const base=gradeMenu45;let view='quick',owner=null,landing=true;
 const button=(text,fn)=>Object.assign(document.createElement('button'),{type:'button',textContent:text,onclick:fn});
 gradeMenu45=function(...args){base(...args);const c=app.querySelector('.academyControls718');if(!c)return;if(owner!==s){owner=s;view='quick';landing=true}
 const nodes=[...c.children];const fixed=document.createElement('div');fixed.className='academyFixed746';const tabs=document.createElement('nav');tabs.className='academyTabs746';tabs.setAttribute('aria-label','れんしゅうの えらびかた');const body=document.createElement('div');body.className='academyBody746';const panels={};for(const key of ['quick','units','games','books']){const p=document.createElement('section');p.dataset.view746=key;panels[key]=p;body.append(p)}
 for(const n of nodes){if(n.matches('.grades711,.gradeTabs100')||n.tagName==='H3'&&/^[12]\./.test(n.textContent)){fixed.append(n);continue}if(n.matches('.count620,.difficulty691,.free691,.levelNote711')){panels.quick.append(n);continue}if(n.matches('.subjectGames142,.studyActivities630')){panels.games.append(n);continue}if(n.matches('.book711')){panels.books.append(n);continue}panels.units.append(n)}
 const quick=panels.quick,start=typeof HMStudy1425!=='undefined'&&HMStudy1425.school(quick,args[0]??s.grade);window.hmStudyGoal1320?.(quick);const go=button('たんげんを えらぶ',()=>select('units'));quick.append(go);const games=button('あそびながら まなぶ',()=>select('games'));if(panels.games.children.length)quick.append(games);
 const labels={quick:'れんしゅう',units:'たんげん',games:'あそび',books:'きょうかしょ'};function select(key){view=key;
 if(key==='books'){const bookPanel=panels.books.querySelector('.book711');if(bookPanel)bookPanel.open=true}
 for(const [k,p] of Object.entries(panels))p.hidden=k!==key;for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.key===key));body.scrollTop=0}
 for(const [k,label] of Object.entries(labels)){const b=button(label,()=>{landing=false;c.removeAttribute('data-start1433');select(k)});b.dataset.key=k;b.disabled=!panels[k].children.length;tabs.append(b)}
 if(!panels[view]?.children.length)view='quick';c.replaceChildren(fixed,tabs,body);c.classList.add('academy746');select(view);rememberActivity(body);
 if(start){
  const back=button('‹ がっこうの いりぐち',()=>{landing=true;c.setAttribute('data-start1433','');c.scrollTop=0;start.firstElementChild.focus()});
  back.className='back1433';
  start.openSubjects=()=>{landing=false;c.removeAttribute('data-start1433');c.scrollTop=0;tabs.querySelector('[data-key="quick"]').click();back.focus()};
  c.prepend(start,back);
  if(landing&&view==='quick')c.setAttribute('data-start1433','');
  else landing=false;
 }
 };
 const book=bookMenu78;bookMenu78=function(...a){view='books';landing=false;owner=s;book(...a)};
 const renderBook=bookRender78;bookRender78=function(...a){view='books';owner=s;landing=false;renderBook(...a)};
 // Keep exploration reachable through the existing gift activity, not a duplicate global directory.
 const club=hmFriendClub;hmFriendClub=function(...a){club(...a);for(const b of app.querySelectorAll('.roster734 > button:not([data-friend734])'))if(/地図|王国の\s*くらし|宝物ノート|クエスト手帳/.test(b.textContent))b.remove()};
 const homeBase=home;home=function(...a){homeBase(...a);for(const b of app.querySelectorAll('.homeExtra728 button'))if(/王国の\s*地図|クエスト手帳|宝物ノート/.test(b.textContent))b.remove()};
})();
