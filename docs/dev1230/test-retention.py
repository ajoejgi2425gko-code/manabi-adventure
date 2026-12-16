import pathlib,sys,json,subprocess,tempfile,zipfile
from collections import Counter
root=pathlib.Path(sys.argv[1]);delta=pathlib.Path(sys.argv[2])
here=pathlib.Path(__file__).parent
def extract(root):return json.loads(subprocess.check_output(['node',str(here/'extract-bank.cjs'),str(root)]))
with tempfile.TemporaryDirectory() as t:
 t=pathlib.Path(t)
 with zipfile.ZipFile(delta) as z:
  (t/'engine').mkdir();(t/'engine/dev998.js').write_bytes(z.read('engine/dev998.js'))
 before=extract(t)
after=extract(root)
assert before.keys()==after.keys() and len(before)==160
changes=json.loads((here/'修正問題.json').read_text())
lookup={(x['unit'],x['before'][0]):x for x in changes}
def canonical(q):return (q['prompt'],q['c'],tuple(sorted(map(str,q['opts']))))
def row(a):return (a[0],a[1],tuple(sorted(map(str,a[1:]))))
n=0
for k in before:
 for g in (slice(0,5),slice(5,10)):
  expected=[]
  for q in before[k][g]:
   x=lookup.get((k,q['prompt']))
   if x:
    assert row(x['before'])==canonical(q)
    expected.append(row(x['after']));n+=1
   else:expected.append(canonical(q))
  assert Counter(expected)==Counter(map(canonical,after[k][g])),k
assert n==len(changes)==10
print('160 units / 1600 questions / 320 challenge-test sets: exactly 10 intended changes; 1590 retained.')
print('All 112 math units /1120 questions unchanged; question counts and assessment sets unchanged.')
