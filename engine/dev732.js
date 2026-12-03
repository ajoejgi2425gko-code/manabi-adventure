/* dev732: reward credit for questions saved by learned magic, without increasing XP or paying for overkill. */
const HMBattleReward732={jewels(hp,after,base,pet=0){if(!Number.isInteger(hp)||!Number.isInteger(after)||hp<=after||![1,3].includes(base))return 0;const old=Math.max(0,Math.ceil((hp-pet)/base)),next=Math.ceil(after/base);return 10*Math.max(1,old-next)}};
if(typeof module!=='undefined')module.exports=HMBattleReward732;
