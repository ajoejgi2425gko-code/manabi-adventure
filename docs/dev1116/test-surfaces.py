from pathlib import Path
import tinycss2
r=Path(__file__).resolve().parents[2]
s=(r/'engine/ui952.css').read_text().split('/* dev1116:')[1]
s='/* dev1116:'+s
rules=tinycss2.parse_stylesheet(s,skip_comments=True,skip_whitespace=True)
assert len(rules)==7 and all(x.type=='qualified-rule' for x in rules)
for rule in rules:
 d=tinycss2.parse_declaration_list(rule.content,skip_comments=True,skip_whitespace=True)
 assert all(x.type=='declaration' and x.important for x in d)
assert 'height:57%' in s and 'top:57%' in s and 'bottom:0' in s
assert 'delete stage.dataset.wideWall725;delete stage.dataset.wideFloor725' in (r/'engine/dev816.js').read_text()
print('7 CSS rules parsed; shared boundary and retired attributes checked')
