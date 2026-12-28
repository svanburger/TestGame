# Målar bakgrunden: ett luftslott över ett hav av moln, i en dagsversion och en kvällsversion.
# python3 konto/verktyg/bakgrund.py    (behöver numpy, scipy och pillow)
import os, sys, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, map_coordinates

UT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
B, H = 2000, 1250
Y, X = np.mgrid[0:H, 0:B].astype(np.float32)
hx = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], np.float32)

def brus(r, skala, oktaver=5, streck=1):
    ut, vikt = np.zeros((H, B), np.float32), 0
    for o in range(oktaver):
        s = skala / 2 ** o; n = r.random((int(H / s) + 4, int(B / s / streck) + 4)).astype(np.float32)
        ut += map_coordinates(n, [Y / s + 1, X / s / streck + 1], order=3, mode="nearest") * .5 ** o; vikt += .5 ** o
    ut /= vikt; return (ut - ut.min()) / (ut.max() - ut.min())

def toning(steg, t):
    p = [s[0] for s in steg]; f = np.array([hx(s[1]) for s in steg]); t = np.clip(t, 0, 1)
    return np.stack([np.interp(t, p, f[:, k]) for k in range(3)], -1).astype(np.float32)

def lagg(bild, farg, a): return bild + (farg - bild) * np.clip(a, 0, 1)[..., None]

SOL = (1745, 610)
TEMAN = {
  "dag": dict(himmel=[(0, "#4f7f9f"), (.25, "#86a9b8"), (.45, "#d3c7b6"), (.6, "#f7d3a1"), (1, "#f3c08f")], sken="#fff1cf", skenstyrka=.95, slojor="#fff0dc", slojstyrka=.5,
    berg=["#c9b3a4", "#a59c9f", "#768994", "#4d6b7b"], dis="#f6d7b0", moln=[("#c7a59b", "#fbe3c4", "#fff6e2"), ("#8f97a3", "#f0cdb0", "#fff3dc"), ("#5f7f8e", "#c9bdb5", "#ffeccf"), ("#35586a", "#7f9ba3", "#f3dcc3")],
    slott=("#8d7f86", "#e9cdb2", "#fff0d6"), tak=("#6f5560", "#b9705c"), fonster="#5f5560", berget=("#4b5865", "#a08f8c"), stjarnor=0),
  "kvall": dict(himmel=[(0, "#0f1b30"), (.3, "#22334f"), (.5, "#4b4a69"), (.62, "#8a6374"), (1, "#8f6a70")], sken="#e9a58a", skenstyrka=.5, slojor="#a58ba0", slojstyrka=.3,
    berg=["#6a5a72", "#4b4c68", "#33405a", "#22314a"], dis="#8a6b7c", moln=[("#4b4662", "#8b6b80", "#c08f8c"), ("#363c58", "#6b5c78", "#a47f88"), ("#25324b", "#4a4c69", "#836d80"), ("#16243a", "#2f3d59", "#5d5a74")],
    slott=("#2b2f49", "#59506c", "#8f7180"), tak=("#23263e", "#4c3f59"), fonster="#ffd37a", berget=("#1f2940", "#4b4761"), stjarnor=420),
}

def molnbank(bild, r, bas, hojd, storlek, antal, farger, luft):
    """Klotformade moln, bakifrån och fram. Varje klot får ljus uppifrån och från solen."""
    mork, mellan, ljus = map(hx, farger); lager = np.zeros((H, B, 4), np.float32)
    vag = lambda x: bas + hojd * (np.sin(x / 260 + r0) * .5 + np.sin(x / 113 + r0 * 2) * .3)
    r0 = r.random() * 9; klot = []
    for _ in range(antal):
        x = r.uniform(-100, B + 100); d = r.random() ** 1.3; s = storlek * r.uniform(.35, 1) * (.55 + d * .7)
        klot.append((vag(x) + d * hojd * 2.6 + s * .25, x, s))
    for cy, cx, s in sorted(klot):
        x0, x1, y0, y1 = max(0, int(cx - s * 1.4)), min(B, int(cx + s * 1.4) + 1), max(0, int(cy - s * 1.4)), min(H, int(cy + s * 1.4) + 1)
        if x0 >= x1 or y0 >= y1: continue
        dx, dy = (X[y0:y1, x0:x1] - cx) / s, (Y[y0:y1, x0:x1] - cy) / s
        ojamn = (KNOTT[y0:y1, x0:x1] - .5); rr = np.sqrt(dx * dx + dy * dy) + ojamn * .55
        nz = np.sqrt(np.clip(1 - rr * rr, 0, 1)); mot = np.sign(SOL[0] - cx) * min(1, abs(SOL[0] - cx) / 500)
        l = np.clip(.42 - dy * .62 + dx * mot * .3 + nz * .1 + ojamn * .5, 0, 1)
        f = np.where(l[..., None] < .55, mork + (mellan - mork) * (l / .55)[..., None], mellan + (ljus - mellan) * ((l - .55) / .45)[..., None])
        a = np.clip((1 - rr) * 4.5, 0, 1); a = a * a * (3 - 2 * a) * .93; d = lager[y0:y1, x0:x1]
        d[..., :3] = d[..., :3] * (1 - a[..., None]) + f * a[..., None]; d[..., 3] = d[..., 3] * (1 - a) + a
    a = lager[..., 3]; f = lager[..., :3] / np.maximum(a, 1e-3)[..., None]
    djup = np.clip((Y - bas - hojd * 1.2) / (hojd * 3 + 60), 0, 1); f = f + (mork - f) * (djup * .55)[..., None]
    f = f + (hx(luft[0]) - f) * luft[1]
    ut = lagg(bild, f, a); return ut

def berg(bild, r, topp, spann, farg, dis, skarp):
    x = np.arange(B); h = np.zeros(B)
    for o in range(8):
        n = 5 * 2 ** o; p = r.random(n + 2); h += np.interp(x, np.linspace(0, B, n + 2), p) * .5 ** (o * skarp)
    h = (h - h.min()) / (h.max() - h.min()); kam = topp + (1 - h) * spann
    a = np.clip(Y - kam[None], 0, 1.5) / 1.5; djup = np.clip((Y - kam[None]) / (spann * 1.5), 0, 1)
    as_ = 1 - np.abs(ASAR * 2 - 1); sida = np.clip((as_ - .45) * 2.2, 0, 1) * (1 - djup) ** .7
    f = hx(farg)[None, None] + (hx(dis) - hx(farg)) * np.clip(djup ** 1.2 * .85 + sida * .3, 0, 1)[..., None]
    return lagg(bild, f, a)

def slottet(t, S=3):
    """Slottet ritas stort och krymps. Varje del får ljus från solsidan."""
    b, h = 620, 760; h_ = h; im = Image.new("RGBA", (b * S, h * S)); mark, mell, lj = [tuple(int(v) for v in hx(c)) for c in t["slott"]]; t1, t2 = [tuple(int(v) for v in hx(c)) for c in t["tak"]]
    def ytan(form, m, l, x0, x1, runt=True):
        mask = Image.new("L", im.size); ImageDraw.Draw(mask).polygon([(x * S, y * S) for x, y in form], fill=255)
        n = max(2, int(np.ceil((x1 - x0) * S)) + 2); u = np.linspace(0, 1, n); v = np.clip(np.sin(u * np.pi * .5) ** 1.4 if runt else .3 + .5 * u, 0, 1)
        rad = (np.array(m)[None] + (np.array(l) - np.array(m))[None] * v[:, None]).astype(np.uint8)
        yta = Image.new("RGBA", im.size); yta.paste(Image.fromarray(np.repeat(rad[None], im.size[1], 0)), (int(x0 * S), 0)); yta.putalpha(mask); im.alpha_composite(yta)
    rit = lambda: ImageDraw.Draw(im); fon = tuple(int(v) for v in hx(t["fonster"]))
    def fonster(x, y, w=5, hh=11): d = rit(); d.rectangle([(x - w / 2) * S, y * S, (x + w / 2) * S, (y + hh) * S], fill=fon); d.ellipse([(x - w / 2) * S, (y - w / 2) * S, (x + w / 2) * S, (y + w / 2) * S], fill=fon)
    def tinnar(x0, x1, y, m, l, n):
        w = (x1 - x0) / (2 * n - 1)
        for i in range(n): ytan([(x0 + 2 * i * w, y - 7), (x0 + (2 * i + 1) * w, y - 7), (x0 + (2 * i + 1) * w, y + 1), (x0 + 2 * i * w, y + 1)], m, l, x0, x1)
    def torn(x, y, w, bas, tak, rader=2, flagga=False):
        ytan([(x - w / 2, y), (x + w / 2, y), (x + w / 2, bas), (x - w / 2, bas)], mark, lj, x - w / 2, x + w / 2)
        k = w * .66; ytan([(x - k, y - 12), (x + k, y - 12), (x + k, y + 3), (x + w / 2, y + 13), (x - w / 2, y + 13), (x - k, y + 3)], mark, lj, x - k, x + k)
        if tak: ytan([(x - k - 4, y - 11), (x, y - tak), (x + k + 4, y - 11)], t1, t2, x - k - 4, x + k + 4)
        else: tinnar(x - k, x + k, y - 12, mark, lj, 4)
        for i in range(rader): fonster(x + (i % 2 * 2 - 1) * w * .12, y + 26 + i * 34, max(4, w * .1), max(9, w * .2))
        if flagga:
            d = rit(); d.line([(x * S, (y - tak) * S), (x * S, (y - tak - 34) * S)], fill=t1, width=S); d.polygon([(x * S, (y - tak - 34) * S), ((x + 30) * S, (y - tak - 27) * S), (x * S, (y - tak - 18) * S)], fill=t2)
    def mur(x0, x1, y, bas, n):
        ytan([(x0, y), (x1, y), (x1, bas), (x0, bas)], mark, mell, x0, x1, False); tinnar(x0, x1, y, mark, mell, n)
    # Bakre raden, sedan huvudborgen, sedan muren
    torn(232, 250, 30, 440, 78, 3); torn(398, 226, 34, 440, 88, 3, True); torn(352, 300, 28, 440, 60, 2)
    mur(236, 392, 306, 470, 9); torn(312, 170, 56, 470, 130, 4, True); torn(272, 268, 30, 470, 70, 3); torn(178, 338, 38, 520, 82, 2); torn(446, 322, 42, 520, 90, 3)
    for x in (300, 330, 356): fonster(x, 350, 6, 14)
    mur(168, 460, 402, 540, 17); torn(236, 382, 34, 545, 66, 2); torn(386, 378, 36, 545, 70, 2)
    for x in (270, 356): fonster(x, 428, 5, 10)
    d = rit(); d.rectangle([299 * S, 452 * S, 327 * S, 482 * S], fill=t1); d.ellipse([299 * S, 438 * S, 327 * S, 466 * S], fill=t1)
    # Klippan under: ett upp och nedvänt berg som smalnar av till ingenting
    r = np.random.default_rng(5); m, l = map(hx, t["berget"]); xs = np.linspace(112, 516, 90); h = np.zeros(90)
    for o in range(5): h += np.interp(xs, np.linspace(112, 516, 4 * 2 ** o + 2), r.random(4 * 2 ** o + 2)) * .55 ** o
    bred = np.clip(1 - np.abs((xs - 314) / 202), 0, 1); under = 500 + 250 * bred ** 1.15 * (.55 + .45 * h / h.max()) + 14 * bred ** .3
    mask = Image.new("L", im.size); ImageDraw.Draw(mask).polygon([(x * S, y * S) for x, y in zip(xs, under)] + [(x * S, (503 - 10 * np.sin((x - 112) / 404 * np.pi)) * S) for x in xs[::-1]], fill=255)
    yy, xx = np.mgrid[0:h_ * S, 0:b * S].astype(np.float32) / S; as_ = np.abs(map_coordinates(ASAR, [yy * 1.3 + 90, xx * 2.1 + 200], order=1) * 2 - 1)
    lj_ = np.clip(.15 + (xx - 112) / 404 * .5 + (as_ - .25) * 1.5 - (yy - 505) / 420, 0, 1)[..., None]
    sten = Image.fromarray(np.clip(m * .8 + (l * 1.08 - m * .8) * lj_, 0, 255).astype(np.uint8)).convert("RGBA"); sten.putalpha(mask); im.alpha_composite(sten)
    mur(158, 470, 480, 512, 19)
    return im.resize((b, h_), Image.LANCZOS)

def mala(namn):
    global KNOTT, ASAR
    t = TEMAN[namn]; r = np.random.default_rng(11); KNOTT = brus(r, 120, 6); ASAR = brus(np.random.default_rng(4), 150, 6, .55)
    bild = toning(t["himmel"], Y / H * 1.02)
    if t["stjarnor"]:
        s = np.zeros((H, B), np.float32); n = t["stjarnor"]; s[(r.random(n) ** 1.6 * 560).astype(int), r.integers(0, B, n)] = r.random(n) ** 3 * 5 + .7
        bild += np.clip(gaussian_filter(s, .8) * 330, 0, 200)[..., None] * np.clip(1 - Y / 600, 0, 1)[..., None]
    avst = np.hypot((X - SOL[0]) * .8, Y - SOL[1]); bild = lagg(bild, hx(t["sken"]), (np.exp(-(avst / 330) ** 1.3) * t["skenstyrka"]))
    slojor = np.clip((brus(r, 210, 6, 4.5) - .5) * 2.6, 0, 1) * np.clip(1 - np.abs(Y - 300) / 380, 0, 1); bild = lagg(bild, hx(t["slojor"]), slojor * t["slojstyrka"])
    m = t["moln"]
    bild = berg(bild, r, 560, 190, t["berg"][0], t["dis"], .95); bild = berg(bild, r, 610, 210, t["berg"][1], t["dis"], .95)
    bild = molnbank(bild, r, 770, 22, 62, 420, m[0], (t["dis"], .35))
    bild = berg(bild, r, 680, 260, t["berg"][2], t["dis"], .92)
    bild = molnbank(bild, r, 865, 34, 95, 360, m[1], (t["dis"], .15))
    # Slottet, med ett litet moln som håller det uppe
    im = Image.fromarray(np.clip(bild, 0, 255).astype(np.uint8)).convert("RGBA"); sl = slottet(t); sx, sy = 1210, 175
    im.alpha_composite(sl, (sx, sy)); bild = np.asarray(im.convert("RGB")).astype(np.float32)
    a = np.zeros((H, B), np.float32); a[sy:sy + sl.height, sx:sx + sl.width] = np.asarray(sl)[..., 3] / 255.
    bild = lagg(bild, hx(t["dis"]), a * np.clip((Y - 560) / 420, 0, .6) + a * .07)
    # Några tussar framför klippans spets
    fore = bild; tuss = molnbank(bild, np.random.default_rng(3), 850, 12, 70, 420, m[1], (t["dis"], .12)); nar = np.exp(-(((X - 1524) / 330) ** 6)); bild = fore + (tuss - fore) * nar[..., None]
    bild = molnbank(bild, r, 985, 44, 140, 260, m[2], (t["dis"], .05)); bild = molnbank(bild, r, 1120, 50, 190, 170, m[3], (t["dis"], 0))
    bild += (np.random.default_rng(1).normal(0, 1.6, (H, B)))[..., None]
    fil = os.path.join(UT, f"bakgrund-{namn}.webp"); Image.fromarray(np.clip(bild, 0, 255).astype(np.uint8)).save(fil, quality=88, method=6); print(fil, os.path.getsize(fil) // 1024, "kB")

for n in sys.argv[1:] or TEMAN: mala(n)
