// Equal quantities and equal areas in different arrangements.
function relation26(a,b){return a===b?'おなじ':a>b?'A':'B'}
function areaArt26(n,vertical){let cols=vertical?2:4;return '<div class="area26" style="grid-template-columns:repeat('+cols+',1fr)" role="img" aria-label="'+n+'マス">'+Array.from({length:n},()=>'<span></span>').join('')+'</div>'}
function measureArt26(a,b,area){return area?'<div class="measure25">'+[a,b].map((n,i)=>'<div><b>'+['A','B'][i]+'</b>'+areaArt26(n,i===1)+'</div>').join('')+'</div>':measure25(a,b,'water')}
const base26=question;question=function(k){if(k==='book6'&&r(0,2)===0){let a=r(1,5),b=pick([a,r(1,6)]),c=r(1,6);return make('りんごと みかんは どちらが おおい？',a===b?'おなじ':a>b?'りんご':'みかん',['りんご','みかん','おなじ'],graph25([a,b,c]),'りんごと みかんだけを くらべよう')}
if(k==='book10'||k==='book15'){let a=r(2,8),b=r(0,2)===0?a:r(1,8),area=k==='book15';return make(area?'ひろいのは どちら？':'みずの りょうが おおいのは？',relation26(a,b),['A','B','おなじ'],measureArt26(a,b,area),area?'かたちが ちがっても マスの かずを くらべよう':'おなじ コップ なんばいぶんか くらべよう')};return base26(k)};

