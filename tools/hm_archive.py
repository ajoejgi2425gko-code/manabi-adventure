#!/usr/bin/env python3
"""Heart Mineral: lossless split / join and verified delta application."""
import argparse, hashlib, json, pathlib, zipfile, shutil, tempfile, os
def digest(path):
    h=hashlib.sha256()
    with open(path,'rb') as f:
        for b in iter(lambda:f.read(1024*1024),b''): h.update(b)
    return h.hexdigest()
def check_zip(path):
    with zipfile.ZipFile(path) as z:
        bad=z.testzip()
        if bad: raise ValueError('CRC failure: '+bad)
        if len(z.namelist())!=len(set(z.namelist())): raise ValueError('Duplicate ZIP entries')
def split(src,dest,mb=40):
    src=pathlib.Path(src); dest=pathlib.Path(dest)
    check_zip(src)
    dest.mkdir(parents=True,exist_ok=True)
    if mb<1 or mb>100: raise ValueError('Part size must be 1–100 MiB')
    parts=[]
    with src.open('rb') as f:
        i=0
        while True:
            b=f.read(mb*1024*1024)
            if not b:break
            i+=1; name=f'{src.name}.part{i:03d}'
            (dest/name).write_bytes(b)
            parts.append({'name':name,'size':len(b),'sha256':hashlib.sha256(b).hexdigest()})
    m={'original':src.name,'size':src.stat().st_size,'sha256':digest(src),'parts':parts}
    (dest/'split-manifest.json').write_text(json.dumps(m,indent=2),encoding='utf-8')
    return m
def join(manifest,out):
    manifest=pathlib.Path(manifest);out=pathlib.Path(out)
    m=json.loads(manifest.read_text(encoding='utf-8'))
    out.parent.mkdir(parents=True,exist_ok=True)
    fd,tmp=tempfile.mkstemp(dir=out.parent);os.close(fd)
    try:
        with open(tmp,'wb') as dst:
            for part in m['parts']:
                if pathlib.Path(part['name']).name!=part['name']:raise ValueError('Invalid part name')
                p=manifest.parent/part['name']
                if p.stat().st_size!=part['size'] or digest(p)!=part['sha256']:raise ValueError('Part mismatch: '+str(p))
                with p.open('rb') as f:shutil.copyfileobj(f,dst)
        if pathlib.Path(tmp).stat().st_size!=m['size'] or digest(tmp)!=m['sha256']:raise ValueError('Combined file mismatch')
        check_zip(tmp)
        os.replace(tmp,out)
    finally:
        if os.path.exists(tmp):os.unlink(tmp)
def apply(base,deltas,out):
    base=pathlib.Path(base);out=pathlib.Path(out)
    check_zip(base)
    with tempfile.TemporaryDirectory() as td:
        folder=pathlib.Path(td)
        def safe(n):
            p=(folder/n).resolve()
            if not p.is_relative_to(folder.resolve()):raise ValueError('Unsafe path: '+n)
            return p
        with zipfile.ZipFile(base) as z:
            for n in z.namelist():
                p=safe(n)
                if n.endswith('/'):p.mkdir(parents=True,exist_ok=True);continue
                p.parent.mkdir(parents=True,exist_ok=True)
                with z.open(n) as f,p.open('wb') as dst:shutil.copyfileobj(f,dst)
        last=None
        for delta in deltas:
            check_zip(delta)
            with zipfile.ZipFile(delta) as z:
                m=json.loads(z.read('delta-manifest.json'))
                if last is not None and m['base_version']!=last:raise ValueError('Version chain mismatch')
                for n,h in m['previous_sha256'].items():
                    if digest(safe(n))!=h:raise ValueError('Previous SHA mismatch: '+n)
                for group in ['added','changed','unchanged_included']:
                    for n,h in m.get(group,{}).items():
                        b=z.read(n);p=safe(n)
                        if hashlib.sha256(b).hexdigest()!=h:raise ValueError('Delta SHA mismatch: '+n)
                        if group=='added' and p.exists():raise ValueError('Unexpected existing file: '+n)
                        if group=='unchanged_included':
                            if not p.exists() or digest(p)!=h:raise ValueError('Unchanged file mismatch: '+n)
                            continue
                        p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(b)
                for n in m.get('deleted',[]):safe(n).unlink()
                last=m['target_version']
        out.parent.mkdir(parents=True,exist_ok=True)
        fd,tmp=tempfile.mkstemp(dir=out.parent);os.close(fd)
        try:
            with zipfile.ZipFile(tmp,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
                for p in sorted(folder.rglob('*')):
                    if p.is_file():z.write(p,p.relative_to(folder).as_posix())
            check_zip(tmp);os.replace(tmp,out)
        finally:
            if os.path.exists(tmp):os.unlink(tmp)
if __name__=='__main__':
    p=argparse.ArgumentParser();s=p.add_subparsers(dest='cmd',required=True)
    a=s.add_parser('split');a.add_argument('source');a.add_argument('folder');a.add_argument('--mb',type=int,default=40)
    a=s.add_parser('join');a.add_argument('manifest');a.add_argument('output')
    a=s.add_parser('apply');a.add_argument('base');a.add_argument('output');a.add_argument('deltas',nargs='+')
    a=p.parse_args()
    if a.cmd=='split':split(a.source,a.folder,a.mb)
    elif a.cmd=='join':join(a.manifest,a.output)
    else:apply(a.base,a.deltas,a.output)
    print('OK')
