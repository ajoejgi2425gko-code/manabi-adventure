import tinycss2
from pathlib import Path
p=Path(__file__).resolve().parents[2]/'engine/ui1107.css'
s=p.read_text().split('/* dev1120:')[1].split('*/',1)[1]
r=tinycss2.parse_stylesheet(s,skip_whitespace=True,skip_comments=True)
assert len(r)==11
for x in r:
 assert x.type in ('qualified-rule','at-rule')
 rules=[x] if x.type=='qualified-rule' else tinycss2.parse_rule_list(x.content,skip_whitespace=True,skip_comments=True)
 for q in rules:
  assert q.type=='qualified-rule'
  assert all(v.type=='declaration' for v in tinycss2.parse_declaration_list(q.content,skip_whitespace=True,skip_comments=True))
  assert 'outing924' in tinycss2.serialize(q.prelude) or 'friendScene716' in tinycss2.serialize(q.prelude)
print('11 CSS rules parsed and scoped')
