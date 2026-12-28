# KNYTBLUS – stor mjuk rosett i halsen. FIG: plagg.blus
from form import *
def bygg(s, f):
    A, B, C = s.fram(0, 1.175, .034), s.fram(.046, 1.085, .026), s.fram(.056, 1.015, .024)
    def form(p):
        q = spegla(p); slinga_ = ell(q, A + V(.074, .016, -.016), (.074, .046, .034), vrid(0, .40, .20)); band = led(q, [A + V(.010, -.012, -.004), B, C], [.018, .029, .025], .02)
        return smin(smin(slinga_, band, .010), ell(p, A + V(0, 0, .008), (.030, .034, .030)), .008)
    s.add('knut', form, (-.22, .96, .08), (.22, 1.28, .48), .0055, 560, s.plagg['blus'], SLAT, .5, (BAL,), ('bal', 'blus'))
    # slät halslinning som täcker blusens och kavajkragens kanter framtill
    R = vrid(math.pi / 2 + .16); s.add('linning', lambda p: smax(smin(ringr(p, (0, 1.262, .004), .152, .047, R), ringr(p, (0, 1.205, .016), .165, .042, R), .02), .012 - p[:, 2], .02), (-.27, 1.08, -.03), (.27, 1.36, .30), .008, 260, s.plagg['blus'], SLAT, .6, (BAL,), ('hud', 'knut', 'kavaj'))
