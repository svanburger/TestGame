// =====================================================================
//  FLYTTLASSET – fysiken
//
//  Här finns sakerna man lastar, bilen, vägen och allt som har med
//  tyngd och fart att göra. Ingenting ritas här (det gör game.js), så
//  filen går också att köra utan skärm: node flytt/verktyg/provkor.mjs
//
//  Måtten är i meter. x går åt höger och y går UPPÅT.
// =====================================================================

(function (rot) {
  const pl = rot.planck || require("./lib/planck.min.js");
  const V = (x, y) => new pl.Vec2(x, y);

  const FYSIK = {
    tyngdkraft: 10,
    toppfart: 12,          // Meter per sekund
    gasKraft: 2.3,         // Hur fort bilen ökar farten (lika för lätta och tunga lass)
    bromsTid: 0.6,         // Sekunder tills bromsen tar helt
    rull: 0.35,            // Hur mycket bilen saktar in när man bara låter den rulla
    bromsKraft: 4.0,       // Hur hårt bromsen tar
    gasTid: 0.5,           // Sekunder tills gasen är helt nere
    fjadring: 2.3,         // Lägre = mjukare och gungigare
    dampning: 0.55,        // Lägre = gungar längre
    friktion: 0.85,        // Hur bra sakerna ligger kvar
    handkraft: 130,      // Hur starkt fingret håller i en sak
  };

  // Bilens mått. Taket är platt, med en liten kant i varje ände.
  const BIL = { vanster: -2.1, tak: 1.05, takHoger: 1.3, huv: 0.5, hoger: 2.2, botten: -0.2, hjul: 0.48, axel: 1.42, kant: 0.2 };

  // ---------------------------------------------------------------
  //  SAKERNA. b och h är bredd och höjd, vikt är hur tungt materialet
  //  är. "delar" är rutor [x, y, bredd, höjd] för saker som inte är
  //  fyrkantiga, räknat från sakens mitt.
  // ---------------------------------------------------------------
  const SAKER = {
    lada: { b: 1.0, h: 0.8, vikt: 0.9 },
    tv: { b: 1.35, h: 0.85, vikt: 0.9 },
    kyl: { b: 0.9, h: 1.85, vikt: 1.1 },
    tvatt: { b: 0.95, h: 0.95, vikt: 1.7 },
    soffa: { b: 2.3, h: 0.95, vikt: 0.8, delar: [[0, -0.2, 2.3, 0.55], [-1.0, 0.18, 0.3, 0.3], [1.0, 0.18, 0.3, 0.3]] },
    badkar: { b: 1.9, h: 0.75, vikt: 1.5, delar: [[0, -0.2, 1.6, 0.35], [-0.85, 0.05, 0.2, 0.65], [0.85, 0.05, 0.2, 0.65]] },
    piano: { b: 1.7, h: 1.3, vikt: 1.6 },
    matta: { b: 2.5, h: 0.4, vikt: 0.9 },
    lampa: { b: 0.7, h: 1.7, vikt: 0.8, delar: [[0, -0.79, 0.7, 0.12], [0, -0.1, 0.12, 1.3], [0, 0.62, 0.6, 0.46]] },
    vaxt: { b: 0.8, h: 1.25, vikt: 0.9, delar: [[0, -0.36, 0.6, 0.53], [0, 0.26, 0.8, 0.73]] },
    stol: { b: 0.8, h: 1.2, vikt: 0.9, delar: [[0, -0.07, 0.8, 0.14], [-0.33, -0.36, 0.13, 0.48], [0.33, -0.36, 0.13, 0.48], [-0.33, 0.3, 0.13, 0.6]] },
    ko: { b: 2.0, h: 1.25, vikt: 1.0, delar: [[-0.15, 0.08, 1.5, 0.65], [0.78, 0.34, 0.45, 0.5], [-0.72, -0.43, 0.24, 0.39], [0.4, -0.43, 0.24, 0.39]] },
    boll: { b: 0.9, h: 0.9, vikt: 0.25, rund: true },
  };
  const SNALLA = ["lada", "tv", "kyl", "tvatt", "soffa", "badkar", "piano", "stol"];
  const ELAKA = ["matta", "lampa", "vaxt", "ko", "boll", "stol", "piano", "kyl"];

  // Slump som blir likadan på alla telefoner för samma frö
  function slump(fro) {
    let a = fro >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let r = Math.imul(a ^ (a >>> 15), 1 | a);
      r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---------------------------------------------------------------
  //  VÄGEN. Resa nummer 1 är alltid samma väg för alla, resa 2 en
  //  annan, och så vidare. De blir svårare ju längre en bil har åkt.
  // ---------------------------------------------------------------
  const STEG = 0.4;
  function byggVag(nr) {
    const r = slump(nr * 7919 + 13);
    const svar = Math.min(1, (nr - 1) / 9);
    const mellan = (a, b) => a + (b - a) * r();
    const y = [];
    const hopp = [];
    let niva = 0;
    const del = (langd, f, efter) => {
      const n = Math.round(langd / STEG);
      for (let i = 0; i < n; i++) y.push(niva + f(i / n));
      niva += efter || 0;
    };
    const mjuk = (u) => (1 - Math.cos(Math.PI * u)) / 2;
    const puckel = (u) => (1 - Math.cos(2 * Math.PI * u)) / 2;

    const delar = {
      rakt: () => del(mellan(4, 7), () => 0),
      gupp: () => { const h = mellan(0.14, 0.2) + svar * 0.14; del(mellan(3.2, 4), (u) => h * puckel(u)); },
      kulle: () => { const h = mellan(0.6, 1.0) + svar * 1.0; del(mellan(14, 18), (u) => h * puckel(u)); },
      svacka: () => { const h = mellan(0.5, 0.9) + svar * 0.8; del(mellan(13, 17), (u) => -h * puckel(u)); },
      tvattbrada: () => { const h = mellan(0.05, 0.08) + svar * 0.06; del(1.8 * 6, (u) => h * puckel((u * 6) % 1)); },
      upp: () => { const h = mellan(1.8, 2.6) + svar * 1.5; del(h * (8 - svar * 2.5), (u) => h * mjuk(u), h); },
      ner: () => { const h = mellan(1.8, 2.6) + svar * 1.5; del(h * (8 - svar * 2.5), (u) => -h * mjuk(u), -h); },
      // En ramp och ett dike. Med fart flyger man över, annars får man skumpa igenom.
      hopp: () => {
        const h = 0.65 + svar * 0.3;
        del(6, (u) => h * u * u);
        hopp.push(y.length * STEG);
        const d = 0.2 + svar * 0.3;
        del(5.6, (u) => (u < 0.35 ? h - (h + d) * mjuk(u / 0.35) : u < 0.5 ? -d : -d + d * mjuk((u - 0.5) / 0.5)));
        del(7, (u) => -0.5 * mjuk(u), -0.5);
      },
    };

    del(16, () => 0);
    let ordning;
    if (nr === 1) {
      ordning = ["gupp", "rakt", "kulle", "hopp", "rakt", "tvattbrada", "upp", "svacka", "gupp", "ner", "hopp"];
    } else {
      const val = ["gupp", "gupp", "kulle", "svacka", "tvattbrada", "upp", "ner", "hopp", "hopp"];
      ordning = [];
      const antal = 10 + Math.min(5, Math.floor(nr / 2));
      while (ordning.length < antal) {
        const d = val[Math.floor(r() * val.length)];
        if (d === ordning[ordning.length - 1]) continue;
        ordning.push(d);
        if (r() < 0.35) ordning.push("rakt");
      }
    }
    for (const d of ordning) delar[d]();
    del(4, () => 0);
    const mal = y.length * STEG;
    del(34, () => 0);

    const hojd = (x) => {
      const i = Math.max(0, Math.min(y.length - 1.001, x / STEG));
      const n = Math.floor(i);
      return y[n] + (y[n + 1] - y[n]) * (i - n);
    };
    return { nr, y, steg: STEG, mal, slut: y.length * STEG, hojd, hopp };
  }

  // ---------------------------------------------------------------
  //  VÄRLDEN: en väg, en bil och allt som ligger på den
  // ---------------------------------------------------------------
  const MARK = 1, BILEN = 2, SAK = 4, VAGG = 8;

  class Varld {
    // andrat är det som uppgraderingarna ändrar i FYSIK, till exempel { toppfart: 14 }
    constructor(vag, startX, andrat) {
      this.f = { ...FYSIK, ...andrat };
      this.vag = vag;
      this.varld = new pl.World({ gravity: V(0, -this.f.tyngdkraft), allowSleep: true });
      this.saker = [];
      this.gas = 0;
      this.gasar = false;
      this.bromsar = false;
      this.parkerad = false;
      this.tid = 0;
      this.handelser = [];     // Det som har hänt sedan sist, för ljud och effekter

      this.mark = this.varld.createBody();
      this.mark.createFixture(new pl.Chain(vag.y.map((h, i) => V(i * vag.steg, h)), false), { friction: 0.95, filterCategoryBits: MARK });
      // En osynlig vägg längst bak, så att man inte kan rulla ut ur världen
      this.mark.createFixture(new pl.Edge(V(0.5, -5), V(0.5, 30)), { filterCategoryBits: VAGG, filterMaskBits: BILEN });

      const x = startX || 8;
      const y = vag.hojd(x) + 0.95;
      const b = { ...BIL, kant: BIL.kant + (this.f.extraKant || 0) };
      this.kaross = this.varld.createBody({ type: "dynamic", position: V(x, y), angularDamping: 3 });
      const kf = { friction: 0.75, filterCategoryBits: BILEN };
      const ruta = (x0, y0, x1, y1, tathet) => this.kaross.createFixture(new pl.Box((x1 - x0) / 2, (y1 - y0) / 2, V((x0 + x1) / 2, (y0 + y1) / 2), 0), { ...kf, density: tathet });
      // Underredet är avrundat fram och bak och glider lätt, så att det inte fastnar i diken
      this.kaross.createFixture(new pl.Polygon([V(b.vanster + 0.5, b.botten), V(b.hoger - 0.6, b.botten), V(b.hoger, 0.18), V(b.hoger, b.huv), V(b.vanster, b.huv), V(b.vanster, 0.18)]), { ...kf, friction: 0.1, density: 3.9 });
      ruta(b.vanster + 0.1, b.huv, b.takHoger, b.tak, 0.5);
      ruta(b.vanster + 0.05, b.tak, b.vanster + 0.17, b.tak + b.kant, 0.5);
      ruta(b.takHoger - 0.12, b.tak, b.takHoger, b.tak + b.kant, 0.5);

      this.hjul = [-b.axel, b.axel].map((dx) => {
        const h = this.varld.createBody({ type: "dynamic", position: V(x + dx, y - 0.5) });
        h.createFixture(new pl.Circle(b.hjul), { density: 2.2, friction: 1.5, filterCategoryBits: BILEN });
        const led = this.varld.createJoint(new pl.WheelJoint({
          enableMotor: true, motorSpeed: 0, maxMotorTorque: 20,
          frequencyHz: this.f.fjadring, dampingRatio: this.f.dampning,
        }, this.kaross, h, h.getPosition(), V(0, 1)));
        return { kropp: h, led };
      });

      this.varld.on("begin-contact", (c) => {
        const a = c.getFixtureA().getBody(), d = c.getFixtureB().getBody();
        if (a === this.mark) this.iMarken(d);
        else if (d === this.mark) this.iMarken(a);
      });
      this.varld.on("post-solve", (c, stot) => {
        const kraft = Math.max(...stot.normalImpulses);
        if (kraft < 2.5) return;
        const sak = c.getFixtureA().getBody().getUserData() || c.getFixtureB().getBody().getUserData();
        if (sak) this.handelser.push({ typ: "duns", kraft, sak });
      });
    }

    iMarken(kropp) {
      const sak = kropp.getUserData();
      if (!sak || sak.tappad) return;
      sak.tappad = true;
      sak.tappadTid = this.tid;
      this.handelser.push({ typ: "tappad", sak });
    }

    laggTill(typ, x, y, vinkel) {
      const m = SAKER[typ];
      const kropp = this.varld.createBody({ type: "dynamic", position: V(x, y), angle: vinkel || 0, angularDamping: 0.3 });
      const f = { density: m.vikt, friction: m.rund ? 0.5 : this.f.friktion, restitution: m.rund ? 0.35 : 0.02, filterCategoryBits: SAK };
      if (m.rund) kropp.createFixture(new pl.Circle(m.b / 2), f);
      else for (const [dx, dy, b, h] of m.delar || [[0, 0, m.b, m.h]]) kropp.createFixture(new pl.Box(b / 2, h / 2, V(dx, dy), 0), f);
      const sak = { typ, kropp, tappad: false };
      kropp.setUserData(sak);
      this.saker.push(sak);
      return sak;
    }

    gorOfarlig(sak) {
      sak.ofarlig = true;
      for (let f = sak.kropp.getFixtureList(); f; f = f.getNext()) f.setFilterData({ categoryBits: SAK, maskBits: MARK, groupIndex: 0 });
    }

    taBort(sak) {
      if (this.hallen === sak) this.slapp();
      this.varld.destroyBody(sak.kropp);
      this.saker.splice(this.saker.indexOf(sak), 1);
    }

    // Håll en sak i luften med fingret. Den puttar mjukt på det den slår i.
    hall(sak, x, y) {
      this.slapp();
      this.hallen = sak;
      sak.kropp.setGravityScale(0);
      sak.kropp.setFixedRotation(true);
      this.grepp = V(x, y);
    }
    flytta(x, y) { this.grepp = V(x, y); }
    vrid() {
      const k = this.hallen && this.hallen.kropp;
      if (k) k.setTransform(k.getPosition(), k.getAngle() - Math.PI / 2);
    }
    slapp() {
      if (!this.hallen) return;
      const k = this.hallen.kropp;
      k.setGravityScale(1);
      k.setFixedRotation(false);
      k.setLinearVelocity(V(0, 0));
      this.hallen = null;
    }

    steg(dt) {
      this.tid += dt;
      const bromsa = this.bromsar || this.parkerad;
      const mal = this.gasar && !bromsa ? 1 : 0;
      const d = dt / this.f.gasTid;
      this.gas = mal > this.gas ? Math.min(mal, this.gas + d) : Math.max(mal, this.gas - d * 1.5);
      this.broms = bromsa ? Math.min(1, (this.broms || 0) + dt / this.f.bromsTid) : 0;
      // Motorn orkar alltid lasset och backen, så att gasen känns likadan hela tiden.
      // Står man och gasar utan att komma någonstans tar den i mer och mer.
      let massa = this.kaross.getMass() + 2;
      for (const s of this.last) massa += s.kropp.getMass();
      const lut = Math.atan((this.vag.hojd(this.x + 1.2) - this.vag.hojd(this.x - 1.2)) / 2.4);
      this.seg = this.gas > 0.9 && this.fart < 0.6 ? Math.min(6, (this.seg || 0) + dt * 4) : Math.max(0, (this.seg || 0) - dt * 6);
      const acc = this.gas > 0
        ? Math.max(0.5, this.f.gasKraft * this.gas + this.f.tyngdkraft * Math.sin(lut) + this.seg)
        : this.f.rull + this.broms * (this.f.bromsKraft + Math.abs(this.f.tyngdkraft * Math.sin(lut)) * 1.1);
      const moment = massa * acc * BIL.hjul / 2;
      for (const h of this.hjul) {
        h.led.setMotorSpeed(this.gas > 0 ? -(this.f.toppfart / BIL.hjul) : 0);
        h.led.setMaxMotorTorque(moment);
      }
      if (this.hallen) {
        const k = this.hallen.kropp, p = k.getPosition();
        const v = V((this.grepp.x - p.x) * 14, (this.grepp.y - p.y) * 14);
        const fart = v.length();
        if (fart > 12) v.mul(12 / fart);
        // Handen är stark nog att flytta saken, men inte att skjuta undan bilen
        const nu = k.getLinearVelocity(), kraft = V((v.x - nu.x) * k.getMass() / dt, (v.y - nu.y) * k.getMass() / dt);
        const mest = this.f.handkraft * k.getMass();
        if (kraft.length() > mest) kraft.mul(mest / kraft.length());
        k.applyForceToCenter(kraft, true);
      }
      // På rastplatsen står bilen i ett osynligt gummiband: den vaggar när man
      // knuffar på den, men kommer alltid tillbaka
      if (this.platsen !== undefined) {
        const m = massa * 9, d = this.platsen - this.x;
        this.kaross.applyForceToCenter(V(m * Math.max(-3, Math.min(3, d * 5)) - m * this.fart, 0), true);
      }
      this.varld.step(dt, 10, 6);

      // Det man har tappat ska inte kila fast sig under bilen: efter en liten
      // stund går bilen igenom det.
      for (const s of this.saker) if (s.tappad && !s.ofarlig && this.tid - s.tappadTid > 0.5) this.gorOfarlig(s);
    }

    get x() { return this.kaross.getPosition().x; }
    get fart() { return this.kaross.getLinearVelocity().x; }

    // Sakerna som fortfarande ligger på bilen
    get last() { return this.saker.filter((s) => !s.tappad && s !== this.hallen); }

    // Hur högt lasset är, räknat från taket
    get hojd() {
      let h = 0;
      for (const s of this.last) {
        for (let f = s.kropp.getFixtureList(); f; f = f.getNext()) h = Math.max(h, f.getAABB(0).upperBound.y - (this.kaross.getPosition().y + BIL.tak));
      }
      return h;
    }

    get stilla() {
      return this.last.every((s) => s.kropp.getLinearVelocity().length() < 0.12 && Math.abs(s.kropp.getAngularVelocity()) < 0.15);
    }

    // Lasset som siffror, räknat från bilen, så att någon annan kan ta över det
    spara() {
      const av = (n) => Math.round(n * 1000) / 1000;
      return this.last.map((s) => {
        const p = this.kaross.getLocalPoint(s.kropp.getPosition());
        return [s.typ, av(p.x), av(p.y), av(s.kropp.getAngle() - this.kaross.getAngle())];
      });
    }

    laddaLass(lass) {
      // Låt bilen ställa sig på fjädrarna först
      for (let i = 0; i < 60; i++) this.steg(1 / 60);
      const ut = [];
      for (const [typ, x, y, v] of lass) {
        const p = this.kaross.getWorldPoint(V(x, y));
        ut.push(this.laggTill(typ, p.x, p.y + 0.01, v + this.kaross.getAngle()));
      }
      // och låt lasset sätta sig, med lite extra broms så att det inte skakar isär
      for (let i = 0; i < 90; i++) {
        this.steg(1 / 60);
        for (const s of this.saker) {
          s.kropp.setLinearVelocity(V(0, Math.max(-1, s.kropp.getLinearVelocity().y)));
          s.kropp.setAngularVelocity(s.kropp.getAngularVelocity() * 0.8);
        }
      }
      this.handelser.length = 0;
      return ut;
    }

    // Är något av hjulen i marken? [bak, fram]
    get hjulIMarken() {
      return this.hjul.map((h) => {
        for (let c = h.kropp.getContactList(); c; c = c.next) if (c.other === this.mark && c.contact.isTouching()) return true;
        return false;
      });
    }
  }

  const ut = { FYSIK, BIL, SAKER, SNALLA, ELAKA, byggVag, Varld, slump };
  if (typeof module !== "undefined" && module.exports) module.exports = ut;
  rot.Fysik = ut;
})(typeof window !== "undefined" ? window : globalThis);
