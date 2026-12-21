/* dev1269: character-specific awakening candidates; isolated review interface. */
(()=>{'use strict';
const scenarios={
 aqua:{name:'アクア',status:'仮案・正式設定未照合',theme:'水／自分の力への信頼',beats:[
 ['アクア','わたしが動いたら、もっと悪くなるかもしれない……。'],
 ['リボン','アクアの気持ち、ちゃんと伝わってるよ。'],
 ['演出','水面に小さな光が集まる。'],
 ['アクア','怖い。でも、あの子を一人にはできない。'],
 ['ミティ','その気持ちに、魔法石が応えてる！'],
 ['アクア','わたしの力で、守ってみせる！'],
 ['演出','覚醒演出の接続位置。正式CGと変身の掛け声は未確定。'],
 ['リボン','アクア、すごい……！']
 ]},
 flare:{name:'フレア',status:'仮案・正式設定未照合',theme:'炎／強さと信頼',beats:[
 ['フレア','助けなんていらない。わたし一人でできる！'],
 ['演出','力が暴れ、炎が不安定に揺れる。'],
 ['リボン','一人で頑張らなくてもいいんだよ！'],
 ['フレア','……わたし、誰かを巻き込みたくなかった。'],
 ['ミティ','守りたい気持ちは、みんな同じだよ。'],
 ['フレア','だったら一緒に戦う。わたしの炎は、守るために使う！'],
 ['演出','覚醒演出の接続位置。正式CGと変身の掛け声は未確定。'],
 ['フレア','……勘違いしないで。まだ負けたわけじゃないから！']
 ]},
 flora:{name:'フローラ',status:'仮案・正式設定未照合',theme:'花／命を育む優しさ',beats:[
 ['フローラ','花たちが、助けを呼んでいる気がするの。'],
 ['演出','しおれた花のそばで、小さな芽が震える。'],
 ['リボン','フローラ、何かできそう？'],
 ['フローラ','わからない。でも、この子たちの声を聞いていたい。'],
 ['ミティ','魔法石が、フローラの優しさに応えてる……！'],
 ['フローラ','もう一度、みんなが笑える庭にしたい。'],
 ['演出','覚醒演出の接続位置。正式CGと変身の掛け声は未確定。'],
 ['フローラ','小さな命も、大切な仲間だもの。']
 ]}
};
for(const s of Object.values(scenarios)){s.beats=Object.freeze(s.beats.map((a,i)=>Object.freeze({id:i+1,speaker:a[0],line:a[1]})));Object.freeze(s)}
function createSession(key){if(!Object.prototype.hasOwnProperty.call(scenarios,key))throw Error('Unknown awakening character');let index=0;const s=scenarios[key];return Object.freeze({get character(){return key},get current(){return s.beats[index]},get index(){return index},get done(){return index===s.beats.length-1},next(){if(index>=s.beats.length-1)return false;index++;return true},back(){if(index===0)return false;index--;return true},reset(){index=0}})}
function preview(key){const s=createSession(key);const d=document.createElement('dialog');d.setAttribute('aria-label',scenarios[key].name+'覚醒イベント試作');d.style.cssText='max-width:min(92vw,520px);border:2px solid #b7a6ce;border-radius:16px;padding:18px;background:#fffafc;color:#483d52';const title=document.createElement('h2'),note=document.createElement('p'),who=document.createElement('h3'),line=document.createElement('p'),counter=document.createElement('p'),controls=document.createElement('div');title.textContent=scenarios[key].name+'・覚醒イベント試作';note.textContent='正式設定未照合の開発案です。本編・セーブ・衣装は変更しません。';line.style.minHeight='5em';line.setAttribute('aria-live','polite');d.append(title,note,counter,who,line,controls);function btn(label,fn){const b=document.createElement('button');b.textContent=label;b.type='button';b.style.cssText='margin:4px;padding:9px;border-radius:8px';b.addEventListener('click',fn);controls.append(b);return b}const back=btn('戻る',()=>{s.back();render()}),next=btn('次へ',()=>{s.next();render()}),reset=btn('最初から',()=>{s.reset();render()});btn('閉じる',()=>d.close());function render(){counter.textContent=(s.index+1)+' / '+scenarios[key].beats.length;who.textContent=s.current.speaker;line.textContent=s.current.line;back.disabled=s.index===0;next.disabled=s.done}d.addEventListener('close',()=>d.remove());document.body.append(d);render();d.showModal?.()}
window.HMAwakening1269=Object.freeze({scenarios,createSession,preview,storyIntegration:false,saveMutation:false,approvedCanon:false});
})();
