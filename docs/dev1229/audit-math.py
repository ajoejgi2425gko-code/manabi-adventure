from fractions import Fraction as F
from collections import Counter
from math import gcd,lcm
from statistics import median
import json,re,sys,pathlib,subprocess
root=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.')
source=pathlib.Path(__file__).parent/'extract-bank.cjs'
banks=json.loads(subprocess.check_output(['node',str(source),str(root)]))
# Grade membership comes from the previous course audit, not the answer data.
rows=json.loads((root/'probe.json').read_text())['rows']
math={r['k'] for r in rows if r['t']=='math'}
assert len(banks)==160 and len(math)==112
def numeric(x):
 try:return F(str(x))
 except (ValueError,ZeroDivisionError):return None
def check(k,p,opts):
 n=[F(x) for x in re.findall(r'\d+(?:\.\d+)?',p)]
 # arithmetic uses only parsed operands and operator in displayed question
 m=re.match(r'^\s*(\d+(?:\.\d+)?(?:/\d+)?)\s*([＋−×÷])\s*(\d+(?:\.\d+)?(?:/\d+)?)\s*は？',p)
 if m:
  a,o,b=m.groups();a,b=F(a),F(b)
  return {'＋':lambda:a+b,'−':lambda:a-b,'×':lambda:a*b,'÷':lambda:a/b}[o]()
 if k=='compare':return max(n)
 if k=='big46':return n[0]*10000
 if k=='ratio45':
  a,b=map(int,n);g=gcd(a,b);return f'{a//g} : {b//g}'
 if k=='circle45':return n[0]**2*n[1]
 if k in ('prism994','prism986','para980','area45','cyl46','scale980','order6data980'):return n[0]*n[1]
 if k in ('fraction93','half79'):return n[0]*n[2]/n[1]
 if k=='rem46':return n[0]%n[1]
 if k in ('tri46','rhombus986'):return n[0]*n[1]/2
 if k=='unit46':return n[0]/n[1]*n[2]
 if k=='prop46':return n[0]*n[1]
 if k=='speed46':return n[0]*n[1] if p.startswith('時速') else n[0]/n[1]
 if k=='length44':return n[0]*10 if 'cm は' in p else n[0]/10
 if k=='time44':return n[0]*60 if '時間は' in p else n[0]/60
 if k=='volume44':return n[0]/10 if 'dL は' in p else n[0]*10
 if k=='word44':return n[1]*n[2]/n[0]
 if k in ('place46','num79'):return sum(n[i]*n[i+1] for i in range(0,len(n),2))
 if k in ('clock46','elapsed93'):
  assert 0<=n[1]<60 and 0<=n[3]<60
  return (n[2]-n[0])*60+n[3]-n[1]
 if k=='weight46':return n[0]*1000 if 'kg は' in p else n[0]/1000
 if k=='perim46':return 2*sum(n)
 if k=='mulrev986':return n[1]/n[0]
 if k=='circle3986':return 2*n[0]
 if k=='areaL986':return n[0]*n[1]+n[2]*n[3]
 if k=='fracmixed986':return n[0]+n[1]/n[2]
 if k=='poly986':return (n[0]-2)*180
 if k=='percentback986':return n[1]*100/n[0]
 if k=='circlelen986':return n[0]*n[1]
 if k=='mode986':
  counts=Counter(n);assert len(set(counts.values()))>1;return counts.most_common(1)[0][0]
 if k=='book1':return n[0] if 'りんごは' in p else n[1]
 if k=='book2':return n[0]-n[1]+1
 if k in ('book3','book9','table980'):return sum(n)
 if k in ('book4','book7'):return n[0]-n[1]
 if k=='book5':return min(n) if 'みじかい' in p else max(n)
 if k=='book6':return n[1]-n[0]
 if k=='book8':return f'{n[0]}じ'+('はん' if n[-1]==6 else '')
 if k=='book10':return abs(n[0]-n[1])
 if k=='book14':return n[0]*n[1]+n[2]
 if k=='book15':return min(n) if 'せまい' in p else max(n)
 if k=='book16':return n[0]*5
 if k=='book17':return n[0]+n[1]-n[2]
 if k=='big3digit980':return n[0]*10000*n[1]+n[2]*1000
 if k=='multiple980':return lcm(*map(int,n))
 if k=='divisor980':return gcd(*map(int,n))
 if k=='inverse980':return n[0]/n[1]
 if k=='ratio6part980':return n[0]*n[3]/(n[1]+n[2])
 if k=='mean6data980':return median(n)
 if k=='length980':return 1000*n[0]+n[1]
 if k=='time980':return 60*n[0]+n[1]
 if k=='round980':return ((n[0]+50)//100)*100
 if k=='areaunit980':return n[0]*100**2
 if k=='angletri980':return 90-n[0]
 if k=='trap980':return (n[0]+n[1])*n[2]/2
 if k=='count':return p.count('●')
 if k=='avg45':return sum(n)/len(n)
 if k=='volume45':return n[0]*n[1]*n[2]
 if k=='percent46':return n[0]/100
 if k in ('table79','bar990'):
  if 'ぜんぶ' in p:return sum(n)
  return ['赤','青','黄'][n.index(min(n) if '少ない' in p else max(n))]
 if k=='line990':return n[1]-n[2] if '減った' in p else n[1]-n[0]
 if k=='rate990':return n[0 if '赤の割合' in p else 1]*100/sum(n)
 if k=='frequency990':
  a=dict(re.findall(r'(\d+〜\d+点):(\d+)',p));return sum(map(int,a.values())) if '全部' in p else int(a[re.search(r'。(.+?)は何人',p)[1]])
 if k=='angle45':
  if '合わせる' in p:return f'{sum(n)}度'
  if '引く' in p:return f'{n[0]-n[1]}度'
  if '直角' in p:return f'{90*(n[0] if n else 1)}度'
  if '一周' in p:return '360度'
  if '半周' in p:return '180度'
  candidates=[o for o in opts if re.fullmatch(r'\d+度',o) and (n[0]<int(o[:-1])<n[1] if len(n)==2 else int(o[:-1])<n[0])]
  assert len(candidates)==1;return candidates[0]
 return None
errors=[];done=Counter();pending=Counter();struct=0;num=0
for k,qs in banks.items():
 assert len(qs)==10 and len({q['prompt'] for q in qs})==10,k
 for q in qs:
  opts=q['opts'];assert len(set(opts))==len(opts) and q['c'] in opts,(k,q);struct+=1
  nums=[numeric(o) for o in opts]
  if None not in nums:assert len(set(nums))==len(nums),(k,q);num+=1
  if k not in math:continue
  exp=check(k,q['prompt'],opts)
  if exp is None:pending[k]+=1;continue
  done[k]+=1
  candidates=[o for o in opts if (numeric(o)==exp if isinstance(exp,(int,F)) else o==exp)]
  if candidates!=[q['c']]:errors.append({'unit':k,'prompt':q['prompt'],'expected':str(exp),'actual':q['c'],'matching':candidates})
print('structure',struct,'numeric equivalent choices',num,'math independent',sum(done.values()),'pending',dict(pending),'errors',len(errors))
for e in errors:print(e)
assert not errors
