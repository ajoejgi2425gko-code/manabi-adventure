/* dev908: contextual kanji instruction, using the existing question bank. */
(function(root){
 const meanings=Object.freeze({"公園":"みんなが あそんだり、休んだり できる 場所。","映画":"大きな 画面などで 見る 物語。","会話":"人と 人が 話を すること。","理科":"自然や 生き物などを 学ぶ 教科。","時計":"時刻を 知る 道具。","日記":"一日の できごとを 書いた もの。","国語":"言葉や 文章を 学ぶ 教科。","工場":"物を 作る 場所。","交通":"人や 物が 行き来すること。","算数":"数や 計算、形などを 学ぶ 教科。","中央":"まんなかの 場所。","温度":"あたたかさや つめたさの 度合い。","世界":"地球上の さまざまな 国や 地域。","図書館":"本を 読んだり 借りたり できる 場所。","研究":"くわしく 調べて 考えること。","授業":"学校などで 学ぶ 時間。","地球":"わたしたちが 住んでいる 星。","宿題":"家などで 取り組む 学習の 課題。","部分":"全体の 一部のこと。","植物":"草や 木などの 生き物。","旅行":"いつもと ちがう 場所へ 出かけること。","相談":"どうしたら よいか 人と 話し合うこと。","案内":"場所や 道すじなどを 教えること。","給食":"学校などで 用意される 食事。","実験":"試して 結果を 確かめること。","確認":"本当に そうかを 確かめること。","衛星":"惑星の まわりを 回る 天体など。","技術":"物を 作ったり 作業を したり するための 方法や 技。","宇宙":"地球の 外にも 広がる 広大な 空間。","吸収":"中に 取りこむこと。","経済":"物や お金の 生産・交換・消費などの 活動。","権利":"法律などによって 認められた 利益や 自由。","裁判":"法律に 基づいて 争いなどを 判断すること。","時刻":"何時 何分など、時間の 一点。"});
 function improve(k,q,readings,grades){
  if(!q||q.game||q.gamePractice||typeof q.t!=='string'||!Array.isArray(q.opts)||!q.opts.includes(q.c))return q;
  if(k==='readings194'){
   const row=readings.find(([ch,ex,c])=>c===q.c&&q.t===ex+' の「'+ch+'」は どう よむ？');
   if(!row)return q;
   const [ch,ex,c]=row;
   const alt=readings.find(r=>r[0]===ch&&r[2]!==c);
   const hint=alt?`「${alt[1]}」では「${ch}」を「${alt[2]}」と よむよ。いまの ことばでは どうかな？`:`「${ex}」を こえに だそう。「${ch}」の ところだけ きいてみよう。`;
   const detail=`「${ex}」の「${ch}」は「${c}」だよ。${alt?'おなじ かんじでも、ことばによって よみかたが かわるね。':'まえや うしろの ことばと いっしょに おぼえよう。'}`;
   return {...q,hint,detail};
  }
  if(!/^(kanji47_|reverse48_)[2-6]$/.test(k))return q;
  const pool=grades[k.slice(-1)]||[],rev=k.startsWith('reverse');
  const row=pool.find(([ch,rd,ex])=>rev?(ch===q.c&&q.t===`「${ex.replace(ch,'□')}」の □ に入る漢字は？（読み：${rd}）`):(rd===q.c&&q.t===`「${mark(ch,rd,ex)}」の【 】の読みは？`));
  if(!row)return q;
  const [ch,rd,ex]=row,target=mark(ch,rd,ex).match(/【([^】]+)】/)?.[1]||ch;
  const meaning=meanings[ex];
  const hint=meaning?`この 言葉は、${meaning} ${rev?'読みと 意味に 合う 漢字を さがそう。':'前後の 漢字と いっしょに 読もう。'}`:rev?`□ の 前後を 読んで、読みが「${rd}」に なる 漢字を さがそう。`:target.length>1?`「${target}」は 送りがなまで 読むよ。漢字と ひらがなを つなげよう。`:`「${ex}」を ひとつの 言葉や 文として 読んで、【 】の 部分を たしかめよう。`;
  const detail=rev?`「${ex}」と 書くよ。□ の 漢字は「${ch}」、この 言葉での 読みは「${rd}」。`:`「${ex}」の【${target}】は「${rd}」と 読むよ。`;
  return {...q,hint,detail};
 }
 function mark(ch,rd,ex){
  const i=ex.indexOf(ch);if(i<0)return ex;
  let end=i+1,best=end;
  while(end<ex.length&&/[ぁ-ゖ]/.test(ex[end])){end++;if(rd.endsWith(ex.slice(i+1,end)))best=end}
  return ex.slice(0,i)+'【'+ex.slice(i,best)+'】'+ex.slice(best);
 }
 const api=Object.freeze({improve,mark});if(typeof module!=='undefined')module.exports=api;else root.HMKanji908=api;
})(globalThis);
if(typeof question==='function'&&typeof readings194!=='undefined'&&typeof kanji47!=='undefined'){
 // Correct exactly the existing inconsistent example, without replacing the source question bank.
 const bad908=kanji47['3']?.findIndex(r=>r[0]==='部'&&r[1]==='ぶ'&&r[2]==='部屋');
 if(bad908>=0)kanji47['3'][bad908]=['部','ぶ','部分'];
 const question908=question;
 question=function(k){return HMKanji908.improve(k,question908(k),readings194,kanji47)};
}
