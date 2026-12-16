const fs=require('fs'),path=require('path'),vm=require('vm');
const root=process.argv[2]||'.';
const c=vm.createContext({window:{},gradeMenu45(){},next(){},elapsed(){}});
vm.runInContext(fs.readFileSync(path.join(root,'engine/dev998.js'),'utf8'),c);
const a=c.window.HMAssessment998;const banks=Object.fromEntries(a.keys().map(k=>[k,[...a.questions(k,true),...a.questions(k,false)]]));
process.stdout.write(JSON.stringify(banks));
