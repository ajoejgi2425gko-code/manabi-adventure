/* Keep recall mode private and preserve the drawing while controls change. */
(()=>{
 const open=writingOpen59;
 writingOpen59=function(g,i=0){
  const r=open.apply(this,arguments),p=app.querySelector('.writing-kanji773'),c=$('writingCanvas59');if(!p||!c)return r;
  const side=p.querySelector('.writingActions773'),toggle=$('writingToggle59'),recall=$('writingRecall192'),guide=$('writingGuide59');if(!side||!toggle||!recall||!guide)return r;
  const quick=document.createElement('div');quick.className='writingQuick862';quick.setAttribute('aria-label','かく れんしゅうの そうさ');
  // Move existing buttons, never recreate them or lose their event bindings.
  for(const id of ['writingToggle59','wholeUndo683','writingClear59','wholeCheck683']){const b=$(id);if(b&&!b.hidden)quick.append(b)}
  side.prepend(quick);
  const text=document.createElement('p');text.className='writingMode862';text.setAttribute('role','status');quick.after(text);
  function sync(){const hidden=guide.style.visibility==='hidden';p.classList.toggle('recall862',hidden);toggle.setAttribute('aria-pressed',String(hidden));recall.setAttribute('aria-pressed',String(hidden));text.textContent=hidden?'おてほんなしで かいてみよう。':g==='1'&&!$('wholeCheck683')?.hidden?'おてほんを なぞって かくにんしよう。':'おてほんと くらべよう（じどうはんてい なし）。';}
  toggle.addEventListener('click',sync);recall.addEventListener('click',sync);sync();
  return r;
 };
})();
