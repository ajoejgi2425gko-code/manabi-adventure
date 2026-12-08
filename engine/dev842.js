/* Existing upper-grade volume questions: add an illustrative solid without changing numbers or scoring. */
(()=>{
 const original=question;
 question=function(k){
  const q=original(k);
  if(!q||q.v||!['volume45','cyl46'].includes(k))return q;
  const shape=k==='volume45'?'cuboid':'cylinder';
  const title=k==='volume45'?'直方体':'円柱';
  q.v=`<figure class="solidFigure842"><img class="solid842" src="assets/solid842-${shape}.png" alt="${title}の見本" data-solid842="${shape}"><figcaption>形の 見本（長さの 比は 問題と 異なります）</figcaption></figure>`;
  return q;
 };
})();
