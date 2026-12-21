/* dev1265: Normalize user-facing treasure terminology without changing saved data or internal identifiers. */
(function(){
 'use strict';
 const replacements=[[/ほうもつ/g,'たからもの'],[/宝物をえらんでね/g,'たからものをえらんでね'],[/宝物を選んでね/g,'たからものをえらんでね']];
 function normalize(s){let out=s;for(const [a,b] of replacements)out=out.replace(a,b);return out;}
 function fix(root){
  if(!root||root.nodeType!==1)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){return n.parentElement&& !/^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION)$/i.test(n.parentElement.tagName)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  for(const n of nodes){const v=normalize(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}
 }
 if(typeof document==='undefined')return;
 let scheduled=false;
 function schedule(){if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;fix(document.body);});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{fix(document.body);new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true});},{once:true});
 else {fix(document.body);new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true});}
 window.HMText1265=Object.freeze({normalize});
})();
