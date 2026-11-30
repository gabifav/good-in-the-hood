// Amelie's phone wallpaper, in the same chunky pixel style as the Good in the Hood game:
// her game character in a soccer jersey, the red spider hat she made on a plinth, a lesbian-flag sunset.
import { personSheet, outline, CW, CH } from '../gfx/sprites';
import { TEAM, type Outfit } from '../config/team';

const W = 65, H = 141, S = 18;          // drawn at 65×141 pixels, scaled ×18 to the 1170×2532 iPhone size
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
function P(c: C, x: number, y: number, w: number, h: number, col: string) { c.fillStyle = col; c.fillRect(x, y, w, h); }
function sprite(w: number, h: number, draw: (c: C) => void) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d')!); outline(cv); return cv; }

const amelie = TEAM.find(p => p.id === 'amelie')!;
const jersey: Outfit = { top: 'jersey', topColor: '#8fc4ea', accentColor: '#ecf6fd', bottom: 'trousers', bottomColor: '#5b78a3', shoeColor: '#f4f1ea', layer: 'none', layerColor: '#000', hat: 'none', hatColor: '#000' };

// The red netted bell hat (fairy lights + glittery green spider), game-prop sized.
function hatSprite(t: number) {
  return sprite(16, 14, c => {
    const rows = [[6, 9], [5, 10], [4, 11], [4, 11], [3, 12], [3, 12], [2, 13], [2, 13], [1, 14], [0, 15]];
    rows.forEach(([a, b], i) => { for (let x = a; x <= b; x++) P(c, x, 2 + i, 1, 1, (x + i) % 2 ? '#c8102e' : '#8a0a20'); });
    P(c, 0, 11, 16, 1, '#e0244a');
    const lights = [[7, 3], [10, 5], [4, 6], [12, 8], [3, 9], [8, 10], [14, 11], [1, 11]];
    lights.forEach(([x, y], i) => P(c, x, y, 1, 1, (Math.floor(t * 3) + i) % 3 ? '#fff3a6' : '#e8a040'));
    // spider
    P(c, 7, 4, 3, 2, '#22a650'); P(c, 6, 6, 4, 3, '#22a650'); P(c, 7, 7, 2, 1, '#e0143c');
    P(c, 7, 3, 1, 1, '#ff3046'); P(c, 9, 3, 1, 1, '#ff3046');
    for (const [x, y] of [[5, 4], [4, 5], [5, 7], [4, 8], [10, 4], [11, 5], [10, 7], [11, 8]]) P(c, x, y, 1, 1, '#1f9e4c');
    P(c, 8, 12, 1, 2, '#141018'); // ribbon
  });
}
function plinth() {
  return sprite(16, 12, c => { P(c, 0, 0, 16, 2, '#a8754f'); P(c, 1, 2, 14, 10, '#8a5a3c'); P(c, 3, 5, 10, 3, '#f4e7c8'); P(c, 5, 6, 6, 1, '#8a6a4a'); });
}
function icedChoc() {
  return sprite(6, 10, c => { P(c, 0, 2, 6, 8, '#eef6fa'); P(c, 1, 4, 4, 5, '#6b3b22'); P(c, 0, 1, 6, 2, '#fff8ee'); P(c, 1, 0, 3, 1, '#fff8ee'); P(c, 4, -1, 1, 2, '#f06fb4'); P(c, 2, 5, 1, 1, '#cfe9f5'); });
}
function ball() {
  return sprite(5, 5, c => { P(c, 1, 0, 3, 5, '#ffffff'); P(c, 0, 1, 5, 3, '#ffffff'); P(c, 2, 2, 1, 1, '#1d1b26'); P(c, 0, 2, 1, 1, '#1d1b26'); P(c, 4, 1, 1, 1, '#1d1b26'); });
}

function scene(t: number): HTMLCanvasElement {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!;
  // lesbian-flag sunset, dithered between stripes
  const band = H / FLAG.length;
  for (let y = 0; y < H; y++) {
    const f = y / band, i = Math.min(FLAG.length - 1, Math.floor(f)), frac = f - i;
    for (let x = 0; x < W; x++) { const d = frac > 0.8 && (x + y) % 2 === 0 && i < FLAG.length - 1; P(c, x, y, 1, 1, d ? FLAG[i + 1] : FLAG[i]); }
  }
  // sparkles (not over the message or the characters)
  const r = rng(77);
  for (let i = 0; i < 18; i++) {
    const x = Math.floor(r() * W), y = Math.floor(r() * 130);
    if (y > 44 && y < 82) continue; if (y > 82 && x > 6 && x < 62) continue;
    if (Math.sin(t * 2 + i) > -0.3) P(c, x, y, 1, 1, '#ffffff');
  }
  // stage floor
  const fy = 132;
  for (let y = fy; y < H; y++) P(c, 0, y, W, 1, (y - fy) % 3 === 0 ? '#5e3a28' : (Math.floor((y - fy) / 3) % 2 ? '#8a5a3c' : '#9a6848'));
  P(c, 0, fy, W, 1, '#3b2218');
  // spotlight on Amelie
  P(c, 9, 132, 32, 1, 'rgba(255,240,200,0.5)');
  // Amelie, her game character ×2
  c.imageSmoothingEnabled = false;
  c.drawImage(personSheet(amelie.looks, jersey), 0, 0, CW, CH, 7, 133 - CH * 2 + 2, CW * 2, CH * 2);
  // iced chocolate and soccer ball
  c.drawImage(icedChoc(), 1, 123); c.drawImage(ball(), 41, 128);
  // the spider hat on its plinth
  c.drawImage(plinth(), 47, 121);
  P(c, 54, 117, 2, 5, '#d9d4cc');
  c.drawImage(hatSprite(t), 47, 104);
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
  c.drawImage(scene(t), 0, 0, W, OUT_H / S, 0, 0, OUT_W, OUT_H);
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
