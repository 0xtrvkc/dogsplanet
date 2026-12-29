# Writes src/worlds/smiles/letters.js: the Thai words on the signs of Land of Smiles, and A to Z for the name over his door, as outlines.
# Letters: Kanit by Cadson Demak and Noto Sans TC by Adobe and Google, both SIL Open Font License 1.1. The game holds only these drawn words, not the fonts.
#   pip install fonttools uharfbuzz brotli && npm pack @fontsource/kanit @fontsource/noto-sans-tc, and unpack both
#   python3 tools/letters.py kanit/files noto-sans-tc/files
import json, sys
from io import BytesIO
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
import uharfbuzz as hb
WORDS = 'ทอง อร่อย ติ่มซำ หมูปิ้ง ก๋วยเตี๋ยว เปิดดึก เกาลัด ซาลาเปา ห้ามจอด น้ำแข็ง ข้าวต้ม เยาวราช บ้านผี ระวังผี กล้วย โค้งม้าลาย โชคดี เลขเด็ด ระวังโค้ง ยาดม ยินดีต้อนรับ รวย สบาย แซ่บ ทุเรียน งานวัด สายไหม สนุก สงกรานต์ เปียก ซอยสบาย ส้มตำ กาแฟ วิน ระวังรถไฟ ผักสด ปลาทู ตลาดน้ำ ผลไม้ พญานาค บั้งไฟ ผีตาโขน ทะเลหมอก ทะเล มะพร้าว ระวังลิง เมืองเก่า มวยไทย ห้ามทุเรียน มังคุด ไอติม ลานยักษ์ หอไตร ดอยระฆัง ห้ามวิ่ง ถอดรองเท้า อาหารปลา'.split()
HANZI = '金行大吉茶海鮮麵福'
SIZE, STEPS = 100, 2  # height of a letter's square in the file, and how many straight pieces make a curve
class Pen(BasePen):
    def __init__(s, g, dx, dy, k): super().__init__(g); s.out, s.d, s.k = [], (dx, dy), k
    def pt(s, p): return [round((p[0] + s.d[0]) * s.k), round((p[1] + s.d[1]) * s.k)]
    def _moveTo(s, p): s.out.append([s.pt(p)])
    def _lineTo(s, p): s.out[-1].append(s.pt(p))
    def _curveToOne(s, a, b, c):
        o = s._getCurrentPoint()
        for i in range(1, STEPS + 1):
            t = i / STEPS; u = 1 - t
            s.out[-1].append(s.pt([u**3 * o[k] + 3 * u * u * t * a[k] + 3 * u * t * t * b[k] + t**3 * c[k] for k in (0, 1)]))
def load(path):
    f = TTFont(path); f.flavor = None; o = BytesIO(); f.save(o); return f, hb.Font(hb.Face(o.getvalue()))
def area(l): return sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(l, l[1:] + l[:1])) / 2
def inside(p, l):
    r = False
    for a, b in zip(l, l[1:] + l[:1]):
        if (a[1] > p[1]) != (b[1] > p[1]) and p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]: r = not r
    return r
def outline(font, text):
    f, h = font; buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties(); hb.shape(h, buf); gs, order, k, x, all = f.getGlyphSet(), f.getGlyphOrder(), SIZE / f['head'].unitsPerEm, 0, []
    for g, q in zip(buf.glyph_infos, buf.glyph_positions):
        pen = Pen(gs, x + q.x_offset, q.y_offset, k); gs[order[g.codepoint]].draw(pen); x += q.x_advance; loops = []
        for l in pen.out:
            l = [p for i, p in enumerate(l) if p != l[i - 1]]
            if len(l) > 2 and abs(area(l)) > 2: loops.append(l)
        loops.sort(key=lambda l: -abs(area(l))); shapes = []
        for l in loops:
            home = next((s for s in shapes if (area(s[0]) > 0) != (area(l) > 0) and inside(l[0], s[0])), None)
            home.append(l) if home else shapes.append([l])
        all += shapes
    return [round(x * k), [[[v for p in l for v in p] for l in s] for s in all]]
if __name__ == '__main__':
    at = sys.argv[1]; thai, latin = load(at + '/kanit-thai-700-normal.woff2'), load(at + '/kanit-latin-700-normal.woff2')
    words = {w: outline(thai, w) for w in WORDS}; words.update({c: outline(latin, c) for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!'})
    hanzi = load(sys.argv[2] + '/noto-sans-tc-chinese-traditional-700-normal.woff2'); words.update({c: outline(hanzi, c) for c in HANZI})
    with open('src/worlds/smiles/letters.js', 'w') as o:
        o.write('// Written by tools/letters.py: words and letters as outlines, [width, [[outer line, holes...]]], a letter is about 70 high. Drawn from Kanit by Cadson Demak and Noto Sans TC by Adobe and Google, SIL Open Font License.\nexport const LETTERS = {\n' + ''.join(f"  '{w}': {json.dumps(v, separators=(',', ':'))},\n" for w, v in words.items()) + '};\n')
