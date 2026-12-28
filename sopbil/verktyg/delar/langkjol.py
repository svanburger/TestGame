# LÅNGKJOL – mjukt fall till fötterna, slutar strax ovanför skorna. FIG: plagg.kjol, langkjol = (midja, vidd nertill)
from form import *
def bygg(s, f):
    m, v = f.get('langkjol', (.262, .285))
    def kjol(p):
        x, y, z = p.T; a = np.arctan2(x, z); r = m + .022 * mjuk(.74, .56, y) + (v - m) * mjuk(.60, .06, y); r = r + .011 * np.cos(a * 7) * mjuk(.50, .08, y); return smax(smax((np.hypot(x, z * 1.10) - r) * .95, .1235 - y, .018), y - .74, .02)
    s.add('kjol', kjol, (-.45, .0, -.42), (.45, .78, .42), .012, f.get('kjoltri', 620), s.plagg['kjol'], SLAT, .62, (ROT,), ('kavaj', 'bal'))
