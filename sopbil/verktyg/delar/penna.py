# PENNA – hålls i handen. FIG: penna = dict(mitt, rikt, sida, farg)
from form import *
def bygg(s, f):
    g = {**dict(sida=-1, farg=0xe8bd5a, l=.13), **f['penna']}; c, r = V(*g['mitt']), V(*g['rikt']); r /= np.linalg.norm(r); l = g['l']
    s.add('penna', None, 0, 0, 0, 0, g['farg'], METALL, .25, (VH if g['sida'] > 0 else HH,), fast=slinga([c - r * l, c - r * l * .72, c, c + r * l * .9], [.004, .014, .0145, .0145], 6, upp=(0, 0, 1)))
