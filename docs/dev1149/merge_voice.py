"""Validate a VOICEVOX result and emit a delta, without modifying the base game."""
import argparse,csv,hashlib,io,json,pathlib,re,wave,zipfile

def digest(b):return hashlib.sha256(b).hexdigest()
def mapping(raw):
 s=raw.decode('utf-8').strip();assert s.startswith('window.HMVoice1107 = ') and s.endswith(';')
 def unique(pairs):
  out={}
  for k,v in pairs:
   if k in out:raise ValueError('duplicate key')
   out[k]=v
  return out
 return json.loads(s.split('=',1)[1].strip()[:-1],object_pairs_hook=unique)
def merge(root,result,ledger,out,target):
 root=pathlib.Path(root);out=pathlib.Path(out)
 if out.exists():raise ValueError('output already exists')
 if not re.fullmatch(r'dev\d+',target):raise ValueError('invalid target')
 old=mapping((root/'engine/voice1107.js').read_bytes());sw=(root/'sw.js').read_text();index=(root/'index.html').read_text();base=re.search(r'manabi-network-first-(dev\d+):',sw).group(1)
 if int(target[3:])<=int(base[3:]):raise ValueError('target must advance')
 expected={json.dumps([x['speaker'],x['text']],ensure_ascii=False,separators=(',',':')) for x in csv.DictReader(open(ledger,encoding='utf-8-sig'))}
 if expected & old.keys():raise ValueError('ledger overlaps existing audio')
 match=re.search(r'const assetHashes = Object.freeze\((\{[^\n]*\})\);',sw);hashes=json.loads(match.group(1));files={}
 for path in set(old.values()):
  if digest((root/path).read_bytes())!=hashes.get(path):raise ValueError('existing audio integrity: '+path)
 with zipfile.ZipFile(result) as z:
  if len(z.namelist())!=len(set(z.namelist())) or z.testzip():raise ValueError('invalid ZIP')
  new=mapping(z.read('engine/voice1107.js'))
  if set(new)!=expected or set(new)&old.keys():raise ValueError('missing, unexpected or overlapping lines')
  if set(z.namelist())!=set(new.values())|{'engine/voice1107.js','voice-cast.json'}:raise ValueError('unexpected ZIP entries')
  for path in set(new.values()):
   if not re.fullmatch(r'assets/voice1107/[0-9a-f]{64}\.wav',path) or (root/path).exists():raise ValueError('invalid or existing path')
   raw=z.read(path)
   with wave.open(io.BytesIO(raw)) as w:
    if not w.getnframes() or len(w.readframes(w.getnframes()))!=w.getnframes()*w.getsampwidth()*w.getnchannels():raise ValueError('invalid WAV')
   files[path]=raw;hashes[path]=digest(raw)
  files[f'docs/{target}/voice-cast.json']=z.read('voice-cast.json')
 files['engine/voice1107.js']=('window.HMVoice1107 = '+json.dumps(old|new,ensure_ascii=False)+';\n').encode()
 if 'engine/voice1107.js' in hashes:hashes['engine/voice1107.js']=digest(files['engine/voice1107.js'])
 files['sw.js']=(sw[:match.start(1)]+json.dumps(hashes,ensure_ascii=False,separators=(',',':'))+sw[match.end(1):]).replace('manabi-network-first-'+base+':','manabi-network-first-'+target+':').encode()
 if base not in index:raise ValueError('index version missing')
 files['index.html']=index.replace(base,target).encode()
 for p in pathlib.Path(ledger).parent.glob('最新*'):files[f'docs/{target}/{p.name}']=p.read_bytes()
 files[f'docs/{target}/引き継ぎ.md']=f'{base} → {target}: 既存{len(old)}件保持、新規{len(new)}件統合。ブラウザ・聴感未検証。'.encode()
 files[f'docs/{target}/検証結果.md']='ZIP CRC、既存音声SHA、収録対象完全一致、WAVフレーム、パス衝突検査合格。'.encode()
 manifest={'from':base,'to':target,'added':[p for p in files if not (root/p).exists()],'modified':[p for p in files if (root/p).exists()],'deleted':[],'sha256':{p:digest(v) for p,v in files.items()}}
 tmp=out.with_suffix('.tmp')
 with zipfile.ZipFile(tmp,'w',zipfile.ZIP_DEFLATED) as z:
  for p,v in files.items():z.writestr(p,v)
  z.writestr('delta-manifest.json',json.dumps(manifest,ensure_ascii=False,indent=2))
 with zipfile.ZipFile(tmp) as z:
  assert z.testzip() is None and all(digest(z.read(p))==h for p,h in manifest['sha256'].items())
 tmp.replace(out)
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('root');p.add_argument('result');p.add_argument('ledger');p.add_argument('out');p.add_argument('target');merge(**vars(p.parse_args()))
