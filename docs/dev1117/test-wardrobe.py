from pathlib import Path
r=Path(__file__).resolve().parents[2]
a=(r/'engine/dev783.js').read_text();b=(r/'engine/dev895.js').read_text()
assert 'item.price>0&&' in a and 'プレゼントを もらったよ！' in a
assert "きせかえへ もどる',()=>{flow=null;friendShop556=null;playRoom()}" in a
assert 'ro?.disconnect();cleanup.disconnect();++serial' in b
assert "removeAttribute('aria-current')" in b and "setAttribute('aria-current','true')" in b
print('4 static checks passed')
