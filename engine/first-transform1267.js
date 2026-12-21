/* dev1267: first-transformation event prototype. No automatic story/save/costume mutation. */
(()=>{'use strict';
 const scene=Object.freeze([
  {speaker:'ミティ',line:'リボン！ これを受け取って！ あなたの心に応える、ピンクの魔法石だよ！',beat:'item'},
  {speaker:'リボン',line:'わたしに……？',beat:'reaction'},
  {speaker:'ミティ',line:'その石を胸に当てて、「ハート・プリズムチェンジ！」って言うの！',beat:'instruction'},
  {speaker:'リボン',line:'わたしにできるかな……。',beat:'doubt'},
  {speaker:'ミティ',line:'大丈夫！ みんなを守りたいっていう、リボンの気持ちが力になるんだよ！',beat:'support'},
  {speaker:'リボン',line:'みんなを守りたい……！ ハート・プリズムチェンジ！',beat:'transform-trigger'},
  {speaker:'演出',line:'ここで正式採用済みのリボン変身CGを再生する（素材照合・接続待ち）。',beat:'cg-placeholder'},
  {speaker:'リボン',line:'わあ……！ これが、わたしの魔法……！',beat:'arrival'},
  {speaker:'ミティ',line:'やったね、リボン！ さあ、決めポーズだよ！',beat:'pose'},
  {speaker:'リボン',line:'みんなの心を結ぶ、愛と勇気の魔法！ 魔法少女リボン！',beat:'declaration'}
 ]);
 const plans=Object.freeze({
  ribbon:{color:'ピンク',core:'愛・心',trigger:'ミティから変身アイテムを受け取る',state:'初変身案・既存章への接続未実施'},
  aqua:{color:'水色（仮）',core:'水（仮）',trigger:'仲間を守る選択をきっかけに覚醒',state:'既存章・属性照合待ち'},
  flare:{color:'赤系（仮）',core:'炎（仮）',trigger:'自らの意志で力を引き出す',state:'既存章・属性照合待ち'},
  flora:{color:'緑系（仮）',core:'花（仮）',trigger:'守りたいものへの思いが力になる',state:'既存章・属性照合待ち'}
 });
 function preview(){
  let d=document.getElementById('hm-first-transform1267');if(d){if(d.showModal&&!d.open)d.showModal();return;}
  d=document.createElement('dialog');d.id='hm-first-transform1267';d.setAttribute('aria-label','初変身イベント試作');
  d.style.cssText='border:2px solid #d7a2c6;border-radius:18px;max-width:min(92vw,460px);padding:20px;background:#fff7fc;color:#513454;box-shadow:0 12px 36px #33224455';
  const heading=document.createElement('h2');heading.textContent='リボン・初変身イベント試作';d.append(heading);
  const caution=document.createElement('p');caution.textContent='開発確認用。正式CG・本編・衣装・セーブには未接続です。';d.append(caution);
  const count=document.createElement('small');d.append(count);
  const who=document.createElement('h3');d.append(who);
  const line=document.createElement('p');line.style.cssText='min-height:5em;line-height:1.8;font-size:1.1rem';line.setAttribute('aria-live','polite');d.append(line);
  const next=document.createElement('button');next.type='button';next.textContent='次へ';next.style.cssText='padding:10px 18px;margin:5px';d.append(next);
  const close=document.createElement('button');close.type='button';close.textContent='閉じる';close.style.cssText='padding:10px 18px;margin:5px';d.append(close);
  let index=0;function render(){const s=scene[index];count.textContent=`${index+1} / ${scene.length}`;who.textContent=s.speaker;line.textContent=s.line;next.textContent=index===scene.length-1?'最初から':'次へ';}
  next.addEventListener('click',()=>{index=(index+1)%scene.length;render()});close.addEventListener('click',()=>d.close());
  document.body.append(d);render();if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','');
 }
 window.HMFirstTransform1267=Object.freeze({scene,plans,preview});
})();
