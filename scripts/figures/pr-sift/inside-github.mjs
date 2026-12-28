import { createScene } from '../lib.mjs';

const OUT = new URL('../../../app/assets/figures/pr-sift/inside-github.excalidraw', import.meta.url);
const s = createScene('pr-sift-inside');
const { C } = s;

s.frame({ w: 1120, h: 452 });

s.text({ x: 32, y: 24, text: 'Everything happens in the tab you have open', size: 30 });
s.squiggle({ x: 34, y: 70, w: 600 });

// GitHub answers with plain text
s.iconBox({ x: 32, y: 188, w: 150, h: 96, icon: 'simple-icons:github', label: 'GitHub', size: 19, iconSize: 28, layout: 'stack' });
s.arrow({ points: [[186, 236], [348, 236]], color: C.iris });
s.text({ x: 250, y: 180, text: 'the .diff,\nas plain text', size: 16, color: C.muted, align: 'center' });

// The tab, with PR Sift in a room of its own
s.rect({ x: 320, y: 108, w: 768, h: 220, stroke: C.line, dashed: true });
s.text({ x: 338, y: 118, text: 'your browser tab, on the pull request', size: 16, color: C.muted });

const steps = [
  ['file-code', 'read the\ndiff', 'files and\nchanged lines'],
  ['list-filter', 'filter', 'types, folders,\nviewed files'],
  ['layout-list', 'draw', 'the files left\nto read']
];

steps.forEach(([icon, label, note], i) => {
  const x = 354 + i * 248;
  const main = i === 1;

  s.iconBox({ x, y: 188, w: 104, h: 96, icon, label, size: 17, iconSize: 26, layout: 'stack', stroke: main ? C.iris : C.ink, labelColor: main ? C.iris : C.ink });
  s.text({ x: x + 114, y: 214, text: note, size: 15, color: C.muted });
  if (i < steps.length - 1) s.arrow({ points: [[x + 220, 236], [x + 244, 236]], color: C.iris });
});

// What stays on the computer, and what does not exist
s.arrow({ points: [[654, 288], [654, 362]], color: C.muted, dotted: true, start: 'arrow' });
s.iconBox({ x: 454, y: 366, w: 400, h: 56, icon: 'hard-drive', label: 'filters, viewed marks and notes', size: 17, stroke: C.soft, labelColor: C.soft });
s.iconBox({ x: 32, y: 366, w: 300, h: 56, icon: 'server-off', label: 'no server, no account', size: 17, stroke: C.muted, labelColor: C.soft, iconColor: C.soft, dashed: true });
s.text({ x: 874, y: 384, text: 'kept in the browser', size: 16, color: C.muted });

s.write(OUT);
console.log('wrote', OUT.pathname);
