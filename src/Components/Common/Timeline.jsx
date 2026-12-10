import { useEffect, useRef } from "react";

// Línea de tiempo que se "dibuja" con el scroll: la línea de color crece
// hasta la altura de lectura (ANCHOR) y cada nodo se enciende al alcanzarlo.
// Un IntersectionObserver activa el seguimiento solo mientras la línea está
// en pantalla. Con prefers-reduced-motion se queda dibujada y encendida.

const ANCHOR = 0.6; // fracción del alto de la ventana donde "va" el lápiz

const Timeline = ({ children, className = "" }) => {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    root.classList.add("timeline--live");

    let frame = 0;
    let active = false;

    const update = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const anchor = window.innerHeight * ANCHOR;
      const progress = Math.min(
        1,
        Math.max(0, (anchor - rect.top) / Math.max(rect.height, 1))
      );
      root.style.setProperty("--tl-progress", progress.toFixed(4));

      root.querySelectorAll(".tl__node").forEach((node) => {
        const r = node.getBoundingClientRect();
        const lit = r.top + r.height / 2 <= anchor;
        node.closest(".tl")?.classList.toggle("is-lit", lit);
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const start = () => {
      if (active) return;
      active = true;
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      schedule();
    };

    const stop = () => {
      if (!active) return;
      active = false;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      update(); // deja el estado final correcto al salir
    };

    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { rootMargin: "20% 0px 20% 0px" }
    );
    observer.observe(root);
    update();

    const onPrefChange = () => {
      if (!reduce.matches) return;
      observer.disconnect();
      stop();
      root.classList.remove("timeline--live");
    };
    reduce.addEventListener?.("change", onPrefChange);

    return () => {
      observer.disconnect();
      stop();
      if (frame) cancelAnimationFrame(frame);
      reduce.removeEventListener?.("change", onPrefChange);
      root.classList.remove("timeline--live");
    };
  }, []);

  return (
    <div ref={ref} className={`timeline ${className}`.trim()}>
      {children}
    </div>
  );
};

export default Timeline;
