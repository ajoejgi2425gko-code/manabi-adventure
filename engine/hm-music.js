// Original music-box score. Soft harmonics, melody and accompaniment; no external audio.
const HMMusic={
 themes:{
  kingdom:[76,79,84,79,81,79,76,74,72,76,79,76,77,76,74,0,76,79,84,86,84,81,79,76,74,77,81,77,76,74,72,0],
  room:[72,76,79,76,74,77,81,77,76,79,84,79,77,76,74,0,72,76,79,81,79,76,74,72,74,77,81,79,76,74,72,0],
  story:[69,72,76,72,71,74,77,74,72,76,79,76,74,72,71,0,69,72,76,79,77,76,74,72,71,74,77,76,74,71,69,0],
  adventure:[72,76,79,84,83,79,81,77,79,84,86,84,81,79,77,0,76,79,84,88,86,84,81,79,77,81,84,83,79,76,72,0]},
 harmony:{kingdom:[[60,64,67],[57,60,64],[53,57,60],[55,59,62],[60,64,67],[57,60,64],[53,57,60],[55,59,62]],room:[[60,64,67],[55,59,62],[57,60,64],[53,57,60],[60,64,67],[57,60,64],[55,59,62],[60,64,67]],story:[[57,60,64],[55,59,62],[60,64,67],[52,55,59],[57,60,64],[53,57,60],[55,59,62],[57,60,64]],adventure:[[60,64,67],[55,59,62],[57,60,64],[53,57,60],[60,64,67],[57,60,64],[53,57,60],[55,59,62]]},
 ctx:null,timer:null,nodes:[],theme:null,step:0,bus1015:null,busContext1015:null,busLevel1015:null,
 level1015(){const v=typeof s!=='undefined'?s.musicLevel1015:null;return [35,65,100].includes(v)?v:65},
 syncGain1015(){if(!this.ctx)return null;if(this.busContext1015!==this.ctx||!this.bus1015){this.busContext1015=this.ctx;this.bus1015=this.ctx.createGain();this.bus1015.connect(this.ctx.destination);this.busLevel1015=null;}const speaking=!!window.HMRecordedSpeaking1109?.()||(typeof speechSynthesis!=='undefined'&&(speechSynthesis.speaking||speechSynthesis.pending)),v=this.level1015()/100*(speaking?.25:1);if(v!==this.busLevel1015){const g=this.bus1015.gain,t=this.ctx.currentTime;if(this.busLevel1015===null)g.setValueAtTime(v,t);else{g.cancelScheduledValues(t);g.setTargetAtTime(v,t,.075)}this.busLevel1015=v;}return this.bus1015},
 enabled(){try{return localStorage.getItem('hm-music-enabled')==='1'}catch(e){return false}},
 stop(){if(this.timer!==null)clearInterval(this.timer);this.timer=null;for(const o of this.nodes){try{o.stop()}catch(e){}}this.nodes=[];this.theme=null},
 tone(note,time,amp,length,box=true){if(!note)return;const c=this.ctx;if(!c)return;const base=440*2**((note-69)/12),partials=box?[[1,1,length],[2,.22,length*.42],[3,.07,length*.24]]:[[1,1,length],[2,.10,length*.46]];
  for(const [mult,weight,tail] of partials){const o=c.createOscillator(),g=c.createGain(),end=time+Math.max(.09,tail);o.type='sine';o.frequency.value=base*mult;g.gain.setValueAtTime(.0001,time);g.gain.linearRampToValueAtTime(Math.max(.0002,amp*weight),time+.012);g.gain.exponentialRampToValueAtTime(.0001,end);o.connect(g);g.connect(this.syncGain1015());this.nodes.push(o);o.onended=()=>{this.nodes=this.nodes.filter(x=>x!==o);o.disconnect();g.disconnect()};o.start(time);o.stop(end+.015)}
 },
 schedule(theme,step,time){const seq=this.themes[theme],chords=this.harmony[theme];if(!seq||!chords)return;const i=step%seq.length,ch=chords[Math.floor(i/4)];this.tone(seq[i],time,.034,i%4===0?.65:.48);if(i%4===0){this.tone(ch[0]-12,time,.018,.95,false);this.tone(ch[1],time+.025,.009,.65,false)}else if(i%4===2){this.tone(ch[2],time,.011,.58,false)}},
 tick(){try{const c=this.ctx;if(!c||c.state==='suspended'||!this.theme)return;this.syncGain1015();this.schedule(this.theme,this.step++,c.currentTime+.025)}catch(e){this.stop()}},
 start(theme){if(!this.enabled()||!Object.hasOwn(this.themes,theme)||document.hidden){this.stop();return}if(this.theme===theme&&this.timer!==null)return;this.stop();try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;this.ctx=this.ctx||new A();if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});this.theme=theme;this.step=0;this.tick();if(this.theme)this.timer=setInterval(()=>this.tick(),430)}catch(e){this.stop()}},
 toggle(){try{localStorage.setItem('hm-music-enabled',this.enabled()?'0':'1')}catch(e){}if(this.enabled())this.start('kingdom');else this.stop()},
 forPage(title){if(typeof hmRun!=='undefined'&&hmRun&&HMCore.episodes.some(e=>e.title===title))return 'story';if(/ぼうけん|魔法の ぼうけん/.test(title))return 'adventure';if(/おへや|宝物/.test(title))return 'room';return 'kingdom'}
};
const hmMusicPage=hmPage;hmPage=function(title,body){hmMusicPage(title,body);HMMusic.start(HMMusic.forPage(title))};
const hmMusicHome=home;home=function(){HMMusic.stop();return hmMusicHome.apply(this,arguments)};
const hmMusicSettings=hmAudioSettings;hmAudioSettings=function(){hmMusicSettings();app.querySelector('.hmNav')?.insertAdjacentHTML('beforebegin',`<p>背景の 音楽：${HMMusic.enabled()?'オン':'オフ'}</p><button aria-pressed="${HMMusic.enabled()}" onclick="HMMusic.toggle();hmAudioSettings()">音楽を ${HMMusic.enabled()?'オフ':'オン'}にする</button>`)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)HMMusic.stop()});window.addEventListener('pagehide',()=>HMMusic.stop());
// Stop on legacy screens; do not restart automatically after tab visibility changes.
if(typeof MutationObserver!=='undefined')new MutationObserver(()=>{if(!app.querySelector('.hmPanel'))HMMusic.stop()}).observe(app,{childList:true});
