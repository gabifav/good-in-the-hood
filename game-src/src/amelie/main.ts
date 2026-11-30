// A detailed pixel-art phone wallpaper for Amelie: her on stage with an iced chocolate,
// and the red spider hat she made on a plinth beside her. Lesbian-flag sunset behind.
import { outline } from '../gfx/sprites';
import { drawTinyText } from '../gfx/art';

const W = 195, H = 422, S = 6;          // drawn at 195×422 pixels, scaled ×6 to 1170×2532 (iPhone size)
const OUT_W = 1170, OUT_H = 2532;

export const MESSAGES: { id: string; label: string; small: string; big: string; under: string }[] = [
  { id: 'did', label: 'She did that', small: 'cert III · live production · scenery & props', big: 'SHE DID THAT', under: 'so proud of you, amelie ♥' },
  { id: 'built', label: 'You built this', small: 'every set, every prop, every late night', big: 'YOU BUILT THIS', under: 'and you\'re only getting started ✦' },
  { id: 'loved', label: 'So loved', small: 'a reminder for amelie', big: 'YOU ARE SO LOVED', under: 'and so talented ♥' },
  { id: 'capable', label: 'Capable', small: 'reminder:', big: 'YOU CAN DO HARD THINGS', under: 'you literally just did ✦' },
];

const FLAG = ['#d52d00', '#ef7627', '#ff9a56', '#fff1ea', '#d162a4', '#b55690', '#a30262'];
type C = CanvasRenderingContext2D;
function rng(seed: number) { let x = seed; return () => { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; }; }
function P(c: C, x: number, y: number, w: number, h: number, col: string) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); }
function ell(c: C, x: number, y: number, rx: number, ry: number, col: string, rot = 0) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fill(); }
function line(c: C, x0: number, y0: number, x1: number, y1: number, w: number, col: string) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }

/** Draw into a fresh layer, then snap every pixel to fully on or off so it stays crisp pixel art. */
function layer(draw: (c: C) => void, ink?: string): HTMLCanvasElement {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!; draw(c);
  const d = c.getImageData(0, 0, W, H);
  for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0;
  c.putImageData(d, 0, 0);
  if (ink) outline(cv, ink);
  return cv;
}

/** Outline a front layer, but skip edges that sit on top of the back hair, so the hair reads as one piece. */
function seamlessOutline(c: C, front: HTMLCanvasElement, back: HTMLCanvasElement, covers: HTMLCanvasElement[], ink: string) {
  const a = (cv: HTMLCanvasElement) => cv.getContext('2d')!.getImageData(0, 0, W, H).data;
  const F = a(front), B = a(back), Cs = covers.map(a);
  const op = (d: Uint8ClampedArray, x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && d[(y * W + x) * 4 + 3] > 0;
  c.fillStyle = ink;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (op(F, x, y)) continue;
    if (!(op(F, x - 1, y) || op(F, x + 1, y) || op(F, x, y - 1) || op(F, x, y + 1))) continue;
    const onBackHair = op(B, x, y) && !Cs.some(d => op(d, x, y));
    if (!onBackHair) c.fillRect(x, y, 1, 1);
  }
}

// ── Amelie ───────────────────────────────────────────────────────────────
const SKIN = '#f7d7c6', SKIN_S = '#e8b49c', HAIR = '#a97d55', HAIR_L = '#cfa57a', HAIR_D = '#7a573b';
const JERSEY = '#8fc4ea', STRIPE = '#e9f5fc', TRIM = '#3e5f92', UNDER = '#1d1b22', JEANS = '#5b78a3', JEANS_D = '#465f85';
function amelie(c: C) {
  const cx = 70;
  // hair behind: fine, close to the head, shoulder length with a small outward flick
  const backHair = layer(h => {
    h.fillStyle = HAIR; h.beginPath();
    h.moveTo(cx - 13, 264);
    for (let y = 264; y <= 310; y += 2) h.lineTo(cx - 15 - (y - 264) / 15 + Math.sin(y / 5) * 0.8, y);
    h.lineTo(cx - 20, 314); h.lineTo(cx - 16, 315); h.lineTo(cx - 11, 304);
    h.lineTo(cx + 11, 304); h.lineTo(cx + 16, 315); h.lineTo(cx + 20, 314);
    for (let y = 310; y >= 264; y -= 2) h.lineTo(cx + 15 + (y - 264) / 15 - Math.sin(y / 5 + 1) * 0.8, y);
    h.closePath(); h.fill();
    h.beginPath(); h.ellipse(cx, 269, 15, 8, 0, Math.PI, 0); h.fill();
  }, '#5a3d28');
  c.drawImage(backHair, 0, 0);
  // body: sky-blue striped soccer jersey over a black long-sleeve, jeans, sneakers
  const bodyL = layer(h => {
    P(h, cx - 4, 296, 8, 10, SKIN_S);
    h.fillStyle = JERSEY; h.beginPath(); h.moveTo(cx - 20, 308); h.quadraticCurveTo(cx, 301, cx + 20, 308);
    h.lineTo(cx + 26, 326); h.lineTo(cx + 20, 329); h.lineTo(cx + 19, 364); h.lineTo(cx - 19, 364); h.lineTo(cx - 20, 329); h.lineTo(cx - 26, 326); h.closePath(); h.fill();
    P(h, cx - 16, 362, 32, 8, JEANS); P(h, cx - 15, 368, 13, 28, JEANS); P(h, cx + 2, 368, 13, 28, JEANS);
    P(h, cx - 17, 394, 16, 8, '#f4f1ea'); P(h, cx + 1, 394, 16, 8, '#f4f1ea');
    // black sleeves: both arms curl in to hug the plush at her chest
    line(h, cx - 23, 326, cx - 22, 342, 7, UNDER); line(h, cx - 22, 342, cx - 8, 346, 7, UNDER);
    line(h, cx + 23, 326, cx + 22, 342, 7, UNDER); line(h, cx + 22, 342, cx + 8, 346, 7, UNDER);
  }, '#2a2530');
  c.drawImage(bodyL, 0, 0);
  // jersey stripes, collar and trim
  c.save(); c.globalCompositeOperation = 'source-atop';
  c.restore();
  for (let x = cx - 18; x <= cx + 18; x += 6) for (let y = 306; y < 363; y++) {
    const half = y < 329 ? 20 + (y - 308) * 0.3 : 19;
    if (Math.abs(x - cx) < half - 1) P(c, x, y, 2, 1, STRIPE);
  }
  P(c, cx - 6, 304, 12, 2, TRIM); P(c, cx - 4, 306, 8, 1, TRIM); P(c, cx - 2, 307, 4, 2, UNDER); // collar with black top showing
  P(c, cx - 25, 325, 5, 1, TRIM); P(c, cx + 20, 325, 5, 1, TRIM);                               // sleeve trim
  P(c, cx - 1, 366, 2, 28, JEANS_D); P(c, cx - 15, 362, 30, 1, '#3f5577');
  P(c, cx - 17, 400, 16, 2, '#c9c4b8'); P(c, cx + 1, 400, 16, 2, '#c9c4b8');
  P(c, cx - 12, 396, 3, 1, '#a9a49a'); P(c, cx + 6, 396, 3, 1, '#a9a49a');
  // her turtle plush, hugged at her chest
  const tx = cx, ty = 340;
  c.drawImage(layer(h => {
    ell(h, tx, ty + 5, 10, 7, '#b9dc9a');              // body
    ell(h, tx, ty - 6, 8, 6, '#b9dc9a');               // head
    ell(h, tx, ty + 1, 13, 6, '#f2e08a');              // shell rim
    ell(h, tx, ty - 1, 11, 5, '#8fb86a');              // shell top
  }, '#3f5a2c'), 0, 0);
  for (const [x, y] of [[-6, -2], [-1, -3], [4, -2], [-3, 1], [2, 1], [7, 0]]) P(c, tx + x, ty + y, 2, 1, '#6f9a4e');
  P(c, tx - 3, ty - 7, 1, 2, '#1d1a24'); P(c, tx + 3, ty - 7, 1, 2, '#1d1a24'); P(c, tx - 1, ty - 4, 3, 1, '#7e9e66');
  // hands holding it
  ell(c, cx - 9, 346, 3, 3, SKIN); ell(c, cx + 9, 346, 3, 3, SKIN);
  // a couple of friendship bracelets peeking out
  const bc = ['#ef6b8f', '#7cc48b', '#f4d35e', '#6c7fd1'];
  for (let i = 0; i < 4; i++) P(c, cx - 13 + i, 343 + (i % 2), 1, 1, bc[i]);
  // head
  const headL = layer(h => { ell(h, cx, 281, 13, 19, SKIN); P(h, cx - 6, 296, 12, 3, SKIN); }, '#8a5a48');
  c.drawImage(headL, 0, 0);
  // hair in front: flat middle part, thin pieces framing the face down to the shoulders
  const front = layer(h => {
    h.fillStyle = HAIR;
    h.beginPath(); h.moveTo(cx - 14, 270); h.quadraticCurveTo(cx - 12, 261, cx, 261); h.quadraticCurveTo(cx + 12, 261, cx + 14, 270);
    h.quadraticCurveTo(cx + 8, 264, cx + 1, 264); h.lineTo(cx - 1, 264); h.quadraticCurveTo(cx - 8, 264, cx - 14, 270); h.fill();
    for (const sd of [-1, 1]) {
      h.beginPath(); h.moveTo(cx + sd * 10, 265);
      h.quadraticCurveTo(cx + sd * 15, 268, cx + sd * 15, 280);
      for (let y = 280; y <= 308; y += 2) h.lineTo(cx + sd * (15 + (y - 280) / 12 + Math.sin(y / 4) * 0.8), y);
      h.quadraticCurveTo(cx + sd * 19, 312, cx + sd * 21, 310);
      h.quadraticCurveTo(cx + sd * 18, 315, cx + sd * 13, 311);
      for (let y = 306; y >= 282; y -= 2) h.lineTo(cx + sd * (12 + (y - 282) / 14), y);
      h.quadraticCurveTo(cx + sd * 12, 270, cx + sd * 10, 265); h.closePath(); h.fill();
    }
  });
  c.drawImage(front, 0, 0);
  seamlessOutline(c, front, backHair, [bodyL, headL], '#5a3d28');
  // darker roots at the part, lighter lengths
  P(c, cx, 261, 1, 3, HAIR_D); P(c, cx - 3, 262, 2, 1, HAIR_D); P(c, cx + 2, 262, 2, 1, HAIR_D);
  for (const [x, y] of [[-14, 286], [14, 288], [-15, 298], [15, 300], [-18, 310], [18, 310], [-7, 263], [6, 263]]) P(c, cx + x, y, 1, 2, HAIR_L);
  // face: wide light blue-grey eyes, thin light brows, a long nose line, a toothy smile, light freckles
  for (const ex of [cx - 5, cx + 5]) {
    P(c, ex - 2, 278, 4, 3, '#ffffff');
    P(c, ex - 1, 278, 2, 3, '#6f93ad'); P(c, ex - 1, 279, 1, 1, '#1d1a24'); P(c, ex, 278, 1, 1, '#ffffff');
    P(c, ex - 2, 277, 4, 1, '#6b4a3c');
    P(c, ex - 2, 274, 4, 1, '#b28c66');
  }
  P(c, cx, 282, 1, 4, '#e7b29a'); P(c, cx - 1, 286, 1, 1, '#d99a82'); P(c, cx + 1, 286, 1, 1, '#d99a82');
  for (const [x, y] of [[-4, 283], [-6, 284], [4, 283], [6, 284], [-3, 285], [3, 285]]) P(c, cx + x, y, 1, 1, '#e0a88c');
  P(c, cx - 10, 285, 3, 2, 'rgba(240,140,140,0.45)'); P(c, cx + 8, 285, 3, 2, 'rgba(240,140,140,0.45)');
  P(c, cx - 6, 288, 1, 1, '#8a3a36'); P(c, cx + 6, 288, 1, 1, '#8a3a36');
  P(c, cx - 5, 289, 11, 1, '#8a3a36'); P(c, cx - 4, 290, 9, 2, '#fffaf0'); P(c, cx - 3, 292, 7, 1, '#c2706a');
  // her iced chocolate on the floor beside her
  const dx = 24, dy = 384;
  c.drawImage(layer(h => { h.fillStyle = 'rgba(255,255,255,0.95)'; h.beginPath(); h.moveTo(dx, dy); h.lineTo(dx + 12, dy); h.lineTo(dx + 10, dy + 18); h.lineTo(dx + 2, dy + 18); h.closePath(); h.fill(); }, '#3b2a2a'), 0, 0);
  P(c, dx + 1, dy + 6, 10, 11, '#6b3b22'); P(c, dx + 2, dy + 16, 8, 1, '#5a301b');
  ell(c, dx + 6, dy + 2, 7, 4, '#fff8ee'); ell(c, dx + 6, dy - 1, 4, 3, '#fff8ee');
  P(c, dx + 3, dy + 1, 2, 1, '#7a4428'); P(c, dx + 7, dy - 1, 2, 1, '#7a4428');
  P(c, dx + 3, dy + 9, 2, 2, '#cfe9f5'); P(c, dx + 7, dy + 12, 2, 2, '#cfe9f5');
  line(c, dx + 8, dy - 2, dx + 12, dy - 12, 2, '#f06fb4');
}

// ── The spider hat on a plinth ─────────────────────────────────────────────
function hatDisplay(c: C, t: number) {
  const hx = 148;
  // wooden plinth with a name plate
  c.drawImage(layer(h => { P(h, hx - 24, 368, 48, 34, '#8a5a3c'); P(h, hx - 26, 364, 52, 6, '#a8754f'); }, '#3b2218'), 0, 0);
  P(c, hx - 24, 370, 48, 1, '#6b4430'); P(c, hx - 20, 380, 40, 11, '#f4e7c8'); P(c, hx - 20, 390, 40, 1, '#c9b48a');
  drawTinyText(c, 'AMELIE', hx - 12, 383, '#3b2218');
  // milliner's head form under the hat
  c.drawImage(layer(h => { P(h, hx - 4, 350, 8, 14, '#d9d4cc'); ell(h, hx, 344, 13, 15, '#efebe4'); }, '#8d877c'), 0, 0);
  // hat silhouette: bell shape, narrow top, flared brim
  const top = 284, brim = 349;
  const half = (y: number) => { const k = (y - top) / (brim - top); const dome = y < top + 9 ? Math.sqrt(Math.max(0, (y - top) / 9)) : 1; return (11 + k * 15 + Math.pow(Math.max(0, k - 0.75) * 4, 2) * 4) * (0.35 + 0.65 * dome); };
  const shape = (h: C) => { h.beginPath(); h.moveTo(hx - half(top), top); for (let y = top; y <= brim; y++) h.lineTo(hx - half(y), y); for (let y = brim; y >= top; y--) h.lineTo(hx + half(y), y); h.closePath(); };
  // dark lining seen through the net
  c.drawImage(layer(h => { shape(h); h.fillStyle = '#3d0b16'; h.fill(); }), 0, 0);
  // the red net: an irregular lattice
  const r = rng(5);
  c.drawImage(layer(h => {
    h.save(); shape(h); h.clip();
    h.strokeStyle = '#d81a3c'; h.lineWidth = 1.2;
    for (let i = -80; i < 80; i += 5) {
      h.beginPath(); h.moveTo(hx + i - 40, top - 4); for (let y = top; y <= brim + 4; y += 6) h.lineTo(hx + i - 40 + (y - top) * 0.8 + (r() - .5) * 2.5, y); h.stroke();
      h.beginPath(); h.moveTo(hx + i + 40, top - 4); for (let y = top; y <= brim + 4; y += 6) h.lineTo(hx + i + 40 - (y - top) * 0.8 + (r() - .5) * 2.5, y); h.stroke();
    }
    h.restore();
    h.strokeStyle = '#e02448'; h.lineWidth = 2; shape(h); h.stroke();
  }, '#5a0614'), 0, 0);
  // brim edge
  P(c, hx - half(brim) - 1, brim - 1, half(brim) * 2 + 2, 2, '#b01030');
  // black ribbon hanging from inside the brim
  c.drawImage(layer(h => { h.strokeStyle = '#141018'; h.lineWidth = 2.5; h.beginPath(); h.moveTo(hx - 4, brim); h.quadraticCurveTo(hx - 10, brim + 10, hx - 5, brim + 18); h.quadraticCurveTo(hx, brim + 24, hx - 6, brim + 30); h.stroke(); }), 0, 0);
  // fairy lights spiralling round (front ones bright, back ones dim) with a soft glow
  for (let i = 0; i < 40; i++) {
    const s = i / 39, y = top + 3 + s * (brim - top - 5), ang = s * Math.PI * 6.5, front = Math.cos(ang) > 0;
    const x = hx + Math.sin(ang) * (half(y) - 2);
    const tw = (Math.floor(t * 3) + i) % 4 !== 0;
    if (front && tw) { const g = c.createRadialGradient(x, y, 0, x, y, 4); g.addColorStop(0, 'rgba(255,230,140,0.55)'); g.addColorStop(1, 'rgba(255,230,140,0)'); c.fillStyle = g; c.fillRect(x - 4, y - 4, 8, 8); }
    P(c, x, y, 1, 1, front ? (tw ? '#fff6b8' : '#f0b050') : '#a86040');
  }
  // the glittery green spider across the front
  const sx = hx - 4, sy = 306;
  c.drawImage(layer(h => {
    const legs = [[-1, -1, -11, -8, -18, -2], [-1, 0, -13, -3, -20, 6], [-1, 1, -12, 4, -17, 14], [-1, 2, -8, 9, -11, 20], [1, -1, 11, -9, 19, -4], [1, 0, 13, -3, 21, 5], [1, 1, 12, 5, 18, 14], [1, 2, 8, 10, 12, 21]];
    for (const [ox, oy, kx, ky, ex, ey] of legs) { line(h, sx + ox, sy + oy, sx + kx, sy + ky, 2.6, '#1f9e4c'); line(h, sx + kx, sy + ky, sx + ex, sy + ey, 2.2, '#1f9e4c'); }
    ell(h, sx, sy, 6, 5, '#22a650');            // head + thorax
    ell(h, sx - 2, sy + 12, 9, 10, '#22a650', 0.15); // abdomen
  }, '#0b3d1c'), 0, 0);
  ell(c, sx - 3, sy + 13, 4, 6, '#e0143c', 0.15);  // red glitter patch
  const gr = rng(9);
  for (let i = 0; i < 34; i++) { const a = gr() * 6.28, d = gr(); const px = sx - 2 + Math.cos(a) * 9 * d, py = sy + 8 + Math.sin(a) * 13 * d; P(c, px, py, 1, 1, gr() < 0.5 ? '#8ff0ad' : '#16803b'); }
  for (let i = 0; i < 6; i++) P(c, sx - 5 + gr() * 4, sy + 10 + gr() * 8, 1, 1, '#ff7a90');
  for (const ex of [sx - 2, sx + 2]) { const g = c.createRadialGradient(ex, sy - 4, 0, ex, sy - 4, 4); g.addColorStop(0, 'rgba(255,60,80,0.7)'); g.addColorStop(1, 'rgba(255,60,80,0)'); c.fillStyle = g; c.fillRect(ex - 4, sy - 8, 8, 8); P(c, ex, sy - 4, 1, 1, '#ff3046'); }
}

function scene(t: number): HTMLCanvasElement {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!;
  // lesbian-flag sunset with dithered edges between stripes
  const band = H / FLAG.length;
  for (let y = 0; y < H; y++) {
    const f = y / band, i = Math.min(FLAG.length - 1, Math.floor(f)), frac = f - i;
    for (let x = 0; x < W; x++) {
      const dither = (frac > 0.86 && (x + y) % 2 === 0) || (frac > 0.93);
      c.fillStyle = dither && i < FLAG.length - 1 ? FLAG[i + 1] : FLAG[i]; c.fillRect(x, y, 1, 1);
    }
  }
  // sparkles, kept out of the message area
  const r = rng(77);
  for (let i = 0; i < 46; i++) {
    const x = Math.floor(r() * W), y = Math.floor(r() * 400), big = r() < 0.3;
    if (y > 130 && y < 236) continue;
    if (y > 250 && x > 36 && x < 180) continue;
    if (Math.sin(t * 2 + i) < -0.3) continue;
    P(c, x, y, 1, 1, 'rgba(255,255,255,0.9)');
    if (big) { P(c, x - 1, y, 3, 1, 'rgba(255,255,255,0.5)'); P(c, x, y - 1, 1, 3, 'rgba(255,255,255,0.5)'); }
  }
  // spotlights
  for (const [x0, x1] of [[60, 70], [140, 148]] as const) {
    const g = c.createLinearGradient(0, 240, 0, 404); g.addColorStop(0, 'rgba(255,250,230,0)'); g.addColorStop(1, 'rgba(255,250,230,0.3)');
    c.fillStyle = g; c.beginPath(); c.moveTo(x0 - 6, 240); c.lineTo(x0 + 6, 240); c.lineTo(x1 + 36, 404); c.lineTo(x1 - 36, 404); c.closePath(); c.fill();
  }
  // stage floor
  const fy = 402;
  for (let y = fy; y < H; y++) for (let x = 0; x < W; x++) { const plank = Math.floor((y - fy) / 5); c.fillStyle = (y - fy) % 5 === 0 ? '#5e3a28' : plank % 2 ? '#8a5a3c' : '#9a6848'; c.fillRect(x, y, 1, 1); }
  P(c, 0, fy, W, 1, '#3b2218');
  c.fillStyle = 'rgba(255,240,200,0.35)'; c.beginPath(); c.ellipse(70, 404, 30, 3, 0, 0, Math.PI * 2); c.fill();
  hatDisplay(c, t);
  amelie(c);
  // soccer ball at her feet
  c.drawImage(layer(h => ell(h, 106, 396, 7, 7, '#ffffff'), '#3b1030'), 0, 0);
  P(c, 104, 394, 4, 4, '#1d1b26'); P(c, 100, 397, 2, 3, '#1d1b26'); P(c, 110, 392, 2, 2, '#1d1b26'); P(c, 108, 400, 3, 1, '#1d1b26'); P(c, 103, 391, 1, 1, '#d8d8e0');
  return cv;
}

function fitFont(c: CanvasRenderingContext2D, text: string, weight: number, max: number, maxW: number) {
  let s = max; c.font = `${weight} ${s}px "Pixelify Sans", monospace`;
  while (c.measureText(text).width > maxW && s > 20) { s -= 4; c.font = `${weight} ${s}px "Pixelify Sans", monospace`; }
  return s;
}
function wrapLines(c: CanvasRenderingContext2D, text: string, maxW: number) {
  const words = text.split(' '); const out: string[] = []; let line = '';
  for (const w of words) { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }
  out.push(line); return out;
}

export function renderWallpaper(target: HTMLCanvasElement, msg: (typeof MESSAGES)[number], t = 0) {
  const c = target.getContext('2d')!;
  c.imageSmoothingEnabled = false;
  c.drawImage(scene(t), 0, 0, W, H, 0, 0, OUT_W, OUT_H);
  // message, below where the lock-screen clock and widgets sit
  c.textAlign = 'center';
  const ink = '#3b1030';
  const maxW = OUT_W - 160;
  c.font = `600 44px "Pixelify Sans", monospace`;
  c.fillStyle = ink; c.globalAlpha = 0.85; c.fillText(msg.small, OUT_W / 2, 860); c.globalAlpha = 1;
  // big line, wrapped to at most two lines
  let size = 128; c.font = `700 ${size}px "Pixelify Sans", monospace`;
  let lines = wrapLines(c, msg.big, maxW);
  while ((lines.length > 2 || lines.some(l => c.measureText(l).width > maxW)) && size > 60) { size -= 6; c.font = `700 ${size}px "Pixelify Sans", monospace`; lines = wrapLines(c, msg.big, maxW); }
  let y = 860 + 24 + size * 0.95;
  for (const l of lines) {
    c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = '#ffffff'; c.strokeText(l, OUT_W / 2, y);
    c.fillStyle = ink; c.fillText(l, OUT_W / 2, y);
    y += size * 1.02;
  }
  fitFont(c, msg.under, 600, 56, maxW);
  c.fillStyle = ink; c.fillText(msg.under, OUT_W / 2, y + 10);
}

// ── Page ───────────────────────────────────────────────────────────────
const cv = document.getElementById('wp') as HTMLCanvasElement | null;
if (cv) {
  let cur = MESSAGES[0];
  const box = document.getElementById('msgs')!;
  const draw = () => renderWallpaper(cv, cur, performance.now() / 1000);
  MESSAGES.forEach(m => {
    const b = document.createElement('button'); b.textContent = m.label; b.className = m === cur ? 'on' : '';
    b.onclick = () => { cur = m; box.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); draw(); };
    box.appendChild(b);
  });
  document.fonts.load('700 40px "Pixelify Sans"').finally(draw);
  setInterval(draw, 400); // twinkle the fairy lights in the preview
  document.getElementById('save')!.onclick = async () => {
    renderWallpaper(cv, cur, 0.4);
    const blob: Blob = await new Promise(r => cv.toBlob(b => r(b!), 'image/png'));
    const file = new File([blob], `amelie-wallpaper-${cur.id}.png`, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && /iPhone|iPad|Android/i.test(navigator.userAgent)) {
      try { await navigator.share({ files: [file] }); return; } catch (e: any) { if (e?.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click();
  };
  (window as any).__wp = { renderWallpaper, MESSAGES };
}
