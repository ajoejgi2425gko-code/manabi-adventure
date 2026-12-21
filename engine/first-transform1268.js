/* dev1268: reversible first-transformation dramaturgy prototype; isolated from production save/story. */
(()=>{'use strict';
const beats=Object.freeze([
 {id:'danger',speaker:'リボン',line:'このままじゃ、みんなが危ない……！',phase:'civilian'},
 {id:'mity-arrives',speaker:'ミティ',line:'リボン！ これを受け取って！',phase:'civilian'},
 {id:'gift',speaker:'演出',line:'ミティの手の中で、ピンク色の魔法石がやさしく輝く。',phase:'civilian',cue:'item'},
 {id:'why-me',speaker:'リボン',line:'わたしに……？ でも、わたし、魔法なんて使えないよ。',phase:'civilian'},
 {id:'heart',speaker:'ミティ',line:'魔法は、強い人だけのものじゃないよ。誰かを大切に思う心が、石に届くんだ。',phase:'civilian'},
 {id:'hesitate',speaker:'リボン',line:'もし、失敗したら……？',phase:'civilian'},
 {id:'support',speaker:'ミティ',line:'ひとりじゃないよ。わたしもいる。リボンはどうしたい？',phase:'civilian'},
 {id:'choice',speaker:'選択',line:'リボンの気持ちを選んでください。',phase:'civilian',choices:[{id:'protect',label:'みんなを守りたい',reply:'怖いけど……みんなを守りたい！'},{id:'together',label:'ミティと一緒なら',reply:'ミティと一緒なら、わたしも前に進める！'}]},
 {id:'instruction',speaker:'ミティ',line:'その石を胸に当てて、「ハート・プリズムチェンジ！」って言うの！',phase:'civilian'},
 {id:'call',speaker:'リボン',line:'ハート・プリズムチェンジ！',phase:'transform',cue:'transform'},
 {id:'cg',speaker:'演出',line:'変身CG再生位置（正式素材の特定・本編接続は未完了）。',phase:'transform',cue:'cg-placeholder'},
 {id:'arrival',speaker:'リボン',line:'これが……わたしの魔法……！',phase:'magical'},
 {id:'mity-reaction',speaker:'ミティ',line:'できたね、リボン！',phase:'magical'},
 {id:'declaration',speaker:'リボン',line:'みんなの心を結ぶ、愛と勇気の魔法！ 魔法少女リボン！',phase:'magical'},
 {id:'resolve',speaker:'リボン',line:'今度はわたしが、みんなを守る番だよ！',phase:'magical'}
].map(b=>Object.freeze(b)));
function createSession(){let index=0,choice=null;return Object.freeze({
 get index(){return index},get choice(){return choice},get current(){return beats[index]},get phase(){return beats[index].phase},
 choose(id){const b=beats[index];if(!b.choices||!b.choices.some(c=>c.id===id))return false;choice=id;return true},
 next(){if(beats[index].choices&&!choice)return false;if(index<beats.length-1){index++;return true}return false},
 back(){if(index>0){index--;if(beats[index].choices)choice=null;return true}return false},
 reset(){index=0;choice=null},
 get choiceLine(){const c=beats.find(b=>b.id==='choice').choices.find(c=>c.id===choice);return c?c.reply:null},
 get done(){return index===beats.length-1}
 });}
function preview(){let dialog=document.getElementById('hm-transform-preview1268');if(dialog){dialog.showModal?.();return}
 const s=createSession();dialog=document.createElement('dialog');dialog.id='hm-transform-preview1268';dialog.setAttribute('aria-label','リボン初変身イベント改稿試作');dialog.style.cssText='max-width:min(92vw,500px);border:2px solid #d5a5c8;border-radius:16px;padding:20px;background:#fff8fc;color:#54334d';
 const heading=document.createElement('h2');heading.textContent='リボン初変身・改稿試作';dialog.append(heading);
 const note=document.createElement('p');note.textContent='開発用。ゲーム本編・セーブ・衣装・正式CGには影響しません。';dialog.append(note);
 const status=document.createElement('p'),who=document.createElement('h3'),line=document.createElement('p'),choices=document.createElement('div'),nav=document.createElement('div');line.style.cssText='min-height:5em;line-height:1.8';line.setAttribute('aria-live','polite');dialog.append(status,who,line,choices,nav);
 function button(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='padding:10px;margin:4px;border-radius:9px';b.addEventListener('click',fn);return b}
 const back=button('戻る',()=>{s.back();render()}),next=button('次へ',()=>{s.next();render()}),reset=button('最初から',()=>{s.reset();render()}),close=button('閉じる',()=>dialog.close());nav.append(back,next,reset,close);
 function render(){const b=s.current;status.textContent=`${s.index+1}/${beats.length} ・ ${b.phase==='civilian'?'変身前':b.phase==='transform'?'変身中':'変身後'}`;who.textContent=b.speaker;line.textContent=b.line;choices.replaceChildren();if(b.choices){for(const c of b.choices){const item=button(c.label,()=>{s.choose(c.id);render()});item.setAttribute('aria-pressed',String(s.choice===c.id));choices.append(item)}if(s.choiceLine){const p=document.createElement('p');p.textContent=`リボン「${s.choiceLine}」`;choices.append(p)}}back.disabled=s.index===0;next.disabled=s.done||(!!b.choices&&!s.choice);next.textContent=s.done?'終了':'次へ';}
 document.body.append(dialog);render();dialog.showModal?.();}
window.HMFirstTransform1268=Object.freeze({beats,createSession,preview,scope:'development-only',storyIntegration:false,saveMutation:false,cgConnected:false});
})();
