const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync(__dirname+'/../engine/part-20.js','utf8');const match=vm.runInNewContext(s.slice(s.indexOf('function traceMatch600'),s.indexOf('function traceOpen122'))+';traceMatch600');
const line=[[50,50],[150,50],[250,50]],bend=[[50,50],[150,50],[150,150]];
for(const [name,p,g,ok] of [['exact',line,line,true],['slight offset',[[52,55],[150,58],[248,54]],line,true],['tap',[[50,50],[51,51]],line,false],['reverse',line.slice().reverse(),line,false],['off guide',[[50,50],[150,150],[250,50]],line,false],['partial',line.slice(0,2),line,false],['bend',bend,bend,true],['shortcut',[bend[0],bend[2]],bend,false],['scribble',[[50,50],[200,50],[70,50],[250,50]],line,false]])test(name,()=>assert.equal(match(p,g),ok));
const ring=Array.from({length:81},(_,i)=>[200+20*Math.cos(i*Math.PI/40),100+20*Math.sin(i*Math.PI/40)]);
test('handakuten closed loop',()=>assert.equal(match(ring,ring),true));
test('handakuten reverse',()=>assert.equal(match(ring.slice().reverse(),ring),false));
test('handakuten incomplete',()=>assert.equal(match(ring.slice(0,41),ring),false));
