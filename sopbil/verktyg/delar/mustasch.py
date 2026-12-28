# MUSTASCH – två mjuka vingar som guppar när figuren pratar. FIG: mustasch (färg), must = dict(bredd, hojd)
from form import *
def bygg(s, f):
    H = s.H; a = {**dict(bredd=1., hojd=1., y=0.), **f.get('must', {})}; b, h = a['bredd'], a['hojd']; ny = f['nasa'][0][1] + .068 + a['y']; z = lambda x, y, u: s.yta(x, y + ny, u)[2]
    P = [(.0, -.125 + ny, z(0, -.14, .010)), (.085 * b, -.135 + ny, z(.085 * b, -.14, .012)), (.165 * b, -.195 + ny, z(.17 * b, -.195, .012)), (.205 * b, -.275 + ny, z(.215 * b, -.27, .010))]
    def mus(p): q = spegla(p - H); q[:, 0] = np.sqrt(q[:, 0] ** 2 + .0004); u, t = bana(q, P, tuple(r * h for r in (.045, .066, .055, .012))); return u - .0035 * np.sin(q[:, 0] * 62 + q[:, 1] * 45)
    s.add('mustasch', mus, H + (-.36, -.40, .15), H + (.36, .0, .64), .008, 460, f['mustasch'], HAR, .6, (MUST,), ('hud',), farg2=f.get('must2', f.get('har2')), ton=lambda p: lockton(mus, p, .02))
