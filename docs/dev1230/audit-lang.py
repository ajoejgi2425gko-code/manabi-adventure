import sys,pathlib,json,re,subprocess
from collections import Counter
root=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.')
here=pathlib.Path(__file__).parent
bank=json.loads(subprocess.check_output(['node',str(here/'extract-bank.cjs'),str(root)]))
lang={r['k'] for r in json.loads((root/'probe.json').read_text())['rows'] if r['t']=='lang'}
assert len(lang)==48
# Independent reference readings (ordinary standard readings rather than all name readings).
reading=dict(x.split(':') for x in '''手:て 犬:いぬ 石:いし 空:そら 糸:いと 耳:みみ 花:はな 虫:むし 貝:かい 雨:あめ 口:くち 山:やま 川:かわ 月:つき 足:あし 大雨:おおあめ 山道:やまみち 川上:かわかみ 手紙:てがみ 手話:しゅわ 河川:かせん 登山:とざん 花びん:かびん 花火:はなび 雨天:うてん 岩:いわ 星:ほし 池:いけ 海:うみ 牛:うし 船:ふね 谷:たに 雪:ゆき 雲:くも 鳥:とり 坂:さか 島:しま 橋:はし 港:みなと 炭:すみ 畑:はたけ 皿:さら 笛:ふえ 筆:ふで 箱:はこ 卵:たまご 塩:しお 巣:す 帯:おび 底:そこ 松:まつ 梅:うめ 胃:い 芽:め 鏡:かがみ 俵:たわら 墓:はか 夢:ゆめ 敵:てき 枝:えだ 桜:さくら 祖:そ 綿:わた 舌:した 銅:どう 机:つくえ 棒:ぼう 泉:いずみ 灰:はい 砂:すな 窓:まど 絹:きぬ 胸:むね 腕:うで 骨:ほね'''.split())
def quoted(p):return re.findall('「([^」]+)」',p)
def solve(k,p,opts):
 if k in ('hira','kata'):
  return ''.join(chr(ord(c)+(-96 if k=='hira' else 96)) for c in quoted(p)[0])
 if k in ('kanji','read43','readings194') or k.startswith('kanji47_'):
  return reading[quoted(p)[-1]]
 if k.startswith('reverse48_'):
  y=quoted(p)[-1]; matches=[o for o in opts if reading.get(o)==y];assert len(matches)==1,(p,matches);return matches[0]
 if k=='predicate988':return quoted(p)[0].rstrip('。').split()[-1]
 if k=='subject981_3':return quoted(p)[0].split()[0]
 if k=='modifier981_4':return quoted(p)[0].split()[0]
 if k=='refer988':return quoted(p)[0].split('を')[0]
 if k=='read983_4':return p.split('ので、')[0]
 if k=='read983_5':
  m=re.fullmatch(r'(.*?) ①(.*?) ②(.*)',p);assert m
  q,a,b=m.groups()
  def opinion(t):return any(x in t for x in ['と思う','気持ちよかった','一番きれい','一番楽しい','最高だった','おすすめ','ほうがよい'])
  assert opinion(a)!=opinion(b),p
  return '①' if opinion(a)==('意見' in q) else '②'
 if k=='compare988':
  a,b=quoted(p); matches=[o for o in opts if o in b and o not in a];assert len(matches)==1,(p,matches);return matches[0]
 if k=='read983_6':
  t=quoted(p)[0].split('なぜなら')[1];matches=[o for o in opts if t.startswith(o)];assert len(matches)==1,(p,matches);return matches[0]
 if k=='storylang':return p.split('それから')[1].split('。')[0]
 if k=='explainlang':return p.split('は')[0]
 if k=='read':return p.split('は ')[1].split('を')[0].strip()
 if k=='smallkana':
  w=quoted(p)[0];return w.translate(str.maketrans('つやゆよ','っゃゅょ'))
 return None
done=Counter();manual=Counter()
for k in sorted(lang):
 qs=bank[k];assert len(qs)==10
 assert len({q['prompt'] for q in qs})==10
 for q in qs:
  p,c,opts=q['prompt'],q['c'],q['opts'];assert len(opts)==len(set(opts)) and c in opts
  x=solve(k,p,opts)
  if x is None:manual[k]+=1
  else:
   assert x==c,(k,p,x,c);done[k]+=1
 if k=='read983_5':
  for part in (qs[:5],qs[5:]):
   assert {q['c'] for q in part}=={'①','②'}
  for kind in ('事実','意見'):
   assert {q['c'] for q in qs if kind in q['prompt'].split('？')[0]}=={'①','②'}
print('language structure',sum(done.values())+sum(manual.values()),'units',len(lang))
print('independent rule checks',sum(done.values()),dict(done))
print('manual review units',sum(manual.values()),dict(manual))
print('fact/opinion: both answer labels in each challenge/test and each question type: PASS')
