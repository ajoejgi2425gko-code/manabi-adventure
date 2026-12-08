// Whole-character practice: compare strokes with the local first-grade guide, never OCR or a grade.
function wholeMatch683(strokes,guides){
 if(strokes.length!==guides.length)return {ok:false,count:guides.length};
 const bad=strokes.findIndex((stroke,i)=>!traceMatch600(stroke,guides[i]));
 return {ok:bad===-1,bad};
}
const writingBase683=writingOpen59;
writingOpen59=function(g,i=0){
 writingBase683(g,i);const ch=writingPool59(g)[i]?.[0],c=$('writingCanvas59');if(!c||!ch)return;const hasGuide=g==='1'&&Object.hasOwn(kanjiStroke113,ch);
 const svg=c.parentElement.querySelector('svg'),oldGuide=$('writingGuide59'),ns='http://www.w3.org/2000/svg',guide=document.createElementNS(ns,'g');
 guide.id='writingGuide59';guide.setAttribute('transform','scale('+200/110+')');guide.setAttribute('fill','none');guide.setAttribute('stroke','#ddd0eb');guide.setAttribute('stroke-width','3.4');guide.setAttribute('stroke-linecap','round');guide.setAttribute('stroke-linejoin','round');
 const refs=hasGuide?kanjiStroke113[ch].map(d=>{const p=document.createElementNS(ns,'path');p.setAttribute('d',d);guide.append(p);const l=p.getTotalLength();const n=Math.max(2,Math.ceil(l*4));return Array.from({length:n},(_,i)=>{const pt=p.getPointAtLength(l*i/(n-1));return [pt.x*400/110,pt.y*400/110]})}):null;
 if(hasGuide)oldGuide.replaceWith(guide);
 const ctx=c.getContext('2d'),strokes=[];let id=null,current=null;
 const status=document.createElement('p');status.id='wholeStatus683';status.setAttribute('role','status');status.textContent=hasGuide?'ぜんぶ 書いたら かくにんしよう。':'おてほんと じぶんの 字を くらべよう。';
 const controls=document.createElement('div');controls.className='grid wholeControls683';controls.innerHTML='<button id="wholeCheck683">かいた 字を かくにん</button><button class="secondary" id="wholeUndo683">一画 もどす</button>';c.parentElement.after(controls,status);if(!hasGuide)$('wholeCheck683').hidden=true;
 function redraw(){ctx.clearRect(0,0,400,400);ctx.strokeStyle='#7955a8';ctx.lineWidth=12;ctx.lineCap='round';ctx.lineJoin='round';for(const st of [...strokes,...(current?[current]:[])]){ctx.beginPath();ctx.moveTo(...st[0]);if(st.length===1)ctx.lineTo(st[0][0]+.1,st[0][1]);else for(const p of st.slice(1))ctx.lineTo(...p);ctx.stroke()}}
 function clearFeedback(){status.dataset.writingMood='ready';status.textContent=hasGuide?'ぜんぶ 書いたら かくにんしよう。':'おてほんと じぶんの 字を くらべよう。';}
 function pos(e){const p=tracePosition184(e,c.getBoundingClientRect());return p?.map(v=>Math.max(0,Math.min(400,v)))}
 c.onpointerdown=e=>{if(id!==null||e.button>0)return;const p=pos(e);if(!p)return;id=e.pointerId;current=[p];try{c.setPointerCapture(id)}catch{}clearFeedback();redraw()};
 c.onpointermove=e=>{if(id!==e.pointerId||!current)return;const p=pos(e);if(p&&current.length<2048){current.push(p);redraw()}};
 c.onpointerup=e=>{if(id!==e.pointerId||!current)return;const p=pos(e);if(p)current.push(p);strokes.push(current);current=null;id=null;redraw()};
 c.onpointercancel=c.onlostpointercapture=e=>{if(id===e.pointerId){id=null;current=null;redraw()}};
 $('writingClear59').onclick=()=>{strokes.length=0;id=null;current=null;redraw();clearFeedback()};
 $('wholeUndo683').onclick=()=>{if(id!==null)return;strokes.pop();redraw();clearFeedback()};
 $('wholeCheck683').onclick=()=>{if(id!==null||!refs)return;const result=wholeMatch683(strokes,refs);status.dataset.writingMood=result.ok?'success':'retry';status.textContent=result.ok?'いいね！ おてほんの 線と かきじゅんに ちかいよ。':result.count?'おてほんは '+result.count+'画。もういちど かくにんしよう。':(result.bad+1)+'画目を おてほんと くらべてみよう。';};
};
