import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import desktopModelUrl from "../../assets/character_realistic.min.glb";
import mobileModelUrl from "../../assets/character_realistic.mobile.glb";
import { createStudioEnvironment } from "./studioEnvironment.js";

const MODEL_HEIGHT = 6.2;

const pickModelUrl = () =>
  window.matchMedia?.("(max-width: 820px), (pointer: coarse)").matches
    ? mobileModelUrl
    : desktopModelUrl;

const ENV_INTENSITY = { skin: 0.3, eyes: 1.2, hair: 0.55 };

const prepare = (gltf, envTexture) => {
  const scene = gltf.scene;
  const root = scene.getObjectByName("Root");
  const neck = scene.getObjectByName("Neck");
  const head = scene.getObjectByName("Head");
  scene.traverse((o) => {
    if (o.isSkinnedMesh) o.frustumCulled = false;
    const k = o.isMesh && ENV_INTENSITY[o.material.name];
    if (k) {
      o.material.envMap = envTexture;
      o.material.envMapIntensity = k;
    }
  });

  const box = new THREE.Box3().setFromObject(scene);
  const k = MODEL_HEIGHT / (box.max.y - box.min.y);
  const holder = new THREE.Group();
  holder.add(scene);
  scene.scale.setScalar(k);
  scene.position.set(
    -((box.min.x + box.max.x) / 2) * k,
    -box.min.y * k,
    -((box.min.z + box.max.z) / 2) * k,
  );
  return { holder, root, neck, head };
};

const Character3D = ({ onReady }) => {
  const hostRef = useRef(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      onReadyRef.current?.();
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTarget = createStudioEnvironment(renderer);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.5;
    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
    camera.position.set(0, 3.2, 17);
    camera.lookAt(0, 3.1, 0);

    scene.add(new THREE.HemisphereLight("#fff6ee", "#9a8478", 1.7));
    const key = new THREE.DirectionalLight("#fff1e2", 2.5);
    key.position.set(-4, 6, 8);
    scene.add(key);
    const front = new THREE.DirectionalLight("#fff0e6", 0.6);
    front.position.set(1, 1.5, 9);
    scene.add(front);
    const fill = new THREE.DirectionalLight("#d6defa", 0.6);
    fill.position.set(5, 2, 6);
    scene.add(fill);
    const rimBlue = new THREE.DirectionalLight("#5f8dff", 1.3);
    rimBlue.position.set(-6, 1, -3);
    scene.add(rimBlue);
    const rimWarm = new THREE.DirectionalLight("#ffb27a", 0.9);
    rimWarm.position.set(6, 5, -4);
    scene.add(rimWarm);

    let model = null;
    let disposed = false;
    let announce = false;
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load(
      pickModelUrl(),
      (gltf) => {
        if (disposed) return;
        model = prepare(gltf, envTarget.texture);
        scene.add(model.holder);
        announce = true;
      },
      undefined,
      () => onReadyRef.current?.(),
    );

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = { x: 0, y: 0 };
    const gaze = { x: 0, y: 0 };
    const headPos = new THREE.Vector3();
    const pointer = { x: 0, y: 0, seen: false };

    // Travel: on wide screens the host is position: fixed (see App.css). It
    // starts beside the hero and, once the hero scrolls away, shrinks and
    // stays parked at the bottom-left of the content.
    const travel = {
      on: false,
      vw: 0,
      vh: 0,
      w0: 0,
      marks: [],
      spots: [],
      x: 0,
      s: 1,
      k: 0,
      yaw: 0,
      ready: false,
    };

    const measureTravel = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      travel.on = getComputedStyle(host).position === "fixed";
      if (!travel.on) {
        host.style.transform = "";
        host.style.opacity = "";
        travel.yaw = 0;
        return;
      }
      const w0 = host.clientWidth;
      const y = window.scrollY;
      const sections = [...document.querySelectorAll("main > section")];
      travel.marks = sections.map((el) => {
        const r = el.getBoundingClientRect();
        return { top: r.top + y, bottom: r.bottom + y };
      });
      const column = document.querySelector(".section__head")?.getBoundingClientRect();
      const heroSpot = { x: vw - vw * 0.06 - w0 / 2, s: 1 };
      // After the hero: smaller, parked bottom-left under the section titles,
      // small enough to be seen whole where the title column is short.
      const PARKED_SCALE = 0.6;
      const parked = {
        x: (column ? column.left : 0) + w0 * PARKED_SCALE * 0.35,
        s: PARKED_SCALE,
      };
      const spots = [heroSpot, parked];
      Object.assign(travel, { vw, vh, w0, spots });
      if (!travel.ready) {
        Object.assign(travel, spotAt());
        travel.ready = true;
      }
    };

    const smooth = (a, b, v) => {
      const x = Math.min(1, Math.max(0, (v - a) / (b - a)));
      return x * x * (3 - 2 * x);
    };

    const spotAt = () => {
      const { marks, spots } = travel;
      if (!marks.length || spots.length < 2) return { ...(spots[0] ?? { x: 0, s: 1 }), k: 0 };
      const hero = marks[0];
      const k = smooth(0.1, 0.8, window.scrollY / Math.max(1, hero.bottom - hero.top));
      const [a, b] = spots;
      return { x: a.x + (b.x - a.x) * k, s: a.s + (b.s - a.s) * k, k };
    };

    measureTravel();
    const travelObserver = new ResizeObserver(measureTravel);
    travelObserver.observe(document.body);
    window.addEventListener("resize", measureTravel);

    const onPointer = (e) => {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.seen = true;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // Where the head is on screen right now, so the gaze follows the cursor
    // even while the character moves and the cursor stays still.
    const aimAtPointer = () => {
      if (!pointer.seen || reduced.matches) {
        target.x = 0;
        target.y = 0;
        return;
      }
      headPos.set(0, 5.4, 0.4).project(camera);
      let hx;
      let hy;
      if (travel.on) {
        const w = travel.w0 * travel.s;
        const h = travel.vh * travel.s;
        hx = travel.x - w / 2 + ((headPos.x + 1) / 2) * w;
        hy = travel.vh - h + ((1 - headPos.y) / 2) * h;
      } else {
        const rect = host.getBoundingClientRect();
        if (!rect.width) return;
        hx = rect.left + ((headPos.x + 1) / 2) * rect.width;
        hy = rect.top + ((1 - headPos.y) / 2) * rect.height;
      }
      target.x = THREE.MathUtils.clamp((pointer.x - hx) / (window.innerWidth * 0.45), -1, 1);
      target.y = THREE.MathUtils.clamp((pointer.y - hy) / (window.innerHeight * 0.45), -1, 1);
    };

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(host);

    const clock = new THREE.Clock();
    let frame = 0;

    const render = () => {
      frame = requestAnimationFrame(render);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.elapsedTime;
      if (document.hidden) return;

      if (travel.on) {
        const goal = spotAt();
        const still = reduced.matches;
        const k = still ? 1 : 1 - Math.pow(0.02, dt);
        travel.x += (goal.x - travel.x) * k;
        travel.s += (goal.s - travel.s) * k;
        // Once past the hero: turned to the right and see-through, so the
        // section text reads over it. Both follow the same damped progress.
        travel.k += (goal.k - travel.k) * k;
        travel.yaw = travel.k * 0.5;
        host.style.opacity = (1 - travel.k * 0.55).toFixed(3);
        const tx = travel.x - travel.w0 / 2;
        host.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0) scale(${travel.s.toFixed(4)})`;
      } else if (!visible && !announce) {
        // The first frame is drawn even off screen: the boot loader waits for it.
        return;
      }

      aimAtPointer();
      const k = 1 - Math.exp(-dt * 7);
      gaze.x += (target.x - gaze.x) * k;
      gaze.y += (target.y - gaze.y) * k;

      if (model) {
        model.holder.rotation.y = gaze.x * 0.1 + travel.yaw;
        model.holder.rotation.z = -travel.yaw * 0.05;
        model.neck.rotation.y = gaze.x * 0.25;
        model.neck.rotation.x = gaze.y * 0.12;
        model.head.rotation.y = gaze.x * 0.4;
        model.head.rotation.x = gaze.y * 0.28;
        model.root.scale.y = 1 + Math.sin(t * 1.6) * 0.004;
      }

      renderer.render(scene, camera);

      if (announce) {
        announce = false;
        onReadyRef.current?.();
      }
    };
    render();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      io.disconnect();
      travelObserver.disconnect();
      window.removeEventListener("resize", measureTravel);
      window.removeEventListener("pointermove", onPointer);
      host.style.transform = "";
      host.style.opacity = "";
      scene.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose();
          for (const value of Object.values(o.material)) if (value?.isTexture) value.dispose();
          o.material.dispose();
        }
      });
      envTarget.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="hero__character" ref={hostRef} aria-hidden="true" />;
};

export default Character3D;
