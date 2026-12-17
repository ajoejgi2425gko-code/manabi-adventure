import tempfile,io,zipfile,wave,json,contextlib
from pathlib import Path
import voice
src=voice.ROOT
with tempfile.TemporaryDirectory() as tmp:
 voice.ROOT=p=Path(tmp)
 for n in ['cast.json','styles.json','voice.csv']:(p/n).write_bytes((src/n).read_bytes())
 names=sorted(set(x['name'] for x in json.loads((p/'cast.json').read_text()).values()))
 rows=voice.rows();calls=[]
 def fake(path,params=None,data=None):
  if path=='/speakers':return json.dumps([dict(name=n,styles=[dict(name='ノーマル',id=j)]) for j,n in enumerate(names)])
  if path=='/audio_query':
   assert rows[len(calls)]['reading']==params['text'];calls.append(params);return '{}'
  assert path=='/synthesis' and json.loads(data)['intonationScale']<=2
  b=io.BytesIO()
  with wave.open(b,'wb') as w:w.setparams((1,2,24000,0,'NONE',''));w.writeframes(bytes(48))
  return b.getvalue()
 voice.request=fake
 with contextlib.redirect_stdout(io.StringIO()):voice.main();voice.main()
 with zipfile.ZipFile(p/'voice-delta1259.zip') as z:
  assert 'engine/voice1107.js' not in z.namelist()
  m=json.loads(z.read('voice-delta1259.json'));assert len(set(m.values()))==len(calls)==32
  for r in rows:assert m[json.dumps([r['speaker'],r['text']],ensure_ascii=False,separators=(',',':'))] in z.namelist()
 print('PASS simulated batch, manifest, cache reuse')
