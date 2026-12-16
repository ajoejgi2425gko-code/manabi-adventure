// Derive totals and wearing badges from the same catalog used to render the cards.
function collectionRows1243(){
 const owned=new Set(HMDress644.read(s.hmDressOwned644)),special=dressOwned314();
 const current=currentCustomLook1220();
 const basic=names240.map((name,i)=>({name,art:sprites240[i],owned:i<4||special,wearing:!current&&i===outfit240(),price:HMDress314.price,action:'dressPreview346('+i+')'}));
 const extra=HMDress644.items.map(d=>({...d,owned:owned.has(d.id),wearing:current?.kind==='dress'&&current.id===d.id,action:'dressRoom644('+d.id+')'}));
 return {basic,extra};
}
function dressCollection376(){
 const {basic,extra}=collectionRows1243(),all=basic.concat(extra),count=a=>a.filter(d=>d.owned).length;
 const section=(title,list)=>`<h3>${title}　${count(list)} / ${list.length}</h3><div class="previewChoices346">${list.map(d=>`<button onclick="${d.action}"><img src="${d.art}" alt=""><span>${d.name}</span><small>${d.wearing?'きている':d.owned?'もっている':d.price===0?'プレゼント':d.price+' ジュエル'}</small></button>`).join('')}</div>`;
 hmPage('ドレスの コレクション',`<section class="preview346 collection376"><h3>あつめた ふく　${count(all)} / ${all.length} ちゃく</h3><progress aria-label="あつめた ふく" max="${all.length}" value="${count(all)}"></progress><p>いま ${hmWallet295().jewels} ジュエル</p>${section('基本の ふく',basic)}${section('おみせの ふく',extra)}<button class="secondary" onclick="playRoom()">クローゼットへ</button></section>`);
}
const closet376=playRoom;playRoom=function(){closet376();app.querySelector('.wardrobe284')?.insertAdjacentHTML('beforeend','<button class="secondary" onclick="dressCollection376()">ドレスの コレクション</button>')};
const preview376=dressPreview346;dressPreview346=function(i){preview376(i);app.querySelector('.preview346')?.insertAdjacentHTML('beforeend','<button class="secondary" onclick="dressCollection376()">コレクションへ</button>')};
