/* dev1068: retain Mity context when leaving practice; prioritize its result actions. */
(()=>{
 const begin=mityStart333;
 mityStart333=function(k){const ret=begin.apply(this,arguments);if(session&&session.mity333&&session.mity333.owner===s)session.mity333.subject=k;return ret};
 const leave=leaveStudy630;
 leaveStudy630=function(toHome=false){if(!toHome&&session&&session.mity333&&session.mity333.owner===s){stopStoryVoice611();finishPartial();return hmMityPractice330()}return leave.apply(this,arguments)};
 const previous=next;
 next=function(){const z=session,ctx=z&&z.mity333;const ret=previous.apply(this,arguments);if(ctx&&ctx.owner===s&&!session){const card=app.querySelector('.sceneResultControls714 .journey330');if(card&&card.querySelector('button[onclick="hmMityLife()"]')){const b=document.createElement('button');b.type='button';b.textContent='ミティと もういちど';b.onclick=()=>hmMityPractice330();card.append(b);if(['add','sub','hira','word','kanji'].includes(ctx.subject)){const retry=document.createElement('button');retry.type='button';retry.textContent='おなじ べんきょうを もういちど';retry.onclick=()=>mityStart333(ctx.subject);card.append(retry)}card.parentNode.prepend(card)}}return ret};
})();
