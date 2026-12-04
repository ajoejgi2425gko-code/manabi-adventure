// Linear story: preserve legacy choice records, but no mandatory choices or unrelated quizzes.
const storyRender341=hmRender;
hmRender=function(){const p=hmRun;if(p?.owner!==s)return;const e=HMCore.episodes.find(x=>x.id===p.id);if(!e)return;const end=p.line>=e.lines.length;if(end){if(p.id!=='c5e4')p.choice=hmState().choices[p.id]??0;p.linear341=true}storyRender341();if(!end)return;const panel=app.querySelector('.story285Choices');if(panel){const heading=panel.querySelector('strong');if(heading&&p.choice!==null)heading.textContent='おはなしの つづき';const finish=panel.querySelector('button[onclick="hmFinish()"]');if(finish)finish.textContent='おはなしを おえる';const back=document.createElement('button');back.textContent='‹ もどる';back.onclick=()=>hmNext(-1);panel.append(back)}};
// Guard against completing before the final line.
const finish341=hmFinish;hmFinish=function(){const p=hmRun;if(p?.owner!==s)return;const e=HMCore.episodes.find(x=>x.id===p.id);if(e&&p.line>=e.lines.length)finish341()};
