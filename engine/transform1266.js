/* dev1266: noncanonical transformation preview; never mutates story progress or costumes. */
(()=>{'use strict';
 const cast=Object.freeze({
  ribbon:Object.freeze({name:'リボン',color:'ピンク',theme:'愛・心',before:'ピンクの魔法石よ、心に光を！',change:'ハート・プリズムチェンジ！',after:'みんなの心を結ぶ、愛と勇気の魔法！ 魔法少女リボン！'}),
  aqua:Object.freeze({name:'アクア',color:'水色',theme:'水',change:'アクア・プリズムチェンジ！',status:'属性・正式台詞は要照合'}),
  flare:Object.freeze({name:'フレア',color:'赤系',theme:'炎',change:'フレイム・プリズムチェンジ！',status:'属性・正式台詞は要照合'}),
  flora:Object.freeze({name:'フローラ',color:'緑系',theme:'花',change:'フラワー・プリズムチェンジ！',status:'属性・正式台詞は要照合'})
 });
 const normalizedSpeech=t=>String(t??'').replace(/[\u00a0\u2000-\u200b\u3000]/g,' ').replace(/\s+/g,' ').trim();
 const stages=Object.freeze(['before','change','after']);
 function preview(){
  if(document.getElementById('hm-transform-preview1266'))return;
  const dialog=document.createElement('dialog');dialog.id='hm-transform-preview1266';
  dialog.setAttribute('aria-label','リボンの変身台詞プレビュー');
  dialog.style.cssText='border:2px solid #e8b7d9;border-radius:18px;max-width:min(90vw,440px);padding:22px;background:#fff7fc;color:#55335b;box-shadow:0 10px 35px #4c2b5b55';
  const title=document.createElement('h2');title.textContent='リボンの変身・台詞プレビュー';dialog.append(title);
  const note=document.createElement('p');note.textContent='演出設計の確認用です。既存CG・本編進行・音声とは未接続です。';dialog.append(note);
  const line=document.createElement('p');line.setAttribute('aria-live','polite');line.style.cssText='font-weight:bold;font-size:1.25rem;min-height:5em;line-height:1.8';dialog.append(line);
  const next=document.createElement('button');next.type='button';next.textContent='次へ';next.style.cssText='margin:6px;padding:10px';dialog.append(next);
  const close=document.createElement('button');close.type='button';close.textContent='閉じる';close.style.cssText='margin:6px;padding:10px';close.addEventListener('click',()=>dialog.close());dialog.append(close);
  let i=0;const render=()=>{line.textContent=cast.ribbon[stages[i]];next.textContent=i===2?'最初から':'次へ'};
  next.addEventListener('click',()=>{i=(i+1)%3;render()});dialog.addEventListener('close',()=>{i=0});
  document.body.append(dialog);render();if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
 }
 window.HMTransform1266=Object.freeze({cast,stages,normalizedSpeech,preview});
})();
