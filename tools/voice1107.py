"""Generate only after speaker IDs and terms have been approved. Run from game root."""
import csv,json,hashlib,urllib.request,urllib.parse,subprocess,pathlib,sys
root=pathlib.Path(__file__).resolve().parents[1]
cast=json.loads(pathlib.Path(sys.argv[1]).read_text()); base='http://127.0.0.1:50021'
manifest={}; out=root/'assets/voice1107';out.mkdir(exist_ok=True)
for row in csv.DictReader((root/'docs/dev1107/voice.csv').open(encoding='utf-8')):
 who,text=row['speaker'],row['text']; speaker=cast.get(who)
 if speaker is None:continue
 key=json.dumps([who,text],ensure_ascii=False,separators=(',',':')); name=hashlib.sha256((str(speaker)+key).encode()).hexdigest()+'.ogg'; dest=out/name
 if not dest.exists():
  query=urllib.request.urlopen(urllib.request.Request(base+'/audio_query?'+urllib.parse.urlencode({'text':text,'speaker':speaker}),data=b''),timeout=60).read()
  wav=urllib.request.urlopen(urllib.request.Request(base+'/synthesis?'+urllib.parse.urlencode({'speaker':speaker}),data=query,headers={'Content-Type':'application/json'}),timeout=120).read()
  tmp=dest.with_suffix('.tmp.ogg');subprocess.run(['ffmpeg','-y','-f','wav','-i','pipe:0','-c:a','libopus','-b:a','32k',str(tmp)],input=wav,check=True);tmp.replace(dest)
 manifest[key]='assets/voice1107/'+name
(root/'engine/voice1107.js').write_text('window.HMVoice1107 = '+json.dumps(manifest,ensure_ascii=False)+';\n')
# Before release, register generated audio in SW corePaths and add approved credits.
