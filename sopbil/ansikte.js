// =====================================================================
//  ANSIKTE – teckningarna: åtta munnar, bryn och tryck, en bild per figur
//  Färger och egna munlägen ligger i figurens json (verktyg/figurer/<namn>.py).
//  Bilden är 1024 x 512: två rader med fyra munnar, nederst bryn och text.
//  Ögonen ritas inte här, de räknas ut i figur.js så att de kan blinka mjukt.
// =====================================================================
import * as T from 'three';

export const MUN = {vila: 0, m: 1, e: 2, a: 3, o: 4, u: 5, i: 6, skratt: 7};
const CW = 256, CH = 176;

// b = halva bredden, hy = mungipornas höjd, ov/un = över- och underkantens båge (neråt är plus), tand/tunga = hur mycket som syns
const LAGEN = {
  vila: {b: 70, hy: -14, ov: 16, stangd: 1, sned: 5}, m: {b: 54, hy: -3, ov: 4, stangd: 1}, e: {b: 56, hy: -8, ov: -8, un: 34, tand: 13, tunga: .35}, a: {b: 60, hy: -14, ov: -24, un: 76, tand: 15, tunga: .6},
  o: {b: 30, hy: 6, ov: -30, un: 46, rund: 1, tunga: .45}, u: {b: 22, hy: 6, ov: -22, un: 36, rund: 1}, i: {b: 74, hy: -12, ov: 0, un: 38, tand: 26}, skratt: {b: 80, hy: -26, ov: -10, un: 78, tand: 21, tunga: .55},
};
// Bryn i en ruta på 256 x 160, insidan till vänster. Figurens json väljer ett namn eller har en egen bana
const BRYN = {
  buskig: 'M24 100C20 62 48 44 66 52C78 28 108 28 122 42C140 24 168 32 176 50C200 42 220 62 220 80C238 88 240 106 232 118C206 100 196 100 176 100C130 92 90 100 66 112C44 122 26 116 24 100Z',
  bage: 'M20 104C60 58 130 36 168 50C200 62 224 88 236 114C206 88 176 76 150 74C104 74 66 96 38 118C22 124 14 114 20 104Z',
  rak: 'M18 92C60 54 130 40 176 54C206 66 226 88 238 112C200 92 160 84 130 86C90 88 60 100 36 116C18 124 8 106 18 92Z',
  tjock: 'M16 88C56 40 136 26 182 44C214 58 234 84 240 112C204 104 166 98 132 100C92 102 62 114 38 124C16 130 6 106 16 88Z',
};

function mun(x, f, s) {
  const {b, hy, ov, un = 0, sned = 0} = f, bana = d => { // d = hur mycket kanten växer utåt
    x.beginPath(); if (!f.rund) x.moveTo(-b - d, hy + sned);
    if (f.rund) { x.ellipse(0, (ov + un) / 2, b + d, (un - ov) / 2 + d, 0, 0, 7); return; }
    x.bezierCurveTo(-b * .55, ov - d + (ov - hy) * .33, b * .55, ov - d + (ov - hy) * .33, b + d, hy - sned); x.bezierCurveTo(b * .78, un + d + (un - hy) * .30, -b * .78, un + d + (un - hy) * .30, -b - d, hy + sned); x.closePath();
  };
  x.lineCap = x.lineJoin = 'round';
  if (f.stangd) {
    const k = () => { x.beginPath(); x.moveTo(-b, hy + sned); x.bezierCurveTo(-b * .5, ov + (ov - hy) * .33, b * .5, ov + (ov - hy) * .33, b, hy - sned); };
    if (s.smink) { x.fillStyle = s.lapp; x.beginPath(); x.moveTo(-b, hy); x.quadraticCurveTo(-b * .45, ov - 22, -b * .12, ov - 17); x.quadraticCurveTo(0, ov - 12, b * .12, ov - 17); x.quadraticCurveTo(b * .45, ov - 22, b, hy); x.quadraticCurveTo(0, ov + 42, -b, hy); x.fill(); x.strokeStyle = '#7d1027'; x.lineWidth = 5; k(); x.stroke(); }
    else { x.strokeStyle = s.lapp; x.lineWidth = s.bred + 1; k(); x.stroke(); x.strokeStyle = s.under; x.lineWidth = 7; x.beginPath(); x.moveTo(-b * .30, ov + 22); x.quadraticCurveTo(0, ov + 28, b * .30, ov + 22); x.globalAlpha = .55; x.stroke(); x.globalAlpha = 1; }
    return;
  }
  if (s.smink) { x.fillStyle = s.lapp; bana(10); x.fill(); x.strokeStyle = s.under; x.lineWidth = 4; x.globalAlpha = .8; x.beginPath(); const y = f.rund ? un + 5 : un * .985 + 1; x.moveTo(-b * .25, y); x.quadraticCurveTo(0, y + 3, b * .25, y); x.stroke(); x.globalAlpha = 1; }
  x.save(); bana(0); x.clip(); x.fillStyle = '#5b1220'; x.fillRect(-128, -88, 256, 176);
  if (f.tunga) { x.fillStyle = '#e8606a'; x.beginPath(); x.ellipse(0, un + 6, b * .62, (un - ov) * f.tunga * .62, 0, 0, 7); x.fill(); }
  if (f.tand) { x.fillStyle = '#fffaf0'; x.beginPath(); x.moveTo(-b - 9, hy - 40); x.lineTo(b + 9, hy - 40); x.lineTo(b + 9, hy + f.tand * .35); x.bezierCurveTo(b * .6, ov + f.tand + (ov - hy) * .33, -b * .6, ov + f.tand + (ov - hy) * .33, -b - 9, hy + f.tand * .35); x.fill(); }
  x.restore(); if (!s.smink) { x.strokeStyle = s.lapp; x.lineWidth = s.bred; bana(0); x.stroke(); }
}

export function ritaAnsikte(m) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'), s = m.mun.farg, egna = m.mun.lagen || {};
  for (const [n, i] of Object.entries(MUN)) { x.save(); x.beginPath(); x.rect(i % 4 * CW, (i >> 2) * CH, CW, CH); x.clip(); x.translate(i % 4 * CW + CW / 2, (i >> 2) * CH + CH / 2 - 8); mun(x, egna[n] || LAGEN[n], s); x.restore(); }
  x.save(); x.translate(0, 352); x.fillStyle = '#fff'; x.fill(new Path2D(BRYN[m.bryn.form] || m.bryn.form || BRYN.rak)); x.restore();
  if (m.text) { x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 150px Fredoka, sans-serif'; x.fillText(m.text, 512, 438); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.premultiplyAlpha = true; t.anisotropy = 4; return t;
}
