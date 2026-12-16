"""Exact-line voice correction staging. Never edits the active game tree.
Find a line with search; stage a separately reviewed replacement WAV with stage.
The stage output is a patch tree, to be incorporated in the next verified release.
"""
import argparse,csv,hashlib,io,json,re,wave
from pathlib import Path

def sha(b):return hashlib.sha256(b).hexdigest()
def key(w,t):return json.dumps([w,t],ensure_ascii=False,separators=(',',':'))
def load(root,ledger):
    rows=list(csv.DictReader(ledger.open(encoding='utf-8-sig',newline='')))
    js=(root/'engine/voice1107.js').read_text(encoding='utf-8')
    mapping=json.loads(js.split('=',1)[1].strip().removesuffix(';'))
    if len(rows)!=len(mapping) or len({key(r['speaker'],r['text']) for r in rows})!=len(rows):raise ValueError('台帳キー不一致')
    if any(mapping.get(key(r['speaker'],r['text']))!=r['path'] for r in rows):raise ValueError('台帳と再生対応表の不一致')
    return rows,mapping

def stage(root,ledger,out,who,text,reading,wav):
    rows,mapping=load(root,ledger); k=key(who,text)
    if k not in mapping:raise ValueError('話者・本文の完全一致が必要です')
    if not reading.strip():raise ValueError('正しい読みを記録してください')
    old=mapping[k]; row=next(r for r in rows if key(r['speaker'],r['text'])==k)
    if not re.fullmatch(r'assets/voice1107/[0-9a-f]{64}\.wav',old):raise ValueError('既存パス異常')
    if sha((root/old).read_bytes())!=row['sha256']:raise ValueError('元音声ハッシュ不一致')
    raw=wav.read_bytes(); digest=sha(raw)
    if digest==row['sha256']:raise ValueError('元音声と同一です')
    with wave.open(io.BytesIO(raw)) as w:
        if (w.getnchannels(),w.getsampwidth(),w.getframerate(),w.getcomptype())!=(1,2,24000,'NONE') or not w.getnframes():raise ValueError('24kHz/16bit/mono PCM WAV が必要です')
        if not any(w.readframes(w.getnframes())):raise ValueError('無音ファイル')
    new='assets/voice1107/'+digest+'.wav'
    if new in mapping.values() or (root/new).exists():raise ValueError('他の音声と同じパスを共有しないでください')
    sw=(root/'sw.js').read_text(encoding='utf-8'); match=re.search(r'const assetHashes = Object\.freeze\((\{[^\n]+\})\);',sw)
    if not match:raise ValueError('SWハッシュ表を取得できません')
    hashes=json.loads(match[1]);
    if hashes.get(old)!=row['sha256'] or new in hashes:raise ValueError('SWハッシュ不一致')
    mapping[k]=new;hashes[new]=digest;row.update(path=new,sha256=digest,status='個別読み修正・採用候補')
    sw=sw[:match.start(1)]+json.dumps(hashes,ensure_ascii=False,separators=(',',':'))+sw[match.end(1):]
    # Do not remove old WAV/hash. A later release may prune it only after restoration checks.
    if out.exists():raise ValueError('出力先は新規ディレクトリを指定してください')
    out.mkdir(parents=True)
    def put(path,data):
        p=out/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(data)
    put(new,raw);put('engine/voice1107.js',('window.HMVoice1107 = '+json.dumps(mapping,ensure_ascii=False)+';\n').encode());put('sw.js',sw.encode())
    b=io.StringIO(newline='');writer=csv.DictWriter(b,fieldnames=list(rows[0]));writer.writeheader();writer.writerows(rows);put('音声管理台帳.csv',b.getvalue().encode('utf-8-sig'))
    put('読み修正記録.json',json.dumps(dict(speaker=who,text=text,reading=reading,old_path=old,new_path=new,sha256=digest,status='採用候補・聴取と次版統合要'),ensure_ascii=False,indent=2).encode())
    return new

def main():
    p=argparse.ArgumentParser();p.add_argument('--root',type=Path,required=True);p.add_argument('--ledger',type=Path,required=True); sub=p.add_subparsers(dest='command',required=True)
    q=sub.add_parser('search');q.add_argument('query');q.add_argument('--speaker')
    q=sub.add_parser('stage');q.add_argument('--speaker',required=True);q.add_argument('--text',required=True);q.add_argument('--reading',required=True);q.add_argument('--wav',type=Path,required=True);q.add_argument('--out',type=Path,required=True)
    a=p.parse_args()
    if a.command=='search':
        rows,_=load(a.root,a.ledger)
        for r in rows:
            if a.query in r['text'] and (not a.speaker or a.speaker==r['speaker']):print(json.dumps(r,ensure_ascii=False))
    else:print(stage(a.root,a.ledger,a.out,a.speaker,a.text,a.reading,a.wav))
if __name__=='__main__':main()
