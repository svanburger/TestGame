// =====================================================================
//  BILBILD – ritar små bilder av spelarnas bilar till topplistan
//
//  Hämtas först när någon öppnar topplistan för Ett kärl till, både i
//  spelet och på startsidan. Samma 3D-bil som i spelet kläs om och
//  ritas av, en i taget, så att listan inte hackar.
// =====================================================================
import * as T from 'three';
import {byggBil} from './bil.js';
import {packa, packaUpp} from './utseende.js';
export {packa};

const B = 480, H = 320, klara = new Map(); let ateljen = null, ko = Promise.resolve(), stada = 0;
// Bolagets namn på bilen skrivs med spelets typsnitt, och det finns inte på startsidan
const typsnitt = () => Promise.all([500, 600, 700].map(async v => { if ([...document.fonts].some(f => /Fredoka/.test(f.family) && +f.weight === v)) return document.fonts.load(`${v} 20px Fredoka`); const f = new FontFace('Fredoka', `url(${new URL(`lib/fredoka-latin-${v}-normal.woff2`, import.meta.url)})`, {weight: v}); document.fonts.add(await f.load()); })).catch(() => {});

async function oppna() {
  await typsnitt(); const r = new T.WebGLRenderer({alpha: true, antialias: true, preserveDrawingBuffer: true}); r.setPixelRatio(1); r.setSize(B, H, false); r.setClearColor(0, 0); r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.05;
  const s = new T.Scene(), bil = byggBil(s); bil.vagnar?.forEach(v => { v.g.visible = false; });
  s.add(new T.HemisphereLight(0xffffff, 0xb9a58a, 2.4)); for (const [x, y, z, k] of [[-6, 9, -7, 2.6], [6, 9, -7, 2.6], [0, 6, 9, .8]]) { const l = new T.DirectionalLight(0xfff4e2, k); l.position.set(x, y, z); s.add(l); }
  const kam = new T.PerspectiveCamera(24, B / H, .1, 100); return {r, s, bil, kam};
}
// Bilens bild från höger (1) eller vänster (-1) sida
function rita(u, sida) {
  const {r, s, bil, kam} = ateljen; bil.satUtseende(packaUpp(u)); kam.position.set(sida * 16, 7.2, -11.5); kam.lookAt(0, 2.65, .1); r.render(s, kam);
  const c = document.createElement('canvas'); c.width = B; c.height = H; c.getContext('2d').drawImage(r.domElement, 0, 0); return c;
}
const stang = () => { ateljen?.r.dispose(); ateljen?.r.forceContextLoss(); ateljen = null; }; // telefonen får tillbaka minnet
export function bilbild(u, sida = 1) {
  const n = sida + u; if (klara.has(n)) return klara.get(n);
  const lofte = ko.then(async () => { clearTimeout(stada); await new Promise(f => setTimeout(f, 16)); ateljen ??= await oppna(); const c = rita(u, sida); stada = setTimeout(stang, 4000); return c; });
  ko = lofte.catch(() => {}); klara.set(n, lofte); lofte.catch(() => klara.delete(n)); return lofte;
}
