/* Prioritize actual catalog items; do not change purchase, fitting or persistence handlers. */
(()=>{
 const old=playRoom;
 playRoom=function(...args){
   old(...args);
   const p=app.querySelector('.closet761 .closetPage761[data-page761="dress"]');
   if(!p)return;
   const grid=p.querySelector('.dressGrid284'),tabs=p.querySelector('.wardrobeTabs705');
   if(grid){if(tabs)tabs.after(grid);else p.prepend(grid)}
   const note=p.querySelector('.wardrobeNote705'),heading=p.querySelector('.section284');
   if(note)p.append(note);
   if(heading&&grid)grid.after(heading);
 };
})();
