import { useEffect, useRef } from "react";

import {
  CX,
  CY,
  INDEX_EVERY,
  ORBITERS,
  RINGS,
  VIEW_W,
  WATER_RING,
  ringOffset,
  ringPath,
  ringPoint,
} from "./topoGeometry";

const RING_IDS = Array.from({ length: RINGS }, (_, k) => k);

// Where the field sits: beside the hero, then centred for the rest of the page.
// x, y = viewport fractions; w = width as a fraction of the viewport width,
// cap = max width in px.
const LOADER = { x: 0.5, y: 0.5, w: 0.65, cap: 550, r: 0 };
const WIDE = [
  { x: 0.7, y: 0.4, w: 1.3, cap: 1150, r: 0 },
  { x: 0.5, y: 0.5, w: 1.1, cap: 1400, r: 0 },
];
const NARROW = [
  { x: 0.85, y: 0.3, w: 1.7, cap: 1100, r: 0 },
  { x: 0.5, y: 0.5, w: 1.8, cap: 1200, r: 0 },
];

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const x = clamp01((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const mix = (a, b, f) => a + (b - a) * f;

const TopoField = ({ ready }) => {
  const rootRef = useRef(null);
  const svgRefs = useRef([]);
  const pathRefs = useRef([]);
  const dotRef = useRef(null);
  const haloRef = useRef(null);
  const crossRef = useRef(null);
  const orbiterRefs = useRef([]);
  const readyRef = useRef(ready);
  const readyAt = useRef(ready ? 0 : -1);

  useEffect(() => {
    readyRef.current = ready;
    if (ready && readyAt.current < 0) readyAt.current = performance.now();
  }, [ready]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");

    let vw = 0;
    let vh = 0;
    let poses = WIDE;
    let marks = [];
    let points = 144;
    let t = window.__topoT || 0;
    let frame = 0;
    let last = 0;
    let lastY = window.scrollY;
    let velocity = 0;
    let duskH = -1;
    let drawnStill = false;
    // Hovering the field speeds up the gold orbiters and makes them glow.
    const pointer = { x: -1, y: -1, inside: false };
    let heat = 0;
    let glow = -1;
    let ot = t; // orbit clock: runs faster while hovered

    const pose = (p) => {
      const width = Math.min(p.cap, p.w * vw);
      return { x: p.x * vw, y: p.y * vh, s: width / VIEW_W, r: p.r };
    };
    let cur = pose(LOADER);

    const measure = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      poses = vw > 960 ? WIDE : NARROW;
      points = vw > 960 ? 144 : 104;
      const y = window.scrollY;
      marks = [...document.querySelectorAll("main > section")].map((s) => {
        const r = s.getBoundingClientRect();
        return { top: r.top + y, bottom: r.bottom + y };
      });
      drawnStill = false;
    };

    const target = () => {
      if (!readyRef.current) return pose(LOADER);
      if (!marks.length) return pose(poses[0]);
      const hero = marks[0];
      const k = smooth(0.15, 0.85, window.scrollY / Math.max(1, hero.bottom - hero.top));
      const [a, b] = poses;
      return pose({
        x: mix(a.x, b.x, k),
        y: mix(a.y, b.y, k),
        w: mix(a.w, b.w, k),
        cap: mix(a.cap, b.cap, k),
        r: mix(a.r, b.r, k),
      });
    };

    const drawField = () => {
      for (let k = 0; k < RINGS; k += 1) {
        pathRefs.current[k]?.setAttribute("d", ringPath(k, t, points));
      }
      const [dx, dy] = ringPoint(WATER_RING, ot * 0.11, t);
      const at = `translate(${dx.toFixed(1)} ${dy.toFixed(1)})`;
      dotRef.current?.setAttribute("transform", at);
      haloRef.current?.setAttribute("transform", at);
      ORBITERS.forEach(([ring, speed, phase], i) => {
        const [ox, oy] = ringPoint(ring, phase + ot * speed, t);
        orbiterRefs.current[i]?.setAttribute(
          "transform",
          `translate(${ox.toFixed(1)} ${oy.toFixed(1)})`,
        );
      });
      const [cx, cy] = ringOffset(0, t);
      crossRef.current?.setAttribute(
        "transform",
        `translate(${cx.toFixed(1)} ${cy.toFixed(1)})`,
      );
    };

    const place = () => {
      const tx = cur.x - vw / 2;
      const ty = cur.y - vh / 2;
      const transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) translate(-50%, -50%) rotate(${cur.r.toFixed(2)}deg) scale(${cur.s.toFixed(4)})`;
      svgRefs.current.forEach((svg) => {
        if (svg) svg.style.transform = transform;
      });

      const hero = marks[0];
      const h = hero ? Math.round(Math.min(vh, Math.max(0, hero.bottom - window.scrollY))) : vh;
      if (h !== duskH) {
        duskH = h;
        root.style.setProperty("--dusk-h", `${h}px`);
      }
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const still = reduced.matches;

      const y = window.scrollY;
      if (dt > 0) {
        const v = Math.abs(y - lastY) / dt;
        velocity += (v - velocity) * (1 - Math.pow(0.02, dt));
      }
      lastY = y;

      if (!readyRef.current) {
        // Mirror the boot loader so the hand-off is seamless.
        if (typeof window.__topoT === "number") t = window.__topoT;
        ot = t;
      } else if (!still) {
        const pace = 1 + Math.min(1.5, velocity / 2200);
        t += dt * pace;
        ot += dt * pace * (1 + heat * 2.2);
      }

      // Damping: hold on the loader pose briefly, glide out slowly, then follow.
      const since = readyAt.current < 0 ? -1 : now - readyAt.current;
      let base = 0.002;
      if (!readyRef.current || since < 250) base = 1;
      else if (since < 2600) base = 0.14;
      const goal = target();
      if (still && readyRef.current) {
        cur = goal;
      } else {
        const k = 1 - Math.pow(base, dt);
        cur = {
          x: mix(cur.x, goal.x, k),
          y: mix(cur.y, goal.y, k),
          s: mix(cur.s, goal.s, k),
          r: mix(cur.r, goal.r, k),
        };
      }

      // Is the cursor over the visible part of the field? Its mask is a
      // radial ellipse, solid up to ~40% and gone by 100%; count ~75%.
      let over = false;
      // Only at the top of the page: once the visitor scrolls, it switches off.
      const hero = marks[0];
      const atTop = hero ? y <= (hero.bottom - hero.top) * 0.1 : y <= 40;
      if (atTop && pointer.inside && finePointer.matches && readyRef.current) {
        const ang = (-cur.r * Math.PI) / 180;
        const px = pointer.x - cur.x;
        const py = pointer.y - cur.y;
        const lx = px * Math.cos(ang) - py * Math.sin(ang);
        const ly = px * Math.sin(ang) + py * Math.cos(ang);
        const rx = 550 * cur.s * 0.75;
        const ry = 450 * cur.s * 0.75;
        over = (lx / rx) ** 2 + (ly / ry) ** 2 <= 1;
      }
      heat = mix(heat, over ? 1 : 0, 1 - Math.pow(over ? 0.02 : 0.08, dt));
      const g = Math.round(heat * 100) / 100;
      if (g !== glow) {
        glow = g;
        root.style.setProperty("--glow", g.toFixed(2));
      }

      if (!still || !drawnStill) {
        if (still) t = 0;
        drawField();
        drawnStill = still;
      }
      place();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onPointer = (e) => {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
    };
    const onLeave = () => {
      pointer.inside = false;
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const onMotion = () => {
      drawnStill = false;
    };

    measure();
    cur = readyRef.current ? target() : pose(LOADER);
    drawField();
    place();
    start();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    reduced.addEventListener("change", onMotion);

    return () => {
      stop();
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", onMotion);
    };
  }, []);

  const geometry = (
    <>
      <g>
        {RING_IDS.map((k) => (
          <path
            key={k}
            ref={(el) => {
              pathRefs.current[k] = el;
            }}
            className={
              "topo__ring" +
              (k === WATER_RING
                ? " is-water"
                : k % INDEX_EVERY === 0
                  ? " is-index"
                  : "")
            }
          />
        ))}
      </g>

      <g ref={crossRef}>
        <path
          className="topo__ring topo__cross"
          d={`M${CX - 14} ${CY}H${CX + 14}M${CX} ${CY - 14}V${CY + 14}`}
        />
      </g>

      {ORBITERS.map(([, , , r], i) => (
        <g
          key={i}
          ref={(el) => {
            orbiterRefs.current[i] = el;
          }}
        >
          <circle className="topo__halo" r={r * 2.8} />
          <circle className="topo__dot is-small" r={r} />
        </g>
      ))}

      <g ref={haloRef}>
        <circle className="topo__halo" r="9" />
      </g>
      <g ref={dotRef}>
        <circle className="topo__dot" r="3.2" />
      </g>
    </>
  );

  return (
    <div className="topo" ref={rootRef} aria-hidden="true">
      <div className="topo__layer topo__layer--dusk">
        <svg
          className="topo__svg"
          viewBox="0 0 1100 900"
          focusable="false"
          ref={(el) => {
            svgRefs.current[0] = el;
          }}
        >
          <g id="topo-geometry">{geometry}</g>
        </svg>
      </div>
      <div className="topo__layer topo__layer--ground">
        <svg
          className="topo__svg"
          viewBox="0 0 1100 900"
          focusable="false"
          ref={(el) => {
            svgRefs.current[1] = el;
          }}
        >
          <use href="#topo-geometry" />
        </svg>
      </div>
    </div>
  );
};

export default TopoField;
