import tempfile,pathlib,json,zipfile,io,wave,csv
from merge_voice import merge,digest,mapping
with tempfile.TemporaryDirectory() as t:
 r=pathlib.Path(t);(r/'engine').mkdir();(r/'assets/voice1107').mkdir(parents=True)
 a='assets/voice1107/'+'a'*64+'.wav';b='assets/voice1107/'+'b'*64+'.wav';k='["A","old"]';n='["B","new"]'
 buf=io.BytesIO()
 with wave.open(buf,'wb') as w:w.setparams((1,2,24000,0,'NONE',''));w.writeframes(b'\0\0'*100)
 raw=buf.getvalue();(r/a).write_bytes(raw)
 (r/'engine/voice1107.js').write_text('window.HMVoice1107 = '+json.dumps({k:a})+';');(r/'sw.js').write_text('const C = "manabi-network-first-dev1137:";\nconst assetHashes = Object.freeze('+json.dumps({a:digest(raw)})+');');(r/'index.html').write_text('dev1137');(r/'voice.csv').write_text('speaker,text\nB,new\n')
 def result(m,content=raw):
  with zipfile.ZipFile(r/'result.zip','w') as z:
   z.writestr('engine/voice1107.js','window.HMVoice1107 = '+json.dumps(m)+';');z.writestr('voice-cast.json','{}')
   for p in set(m.values()):z.writestr(p,content)
 def run():merge(r,r/'result.zip',r/'voice.csv',r/'delta.zip','dev1138')
 result({n:b});run()
 with zipfile.ZipFile(r/'delta.zip') as z:assert mapping(z.read('engine/voice1107.js'))=={k:a,n:b};assert digest(raw) in z.read('sw.js').decode();assert a not in z.namelist()
 (r/'delta.zip').unlink()
 for m,content in [({},raw),({k:b},raw),({n:a},raw),({n:'../bad.wav'},raw),({n:b},b'bad')]:
  result(m,content)
  try:run()
  except Exception:assert not (r/'delta.zip').exists()
  else:raise AssertionError('invalid result accepted')
 print('6 cases passed')
