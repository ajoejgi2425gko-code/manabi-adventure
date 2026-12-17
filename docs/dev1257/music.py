# Original synthesized BGM sketches. Run in a temporary directory with engine path as argv[1].
import numpy as np, scipy.signal as sig, scipy.io.wavfile as wav, subprocess as sp,re,json,sys
from pathlib import Path
R=44100
rng=np.random.default_rng(1257)
src=Path(sys.argv[1],'hm-music.js').read_text()
seq,chords=[json.loads(x) for x in re.findall(r'story:(\[.*?\])(?=,adventure|,\n)',src)]
clips=[]
def put(t,y,p):
 i=round(t*R);n=min(len(y),len(buf)-i)
 if n>0:buf[i:i+n]+=y[:n,None]*np.sqrt([1-p,p])
def note(n,t,d,v,k,p=.5):
 if not n:return
 f=440*2**((n-69)/12);x=np.arange(int(R*d))/R
 if k in ('box','base'):
  for m,w,z in [(1,1,1),(2,.22,.42),(3,.07,.24)] if k=='box' else [(1,1,1),(2,.1,.46)]:
   e=np.where(x<.012,.0001+(v*w-.0001)*x/.012,v*w*(.0001/(v*w))**((x-.012)/(z*d-.012)))
   put(t,np.sin(2*np.pi*f*m*x)*e*(x<z*d),p)
  return
 if k=='drum':
  y=np.sin(2*np.pi*(f*x+1.8*(1-np.exp(-38*x))))*np.exp(-10*x)+rng.normal(size=len(x))*.24*np.exp(-85*x)
  put(t,v*y,p);return
 sustained=k in ('wind','bow')
 a={'wind':.043,'bow':.096,'pluck':.004,'piano':.003}[k]
 env=(1-np.exp(-x/a))*np.clip((d-x)/(.12 if sustained else .18),0,1)**1.5
 if not sustained:env*=np.exp(-x*(10 if k=='pluck' else 1.55))
 h={'wind':[1,.25,.39,.075,.09,.03],'bow':[1,.58,.47,.33,.21,.15,.12,.1,.05,.04,.04,.03],'pluck':[1,.53,.27,.08,.16],'piano':[1,.48,.33,.13,.07,.03,.026]}[k]
 for delta in ([-.004,-.001,.002,.0045] if k=='bow' else [0,.0013] if k=='piano' else [0]):
  phase=f*((1+delta)*x+(.000105*np.sin(2*np.pi*(5.1+delta*100)*x)*np.minimum(1,x*4) if sustained else 0))
  y=sum(w*np.sin(2*np.pi*m*phase*(1+(.00009*m*m if k=='piano' else 0)))*np.exp(-x*(m-1)*(.08 if sustained else 1.8)) for m,w in enumerate(h,1))
  put(t,v*env*y,p+delta*39)
def done(i):
 if i:
  for q in range(2):
   x=np.arange(R*2)/R
   ir=sig.lfilter([.16],[1,-.84],rng.normal(size=len(x)))*np.exp(-x*(3 if i==2 else 5))*(x>.018)
   buf[:,q]+=.28*sig.fftconvolve(buf[:,q],ir/np.linalg.norm(ir))[:len(buf)]
 buf[-R:]*=np.linspace(1,0,R)[:,None]
 y=buf/np.max(abs(buf))*.85
 wav.write('raw.wav',R,np.int16(32767*y))
 def measure():
  log=sp.run(['ffmpeg','-i','raw.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
  return float(re.findall(r'I:\s*(-?[0-9.]+) LUFS',log)[-1])
 y*=10**((-23-measure())/20);assert abs(y).max()<.98
 wav.write('raw.wav',R,np.int16(y*32767));print(i,measure(),round(abs(y).max(),3),len(y)/R)
 clips.extend([y,np.zeros((R,2))])
buf=np.zeros((R*15,2))
for j,n in enumerate(seq):
 t=j*.43;c=chords[j//4];note(n,t,.65 if j%4==0 else .48,.034,'box')
 if j%4==0:note(c[0]-12,t,.95,.018,'base');note(c[1],t+.025,.65,.009,'base')
 if j%4==2:note(c[2],t,.58,.011,'base')
done(0)
buf=np.zeros((R*16,2))
for i,(b,m) in enumerate(zip([48,43,45,40,41,48,43,48],[[76,79,0,81,79,76],[74,0,71,74,0,0],[72,76,0,79,76,72],[71,0,67,0,0,0],[69,72,77,81,0,79],[76,0,72,0,76,79],[81,79,74,71,74,0],[72,0,0,0,0,0]])):
 t=i*1.8
 for j,n in enumerate(m):note(n,t+j*.3,.57 if j<5 and not m[j+1] else .265,.32 if j%3==0 else .25,'wind',.4)
 for j in [0,2,3,5]:note(b+[0,0,7,15+(b not in [45,40]),0,7][j],t+j*.3,.52,.42 if j==0 else .22,'pluck',.65)
done(1)
buf=np.zeros((R*19,2))
for i,(ch,m) in enumerate(zip([[45,52,60],[41,48,57],[48,55,64],[43,50,59],[38,45,53],[40,47,56],[45,52,60]],[[76,79],[0,76],[74,72],[71,0],[69,76],[74,71],[72,69]])):
 t=i*2.32
 for j,n in enumerate(ch):note(n,t+j*.295,2.9,.18-j*.028,'piano',.31)
 for j,n in enumerate(m):note(n,t+.78+j*(.58 if i!=3 else .85),2.7,.21-j*.035,'piano',.63)
done(2)
buf=np.zeros((R*18,2))
for i,(b,m) in enumerate(zip([38,34,41,36,38,34,36,38],[[69,72,74],[77,76,74],[72,69,65],[67,72,76],[81,79,77],[74,77,82],[79,76,72],[74,0,0]])):
 t=2*i
 for j,n in enumerate(m):note(n,t+[0,.53,1][j],1.85 if i==7 else [.62,.56,1.09][j],.144,'bow',.37)
 for j in [0,1,3,4,6]:note(b+(7 if j in (1,6) else 12 if j==3 else 0),t+j*.25,.315,.19 if j%4==0 else .115,'bow',.64)
 for j in ([0,3,6] if i%2 else [0,4]):note(b,t+j*.25,.55,.47,'drum')
done(3)
wav.write('suite.wav',R,np.int16(np.concatenate(clips[:-1])*32767))
