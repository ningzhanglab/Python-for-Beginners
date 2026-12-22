"""Build the standalone reader after the course's native build. Python 3.10+, Node 22."""
import argparse, hashlib, json, re, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent
KIT = ROOT / 'design-system'
UPSTREAM = 'https://econ101.net/design-release/'
COURSES = {'github':'.','ai':'site','markdown':'website/_site','python':'_site','latex':'site'}


def verify(data, meta):
    if hashlib.sha256(data).hexdigest() != meta['sha256']:
        raise ValueError('Design snapshot checksum failed. Restore the approved release.')


def revision(meta):
    if not re.fullmatch(r'\d+(?:\.\d+)+',meta['version']):
        raise ValueError('Invalid design version')
    return tuple(map(int,meta['version'].split('.')))


def fetch(name):
    request=Request(UPSTREAM+name,headers={'User-Agent':'Econ101-Course-Sync/2.4 (+https://econ101.net/)'})
    with urlopen(request,timeout=45) as f:
        if f.geturl()!=request.full_url:
            raise ValueError('Unexpected release redirect')
        return f.read(4_000_000)


def remote():
    # Read a content-addressed package from the public site. No GitHub token.
    meta=json.loads(fetch('release.json'))
    if not re.fullmatch('[0-9a-f]{64}',meta['sha256']):
        raise ValueError('Invalid release digest')
    data=fetch(meta['sha256']+'.zip')
    verify(data,meta)
    return data,meta


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--latest',action='store_true',help='Validate and use the last successful public release')
    parser.add_argument('--sync',action='store_true',help='Also save the release locally after validation')
    parser.add_argument('--output',default='econ101-site')
    args=parser.parse_args()
    key=json.loads((ROOT/'course.config.json').read_text())['course']
    meta=json.loads((KIT/'release.json').read_text())
    data=(KIT/'econ101.zip').read_bytes()
    verify(data,meta)
    if args.latest or args.sync:
        new,info=remote()
        if revision(info)<revision(meta): raise ValueError('Refusing downgrade')
        if revision(info)==revision(meta) and info['sha256']!=meta['sha256']:
            raise ValueError('Version reused with different contents')
        data,meta=new,info
    out=Path(args.output).resolve()
    if out.exists():
        raise FileExistsError(f'Use a fresh output directory: {out}')
    with tempfile.TemporaryDirectory() as folder:
        work=Path(folder)
        package=work/'econ101.zip'
        package.write_bytes(data)
        with zipfile.ZipFile(package) as z:
            z.extractall(work)
        if (work/'design-system/VERSION').read_text().strip()!=meta['version']:
            raise ValueError('Design version mismatch')
        subprocess.run(['npm','install','--prefix',folder,'--ignore-scripts','--no-audit','--no-fund','--no-save','parse5@8.1.1'],check=True)
        subprocess.run([sys.executable,'lesson/standalone.py',key,ROOT/COURSES[key],work/'out'],cwd=work,check=True)
        shutil.copytree(work/'out',out)
    (out/'design-release.json').write_text(json.dumps(meta,indent=2)+'\n')
    if args.sync:
        (KIT/'econ101.zip').write_bytes(data)
        shutil.copyfile(out/'design-release.json',KIT/'release.json')
    print(key,meta,out)


if __name__=='__main__':
    main()
