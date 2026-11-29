(function(root){
const groups=[['一二三四五六七八九十百千','かずを あらわす かんじだよ。'],['上下左右中','ばしょや むきを あらわすよ。'],['大小','ものの おおきさを あらわすよ。'],['月日年早夕','じかんや ひにちに かかわるよ。'],['木林森山川土空田天花草虫犬水火石竹貝雨','しぜんや いきものに かかわるよ。'],['人女子男目耳口手足','ひとや からだに かかわるよ。'],['赤青白','いろを あらわすよ。'],['入出立休見学','うごきや することを あらわすよ。'],['本金円車王玉糸','ものや くらしに かかわるよ。'],['名字文校村町','がっこうや くらしに かかわるよ。']];
function improve(k,q,records){if(!q||!['kanji','read43'].includes(k))return q;const rec=records.find(x=>k==='kanji'?x.kanji===q.c:q.t.includes('「'+x.kanji+'」'));if(!rec)return q;const group=groups.find(([chars])=>chars.includes(rec.kanji));return {...q,hint:k==='kanji'?'（ ）の ことばを よんで、いみを かんがえよう。':'まえと うしろの もじも よんでみよう。',detail:group?group[1]:'ぶんが あらわす ばめんを おもいうかべよう。'};}
const api={improve};if(typeof module!=='undefined')module.exports=api;else root.HMKanji366=api;
})(globalThis);
