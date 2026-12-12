/* dev902: optional resident-specific room coordination. No automatic migration or purchase. */
const HMRoom902=Object.freeze({
 themes:Object.freeze({
 ribbon:Object.freeze({wall:'rose',floor:'cream',name:'ばらと リボン'}),
 aqua:Object.freeze({wall:'aqua',floor:'snow',name:'うみと こおり'}),
 flare:Object.freeze({wall:'peach',floor:'peachfloor',name:'あたたかな ほのお'}),
 flora:Object.freeze({wall:'mint',floor:'jade',name:'お花の にわ'}),
 luna:Object.freeze({wall:'moon',floor:'sky',name:'月の ひかり'}),
 stella:Object.freeze({wall:'lemon',floor:'honey',name:'きらめく 星'})
 }),
 available(f,owned){const t=this.themes[f];return !!t&&owned.includes(t.wall)&&owned.includes(t.floor)},
 apply(adapter,f,owned,change){
  if(!this.available(f,owned))return false;
  const t=this.themes[f];return change(adapter,v=>({...v,finish:{...v.finish,wall:t.wall,floor:t.floor}}));
 }
});
if(typeof module!=='undefined')module.exports=HMRoom902;
