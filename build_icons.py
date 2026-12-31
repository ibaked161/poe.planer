"""Baut icons.webp (alle Symbole des Passivbaums) und trägt die Bildnummer in tree.json ein.
Aufruf: build_icons.py <tree.json aus Path of Building 2> <Ordner mit entpackten skills_*.dds>"""
import json, struct, sys
from PIL import Image
P = json.load(open(sys.argv[1])); D = sys.argv[2]; S = 56; COL = 26
T = json.load(open('tree.json'))
used = sorted({P['nodes'][str(n[0])]['icon'] for n in T if str(n[0]) in P['nodes'] and P['nodes'][str(n[0])].get('icon')})
where = {}
for sheet, m in P['ddsCoords'].items():
    if sheet.startswith('skills_'):
        for k, v in m.items():
            where.setdefault(k, (sheet[:-4], v))
raw = {}
def cell(k):
    sheet, v = where[k]
    if sheet not in raw:
        raw[sheet] = open(f'{D}/{sheet}', 'rb').read()
    b = raw[sheet]; h, w = struct.unpack('<2I', b[12:20]); fmt, _, _, n, _ = struct.unpack('<5I', b[128:148])
    bs, bc = (8, 1) if fmt == 71 else (16, 7)
    size = (len(b) - 148) // n; i = (v[4] if isinstance(v, list) else v) - 1
    top = ((w + 3) // 4) * ((h + 3) // 4) * bs
    a = b[148 + i * size:][:top]
    im = Image.frombytes('RGBA', (w, h), a, 'bcn', (bc,) if bc == 1 else (bc, 'BC7'))
    if isinstance(v, list): im = im.crop((0, 0, v[2] + 1, v[3] + 1))
    return im.resize((S, S), Image.LANCZOS)
pics = [k for k in used if k in where and not k.endswith(('MasteryBlank.dds', 'tempint.dds'))]
out = Image.new('RGBA', (COL * S, -(-len(pics) // COL) * S))
for i, k in enumerate(pics): out.paste(cell(k), (i % COL * S, i // COL * S))
out.save('icons.webp', quality=74, method=6)
num = {k: i for i, k in enumerate(pics)}
for n in T:
    k = P['nodes'].get(str(n[0]), {}).get('icon'); n[9:] = [num.get(k, -1)]
open('tree.json', 'w').write('[' + ',\n'.join(json.dumps(n, ensure_ascii=False, separators=(',', ':')) for n in T) + ']')
print(len(pics), out.size, 'ohne Bild', [k for k in used if k not in where][:5])
print({a: num.get(f'Art/2DArt/SkillIcons/passives/plus{b}.dds') for a, b in (('str', 'strength'), ('dex', 'dexterity'), ('int', 'intelligence'))})
