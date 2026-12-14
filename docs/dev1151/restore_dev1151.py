"""Restore the exact dev1151 tree from the verified v1124 and four original audio parts.
Usage: python restore_dev1151.py <input-folder> <new-output-folder>
Input folder: v1124-play.zip, v1124-to-dev1149 cumulative, four dev1150 audio parts,
and dev1150-to-dev1151 patch. Never overwrites an existing output folder.
"""
import hashlib,json,zipfile,pathlib,sys,tempfile,shutil
P=pathlib.Path
def digest(b):return hashlib.sha256(b).hexdigest()
def filesha(p):
 h=hashlib.sha256()
 with p.open('rb') as f:
  for b in iter(lambda:f.read(1048576),b''):h.update(b)
 return h.hexdigest()
def safe(root,n):
 p=P(n)
 if p.is_absolute() or '..' in p.parts or '\\' in n or ':' in n or not n:raise ValueError('unsafe path '+n)
 return root/p
def main():
 src=P(sys.argv[1]);out=P(sys.argv[2]).resolve()
 if out.exists():raise FileExistsError(out)
 spec=json.loads(P(__file__).with_name('restore_spec.json').read_text(encoding='utf-8'))
 out.parent.mkdir(parents=True,exist_ok=True)
 work=P(tempfile.mkdtemp(prefix='hm-restore-',dir=out.parent));cur={}
 try:
  for item in spec['inputs']:
   f=src/item['name']
   if item.get('sha256') and filesha(f)!=item['sha256']:raise ValueError('ZIP SHA mismatch '+f.name)
   with zipfile.ZipFile(f) as z:
    if len(z.namelist())!=len(set(z.namelist())):raise ValueError('duplicate ZIP path')
    if item['kind']=='base':
     expected=None;before={};deleted=[]
    else:
     m=json.loads(z.read('delta-manifest.json'))
     expected=m['sha256'];before=m.get('before_sha256',{});deleted=m.get('deleted',[])
     if set(z.namelist())!=set(expected)|{'delta-manifest.json'}:raise ValueError('manifest mismatch')
     if m.get('from')!=item['from'] or m.get('to')!=item['to']:raise ValueError('version mismatch')
     if 'part' in item and (m.get('bundle_part')!=item['part'] or m.get('bundle_total')!=4):raise ValueError('part mismatch')
     for n,h in before.items():
      if cur.get(n)!=h:raise ValueError('before SHA mismatch '+n)
     if set(m.get('added',[]))&cur.keys():raise ValueError('added path already exists')
     if not set(m.get('modified',[]))<=cur.keys():raise ValueError('modified path missing')
    for n in (expected if expected is not None else z.namelist()):
     if n.endswith('/'):continue
     b=z.read(n);h=digest(b)
     if expected is not None and expected[n]!=h:raise ValueError('payload SHA mismatch '+n)
     p=safe(work,n);p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(b);cur[n]=h
    for n in deleted:safe(work,n).unlink();del cur[n]
   print('PASS',f.name,len(cur),flush=True)
  # The patch includes its own restoration spec; its hash is already checked by its manifest.
  # Exclude this spec when calculating the target tree digest to avoid self-reference.
  digest_map={n:h for n,h in cur.items() if n!='docs/dev1151/restore_spec.json'}
  actual=digest(json.dumps(digest_map,sort_keys=True,separators=(',',':')).encode())
  if actual!=spec['target_tree_sha256'] or len(cur)!=spec['target_files']:raise ValueError('final tree mismatch')
  work.rename(out);print('Verified dev1151',len(cur),out)
 except BaseException:
  shutil.rmtree(work,ignore_errors=True);raise
if __name__=='__main__':main()
