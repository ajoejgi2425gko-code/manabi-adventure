"""Local VOICEVOX export kit. Python 3 standard library only; WAV output."""
import csv,json,hashlib,urllib.request,urllib.parse,pathlib,sys,zipfile,io,wave
ROOT=pathlib.Path(__file__).resolve().parent
BASE='http://127.0.0.1:50021'
def request(path,params=None,data=None):
    url=BASE+path+('?' + urllib.parse.urlencode(params) if params else '')
    return urllib.request.urlopen(urllib.request.Request(url,data=data,headers={'Content-Type':'application/json'}),timeout=180).read()
def rows():
    return list(csv.DictReader((ROOT/'voice.csv').open(encoding='utf-8-sig')))
def main():
    speakers=json.loads(request('/speakers'))
    styles={s['id']: f"{p['name']} / {s['name']}" for p in speakers for s in p['styles']}
    (ROOT/'speakers.json').write_text(json.dumps(styles,ensure_ascii=False,indent=2),encoding='utf-8')
    if '--list' in sys.argv:
        print('speakers.json created');return
    cast=json.loads((ROOT/'cast.json').read_text(encoding='utf-8-sig'))
    scales=json.loads((ROOT/"styles.json").read_text())
    profiles=cast
    def norm(s):
        import unicodedata
        return unicodedata.normalize('NFKC',s).replace(' ','')
    cast={}
    for who,p in profiles.items():
        matches=[s['id'] for a in speakers for s in a['styles'] if norm(a['name'])==norm(p['name']) and norm(s['name'])==norm(p['style'])]
        if len(matches)!=1: raise ValueError(f"話者が見つかりません: {who} {p['name']} {p['style']}")
        cast[who]=matches[0]
    missing=set(r['speaker'] for r in rows())-cast.keys()
    if missing or any(type(v)!=int or v not in styles for v in cast.values()):raise ValueError('Choose valid style IDs in cast.json: '+str(missing))
    def valid_wav(path):
        try:
            with wave.open(str(path)) as w:
                n=w.getnframes();return n>0 and len(w.readframes(n))==n*w.getnchannels()*w.getsampwidth()
        except (OSError, EOFError, wave.Error):return False
    out=ROOT/'audio';out.mkdir(exist_ok=True); manifest={}
    for i,r in enumerate(rows(),1):
        profile=dict(profiles[r["speaker"]])
        speed,tone=scales[r["emotion"]]
        profile["speedScale"]=round(profile["speedScale"]*speed,3)
        profile["intonationScale"]=min(2,round(profile["intonationScale"]*tone,3))
        who,t=r['speaker'],r['text']; sid=cast[who]; key=json.dumps([who,t],ensure_ascii=False,separators=(',',':')); name=hashlib.sha256((str(sid)+json.dumps(profile,sort_keys=True)+key+r['reading']).encode()).hexdigest()+'.wav'; dest=out/name
        if not valid_wav(dest):
            q=json.loads(request('/audio_query',{'text':r['reading'],'speaker':sid},b'')); q.update({k:v for k,v in profile.items() if k not in ('name','style')}); raw=request('/synthesis',{'speaker':sid},json.dumps(q).encode())
            with wave.open(io.BytesIO(raw)) as w:
                if not w.getnframes():raise ValueError('empty WAV')
            tmp=dest.with_suffix('.tmp');tmp.write_bytes(raw);tmp.replace(dest)
        if not valid_wav(dest):raise ValueError('invalid WAV')
        manifest[key]='assets/voice1107/'+name;print(f'{i}/{len(rows())} {who}',flush=True)
    tmp=ROOT/'voice-delta1259.tmp'; final=ROOT/'voice-delta1259.zip'
    with zipfile.ZipFile(tmp,'w',zipfile.ZIP_DEFLATED) as z:
        for path in sorted(set(manifest.values())):z.write(out/pathlib.Path(path).name,path)
        z.writestr('voice-delta1259.json',json.dumps(manifest,ensure_ascii=False))
        z.writestr('voice-cast.json',json.dumps({k:{'id':v,'style':styles[v],'profile':profiles[k]} for k,v in cast.items()},ensure_ascii=False,indent=2))
    tmp.replace(final);print(final)
if __name__=='__main__':main()
