# HALVMÅNGLASÖGON – sitter långt ner på näsan, figuren tittar över dem. FIG: halvglas = dict(farg, b = halva bredden, h = höjden, y = överkanten räknat från ögats mitt, tj)
from form import *
def bygg(s, f):
    o = f['ansikte']['ogon']; g = {**dict(b=.098, h=.090, y=-.030, tj=.0115), **f['halvglas']}; H = s.H; b, h, tj = g['b'], g['h'], g['tj']; b = min(b, o['x'] - .030); topp = o['y'] + g['y']
    a = np.linspace(0, math.pi, 15); ex = np.r_[np.cos(a) * b, np.linspace(-b, b, 8)[1:-1]]; ey = np.r_[-np.sin(a) ** .8 * h, np.zeros(6)]; C = s.yta(o['x'], topp - h * .3); az = o['x'] / .42 * .8; X = V(math.cos(az), 0, -math.sin(az)); C[1] = H[1] + topp
    R = C + ex[:, None] * X + ey[:, None] * V(0, 1, -.10); fr = V(math.sin(az), 0, math.cos(az)); d = 0
    while (s.hud(R + fr * d) < tj + .005).any() and d < .25: d += .004
    R = R + fr * d; flip = V(-1, 1, 1); nat = [slinga(R, tj, 6, True, fr), slinga(R * flip, tj, 6, True, fr * flip)]; A = R[14]; m = V(0, A[1] + .030, max(A[2] + .012, s.yta(0, topp + .03)[2] + tj + .004)); nat.append(slinga([A, V(A[0] * .5, m[1] - .008, m[2] - .004), m, V(-A[0] * .5, m[1] - .008, m[2] - .004), A * flip], tj * .9, 6))
    B = R[0]; a0 = math.atan2(B[0], B[2] - H[2] + .03); a1 = math.atan2(f['ora'][0][0], f['ora'][0][2] + .06); yo = f['ora'][0][1] + .055; T = [B] + [s.yta(.42 * (a0 + (a1 - a0) * t), (B[1] - H[1]) * (1 - t) + yo * t, tj * .8 + .008 * (1 - t)) for t in (.14, .34, .56, .80, 1.)]
    for k in (V(1, 1, 1), flip): nat.append(slinga([q * k for q in T], tj * .8, 5))
    s.add('glasogon', None, 0, 0, 0, 0, g['farg'], METALL if g.get('metall') else SLAT, .25, (HUV,), fast=laggihop(*nat))
