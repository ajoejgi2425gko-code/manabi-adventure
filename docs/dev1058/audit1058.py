import json,re,sys
from pathlib import Path
s=(Path(sys.argv[1])/'engine/dev998.js').read_text()
for k in ['bar990','line990','rate990','frequency990']:
 rows=json.JSONDecoder().raw_decode(s[re.search('"'+k+'": ',s).end():])[0]
 for prompt,c,*wrong in rows:
  data,q=prompt.split('。'); d={a:int(b) for a,b in (x.split(':') for x in data.split('、'))}
  if k=='bar990': expected=(max if '多い' in q else min)(d,key=d.get)
  elif k=='line990': expected=d['火']-d['月'] if '増え' in q else d['火']-d['水']
  elif k=='rate990': expected=d[q[0]]; assert sum(d.values())==100
  else: expected=sum(d.values()) if '全部' in q else d[q.split('は')[0]]
  assert str(expected)==c and len(set([c,*wrong]))==3
 assert len(set(x[0] for x in rows))==10 and len(set(x[1] for x in rows))>1
 print(k,len(rows),'PASS')
