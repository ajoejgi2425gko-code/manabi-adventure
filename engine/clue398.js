const HMClue398={pond:['アクア','泉の 水が とまったよ。お庭の 花が しおれているの。','どこを たすけに いく？','泉','港','広場'],lantern:['フレア','広場の あかりが きえたよ。みんなが 道に まよっているの。','どこに あかりを とどける？','広場','泉','港'],tree:['フローラ','花時計の 花が ひらかないの。森で まっているね。','どこで まっている？','森','港','学校'],dream:['ルーナ','夢の 道が くらいの。月の 光を とどけてね。','なにを とどける？','月の 光','花の たね','水'],star:['ステラ','灯台の 光が きえたよ。船が 港に かえれないの。','なにを 光らせる？','灯台','花時計','学校']};
if(typeof module!=='undefined')module.exports=HMClue398;
if(typeof hmAdventureRender!=='undefined'){
const render398=hmAdventureRender;hmAdventureRender=function(message=''){render398(message);const a=hmAdventureRun,b=app.querySelector('.battle338'),q=HMClue398[a?.run.id];if(!b||!q||a.clue398||hmState().adventure.cleared.includes(a.run.id))return;const box=document.createElement('section');
 box.className='adventureLetter1298';
 box.textContent='💌 '+q[0]+'からの おてがみ　'+q[1];
 b.prepend(box);};
function clueAnswer398(btn){const a=hmAdventureRun,q=HMClue398[a?.run.id],box=btn.closest('.clue398');if(!box||!q||a.owner!==s||a.clue398)return;if(btn.dataset.answer!==q[3]){box.querySelector('[role=status]').textContent='もういちど おてがみを よもう。';return}a.clue398=true;hmAdventureRender('せいかい！ たすけに いこう！');}
}
