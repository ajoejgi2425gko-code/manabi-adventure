/* Reference-led clock scene. Existing game state and DOM event handlers are retained. */
(()=>{
 const make=(tag,cls,text)=>Object.assign(document.createElement(tag),{className:cls,textContent:text||''});
 const render=clockRender96;
 clockRender96=function(...args){
  render(...args);
  const p=app.querySelector('.clock761'),body=p?.querySelector('.clockBody761'),view=p?.querySelector('.clockView761'),side=p?.querySelector('.clockSide761');
  const buddy=side?.querySelector('.clockFriends762'),teacher=side?.querySelector('.clockTeacher762'),question=side?.querySelector('.clockQuestion761'),dial=view?.querySelector('.clock96'),controls=side?.querySelector('.clockControls96'),action=side?.querySelector('button[onclick="clockCheck96()"],button[onclick="clockNext96()"]'),mode=view?.querySelector('.clockHands762');
  if(!body||!buddy||!teacher||!question||!dial||!controls||!action)return;
  const cast=make('div','clockCast765'),frame=make('div','clockFrame765'),footer=make('div','clockFooter765'),title=make('h3','clockControlTitle765','とけいを うごかす'),badge=make('span','clockGem765','♥');badge.setAttribute('aria-hidden','true');
  cast.append(buddy);frame.append(dial,badge);view.prepend(question,frame);side.prepend(title);if(mode)title.after(mode);
  const feedback=side.querySelector('p[aria-live]');if(feedback)side.append(feedback);
  footer.append(teacher,action);const back=side.querySelector('button[onclick="subjectOpen71(0)"]');if(back){back.textContent='べんきょうへ もどる';footer.append(back)}
  body.prepend(cast);p.append(footer);p.classList.add('clock765');
  const short=dial.querySelector('path[stroke="#7955a8"]');if(short)short.setAttribute('stroke','#a64a9a');const edge=dial.querySelector('circle');if(edge){edge.setAttribute('stroke','#c59a48');edge.setAttribute('stroke-width','5')}
 };
})();
