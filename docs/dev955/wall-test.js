const assert=require('node:assert/strict');let roomPaint753=()=>{};const document={baseURI:'https://example.test/'};
const paint=roomPaint753;roomPaint753=function(stage,active){paint(stage,active);if(!stage?.dataset.room753)return;stage.classList.add('flat816');for(const slot of ['wall','floor']){const id=active[slot]||'original',pattern=new RegExp('^'+slot+'pattern[1-8]$').test(id),path=id==='original'?(slot==='wall'?'assets/room819-heart-wall.webp':'assets/room819-pink-floor.webp'):pattern?`assets/${id}.webp`:slot==='wall'&&['lavender','lemon','moon','peach'].includes(id)?`assets/flat951-wall-${id}.webp`:slot==='wall'&&['aqua','rose','mint'].includes(id)?`assets/flat945-wall-${id}.webp`:`assets/flat816-${slot}-${id}.webp`;stage.style.setProperty('--flat'+slot+'816',`url('${new URL(path,document.baseURI).href}')`);stage.dataset['flat'+slot+'816']=slot==='wall'&&['aqua','rose','mint','lavender','lemon','moon','peach'].includes(id)?'wide947':pattern?'pattern':id==='original'?'original':'paint'}};
let count=0;
for(const f of ['ribbon','aqua','flare','flora','luna','stella'])for(const wall of ['aqua','rose','mint','lavender','lemon','moon','peach','pearl','original',...Array.from({length:8},(_,i)=>'wallpattern'+(i+1))]){
 const props={};const stage={dataset:{room753:f},classList:{add(){}},style:{setProperty(k,v){props[k]=v}}};roomPaint753(stage,{wall,floor:'original'});
 const wide=['aqua','rose','mint','lavender','lemon','moon','peach'].includes(wall),pattern=wall.startsWith('wallpattern');
 assert.equal(stage.dataset.flatwall816,wide?'wide947':pattern?'pattern':wall==='original'?'original':'paint');
 const path=wide?(['aqua','rose','mint'].includes(wall)?'flat945-wall-':'flat951-wall-')+wall:pattern?wall:wall==='original'?'room819-heart-wall':'flat816-wall-'+wall;
 assert(props['--flatwall816'].includes(path+'.webp'));assert(props['--flatfloor816'].includes('room819-pink-floor.webp'));count++;
}console.log(count);
