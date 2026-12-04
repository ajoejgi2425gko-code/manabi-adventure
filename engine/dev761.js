/* dev761: one wardrobe preview; existing state, reward rules and clock scoring preserved. */
(()=>{
 const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e};
 let tab='dress',owner=null;
 const focus=jewelFocus517;
 jewelFocus517=function(stage,k,persist=true){
   focus(stage,k,persist);
   const select=stage.closest('.wardrobe284')?.querySelector('.jewelHelp506 select');
   if(select&&[...select.options].some(o=>o.value===k))select.value=k;
 };
 const old=playRoom;
 playRoom=function(...a){
   if(owner!==s){owner=s;tab='dress'}
   old(...a);
   const p=app.querySelector('.wardrobe284'),c=p?.querySelector('.sceneControls715'),stage=p?.querySelector('.dressStage284');
   if(!c||!stage)return;
   p.classList.add('closet761');
   c.querySelectorAll('.accessoryPreview687').forEach(e=>e.remove());
   const accessory=c.querySelector('.accessory312'),help=c.querySelector('.jewelHelp506'),looks=c.querySelector('.looks355');
   if(!accessory)return;
   const custom=!!(HMDress644.items.find(d=>d.id===s.hmDressActive644&&HMDress644.read(s.hmDressOwned644).includes(d.id))?.art||HMRoom638.art(s.hmRoomCoord638));
   if(custom){
     accessory.querySelectorAll('button[onclick^="hmAccessoryChoose312"]').forEach(b=>b.disabled=true);
     if(help)help.hidden=true;
   }
   const tabs=make('div','closetTabs761'),panels={};
   tabs.setAttribute('role','group');tabs.setAttribute('aria-label','きせかえの しゅるい');
   for(const [id,label] of [['dress','ドレス'],['accessory','かざり'],['looks','おきにいり']]){
     const b=make('button','',label);b.type='button';b.dataset.tab761=id;
     const panel=make('div','closetPage761');panel.dataset.page761=id;panels[id]=panel;
     b.onclick=()=>{if(!b.isConnected||owner!==s)return;tab=id;activate()};tabs.append(b);
   }
   for(const el of [...c.children]){
     if(el===accessory||el===help)panels.accessory.append(el);
     else if(el===looks||el.matches('button[onclick="hmBall316()"]'))panels.looks.append(el);
     else panels.dress.append(el);
   }
   panels.accessory.prepend(accessory);
   c.append(tabs,...Object.values(panels));
   function activate(){
     for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.tab761===tab));
     for(const [id,panel] of Object.entries(panels))panel.hidden=id!==tab;
     c.scrollTop=0;
   }
   activate();
   // Explicitly label saved accessories; custom outfits do not have calibrated anchors.
   if(custom){const note=make('p','wardrobeNote705','この ふくでは かざりを つけられないよ。いつもの ドレスに きがえると つかえるよ。');accessory.prepend(note)}
   else if(!stage.querySelector('.fit506'))return;
 };
 const choose=hmAccessoryChoose312;
 hmAccessoryChoose312=function(id){
   const p=app.querySelector('.closet761');
   if(p&&p.querySelector('.wardrobeNote705')&&p.querySelector(`button[onclick="hmAccessoryChoose312('${id}')"]`)?.disabled)return;
   if(p)tab='accessory';
   return choose(id);
 };
 const clock=clockRender96;
 clockRender96=function(...a){
   clock(...a);
   const p=app.querySelector('.activity691'),dial=p?.querySelector('.clock96');
   if(!p)return;
   p.classList.add('clock761');
   if(!dial)return; // preserve completion screen
   const nav=p.querySelector('.studyNav630'),h=p.querySelector('h2'),progress=p.querySelector('.studyProgress687'),buddy=p.querySelector('.activityBuddy691'),controls=p.querySelector('.clockControls96');
   if(!nav||!h||!progress||!buddy||!controls)return;
   const top=make('div','clockTop761'),body=make('div','clockBody761'),view=make('div','clockView761'),side=make('div','clockSide761');
   top.append(nav,h,progress);
   view.append(dial);
   const legend=[...p.children].find(e=>e.matches('p')&&e.textContent.includes('短い針')&&e.textContent.includes('長い針')&&!e.hasAttribute('aria-live'));
   if(legend)view.append(legend);
   const feedback=p.querySelector('p[aria-live]');
   if(feedback&&!clock96.ok&&!clock96.hint)feedback.textContent='ボタンを おして はりを うごかそう。';
   const question=[...p.children].find(e=>e.matches('p')&&e.textContent.includes('時計を合わせよう'));
   if(question)question.classList.add('clockQuestion761');
   for(const el of [...p.children])if(el!==buddy)side.append(el);
   side.prepend(buddy);
   body.append(view,side);p.append(top,body);
 };
 // Friendship reply uses the established conversation surface without changing story state.
 const friendship=friendshipRender510;
 friendshipRender510=function(...a){
   friendship(...a);
   const p=app.querySelector('.friendScene716'),reply=p?.querySelector('.friendReply512');
   if(reply)reply.classList.add('dialog761');
 };
})();
