// One material and lighting palette for the six animated steps.
const tau = Math.PI * 2;
const { cos, sin } = Math;

function finish(ctx, x, y, span, angle, colors) {
  const dx = span * cos(angle);
  const dy = span * sin(angle);
  const gradient = ctx.createLinearGradient(x - dx, y - dy, x + dx, y + dy);
  colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color));
  return gradient;
}

function plate(ctx, {x, y, u, v, size, sheen, depth, light}) {
  // u and v are the projected axes of the plate. Paint the rim in screen space
  // to keep its highlight at a consistent thickness even when viewed edge-on.
  const face = new Path2D();
  face.roundRect(-size, -size, size * 2, size * 2, size * .115);
  const shape = new Path2D();
  shape.addPath(face, new DOMMatrix([...u, ...v, x, y]));
  ctx.save();
  ctx.translate(0, depth);
  ctx.strokeStyle = '#090a0b';
  ctx.lineWidth = 1.2;
  ctx.stroke(shape);
  ctx.fillStyle = finish(ctx, x, y, size, 0, ['#66686a','#212326','#acadae','#303235','#797b7e']);
  ctx.fill(shape);
  ctx.restore();
  ctx.fillStyle = finish(ctx, x + size * .32 * sin(sheen), y, size * 1.12, .5 + .24 * cos(sheen),
    ['#696c70','#e9eaeb','#aaaeb0','#55585c','#e0e1e2']);
  ctx.fill(shape);
  ctx.fillStyle = 'rgba(9,10,13,' + (1 - light) + ')';
  ctx.fill(shape);
  ctx.strokeStyle = finish(ctx, x, y, size, -.24, ['#adaeb2','#fff','#696b70','#fafafa','#96999e']);
  ctx.lineWidth = .83;
  ctx.stroke(shape);
}

function orbit(ctx, phase) {
  const plates = [];
  const tilt = .73 + .14 * cos(phase);
  const pitch = sin(tilt);
  const height = cos(tilt);
  for (let i = 0; i < 52; i++) {
    const a = tau * i / 52 + phase;
    const twist = a * 1.5 - phase * 2;
    const radius = 86 + 4 * sin(twist * 2);
    const axis = angle => [cos(a) * cos(angle), pitch * sin(a) * cos(angle) - height * sin(angle)];
    plates.push({
      x: radius * cos(a), y: radius * pitch * sin(a), z: radius * height * sin(a),
      u: axis(twist), v: axis(twist + Math.PI / 2), size: 29, depth: 1.25,
      sheen: twist * 2, light: .67 + .32 * cos(a + .5),
    });
  }
  ctx.rotate(-.32);
  plates.sort((a,b) => a.z - b.z).forEach(item => plate(ctx, item));
}

const silver = ['#767a80', '#f6f7fa', '#bbbfc4', '#73777c', '#d9dde0'];
const edge = ['#484a50','#aaadb2','#303237','#686c72','#2c2e31'];
const ink = '#25272b';

function rect(x, y, w, h, radius) {
  const path = new Path2D();
  path.roundRect(x, y, w, h, radius);
  return path;
}

function disc(x, y, radius) {
  const path = new Path2D();
  path.arc(x, y, radius, 0, tau);
  return path;
}

// Solid beveled edges and a travelling reflection in local coordinates.
function metal(ctx, path, phase, size, depth = 5, colors = silver) {
  ctx.fillStyle = finish(ctx, 0, 0, size, -.15, edge);
  ctx.strokeStyle = '#08090a';
  ctx.lineWidth = 1.2;
  ctx.save();
  ctx.translate(0, depth);
  ctx.stroke(path);
  for (let i = 0; i < depth; i++) {
    ctx.fill(path);
    ctx.translate(0, -1);
  }
  ctx.restore();
  ctx.fillStyle = finish(ctx, size * .3 * sin(phase), 0, size * 1.3, .45 + .24 * cos(phase), colors);
  ctx.fill(path);
  ctx.strokeStyle = finish(ctx, 0, 0, size, .92, ['white','#ababaf','#f1f3fa','#6b6c70']);
  ctx.lineWidth = 1;
  ctx.stroke(path);
}

function person(ctx, x, y, scale, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.fill(disc(0, -10, 11));
  ctx.fill(rect(-20, 5, 40, 16, [16,16,3,3]));
  ctx.restore();
}

function lines(ctx, x, y, widths, gap = 14) {
  ctx.fillStyle = ink;
  widths.forEach((w,i) => ctx.fill(rect(x, y + gap * i, w, 5, 2.5)));
}

// Requirements gather into a single brief. The last line writes itself.
function brief(ctx, a) {
  const open = .5 + .5 * cos(a);
  ctx.rotate(-.13 + .13 * sin(a));
  ctx.transform(1, .12, -.08, .79, 0, 0);
  for (let i = 7; i >= 0; i--) {
    ctx.save();
    ctx.translate(0, (i - 3.5) * (5 + 3 * open));
    ctx.rotate((i - 3.5) * (.035 + .05 * open));
    metal(ctx, rect(-65, -84, 130, 168, 9), a + i * .32, 92, 3, i ? edge : silver);
    if (!i) {
      ctx.fillStyle = ink;
      ctx.fill(rect(-43,-59,50,10,3));
      lines(ctx,-43,-29,[87,67,78,37 + open * 47],16);
      ctx.fill(rect(-43,48,15,15,3));
      lines(ctx,-17,53,[49]);
    }
    ctx.restore();
  }
}

// Each candidate rises in turn, with the selected profile in the foreground.
function shortlist(ctx, a) {
  const cards = [-1,0,1].map(i => ({
    i, lift: Math.pow((1 + cos(a - i * tau / 3)) / 2, 4),
  }));
  cards.sort((a,b) => a.lift - b.lift);
  // Open a gap as profiles trade places so their edges never jump across one another.
  const spread = 102 - 23 * Math.max(...cards.map(card => card.lift));
  for (const {i,lift} of cards) {
    ctx.save();
    ctx.translate(i * spread, 14 + Math.abs(i) * 4 - lift * 40);
    ctx.rotate(i * (.21 - .11 * lift));
    ctx.scale(.89 + lift * .16, .89 + lift * .16);
    const face = rect(-52, -71, 104, 142, 11);
    metal(ctx, face, a + i, 77);
    ctx.fillStyle = 'rgba(15,17,20,' + .42 * (1 - lift) + ')';
    ctx.fill(face);
    person(ctx, 0, -22, 1.1, ink);
    lines(ctx, -31, 18, [62, 43 + 7 * i]);
    ctx.restore();
  }
}

function balance(ctx, a) {
  // The two pans move around one pivot and settle level together.
  ctx.translate(-5, -3);
  ctx.scale(.92, .92);
  const angle = .18 * sin(a) * (1 - cos(a));
  const x = 91 * cos(angle);
  const y = 91 * sin(angle);
  ctx.save();
  ctx.translate(0, 82);
  metal(ctx, rect(-39, -7, 78, 14, 7), a, 52);
  metal(ctx, rect(-9, -175, 18, 171, 8), a, 15, 3);
  ctx.restore();
  ctx.translate(0, -57);
  ctx.save();
  ctx.rotate(angle);
  metal(ctx, rect(-99,-6,198,12,6), a, 92, 3);
  ctx.restore();
  metal(ctx, disc(0,0,16), a, 17, 3);
  ctx.fillStyle = ink;
  ctx.fill(disc(0,0,6));
  for (const side of [-1,1]) {
    ctx.save();
    ctx.translate(side * x, side * y);
    ctx.strokeStyle = '#c0c3c9';
    ctx.lineWidth = 2;
    ctx.stroke(new Path2D('M-44 95L0 0L44 95'));
    metal(ctx, disc(0,0,7), a, 8, 2);
    ctx.translate(0, 95);
    metal(ctx, new Path2D('M-51 0H51Q46 22 0 22T-51 0Z'), a, 52, 3);
    if (side < 0) {
      for (let i=0;i<4;i++) metal(ctx,rect(-26,-10-i*9,52,7,2), a + i*.25, 34, 2);
    } else {
      for (let i=0;i<5;i++) {
        ctx.translate(0,-7);
        metal(ctx,rect(-21,-6,42,7,3), a + i*.2, 24, 1);
      }
      metal(ctx, new Path2D('M-21 -5A21 5 0 1 0 21 -5A21 5 0 1 0 -21 -5'), a, 25, 1);
    }
    ctx.restore();
  }
}

function network(ctx, a) {
  ctx.save();
  orbit(ctx, a);
  ctx.restore();
  ctx.translate(0, 6 * sin(2*a));
  const scale = 1 + .07 * cos(2*a);
  ctx.scale(scale, scale);
  metal(ctx,disc(0,0,31),a,32,3);
  person(ctx,0,0,.85,ink);
}

function resume(ctx) {
  person(ctx,-33,-52,.7,ink);
  lines(ctx,-8,-63,[61,40]);
  lines(ctx,-47,-12,[95,80,72,94,42]);
}

function review(ctx, a) {
  ctx.rotate(-.13);
  ctx.translate(-14,-5);
  metal(ctx,rect(-68,-92,136,184,9),a,108);
  resume(ctx);
  const x = 13 + 22 * sin(a);
  const y = -11 - 31 * cos(a);
  ctx.translate(x,y);
  ctx.save();
  ctx.rotate(-.66);
  metal(ctx,rect(-9,42,18,72,8),a,14,3);
  ctx.restore();
  metal(ctx,disc(0,0,51),a,52,5);
  const lens = disc(0,0,41);
  ctx.fillStyle = finish(ctx,0,0,45,.8,['#fff','#c3c8cf','#e5e7e9']);
  ctx.fill(lens);
  ctx.strokeStyle = ink;
  ctx.lineWidth=2;
  ctx.stroke(lens);
  ctx.clip(lens);
  ctx.scale(1.4,1.4);
  ctx.translate(-x,-y);
  resume(ctx);
}

const puzzlePiece = new Path2D('M-1 -56H-84Q-94 -56 -94 -46V46Q-94 56 -84 56H-1V21C-1 11 19 30 19 0S-1 -11 -1 -21Z');
const socket = new Path2D('M1 -56H84Q94 -56 94 -46V46Q94 56 84 56H1V22C1 16 21 30 21 0S1 -16 1 -22Z');

function fit(ctx, a) {
  const gap = 29 * Math.pow((1 + cos(a)) / 2, 2);
  ctx.rotate(-.35 + .08 * sin(a));
  ctx.scale(1, .91);
  ctx.translate(gap, -gap * .28);
  metal(ctx, socket, a, 95, 9);
  ctx.translate(-2 * gap, gap * .56);
  metal(ctx, puzzlePiece, a + Math.PI, 95, 9);
}

const shapes = {brief, shortlist, balance, network, review, fit};

export function drawSculpture(ctx, shape, time) {
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(width / 2, height / 2);
  const scale = height / 270;
  ctx.scale(scale, scale);
  shapes[shape](ctx, tau * time);
  ctx.restore();
}
