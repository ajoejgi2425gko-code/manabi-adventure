// Correct elementary stroke order and connect guided practice without extra menus.
kanjiStroke113.生=['M35 12Q31 32 17 45','M28 35H88','M55 12V95','M25 63H85','M12 95H98'];
kanjiStroke113.王=['M20 18H90','M25 53H85','M55 18V90','M12 90H98'];
kanjiStroke113.玉=[...kanjiStroke113.王,'M73 65L85 79'];
const stroke367Base=strokeRender113;
strokeRender113=function(){stroke367Base();const b=app.querySelector('button[onclick^="writingOpen59"]');if(b)b.textContent='かんじ ぜんたいを かく';const p=app.querySelector('p[aria-live]');if(p){p.insertAdjacentHTML('afterend','<progress aria-label="かきじゅんの すすみぐあい" max="'+kanjiStroke113[strokeState113.ch].length+'" value="'+strokeState113.n+'" style="width:100%;accent-color:#a65c9c"></progress>')}};
