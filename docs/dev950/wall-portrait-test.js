function hmKnightPortrait949(episodeId,lineIndex,speaker,text){
 if(speaker==="月光の騎士"&&/^(?:c[1-5]e[1-5])$/.test(episodeId)&&/あぶない|気をつけ/.test(text||""))return "seleniteWarning950";
 return speaker==='セレナイト'&&((episodeId==='c6e1'&&lineIndex>=1)||/^c7e[1-5]$/.test(episodeId))?'seleniteUnmasked949':'selenite';
}
const assert=require('node:assert/strict');let roomPaint753=()=>{};const document={baseURI:'https://example.test/'};
const paint=roomPaint753;roomPaint753=function(stage,active){paint(stage,active);if(!stage?.dataset.room753)return;stage.classList.add('flat816');for(const slot of ['wall','floor']){const id=active[slot]||'original',pattern=new RegExp('^'+slot+'pattern[1-8]$').test(id),path=id==='original'?(slot==='wall'?'assets/room819-heart-wall.webp':'assets/room819-pink-floor.webp'):pattern?`assets/${id}.webp`:slot==='wall'&&['aqua','rose','mint'].includes(id)?`assets/flat945-wall-${id}.webp`:`assets/flat816-${slot}-${id}.webp`;stage.style.setProperty('--flat'+slot+'816',`url('${new URL(path,document.baseURI).href}')`);stage.dataset['flat'+slot+'816']=slot==='wall'&&['aqua','rose','mint'].includes(id)?'wide947':pattern?'pattern':id==='original'?'original':'paint'}};
let wallCases=0, portraitCases=0;
for(const f of ['ribbon','aqua','flare','flora','luna','stella'])for(const wall of ['aqua','rose','mint','lavender','lemon','moon','peach','pearl','original',...Array.from({length:8},(_,i)=>'wallpattern'+(i+1))]){
const props={};const stage={dataset:{room753:f},classList:{add(){}},style:{setProperty(k,v){props[k]=v}}};roomPaint753(stage,{wall,floor:'original'});const wide=['aqua','rose','mint'].includes(wall),pattern=wall.startsWith('wallpattern');
assert.equal(stage.dataset.flatwall816,wide?'wide947':wall==='original'?'original':pattern?'pattern':'paint');
assert(props['--flatwall816'].includes(wide?'flat945-wall-'+wall:wall==='original'?'room819-heart-wall':pattern?wall:'flat816-wall-'+wall));assert(props['--flatfloor816'].includes('room819-pink-floor'));wallCases++;}
for(let c=1;c<=5;c++)for(let e=1;e<=5;e++){const id=`c${c}e${e}`;assert.equal(hmKnightPortrait949(id,0,'月光の騎士','あぶない！'),'seleniteWarning950');assert.equal(hmKnightPortrait949(id,1,'月光の騎士','名前は ひみつ'),'selenite');assert.equal(hmKnightPortrait949(id,99,'セレナイト','気をつけ'),'selenite');portraitCases+=3;}
assert.equal(hmKnightPortrait949('c6e1',0,'月光の騎士','名前'),'selenite');assert.equal(hmKnightPortrait949('c6e1',1,'セレナイト','仮面を外す'),'seleniteUnmasked949');assert.equal(hmKnightPortrait949('c7e3',2,'セレナイト','つないで'),'seleniteUnmasked949');portraitCases+=3;
console.log(JSON.stringify({wallCases,portraitCases}));
