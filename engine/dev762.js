/* Shared presentation: no save schema or reward changes. */
(()=>{
 const node=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const portrait=(file,name)=>Object.assign(node('img','guidePortrait762'),{src:'assets/'+file,alt:name,draggable:false});
 function guide(name,text,file){const d=node('div','guide762 dialog759');const p=node('div','guideText762');p.append(node('strong','dialogName759',name),node('p','',text));if(file)d.append(portrait(file,name));d.append(p);return d}
 const clock=clockRender96;
 clockRender96=function(...args){clock(...args);const p=app.querySelector('.clock761'),side=p?.querySelector('.clockSide761'),view=p?.querySelector('.clockView761');if(!side||!view)return;
  const buddy=side.querySelector('.activityBuddy691');if(buddy){buddy.insertBefore(portrait('mity-normal.webp','ミティ'),buddy.lastElementChild);buddy.classList.add('clockFriends762')}
  const mode=side.querySelector('.clockTouch699');if(mode){view.append(mode);mode.classList.add('clockHands762')}
  const text=clock96.ok?'ぴったり！ じょうずに あわせられたね。':clock96.hint?'みじかい はりは じ、ながい はりは ふんを あらわすよ。もういちど みてみよう。':'みじかい はりと ながい はりを えらんで、うごかしてみよう。';
  const d=guide('レイディ先生',text,'npc737-teacher-guide.webp');d.classList.add('clockTeacher762');side.append(d);
 };
 function dressDialogue(e,name){if(!e||e.classList.contains('dialog762'))return;e.classList.add('dialog759','dialog762');if(!e.querySelector('.dialogName759'))e.prepend(node('strong','dialogName759',name));}
 const school=gradeMenu45;gradeMenu45=function(...a){school(...a);dressDialogue(app.querySelector('.academyHero291 .welcome735'),'レイディ先生')};
 const shop=hmShop;hmShop=function(...a){shop(...a);dressDialogue(app.querySelector('.shopWelcome735'),'きらら')};
 const friendship=friendshipRender510;friendshipRender510=function(...a){friendship(...a);const e=app.querySelector('.friendReply512');if(e){e.classList.add('dialog759','dialog762');e.querySelector('strong')?.classList.add('dialogName759')}};
})();
