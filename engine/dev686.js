(function(){
  let roomChoiceFilter686='all';
  let accessoryJump686=false;

  function escape686(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  function roomItem686(id){return HMCatalog349.items[id]||null}
  function roomThumb686(item){
    if(!item)return '<span class="roomThumb686">?</span>';
    if(item.image)return `<img class="roomThumb686 roomThumbArt686" src="${item.image}" alt="${escape686(item.name)}">`;
    return `<span class="roomThumb686 roomThumbSwatch686" style="background:${item.color||'#f5dce8'}"></span>`;
  }
  function roomLabel686(item){
    return item?.image?'<span class="roomTag686 pattern">もよう</span>':'<span class="roomTag686 color">カラー</span>';
  }
  function roomApplyChoiceFilter686(){
    const panel=app?.querySelector?.('.style349');
    if(!panel)return;
    panel.querySelectorAll('.roomFilter686 button').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.filter===roomChoiceFilter686));
    panel.querySelectorAll('.choices349 > button').forEach(btn=>{
      const type=btn.dataset.kind||'color';
      btn.hidden = !(roomChoiceFilter686==='all'||roomChoiceFilter686===type);
    });
  }
  window.roomSetFilter686=function(mode){roomChoiceFilter686=mode||'all';roomApplyChoiceFilter686()};

  const roomStyle686Base=roomStyle349;
  roomStyle349=function(id='rose'){
    roomStyle686Base(id);
    const panel=app?.querySelector?.('.style349');
    const item=roomItem686(id);
    if(!panel||!item)return;
    panel.classList.add('roomStyle686');
    const title=panel.querySelector('h3');
    if(title&&!panel.querySelector('.roomLead686')) title.insertAdjacentHTML('afterend',`<p class="roomLead686">${['wall','floor'].includes(item.slot)?'いろだけでなく、もようでも おへやの ふんいきが かわるよ。':'おへやぜんたいの くみあわせを ためしてみよう。'}</p>`);
    const choices=panel.querySelector('.choices349');
    if(!choices)return;
    const slot=item.slot;
    [...choices.children].forEach(btn=>{
      const match=(btn.getAttribute('onclick')||'').match(/roomStyle349\('([^']+)'\)/);
      const bid=match?.[1];
      const target=roomItem686(bid);
      if(!bid||!target)return;
      btn.dataset.kind=target.image?'pattern':'color';
      const swatch=btn.querySelector('span');
      if(swatch) swatch.outerHTML = `<div class="roomChoiceHead686">${roomThumb686(target)}${roomLabel686(target)}</div>`;
      const nameNode=[...btn.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());
      if(nameNode){
        const name=nameNode.textContent.trim();
        nameNode.textContent='';
        btn.insertAdjacentHTML('afterbegin',`<strong class="roomChoiceName686">${escape686(name)}</strong>`);
      }
    });
    if(['wall','floor'].includes(slot) && !panel.querySelector('.roomFilter686')){
      choices.insertAdjacentHTML('beforebegin',`<div class="roomFilter686"><button data-filter="all" onclick="roomSetFilter686('all')" aria-pressed="true">ぜんぶ</button><button data-filter="pattern" onclick="roomSetFilter686('pattern')">もよう</button><button data-filter="color" onclick="roomSetFilter686('color')">カラー</button></div>`);
      roomApplyChoiceFilter686();
    }
    const active=HMCatalog349.read(s.hmCatalog349).active[slot];
    if(active&&['wall','floor'].includes(slot)){
      const currentInfo=panel.querySelector('p');
      if(currentInfo&&/^いまの/.test(currentInfo.textContent)) currentInfo.classList.add('roomCurrent686');
    }
  };

  const accessoryChoose686Base=hmAccessoryChoose312;
  hmAccessoryChoose312=function(id){ accessoryJump686=true; accessoryChoose686Base(id); };
  const playRoom686Base=playRoom;
  playRoom=function(){
    playRoom686Base();
    const panel=app?.querySelector?.('.wardrobe284');
    if(!panel)return;
    const owned=HMRewards310.owned(hmState());
    const selected=hmAccessoryState312();
    const section=panel.querySelector('.accessory312');
    const stage=panel.querySelector('.dressStage284');
    if(section){
      section.classList.add('accessory686');
      if(!section.querySelector('.accessoryLead686')){
        section.insertAdjacentHTML('afterbegin',`<p class="accessoryLead686">えらぶと すぐ上の すがたが かわるよ。</p>`);
      }
      let status=section.querySelector('.accessoryStatus686');
      if(!status){
        status=document.createElement('div');
        status.className='accessoryStatus686';
        section.insertBefore(status, section.querySelector('div'));
      }
      status.innerHTML = selected ? `いまの アクセサリー：<strong>${escape686(HMAccessory312.items[selected].name)}</strong>` : 'いまの アクセサリー：なし';
      section.querySelectorAll('button[aria-pressed]').forEach(btn=>{
        if(btn.getAttribute('aria-pressed')==='true') btn.classList.add('is-current686');
      });
    }
    if(accessoryJump686 && stage){
      accessoryJump686=false;
      setTimeout(()=>{try{stage.scrollIntoView({behavior:'smooth',block:'center'});}catch{}; stage.classList.add('flash686'); setTimeout(()=>stage.classList.remove('flash686'),1200);},60);
    }
  };

  const render686Base=renderQ;
  renderQ=function(){
    render686Base();
    const z=session, panel=app?.querySelector?.('.learning292');
    if(!z||!panel)return;
    panel.classList.add('study686');
    const total=z.count610||5, current=Math.min((z.i||0)+1,total), remaining=Math.max(0,total-current+1);
    const title=(typeof units==='object'&&units[z.k]?.[1])||'まほうの れんしゅう';
    if(!panel.querySelector('.studyHero686')){
      panel.insertAdjacentHTML('afterbegin',`<div class="studyHero686"><div><small>きょうの ミッション</small><strong>${escape686(title)}</strong><span>${current} / ${total}</span></div><div class="studyStars686" aria-hidden="true">${Array.from({length:total},(_,i)=>`<span class="${i<current?'on':''}">✦</span>`).join('')}</div></div>`);
    } else {
      const hero=panel.querySelector('.studyHero686');
      hero.querySelector('strong').textContent=title;
      hero.querySelector('span').textContent=`${current} / ${total}`;
      hero.querySelector('.studyStars686').innerHTML=Array.from({length:total},(_,i)=>`<span class="${i<current?'on':''}">✦</span>`).join('');
    }
    const q=panel.querySelector('.learningQuestion292');
    if(q && !panel.querySelector('.studyGuide686')) q.insertAdjacentHTML('afterend',`<p class="studyGuide686">あと ${remaining} もん。まちがえても だいじょうぶ、いっしょに すすめよう！</p>`);
    else if(panel.querySelector('.studyGuide686')) panel.querySelector('.studyGuide686').textContent=`あと ${remaining} もん。まちがえても だいじょうぶ、いっしょに すすめよう！`;
    const feedback=panel.querySelector('#feedback');
    if(feedback && /こたえを/.test(feedback.textContent.trim())) feedback.textContent='こたえを えらんでね';
    panel.querySelectorAll('.choices button').forEach((btn,i)=>{
      if(!btn.querySelector('.choiceNo686')) btn.innerHTML=`<span class="choiceNo686">${i+1}</span><span class="choiceText686">${btn.innerHTML}</span>`;
    });
    const obj=panel.querySelector('.objects');
    if(obj) obj.classList.add('studyObjects686');
  };
})();
