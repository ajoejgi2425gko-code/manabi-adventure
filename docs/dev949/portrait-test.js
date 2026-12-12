function hmKnightPortrait949(episodeId,lineIndex,speaker){
 return speaker==='セレナイト'&&((episodeId==='c6e1'&&lineIndex>=1)||/^c7e[1-5]$/.test(episodeId))?'seleniteUnmasked949':'selenite';
}
const assert=require('node:assert/strict');
let total=0,masked=0,unmasked=0;
for(const [file,ch] of [[402,1],[403,2],[405,4],[407,6],[408,7]]){
 const episodes=require('../../engine/story'+file+'.js');
 for(let i=0;i<episodes.length;i++)for(let j=0;j<episodes[i].length;j++){
  const [speaker,text]=episodes[i][j],id=`c${ch}e${i+1}`;
  if(!['月光の騎士','セレナイト'].includes(speaker))continue;
  const got=hmKnightPortrait949(id,j,speaker);
  const expected=(id==='c6e1'&&j===1)||(id==='c7e3'&&j===2)?'seleniteUnmasked949':'selenite';
  assert.equal(got,expected,`${id}:${j} ${speaker}`);
  if(got==='selenite')masked++;else unmasked++;total++;
 }
}
const old=require('./old407.js'),next=require('../../engine/story407.js');
let diff=0;for(let i=0;i<old.length;i++){assert.equal(old[i].length,next[i].length);for(let j=0;j<old[i].length;j++){assert.equal(old[i][j][0],next[i][j][0]);if(old[i][j][1]!==next[i][j][1])diff++;}}
assert.equal(diff,1);assert(next[0][1][1].includes('仮面を そっと 外す'));
assert.equal(hmKnightPortrait949('c6e1',0,'月光の騎士'),'selenite');
assert.equal(hmKnightPortrait949('c6e1',0,'セレナイト'),'selenite');
for(let c=1;c<=5;c++)for(let e=1;e<=5;e++)assert.equal(hmKnightPortrait949(`c${c}e${e}`,99,'セレナイト'),'selenite');
assert.equal(hmKnightPortrait949('unknown',99,'セレナイト'),'selenite');
console.log(JSON.stringify({total,masked,unmasked,dialogueCount:next.flat().length,changedLines:diff,earlyEpisodes:25}));
