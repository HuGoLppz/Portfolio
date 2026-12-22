import Lenis from "lenis";

// Wheel and keyboard scrolling ease towards their target. Touch keeps its
// native scrolling, and Lenis jumps straight there with reduced motion.
const lenis = new Lenis({ smoothKeyboard: true });

// Runs before every other animation loop of the page (index.jsx imports this
// file first), so they all read the scroll position of the current frame.
const frame = (time) => {
  requestAnimationFrame(frame);
  lenis.raf(time);
};
requestAnimationFrame(frame);

// Links cross several screens: they speed up and slow down gently.
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

export const scrollToElement = (element) => {
  // The mobile menu may still hold the lock when one of its links is clicked.
  lenis.start();
  lenis.scrollTo(element, { duration: 1.2, easing: easeInOut });
};

// While the mobile menu or a dialog is open, the page behind stays still.
export const lockScroll = (locked) => {
  document.body.classList.toggle("is-locked", locked);
  if (locked) lenis.stop();
  else lenis.start();
};

// The window "scroll" event arrives one frame late while Lenis animates.
export const onScroll = (callback) => {
  const off = lenis.on("scroll", callback);
  window.addEventListener("scroll", callback, { passive: true });
  return () => {
    off();
    window.removeEventListener("scroll", callback);
  };
};
