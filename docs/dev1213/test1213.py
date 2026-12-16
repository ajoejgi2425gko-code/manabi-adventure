import importlib.util,tempfile,json,hashlib,csv,io,wave,struct
from pathlib import Path
p=Path('/tmp/hm');ledger=p/'docs/dev1212/音声管理台帳.csv';spec=importlib.util.spec_from_file_location('correction',p/'tools/voice-correction.py');mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
rows,m=mod.load(p,ledger);assert len(rows)==3022
with tempfile.TemporaryDirectory() as tmp:
 t=Path(tmp);w=t/'mock.wav';buf=io.BytesIO()
 with wave.open(buf,'wb') as f:f.setparams((1,2,24000,0,'NONE','not compressed'));f.writeframes(struct.pack('<100h',*range(100)))
 w.write_bytes(buf.getvalue());r=rows[0];out=t/'out';new=mod.stage(p,ledger,out,r['speaker'],r['text'],'テスト専用・実音声ではない',w);rr,mm=mod.load(out,out/'音声管理台帳.csv');assert len(rr)==3022 and sum(m[k]!=mm[k] for k in m)==1;assert sum(a!=b for a,b in zip(rows,rr))==1;assert (out/new).read_bytes()==w.read_bytes();assert mod.sha((p/r['path']).read_bytes())==r['sha256'];assert mod.sha((out/new).read_bytes())==rr[0]['sha256'];assert '"'+new+'"' in (out/'sw.js').read_text();
 for who,text,reading,wav in [('誤話者',r['text'],'テスト',w),(r['speaker'],'存在しない本文','テスト',w),(r['speaker'],r['text'],'',w),(r['speaker'],r['text'],'テスト',p/r['path'])]:
  try:mod.stage(p,ledger,t/'reject',who,text,reading,wav);raise AssertionError('must reject')
  except ValueError:assert not (t/'reject').exists()
print('3022 map keys; one targeted staged mapping/ledger; old audio unchanged; four invalid inputs rejected. Test WAV discarded.')
