/* dev887: existing art in actual gift receipts. No economy, save or unlock changes. */
(()=>{'use strict';
 const gifts={"aqua":{"path":"assets/sprite880/gift.webp","limit":520},"flare":{"path":"assets/sprite883/gift.webp","limit":360},"flora":{"path":"assets/sprite884/gift.webp","limit":520},"luna":{"path":"assets/sprite885/gift.webp","limit":520},"stella":{"path":"assets/sprite886/gift.webp","limit":520}};
 const old=hmKingdomAction;
 function show(panel,im,base,candidate,limit){
  let failed=false,ready=false,observer;
  const owner=s,live=()=>panel.isConnected&&im.isConnected&&s===owner&&app.firstElementChild===panel;
  const height=()=>{const r=im.getBoundingClientRect();return Math.min(r.height,r.width*1600/1088)};
  const fallback=()=>{if(im.getAttribute('src')===candidate)im.src=base;delete im.dataset.giftPose887};
  const update=()=>{if(!live()){observer?.disconnect();cleanup.disconnect();return}if(failed||!ready||height()<=0||height()>limit){fallback();return}
   if(im.getAttribute('src')!==base&&im.getAttribute('src')!==candidate)return;
   if(im.getAttribute('src')!==candidate)im.src=candidate;im.dataset.giftPose887='yes';
  };
  im.addEventListener('error',()=>{if(im.getAttribute('src')===candidate){failed=true;fallback();}});
  observer=new ResizeObserver(update);observer.observe(im);
  const cleanup=new MutationObserver(()=>{if(!live()){observer.disconnect();cleanup.disconnect()}});
  cleanup.observe(app,{childList:true});
  const pre=new Image();pre.onload=()=>{ready=pre.naturalWidth===1088&&pre.naturalHeight===1600;update()};pre.onerror=()=>{failed=true;update()};pre.src=candidate;
 }
 hmKingdomAction=function(action,f,...args){
  const entry=app.querySelector('[data-gift-recipient757]'),owner=s,def=Object.hasOwn(gifts,f)&&entry?.dataset.giftRecipient757===f?gifts[f]:null,oldPanel=app.firstElementChild;
  const eligible=action==='gift'&&entry&&def&&friendLook552(f)==='ch-'+f+'-casual.webp'&&Object.keys(friendJewels553(f)).length===0;
  const look=action==='gift'&&entry&&def?'assets/'+friendLook552(f):null;
  const result=old.call(this,action,f,...args);
  if(result!==true||!look||s!==owner||oldPanel===app.firstElementChild)return result;
  const panel=app.firstElementChild,im=panel?.querySelector('.giftBody782 .hmScene > img');
  if(!im)return result;
  // The receipt must not switch a selected alternate outfit back to casual.
  if(!eligible){if(look!=='assets/ch-'+f+'-casual.webp')im.src=look;return result}
  const base=im.getAttribute('src');
  if(base)show(panel,im,base,def.path,def.limit);
  return result;
 };
})();
