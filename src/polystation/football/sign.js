// The name of the pitch, as it stands on the boards and the shirts. Made up, and drawn here: no real club or maker.
const FACE = '800 200px Oxanium, "Arial Narrow", Arial, sans-serif', SMALL = '800 74px Oxanium, "Arial Narrow", Arial, sans-serif';
export const NAME = 'THE CAGE', PLACE = 'BLACKFRIARS';

const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
/** Writes text as wide as it is told to, whatever the typeface. */
function line(g, text, font, x, y, wide) { g.font = font; g.save(); g.translate(x, y); g.scale(wide / g.measureText(text).width, 1); g.fillText(text, 0, 0); g.restore(); }

/** Both lines, white on nothing. Waits for the typeface, or does without it. */
export async function wordmark() {
  await document.fonts?.load(FACE, NAME).catch(() => {});
  const [c, g] = sheet(1000, 300); g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; line(g, NAME, FACE, 10, 170, 980); g.fillRect(10, 200, 200, 14); g.fillRect(790, 200, 200, 14); line(g, PLACE, SMALL, 240, 258, 520); return c;
}

/** A football: a white ball with its dark patches. */
export function football() {
  const [c, g] = sheet(400, 400), R = 190, turn = k => k * Math.PI * 2 / 5 - Math.PI / 2, at = (k, r) => [200 + Math.cos(turn(k)) * r, 200 + Math.sin(turn(k)) * r];
  g.beginPath(); g.arc(200, 200, R, 0, 7); g.fillStyle = '#fff'; g.fill(); g.clip(); g.fillStyle = g.strokeStyle = '#17151f'; g.lineWidth = 11;
  const patch = P => { g.beginPath(); P.forEach(p => g.lineTo(...p)); g.closePath(); g.fill(); }; patch([0, 1, 2, 3, 4].map(k => at(k, 72)));
  for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(...at(k, 72)); g.lineTo(...at(k, 140)); g.stroke(); patch([at(k, 138), at(k + .17, 160), at(k + .13, 210), at(k - .13, 210), at(k - .17, 160)]); g.beginPath(); g.moveTo(...at(k + .17, 160)); g.lineTo(...at(k + .83, 160)); g.stroke(); }
  return c;
}
