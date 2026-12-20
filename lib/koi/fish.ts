import { TAU, hash3 } from "./math";

type Point = [number, number];
type Brush = CanvasRenderingContext2D;
const pearl = "#fff8e8";
const scarlet = "#ff301c";
const ink = "#100f0f";

// Coordinates run from the nose to the tail fork, then across the spine.
// A travelling bend moves the markings, fins and whiskers with the body.
function spine(time: number, angle: number, size: number) {
  return (s: number, offset: number): Point => {
    const phase = time * 2.25 - 7 * s;
    const radius = 170 + Math.sin(5.6 * s - 0.6) * 26 + 19 * s * s * Math.sin(phase);
    const theta = angle - s * 2.38 * size;
    const slope = 145.6 * Math.cos(5.6 * s - 0.6) + 19 * s * (2 * Math.sin(phase) - 7 * s * Math.cos(phase));
    const normal = theta + Math.atan2(slope, 2.38 * size * radius);
    return [
      Math.cos(theta) * radius + Math.cos(normal) * offset * size,
      Math.sin(theta) * radius + Math.sin(normal) * offset * size,
    ];
  };
}

type Spine = ReturnType<typeof spine>;

function fin(ctx: Brush, point: Spine, root: number, length: number, reach: number) {
  const base = 14 * Math.sign(reach);
  const end = root + length;
  const path = new Path2D();
  path.moveTo(...point(root, base));
  path.bezierCurveTo(...point(root + length * .34, reach * .98), ...point(end - .08, reach), ...point(end, reach * .74));
  path.bezierCurveTo(...point(end - .1, reach * .58), ...point(end, base), ...point(root, base));
  ctx.fillStyle = "#928d82";
  ctx.fill(path);
  ctx.strokeStyle = pearl;
  ctx.lineWidth = 2.5;
  ctx.stroke(path);
  for (let i = 1; i <= 13; i++) {
    const t = i / 14;
    ctx.beginPath();
    ctx.moveTo(...point(root, base));
    ctx.bezierCurveTo(
      ...point(root + length * .33, base + t * (reach - base)),
      ...point(end - .08, reach * t),
      ...point(end - .08 * (1 - t), reach * (.17 + .76 * t)),
    );
    ctx.lineWidth = 1 + 2 * hash3(i, 4, 2);
    ctx.strokeStyle = i % 2 ? pearl : "#48443e";
    ctx.stroke();
  }
}

function tail(ctx: Brush, p: Spine, beat: number) {
  // The two lobes share a narrow base. The outer rays extend past the fork.
  for (const side of [-1, 1]) {
    for (let i = 0; i <= 21; i++) {
      const spread = i / 21;
      const length = .18 + (.115 + side * .04) * spread;
      const tip = side * spread * 58 + beat;
      ctx.beginPath();
      ctx.moveTo(...p(.76, spread * side * 9));
      ctx.bezierCurveTo(
        ...p(.84, side * spread * 21),
        ...p(.88, tip * 1.35),
        ...p(.76 + length, tip),
      );
      ctx.strokeStyle = [pearl, "#aca79e", "#595751"][i % 3];
      ctx.lineWidth = 4;
      ctx.stroke();
    }
  }
}

function bodyPath(p: Spine) {
  const path = new Path2D();
  path.moveTo(...p(0, 0));
  path.bezierCurveTo(...p(0, 31), ...p(.13, 51), ...p(.27, 49));
  path.bezierCurveTo(...p(.48, 47), ...p(.65, 8), ...p(.8, 9));
  path.lineTo(...p(.8, -9));
  path.bezierCurveTo(...p(.65, -13), ...p(.49, -53), ...p(.27, -49));
  path.bezierCurveTo(...p(.11, -47), ...p(0, -31), ...p(0, 0));
  path.closePath();
  return path;
}

function markings(ctx: Brush, p: Spine, second: boolean) {
  const spots = second
    ? [[.105, 0, 19], [.33, 26, 33], [.46, -23, 23], [.62, 0, 16]]
    : [[.11, 0, 20], [.29, -19, 32], [.43, 20, 31], [.61, -9, 22], [.74, 7, 9]];
  for (const [s, side, radius] of spots) {
    ctx.fillStyle = scarlet;
    for (let i = 0; i < 17; i++) {
      const a = i * TAU / 17;
      ctx.beginPath();
      ctx.arc(...p(s + Math.cos(a) * radius / 720, side + Math.sin(a) * radius * .56),
        radius * (.32 + .36 * hash3(i, radius, 8)), 0, TAU);
      ctx.fill();
    }
  }
  for (let i = 0; i < (second ? 48 : 32); i++) {
    const s = .2 + .52 * hash3(i, 0, 1);
    const side = 36 * Math.sin(s * 30 + (second ? 1 : 4)) + (hash3(i, 2, 1) - .5) * 29;
    ctx.fillStyle = i % 4 ? ink : pearl;
    ctx.beginPath();
    ctx.arc(...p(s, side), 2 + hash3(i, 8, 9) * 6, 0, TAU);
    ctx.fill();
  }
}

export function paintFish(ctx: Brush, time: number, angle: number, second: boolean) {
  const size = second ? .85 : 1;
  const p = spine(time, angle, size);
  const beat = 9 * Math.sin(time * 2);
  tail(ctx, p, beat);

  for (const side of [-1, 1]) {
    fin(ctx, p, .205, .209, side * (97 + beat));
    fin(ctx, p, .46, .15, side * 54);
  }
  const body = bodyPath(p);
  ctx.save();
  ctx.fillStyle = pearl;
  ctx.fill(body);
  ctx.clip(body);
  markings(ctx, p, second);
  for (let i = 0; i < 22; i++) {
    const s = .23 + i * .024;
    for (let j = -5; j <= 5; j++) {
      const side = j * 9;
      const start = s + .012 * (j % 2);
      ctx.strokeStyle = "rgba(12,10,10," + (.12 + Math.abs(j) * .06) + ")";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(...p(start, side - 5));
      ctx.quadraticCurveTo(...p(start + .023, side), ...p(start, side + 5));
      ctx.stroke();
    }
  }
  ctx.restore();
  ctx.strokeStyle = pearl;
  ctx.lineWidth = 2;
  ctx.stroke(body);
  for (const side of [-1, 1]) {
    ctx.strokeStyle = "#776d64";
    ctx.beginPath();
    ctx.moveTo(...p(.14, side * 38));
    ctx.quadraticCurveTo(...p(.24, side * 34), ...p(.19, side * 10));
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(...p(.093, side * 28), 7.5 * size, 0, TAU);
    ctx.fillStyle = ink;
    ctx.fill();
    ctx.strokeStyle = pearl;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(...p(.086, side * 28), 2.5, 0, TAU);
    ctx.fillStyle = pearl;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(...p(.02, side * 14));
    ctx.bezierCurveTo(...p(-.06, side * 42), ...p(.05, side * 54), ...p(.035, side * (72 + beat)));
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}
