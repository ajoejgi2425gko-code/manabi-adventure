function hmKnightPortrait949(episodeId,lineIndex,speaker,text){
 if(speaker==="月光の騎士"){
  if(episodeId==="c1e1"&&/あぶない/.test(text||""))return "seleniteGuard951";
  if(/^(?:c[1-5]e[1-5])$/.test(episodeId)&&/あぶない|気をつけ/.test(text||""))return "seleniteWarning950";
  if(episodeId==="c1e1"&&/名前は まだ ひみつ/.test(text||""))return "seleniteFarewell951";
  if(episodeId==="c4e1"&&/昔は 二つの お城/.test(text||""))return "seleniteSmile951";
  if(episodeId==="c6e1"&&lineIndex===0)return "seleniteSmile951";
 }
 return speaker==='セレナイト'&&((episodeId==='c6e1'&&lineIndex>=1)||/^c7e[1-5]$/.test(episodeId))?'seleniteUnmasked949':'selenite';
}

const assert=require('node:assert/strict');
const expected=['seleniteGuard951','seleniteFarewell951','seleniteWarning950','seleniteSmile951','selenite','seleniteSmile951','seleniteUnmasked949','seleniteUnmasked949'];
let got=[];for(const [file,ch] of [[402,1],[403,2],[405,4],[407,6],[408,7]]){const episodes=require('../../engine/story'+file+'.js');for(let i=0;i<episodes.length;i++)for(let j=0;j<episodes[i].length;j++){const [speaker,text]=episodes[i][j];if(['月光の騎士','セレナイト'].includes(speaker))got.push(hmKnightPortrait949(`c${ch}e${i+1}`,j,speaker,text));}}
assert.deepEqual(got,expected);for(let c=1;c<=5;c++)for(let e=1;e<=5;e++)assert.notEqual(hmKnightPortrait949(`c${c}e${e}`,99,'セレナイト',''),'seleniteUnmasked949');console.log(got);
