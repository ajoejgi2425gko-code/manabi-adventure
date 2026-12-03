/* Persistent, single companion guest; preserve the original visit memory and requirements. */
(()=>{
 const valid=(n,f)=>typeof f==='string'&&HMRoomGuests.available(n,f);
 const original=hmGuestVisit;
 hmGuestVisit=function(f){if(!valid(hmState(),f))return; s.roomFriend736=f;save();original(f)};
 const room=hmPersonalRoom;
 hmPersonalRoom=function(...a){room(...a);const stage=app.querySelector('.roomScene715 .roomFree499'),list=app.querySelector('.inviteList734');if(!stage||!list)return;
 const n=hmState(), f=valid(n,s.roomFriend736)?s.roomFriend736:null;
 if(f){const img=document.createElement('img');img.className='friendGuest736';img.src='assets/'+friendLook552(f);img.alt=hmFriendNames[f];stage.append(img);const b=document.createElement('button');b.textContent=hmFriendNames[f]+'を おくる';b.onclick=()=>{delete s.roomFriend736;save();hmPersonalRoom()};list.prepend(b)}
 const note=document.createElement('p');note.className='guestNote736';note.textContent=f?hmFriendNames[f]+'が あそびに きているよ！':'おともだちを ひとり よべるよ。';list.prepend(note);
 for(const id of Object.keys(HMRoomGuests.stories)){const b=[...list.querySelectorAll('button')].find(x=>x.textContent===hmFriendNames[id]+'を よぶ');if(!b)continue;if(id===f){b.remove();continue}if(!valid(n,id)){b.textContent+='（じょうけん）'}}
 };
 const club=hmFriendClub;hmFriendClub=function(...a){club(...a);const roster=app.querySelector('.roster734');if(!roster)return;const first=[...roster.querySelectorAll('[data-friend734]')].find(b=>b.dataset.friend734!=='mity'&&HMLife.available(hmState(),b.dataset.friend734));if(first)first.click();};
})();
