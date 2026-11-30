const assert=require('node:assert/strict');const group=require('../engine/school416.js');
for(const k of ['hira','kata','word','kanji','read','trace','read43','order','particles','smallkana','categories','sentence','storylang','explainlang','listenread','kanji47_4','reverse48_6'])assert.equal(group(`school415Start('${k}')`),'language',k);
for(const k of ['word44','add344','sub344','time44','volume44','angle45','circle45'])assert.equal(group(`schoolStart394('${k}')`),'math',k);
for(const a of ['letterStart395()','goalLetter414()','libraryStart55(s.grade)'])assert.equal(group(a),'language');
