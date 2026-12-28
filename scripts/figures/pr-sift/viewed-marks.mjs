import { createScene } from '../lib.mjs';

const OUT = new URL('../../../app/assets/figures/pr-sift/viewed-marks.excalidraw', import.meta.url);
const s = createScene('pr-sift-viewed');
const { C } = s;

s.frame({ w: 1120, h: 424 });

s.text({ x: 32, y: 24, text: 'A mark belongs to the change you read', size: 30 });
s.squiggle({ x: 34, y: 70, w: 520 });

s.text({ x: 190, y: 104, text: 'you read it', size: 18, color: C.muted, align: 'center' });
s.text({ x: 640, y: 104, text: 'after a new push', size: 18, color: C.muted, align: 'center' });
s.line({ points: [[430, 104], [430, 396]], color: C.line, dashed: true });

const rows = [
  { y: 146, file: 'Invoice.php', before: 'k3f9', after: 'k3f9', icon: 'check', result: 'still viewed', color: C.soft },
  { y: 282, file: 'Payment.php', before: 'a71c', after: 'm08d', icon: 'rotate-ccw', result: 'back on the list', color: C.iris }
];

rows.forEach(({ y, file, before, after, icon, result, color }) => {
  const changed = before !== after;

  s.iconBox({ x: 32, y, w: 178, h: 64, icon: 'file-code', label: file, size: 17 });
  s.rect({ x: 226, y: y + 8, w: 92, h: 48, label: before, size: 18, stroke: C.soft, dashed: true });
  s.arrow({ points: [[326, y + 32], [476, y + 32]], color: changed ? C.iris : C.muted });
  s.iconBox({ x: 484, y, w: 178, h: 64, icon: 'file-code', label: file, size: 17, stroke: changed ? C.iris : C.ink, labelColor: C.ink });
  s.rect({ x: 678, y: y + 8, w: 92, h: 48, label: after, size: 18, stroke: changed ? C.iris : C.soft, fill: changed ? C.irisTint : 'transparent', labelColor: changed ? C.ink : C.soft, dashed: !changed });
  s.arrow({ points: [[778, y + 32], [842, y + 32]], color: changed ? C.iris : C.muted });
  s.iconBox({ x: 850, y, w: 238, h: 64, icon, label: result, size: 18, stroke: color, labelColor: color, fill: changed ? C.irisTint : 'transparent' });
  s.text({ x: 724, y: y + 68, text: changed ? 'different' : 'the same', size: 16, color: changed ? C.iris : C.muted, align: 'center' });
});

s.text({ x: 272, y: 214, text: 'fingerprint', size: 16, color: C.muted, align: 'center' });
s.text({ x: 272, y: 350, text: 'fingerprint', size: 16, color: C.muted, align: 'center' });

s.write(OUT);
console.log('wrote', OUT.pathname);
