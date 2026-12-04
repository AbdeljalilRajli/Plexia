/**
 * Plexia mark, taken apart: the P as three plates over its construction grid.
 * The grid plate carries a 4 × 4 of dots; above it float the stem and the bowl.
 * The pointer's x opens the gap between the plates (one spring); its height
 * picks a plate, which takes the bright edge. At rest the plates are slightly
 * apart and the bowl is lit. Dashed drops tie the stem and bowl to the grid.
 * The slider is the widest gap, in world units.
 */
import HL from "./hairline/kernel.js";

const {
  Cam, clamp, extremes, facing, fit, lerp, mk, place, pointer, proj, prism, put, rad,
  register, disposer, seg, solid, spring, stepS, flatDot,
} = HL;

const T = 4, GRID = 120, GMAX = 52, REST = 0.55;
// The P keeps its own corners (rule 09, for a mark): the stem is square-cornered,
// the bowl round on its open side and straight where it meets the stem.
const plates = [
  { name: "grid", box: [0, 0, GRID, GRID], r: [9, 9], b: 2 },
  { name: "stem", box: [24, 16, 50, 106], r: [3, 3], b: 1.4 },
  { name: "bowl", box: [24, 16, 98, 74], r: [3, 28], b: 1.6 },
];
// A rounded rectangle whose two right-hand corners take rr and left-hand ones rl.
function dring(u0, v0, u1, v1, rl, rr, n = 12) {
  const out = [];
  for (const [cu, cv, a0, r] of [[u1 - rr, v1 - rr, 0, rr], [u0 + rl, v1 - rl, 90, rl], [u0 + rl, v0 + rl, 180, rl], [u1 - rr, v0 + rr, 270, rr]])
    for (let k = 0; k <= n; k++) {
      const a = rad(a0 + (90 * k) / n), ca = Math.cos(a), sa = Math.sin(a);
      out.push({ u: cu + r * ca, v: cv + r * sa, nu: ca, nv: sa });
    }
  return out;
}
const ringsOf = ({ box: [x0, y0, x1, y1], r: [rl, rr], b }) => [
  dring(x0, y0, x1, y1, rl, rr),
  dring(x0 + b, y0 + b, x1 - b, y1 - b, Math.max(0.3, rl - b), Math.max(0.3, rr - b)),
];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.62);
  // Fit to the most open pose, so nothing leaves the frame at the slider's far end.
  fit(C, [[0, 0, 0], [GRID, GRID, 0], [GRID, 0, 0], [0, GRID, 0], [24, 16, 2 * (GMAX + T) + T]], 200, 166);
  const P = proj(C), front = facing(C);
  let max = value, over = null, pick = 2;

  const g = mk("g", {}, svg);
  const els = plates.map((pl) => ({ ...pl, rings: ringsOf(pl), el: null, drawn: NaN }));
  const guides = mk("path", { class: "dash nf" });
  els[0].el = solid(g);
  // The grid's dots ride its top face.
  const dots = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) dots.push({ x: 15 + i * 30, y: 15 + j * 30, el: flatDot(g, C, 0.9, "dot off") });
  g.appendChild(guides);
  els[1].el = solid(g);
  els[2].el = solid(g);

  const gap = spring(REST * max, { eps: 0.03 });
  const zOf = (i, gp) => i * (gp + T);
  // Rest heights for picking: a part is chosen by its rest pose, never the pose on screen (rule 01).
  const restY = els.map((e, i) => P((e.box[0] + e.box[2]) / 2, (e.box[1] + e.box[3]) / 2, zOf(i, REST * GMAX) + T)[1]);

  function draw() {
    const gp = Math.max(0, gap.x);
    els.forEach((e, i) => {
      const z0 = zOf(i, gp);
      if (z0 !== e.drawn) { e.drawn = z0; put(e.el, prism(P, front, e.rings[0], e.rings[1], z0, z0 + T)); }
      e.el.sil.classList.toggle("hi", i === pick);
    });
    dots.forEach((d) => place(d.el, P(d.x, d.y, T)));
    let d = "";
    for (const i of [1, 2]) {
      const z0 = zOf(i, gp);
      for (const q of extremes(P, els[i].rings[0])) d += seg(P(q.u, q.v, z0), P(q.u, q.v, T));
    }
    guides.setAttribute("d", d);
  }

  const B = register(stage, (dt) => { const m = stepS(gap, dt); draw(); return m; });
  bag.add(B.unregister);

  function retarget() {
    if (!over) {
      gap.t = REST * max;
      pick = 2;
      read.textContent = "rest";
    } else {
      gap.t = lerp(0.12, 1, clamp(over[0] / 400, 0, 1)) * max;
      let best = 0;
      restY.forEach((y, i) => { if (Math.abs(over[1] - y) < Math.abs(over[1] - restY[best])) best = i; });
      pick = best;
      read.textContent = `${plates[pick].name} ${Math.round(gap.t)}`;
    }
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => { over = p; retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());
  draw();

  return {
    set: (v) => { max = clamp(v, 0, GMAX); retarget(); },
    destroy: bag.dispose,
  };
}

export const figure = {
  name: "plexia-mark",
  means: "The Plexia P taken apart into its grid, stem and bowl; moving across opens the gap, moving down picks a plate.",
  rules: [1, 3, 5, 6, 9],
  range: [26, 40, 52],
  tour: [[110, 120], [300, 150], [220, 235], null],
  mount,
};
