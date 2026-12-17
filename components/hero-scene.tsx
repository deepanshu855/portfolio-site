"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import * as THREE from "three";
import styles from "./portfolio.module.scss";
import flight from "./straw-hat.module.scss";

// Meridian from the rolled brim to the crown. UVs follow the surface distance
// so the braided rows keep their spacing as the silhouette curves upward.
const profile = [
  [1.85, .02], [1.86, .055], [1.83, .09], [1.69, .055], [1.48, .035],
  [1.24, .045], [1.04, .09], [.98, .14], [.97, .34], [.94, .54],
  [.87, .71], [.74, .87], [.56, .98], [.34, 1.045], [.15, 1.07], [0, 1.075],
];

function surface(points: number[][]) {
  const geometry = new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), 144);
  const { position, uv } = geometry.attributes;
  let distance = 0;
  const lengths = points.map(([r, y], i) => {
    if (i) distance += Math.hypot(r - points[i - 1][0], y - points[i - 1][1]);
    return distance;
  });
  for (let i = 0; i < position.count; i++) {
    const index = i % points.length;
    const [radius] = points[index];
    const angle = uv.getX(i) * Math.PI * 2;
    const curl = Math.max(0, radius - 1) ** 1.6;
    position.setY(i, position.getY(i) + curl * (.15 * Math.sin(2 * angle + .8) + .09 * Math.cos(3 * angle)));
    uv.setY(i, lengths[index]);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function wovenStraw() {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 128;
  const ctx = tile.getContext("2d")!;
  ctx.fillStyle = "#9b672e";
  ctx.fillRect(0, 0, 128, 128);
  for (let row = -1; row <= 8; row++) {
    const y = row * 16;
    for (let col = -1; col <= 8; col++) {
      const x = col * 16 + (row % 2) * 8;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(row % 2 ? -.28 : .28);
      const light = ctx.createLinearGradient(0, -7, 0, 7);
      light.addColorStop(0, "#a3753c");
      light.addColorStop(.32, "#f4d69a");
      light.addColorStop(.68, "#dcb577");
      light.addColorStop(1, "#976435");
      ctx.fillStyle = light;
      ctx.beginPath();
      ctx.ellipse(0, 0, 13, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  const texture = new THREE.CanvasTexture(tile);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(22, 3.3);
  return texture;
}

function makeHat(texture: THREE.Texture) {
  const hat = new THREE.Group();
  const straw = new THREE.MeshStandardMaterial({
    map: texture, bumpMap: texture, bumpScale: .018, side: THREE.DoubleSide, roughness: .94,
  });
  hat.add(new THREE.Mesh(surface(profile), straw));
  const band = new THREE.MeshStandardMaterial({ color: "#b6212c", roughness: .89, side: THREE.DoubleSide });
  hat.add(new THREE.Mesh(surface([[.987, .15], [.993, .18], [.981, .29], [.972, .38], [.964, .395]]), band));
  const thread = new THREE.MeshStandardMaterial({ color: "#844523", roughness: 1 });
  const cord = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-.88, .06, .22), new THREE.Vector3(-.66, -.42, .35),
    new THREE.Vector3(-.17, -1.03, .49), new THREE.Vector3(.12, -1.09, .52),
    new THREE.Vector3(.62, -.55, .3), new THREE.Vector3(.87, .07, .1),
  ]);
  hat.add(new THREE.Mesh(new THREE.TubeGeometry(cord, 64, .022, 8, false), thread));
  const bead = new THREE.Mesh(new THREE.SphereGeometry(.075, 16, 12), band);
  bead.position.copy(cord.getPoint(.55));
  hat.add(bead);
  return hat;
}

export default function HeroScene() {
  const stage = useRef<HTMLDivElement>(null);
  const berth = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const hat = stage.current!;
    const dock = berth.current!;
    const perch = document.getElementById("hat-perch")!;
    const stops = ["work", "capabilities", "background"].map(id => document.getElementById(id)!);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function position() {
      frame = 0;
      const box = dock.getBoundingClientRect();
      const w = document.documentElement.clientWidth;
      const h = window.innerHeight;
      const dockX = box.left + box.width / 2;
      const dockY = box.top + box.height / 2;
      const cruiseY = h * .46;
      const docked = reduced.matches ? box.top < h : dockY <= cruiseY;
      let x = dockX, y = dockY, scale = 1, angle = 0;
      if (!docked) {
        const word = perch.getBoundingClientRect();
        const scroll = Math.max(0, window.scrollY);
        // Express the takeoff at the top of the document in viewport coordinates.
        const tops = [cruiseY - scroll, ...stops.map(stop => stop.getBoundingClientRect().top)];
        tops.push(dockY);
        let leg = 0;
        while (leg < tops.length - 2 && tops[leg + 1] <= cruiseY) leg++;
        const t = Math.max(0, Math.min(1, (cruiseY - tops[leg]) / Math.max(1, tops[leg + 1] - tops[leg])));
        const ease = t * t * (3 - 2 * t);
        const arc = Math.sin(Math.PI * t);
        const size = w <= 760 ? 96 : 148;
        const margin = size * .52;
        const right = w - margin;
        const start = leg % 2 ? right : margin;
        const landing = leg === stops.length;
        const end = landing ? dockX : w - start;
        x = start + (end - start) * ease;
        y = cruiseY - arc * Math.min(h * .22, 180);
        scale = size / box.width;
        if (landing) scale += (1 - scale) * ease;
        angle = arc * (leg % 2 ? 21 : -21);
        if (leg === 0 || reduced.matches) {
          const lift = reduced.matches ? 0 : ease;
          const brimX = word.left + word.width * .44;
          const brimY = word.top + word.height * .11 + (reduced.matches ? 0 : scroll);
          const perchWidth = word.width * 1.3;
          x = brimX + (right - brimX) * lift;
          y = brimY + (cruiseY - brimY) * lift - (reduced.matches ? 0 : arc * Math.min(h * .12, 90));
          scale = (perchWidth + (size - perchWidth) * lift) / box.width;
          angle = -26 + 26 * lift;
        }
      }
      hat.inert = !docked;
      hat.style.pointerEvents = docked ? "auto" : "none";
      hat.style.width = box.width + "px";
      hat.style.height = box.height + "px";
      hat.style.transform = `translate3d(${x - box.width / 2}px,${y - box.height / 2}px,0) scale(${scale}) rotate(${angle}deg)`;
      hat.style.visibility = "visible";
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(position);
    }
    const resize = new ResizeObserver(schedule);
    for (const element of [perch, ...stops, dock, document.body]) resize.observe(element);
    position();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  useEffect(() => {
    const host = stage.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-2.3, 2.3, 2.3, -2.3, .1, 30);
    camera.position.set(0, .4, 8);
    camera.lookAt(0, 0, 0);
    const texture = wovenStraw();
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const hat = makeHat(texture);
    scene.add(hat, new THREE.HemisphereLight(0xfff3d9, 0xbf9782, 1.65));
    const sun = new THREE.DirectionalLight(0xfff1d7, 2.35);
    sun.position.set(-3, 5, 4);
    scene.add(sun);

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let rendered = false;
    let elapsed = 0;
    let previous = 0;
    let yaw = -.45;
    let pitch = .22;
    let drag: { id: number; x: number; y: number } | null = null;
    function draw(now: number) {
      frame = 0;
      if (!visible) return;
      if (!reduced.matches) elapsed += Math.min((now - previous) / 1000, .05);
      previous = now;
      hat.rotation.set(pitch + .035 * Math.cos(elapsed * .52), yaw + .12 * Math.sin(elapsed * .45), -.24, "ZXY");
      hat.position.y = .055 * Math.sin(elapsed * .7);
      renderer.render(scene, camera);
      if (!rendered) {
        rendered = true;
        setReady(true);
      }
      if (!reduced.matches) frame = requestAnimationFrame(draw);
    }
    function wake() {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }
    const size = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = host;
      if (!w || !h) return;
      const halfWidth = Math.max(2.12, 1.48 * w / h);
      camera.left = -halfWidth;
      camera.right = halfWidth;
      camera.top = halfWidth * h / w;
      camera.bottom = -camera.top;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      wake();
    });
    size.observe(host);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
    observer.observe(host);
    function down(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      host.setPointerCapture(e.pointerId);
    }
    function move(e: PointerEvent) {
      if (!drag || e.pointerId !== drag.id) return;
      yaw += (e.clientX - drag.x) * .012;
      pitch = THREE.MathUtils.clamp(pitch + (e.clientY - drag.y) * .007, -.35, .9);
      drag.x = e.clientX;
      drag.y = e.clientY;
      wake();
    }
    function up() { drag = null; }
    function key(e: KeyboardEvent) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      yaw += e.key === "ArrowLeft" ? -.25 : .25;
      wake();
    }
    host.addEventListener("pointerdown", down);
    host.addEventListener("pointermove", move);
    host.addEventListener("lostpointercapture", up);
    host.addEventListener("keydown", key);
    reduced.addEventListener("change", wake);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("lostpointercapture", up);
      host.removeEventListener("keydown", key);
      reduced.removeEventListener("change", wake);
      hat.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      texture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <figure className={flight.mount}>
    <div className={flight.berth} ref={berth} />
    {createPortal(<div className={flight.hat} ref={stage} tabIndex={ready ? 0 : undefined} role="group"
      aria-label={ready ? "3D straw hat. Drag or use the left and right arrow keys to rotate." : "Luffy’s straw hat"}>
      {!ready && <span className={styles.hatFallback} aria-hidden="true" />}
    </div>, document.body)}
    <figcaption className={flight.caption}>
      <strong>The Straw Hat</strong>
      {ready && <span>Drag to rotate</span>}
    </figcaption>
  </figure>;
}
