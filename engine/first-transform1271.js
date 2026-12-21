/* dev1271: production first transformation sequence; integrates existing intro entry points. */
(()=>{'use strict';
const beats=[
 ['リボン','このままじゃ、お花も、みんなの笑顔も消えちゃう……。'],
 ['ミティ','リボン！ これを受け取って！'],
 ['ミティ','これはピンクの魔法石。大切な人を思う心に応えてくれるんだ。'],
 ['リボン','わたしに……？ でも、魔法なんて使えないよ。'],
 ['ミティ','大丈夫。魔法は強い人だけのものじゃないよ。'],
 ['リボン','もし失敗したら……？'],
 ['ミティ','ひとりじゃないよ。わたしもいる。リボンはどうしたい？'],
 ['リボン','怖いけど……みんなを守りたい！'],
 ['ミティ','魔法石を胸に当てて、「ハート・プリズムチェンジ！」って言うの！'],
 ['リボン','ハート・プリズムチェンジ！'],
 ['リボン','これが……わたしの魔法……！'],
 ['ミティ','やったね、リボン！'],
 ['リボン','みんなの心を結ぶ、愛と勇気の魔法！ 魔法少女リボン！'],
 ['リボン','今度はわたしが、みんなを守る番だよ！']
];
function scene(replay){
 const owner=s;hmPage('','');const panel=app.querySelector('.hmPanel');if(!panel)return;
 panel.className='hmPanel intro740 transform742 transform1271';panel.style.backgroundImage="url('assets/royal-garden.webp')";panel.replaceChildren();
 const portrait=document.createElement('img');portrait.src='assets/ch-ribbon-casual.webp';portrait.alt='リボン（変身前）';
 const dialog=document.createElement('div');dialog.className='introDialog740';const who=document.createElement('strong');const line=document.createElement('p');const controls=document.createElement('div');controls.className='transformControls1271';
 const button=(label,fn)=>{const el=document.createElement('button');el.type='button';el.textContent=label;el.addEventListener('click',fn);return el};
 let i=0,choice=null,cgShown=false;
 const back=()=>{if(owner===s)(replay?hmDiary():home())};
 function render(){if(owner!==s||!app.contains(panel))return;
  const [speaker,text]=beats[i];who.textContent=speaker;line.textContent=i===7&&choice==='together'?'ミティと一緒なら、わたしも前に進める！':text;
  if(i>=9){if(!cgShown){portrait.src='assets/ch-ribbon-magic.webp';portrait.alt='魔法少女リボン';const cg=new Image();cg.src='assets/cg-transform743.webp';cg.alt='リボンの初変身CG';cg.className='transformCG743';cg.onload=()=>{if(owner!==s||!app.contains(panel)||cgShown)return;cgShown=true;portrait.replaceWith(cg);panel.classList.add('transformArt743');if(typeof cgUnlock710==='function')cgUnlock710('cg-transform743.webp',owner)};if(cg.complete&&cg.naturalWidth)cg.onload();}
   panel.classList.add('magicDone742');
  }else{if(cgShown){const img=document.createElement('img');img.src='assets/ch-ribbon-casual.webp';img.alt='リボン（変身前）';const old=panel.querySelector('.transformCG743');if(old)old.replaceWith(img);cgShown=false;}else portrait.src='assets/ch-ribbon-casual.webp';panel.classList.remove('magicDone742','transformArt743');}
  controls.replaceChildren();
  if(i===7&&choice===null){controls.append(button('みんなを守りたい',()=>{choice='protect';render()}),button('ミティと一緒なら',()=>{choice='together';render()}));}
  else controls.append(button(i===beats.length-1?(replay?'アルバムへ':'つぎへ'):'つぎへ',()=>{if(owner!==s)return;if(i===beats.length-1){replay?hmDiary():hmIntro302();return;}i++;if(i===9&&typeof HMAudio!=='undefined'&&typeof HMAudio.play==='function')HMAudio.play('transform');render()}));
  controls.append(button('‹ もどる',()=>{if(i===0){back();return;}i--;if(i===7)choice=null;render()}));
 }
 dialog.append(who,line,controls);panel.append(portrait,dialog);if(typeof HMMusic!=='undefined')HMMusic.start('story');render();
}
if(typeof firstMagic373==='function'&&typeof replayMagic374==='function'){
 firstMagic373=()=>scene(false);replayMagic374=()=>scene(true);
 window.HMFirstTransform1271=Object.freeze({integrated:true,beatCount:beats.length,asset:'assets/cg-transform743.webp',saveWrites:false});
}else window.HMFirstTransform1271=Object.freeze({integrated:false,reason:'intro entrypoints unavailable'});
})();
