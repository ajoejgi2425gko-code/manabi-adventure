/* dev1278: Flora event proposal with safety gates; no automatic replacement of unverified canonical story. */
(()=>{'use strict';
const proposal=Object.freeze({
 character:'フローラ',theme:'小さな命を守る勇気',status:'proposal_not_integrated',
 beats:Object.freeze([
  ['フローラ','花たちの声が、いつもより小さく聞こえるの。'],
  ['リボン','この庭に何が起きているんだろう？'],
  ['フローラ','わたし、怖い。でも、このまま見過ごしたくない。'],
  ['ミティ','フローラの魔法石が光ってる！'],
  ['フローラ','お願い、みんなの命を守る力を貸して！'],
  ['アクア','水の力で、花の根を支えるね。'],
  ['フレア','わたしは冷たい影を追い払う！'],
  ['フローラ','一輪ずつでも、また咲かせてみせる。'],
  ['リボン','みんなで守ったお庭だね。'],
  ['フローラ','うん。みんなの力で咲いた花だよ。']
 ])
});
// Do not guess episode IDs: preserve the canonical episode sequence and rewards.
// A future verified chapter-three mapping must explicitly opt in to integration.
window.HMFloraProposal1278=proposal;
})();