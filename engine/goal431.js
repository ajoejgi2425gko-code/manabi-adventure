// Keep a single shopping goal even when switching between furniture and dresses.
const setDress431=setDressGoal315;
setDressGoal315=function(){if(!dressOwned314())s.hmGoal349=null;return setDress431()};
const setDecor431=hmSetGoal297;
hmSetGoal297=function(id){if(Object.hasOwn(HMEconomy.prices,id)&&!hmState().kingdom.owned.includes(id))s.hmGoal349=null;return setDecor431(id)};
