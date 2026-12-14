// Gentle, non-scoring character feedback during learning.
function reactionText27(mode){return ({ready:'いっしょに かんがえよう！',hint:'ゆっくりで だいじょうぶ。',retry:'もういちど やってみよう。',success:'やったね！ できたね！',practice:'れんしゅう できたね！'})[mode]||''}
function reactionArt27(mode){let art=outfitArt();if(mode==='success'||mode==='practice')art=art.replace('<circle cx="105" cy="70" r="3"/><circle cx="135" cy="70" r="3"/>','<path d="M99 72Q105 63 111 72M129 72Q135 63 141 72" fill="none"/>');if(mode==='hint'||mode==='retry')art=art.replace('M114 82Q120 89 126 82','M115 84Q120 86 125 84');return art}
function paintReaction27(mode){let el=$('reaction27');if(!el)return;el.dataset.mood=mode;el.querySelector('.reactionArt27').innerHTML=reactionArt27(mode);el.querySelector('.reactionText27').textContent=reactionText27(mode)}
const render27=renderQ;renderQ=function(){render27();let feedback=$('feedback');if(!feedback)return;let el=document.createElement('div');el.id='reaction27';el.className='reaction27';el.innerHTML='<div class="reactionArt27" aria-hidden="true"></div><div><p class="reactionText27"></p><button class="secondary" type="button" onclick="speak(document.querySelector(\'.reactionText27\').textContent,\'ルル\')">🔊 ルルの こえ</button></div>';feedback.before(el);paintReaction27('ready')};
const hint27=hint;hint=function(){let z=session;hint27();if(z&&!z.locked)paintReaction27('hint')};
const answer27=answer;answer=function(i){let z=session,locked=z?.locked;answer27(i);if(!z||locked||session!==z)return;paintReaction27(z.locked?(z.q.game||z.q.gamePractice||z.k==='trace'?'practice':'success'):'retry')};

