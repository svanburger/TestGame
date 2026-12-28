# GLASÖGON – bågar runt de ritade ögonen, följer ansiktet och går till öronen. FIG: glasogon = dict(farg, form = 'runda' eller 'fyrkantiga', r = (bredd, höjd), tj, y)
from form import *
def bygg(s, f):
    o = f['ansikte']['ogon']; g = {**dict(form='runda', r=(o['rx'] + .036, o['ry'] + .022), tj=.0125, y=0.), **f['glasogon']}; H = s.H; bx, by = g['r']; n = 4.2 if g['form'] == 'fyrkantiga' else 2.; cy = o['y'] + g['y']; bx = min(bx, o['x'] - .022); nat = []; a = np.arange(26) / 26 * 2 * math.pi
    ex = np.sign(np.cos(a)) * np.abs(np.cos(a)) ** (2 / n) * bx; ey = np.sign(np.sin(a)) * np.abs(np.sin(a)) ** (2 / n) * by
    C = s.yta(o['x'], cy); az = o['x'] / .42 * .85; X = V(math.cos(az), 0, -math.sin(az)); R = C + ex[:, None] * X + ey[:, None] * V(0, 1, 0)
    # varje punkt på bågen läggs precis utanför huden, sedan mjukas avståndet ut så att bågen bara buktar svagt
    fr = V(math.sin(az), 0, math.cos(az)); d = np.full(26, -.08)
    for _ in range(80): nara = s.hud(R + fr * d[:, None]) < g['tj'] + .003; d[nara] += .004
    F = np.fft.rfft(d); F[3:] = 0; m_ = np.fft.irfft(F, 26); d = m_ + max(0, (d - m_).max() - .004); R = R + fr * d[:, None]; flip = V(-1, 1, 1); nat += [slinga(R, g['tj'], 6, True, fr), slinga(R * flip, g['tj'], 6, True, fr * flip)]
    i = np.argmin(R[:, 0] + np.abs(R[:, 1] - H[1] - cy - .02) * .4); A = R[i]; m = V(0, A[1] + .022, A[2] + .012); m[2] = max(m[2], s.yta(0, cy + .03)[2] + g['tj'] + .004); nat.append(slinga([A, A * V(.55, 1, 1) + V(0, .016, .008), m, A * V(-.55, 1, 1) + V(0, .016, .008), A * flip], g['tj'] * .9, 6))
    j = np.argmax(R[:, 0] - np.abs(R[:, 1] - H[1] - cy - .02) * .3); B = R[j]; a0 = math.atan2(B[0], B[2] - H[2] + .03); a1 = math.atan2(f['ora'][0][0], f['ora'][0][2] + .03 + .03); yo = f['ora'][0][1] + .055; T = [B] + [s.yta(.42 * (a0 + (a1 - a0) * t), (B[1] - H[1]) * (1 - t) + yo * t, g['tj'] * .8 + .008 * (1 - t)) for t in (.14, .34, .56, .80, 1.)] + [s.yta(.42 * (a1 + da), yo - dy, g['tj'] * .5) for da, dy in ((.20, .012), (.27, .055), (.29, .105))]   # skalmarna följer tinningen
    for k in (V(1, 1, 1), flip): nat.append(slinga([q * k for q in T], g['tj'] * .8, 5))
    s.add('glasogon', None, 0, 0, 0, 0, g['farg'], SLAT, .22, (HUV,), fast=laggihop(*nat))
