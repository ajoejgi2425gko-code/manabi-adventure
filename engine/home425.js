// Consolidate existing home actions; preserve all destinations and save data.
const homeBase425=home;
home=function(){homeBase425();const h=app.querySelector('.home290'),d=h?.querySelector('.dock231');if(!d)return;h.classList.add('home425');const status=d.querySelector('.status299'),story=d.querySelector('.journey330'),intro=d.querySelector('.intro370'),choices=d.querySelector('.choices301'),magic=d.querySelector('.magic339');if(!story||!choices)return;
const goals=[...d.querySelectorAll('.goal297,button[onclick^="roomStyle349("]')];const goal=goals.find(e=>e.matches('button'))||goals.find(e=>e.matches('.dressGoal315'))||goals[0];
const primary=intro||story;const secondary=intro?story:null;
const school=choices.querySelector('button[onclick="hmPractice295()"]');const pet=choices.querySelector('button[onclick="hmMityLife()"]');
choices.querySelector('button[onclick="hmPlay301()"]')?.remove();if(school&&pet)choices.prepend(school);
if(magic&&school){const spell=HMMagic340.spell(magicXP339());school.querySelector('small').textContent='ジュエルを あつめよう · '+spell.name;}
const fragment=document.createDocumentFragment();if(status)fragment.append(status);fragment.append(primary);if(secondary)fragment.append(secondary);fragment.append(choices);if(goal)fragment.append(goal);d.replaceChildren(fragment);
// The bottom navigation already provides free play, room and shop.
};
