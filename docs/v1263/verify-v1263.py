"""静的・Node模擬回帰専用。ゲームファイルの変更なし。Python 3.10+ / Node.js / Pillow."""
from pathlib import Path
import hashlib, json, csv, subprocess, sys
from PIL import Image
root=Path(sys.argv[1]).resolve()
assert root.is_dir(),root
def sha(p):
    h=hashlib.sha256()
    with p.open('rb') as f:
        for b in iter(lambda:f.read(1024*1024),b''):h.update(b)
    return h.hexdigest()
sw=(root/'sw.js').read_text(encoding='utf-8')
assert "manabi-network-first-v1263:" in sw
assets=json.loads(sw.split('const assetHashes = Object.freeze(')[1].split(');')[0])
core=json.loads(sw.split('const corePaths = ')[1].split(';')[0])
for n,v in assets.items():assert sha(root/n)==v,n
for n in core:assert (root/n).is_file(),n
print(f'PASS {len(assets)} asset SHA-256; {len(core)} core paths')
rows=list(csv.DictReader((root/'docs/dev1262/実装差分.csv').open(encoding='utf-8-sig')))
for r in rows:
    p=root/r['path'];assert sha(p)==r['sha256'],p
    assert (root/r['base']).is_file(),r['base']
    with Image.open(p) as im:
        alpha=im.convert('RGBA').getchannel('A')
        actual=[*im.size,*alpha.point(lambda p:255 if p>128 else 0).getbbox()]
        assert actual==json.loads(r['bounds']),r['id']
print(f'PASS {len(rows)} pose alpha bounds (>128) and hashes')
for script in ['docs/dev1262/art.cjs','docs/dev1261/voice.cjs','docs/dev1261/cache.cjs','docs/dev1258/audio.cjs','docs/dev1257/save.cjs']:
    subprocess.run(['node',str(root/script),str(root)],check=True)
print('PASS regression suite (simulated, not live browser)')
