# BYXOR – långbyxor till allt. FIG: plagg.byxor, hofter (halva måtten), bentj (lår, knä, slut), fot (halva avståndet mellan fötterna)
from form import *
def bygg(s, f):
    fx = f.get('fot', .15); bt = f.get('bentj', (.15, .125, .142))
    def ben(p): q = spegla(p); d = smin(ell(p, (0, .565, 0), f['hofter']), led(q, [(fx - .01, .52, 0), (fx, .30, 0), (fx, .115, -.028)], bt, .03), .05); return smax(d, .095 - p[:, 1] - .10 * np.minimum(p[:, 2], 0), .02)
    s.add('ben', ben, (-.5, .05, -.42), (.5, .85, .42), .0125, 480, s.plagg['byxor'], SLAT, .85, (ROT,), ('bal', 'vast', 'kavaj'))
