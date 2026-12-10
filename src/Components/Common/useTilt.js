import { useEffect } from "react";

/*
  Inclinación 3D ligera que sigue al cursor.
  Escribe --rx / --ry (grados) y --mx / --my (posición del puntero en %)
  sobre el elemento; el CSS decide qué hacer con ellas.
  Solo se activa con ratón (hover + puntero fino) y sin reduced-motion.
*/
const useTilt = (ref, max = 0) => {
  useEffect(() => {
    const element = ref.current;
    if (!element || !max) return;

    const query = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );

    let frame = 0;
    let attached = false;

    const onMove = (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty("--ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
        element.style.setProperty("--rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
        element.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        element.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      element.style.setProperty("--rx", "0deg");
      element.style.setProperty("--ry", "0deg");
    };

    const attach = () => {
      if (attached || !query.matches) return;
      element.addEventListener("pointermove", onMove);
      element.addEventListener("pointerleave", onLeave);
      attached = true;
    };

    const detach = () => {
      if (!attached) return;
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", onLeave);
      onLeave();
      attached = false;
    };

    const sync = () => (query.matches ? attach() : detach());

    sync();
    query.addEventListener("change", sync);

    return () => {
      query.removeEventListener("change", sync);
      detach();
    };
  }, [ref, max]);
};

export default useTilt;
