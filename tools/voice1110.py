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
    missing=set(r['speaker'] for r in rows())-cast.keys()
    if missing or any(type(v)!=int or v not in styles for v in cast.values()):raise ValueError('Choose valid style IDs in cast.json: '+str(missing))
    out=ROOT/'audio';out.mkdir(exist_ok=True); manifest={}
    for i,r in enumerate(rows(),1):
        who,t=r['speaker'],r['text']; sid=cast[who]; key=json.dumps([who,t],ensure_ascii=False,separators=(',',':')); name=hashlib.sha256((str(sid)+key).encode()).hexdigest()+'.wav'; dest=out/name
        if not dest.exists():
            q=request('/audio_query',{'text':t,'speaker':sid},b''); raw=request('/synthesis',{'speaker':sid},q)
            with wave.open(io.BytesIO(raw)) as w:
                if not w.getnframes():raise ValueError('empty WAV')
            tmp=dest.with_suffix('.tmp');tmp.write_bytes(raw);tmp.replace(dest)
        with wave.open(str(dest)) as w:
            if not w.getnframes():raise ValueError('empty WAV')
        manifest[key]='assets/voice1107/'+name;print(f'{i}/{len(rows())} {who}',flush=True)
    tmp=ROOT/'voice-result.tmp'; final=ROOT/'voice-result.zip'
    with zipfile.ZipFile(tmp,'w',zipfile.ZIP_DEFLATED) as z:
        for path in sorted(set(manifest.values())):z.write(out/pathlib.Path(path).name,path)
        z.writestr('engine/voice1107.js','window.HMVoice1107 = '+json.dumps(manifest,ensure_ascii=False)+';\n')
        z.writestr('voice-cast.json',json.dumps({k:{'id':v,'style':styles[v]} for k,v in cast.items()},ensure_ascii=False,indent=2))
    tmp.replace(final);print(final)
if __name__=='__main__':main()
