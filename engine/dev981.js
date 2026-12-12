(()=>{
 const previous=learningPortrait292;
 learningPortrait292=function(i,mode){
  if(i===outfit240()&&!s.hmCloset866?.active){const dress=HMDress644.items.find(d=>d.id===s.hmDressActive644&&HMDress644.read(s.hmDressOwned644).includes(d.id));if(dress)return dress.art;const coord=HMRoom638.art(s.hmRoomCoord638);if(coord)return coord;}
  return previous(i,mode);
 };
 const rows={
 '2':[['particle981_2','文の ことば','公園（　）遊ぶ。','で',['を','に'],'遊ぶ場所を表すよ。'],['opposite981_2','反対の ことば','「長い」の反対は？','短い',['広い','高い'],'長さを比べよう。']],
 '3':[['particle981_3','助詞','友だち（　）手紙を書く。','に',['を','で'],'手紙を送る相手を表すよ。'],['subject981_3','主語','「小鳥が 空を 飛ぶ。」の主語は？','小鳥が',['空を','飛ぶ'],'だれが、何が、に注目。']],
 '4':[['connect981_4','接続語','雨が降った。（　）、試合は中止になった。','だから',['しかし','たとえば'],'理由と結果をつなぐよ。'],['modifier981_4','修飾語','「赤い 花が 咲く。」で「赤い」が説明する語は？','花',['咲く','が'],'どんな花かを説明しているよ。']],
 '5':[['respect981_5','敬語','先生が「言う」を尊敬語にすると？','おっしゃる',['申す','いたす'],'相手の動作を高める言葉。'],['connect981_5','接続語','練習した。（　）、本番では失敗した。','しかし',['だから','つまり'],'前後が対照的だよ。']],
 '6':[['respect981_6','敬語','自分が先生に「聞く」を謙譲語にすると？','うかがう',['お聞きになる','聞かれる'],'自分の動作を低めて相手を敬うよ。'],['summary981_6','文章の要点','木は日陰を作り、空気をきれいにする。要点は？','木には役立つ働きがある',['木はすべて同じ高さだ','日陰は夜だけできる'],'二つの働きをまとめよう。']]};
 const map={};for(const [g,items] of Object.entries(rows))for(const [k,n,t,c,o,h] of items){units[k]=['📖',n];grades45[g].push(k);map[k]=()=>make(t,c,o,'',h)}
 const q=question;question=k=>map[k]?map[k]():q(k);
 const groups=gradeGroups100;gradeGroups100=function(g){const x=groups(g);const keys=(rows[g]||[]).map(a=>a[0]);return {...x,math:x.math.filter(k=>!keys.includes(k)),lang:[...x.lang,...keys]}};
 window.HMDev981={rows};
})();