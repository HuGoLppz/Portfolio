import { useEffect, useState, useSyncExternalStore } from "react";

// Same breakpoint as the narrow layout in App.css, where the text takes the
// full width and leaves no room for the character.
const NARROW = window.matchMedia("(max-width: 960px)");

const subscribe = (onChange) => {
  NARROW.addEventListener("change", onChange);
  return () => NARROW.removeEventListener("change", onChange);
};

/* The 3D character exists on wide screens only. three.js and the model live in
   a separate chunk, so narrow screens never download them. */
const Character = ({ onReady }) => {
  const narrow = useSyncExternalStore(subscribe, () => NARROW.matches);
  const [Character3D, setCharacter3D] = useState(null);

  useEffect(() => {
    if (narrow) {
      onReady(); // the boot loader has nothing to wait for
      return undefined;
    }
    let active = true;
    import("./Character3D.jsx").then(
      (module) => active && setCharacter3D(() => module.default),
      () => active && onReady(),
    );
    return () => {
      active = false;
    };
  }, [narrow, onReady]);

  return !narrow && Character3D ? <Character3D onReady={onReady} /> : null;
};

export default Character;
