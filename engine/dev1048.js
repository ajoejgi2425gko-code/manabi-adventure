/* Dance screens: preserve all existing game handlers and rewards. */
(()=>{
 const shell=()=>HMShell1047('舞踏会','bg-ball.webp',()=>hmBall316(),'‹ 舞踏会へ');
 const ball=hmBall316;hmBall316=function(...a){const r=ball.apply(this,a);HMShell1047('王国の 舞踏会','bg-ball.webp',()=>playRoom(),'‹ きせかえへ');return r};
 const render=hmDanceRender316;hmDanceRender316=function(...a){const r=render.apply(this,a);if(dance316?.owner===s)shell();return r};
 const free=hmFreeDance320;hmFreeDance320=function(...a){const r=free.apply(this,a);shell();return r};
 const tap=hmDanceTap316;hmDanceTap316=function(...a){const active=dance316?.owner===s;const r=tap.apply(this,a);if(active&&!dance316&&app.querySelector('.danceWin316'))shell();return r};
})();
