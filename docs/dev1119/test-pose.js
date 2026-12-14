const assert=require("assert");
function friendPose1119(f,step){return step===1&&["aqua","flare"].includes(f)?f+"CasualWorried":null;}
for(const f of ["aqua","flare","flora","luna","stella"])for(let i=0;i<4;i++)assert.strictEqual(friendPose1119(f,i),i===1&&["aqua","flare"].includes(f)?f+"CasualWorried":null);console.log("20 cases passed");