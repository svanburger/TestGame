# HUD – huvud, ansikte, öron och hals. Alltid med. Ansiktet målas i spelet, så håll framsidan slät.
from form import *
def bygg(s, f):
    H = s.H; haka = lambda p: (np.full(len(p), HUV), np.full(len(p), HAKA), mjuk(-.10, -.27, p[:, 1] - H[1]) * mjuk(-.10, .16, p[:, 2]))
    s.add('hud', s.hud, H + (-.6, -.62, -.55), H + (.6, .6, .68), .0125, f.get('hudtri', 1250), f['hud'], HUD, .52, haka, ('har', 'keps', 'sjal'), ao=.8)
