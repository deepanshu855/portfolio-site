import Image from "next/image";
import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import atlas from "./voyage.module.scss";

const width = 1536;
const height = 1024;
const anchorage = [685, 357] as const;
export const harbors = {
  work: [565, 322],
  capabilities: [954, 311],
  contact: [973, 855],
  background: [556, 898],
} as const;
type Harbor = keyof typeof harbors;
type Point = readonly [number, number];

// The open-water dashes are printed in the atlas. Draw only the coastal
// passages that join them, using the same coordinates for ink and movement.
const legs: { start: Point; curve: string; coastal?: boolean; harbor?: Harbor }[] = [
  { start: anchorage, curve: "C 758 357 747 301 809 298 S 872 348 954 311" },
  { start: harbors.capabilities, harbor: "capabilities", coastal: true,
    curve: "C 908 335 918 361 972 375 S 1082 410 1130 399 S 1178 365 1191 376" },
  { start: [1191, 376], curve: "C 1241 438 1150 442 1110 465 S 1045 527 1068 568" },
  { start: [1068, 568], coastal: true,
    curve: "C 1045 575 991 562 959 597 S 897 624 859 649 S 791 687 790 728 S 768 793 824 816 S 931 824 973 855" },
  { start: harbors.contact, harbor: "contact", curve: "C 920 868 899 836 849 849 S 784 897 733 916 S 611 935 582 912 L 556 898" },
  { start: harbors.background, harbor: "background", coastal: true,
    curve: "C 615 902 684 882 720 848 S 762 781 766 741 S 719 687 690 671 S 735 656 742 625 S 716 566 689 540 S 586 480 541 463 S 413 430 349 447 S 263 488 237 516" },
  { start: [237, 516], curve: "C 205 461 258 429 332 429 S 443 435 454 399 Q 460 380 430 362" },
  { start: [430, 362], coastal: true, curve: "C 460 374 489 360 514 353 S 551 339 565 322" },
  { start: harbors.work, harbor: "work", curve: "C 606 320 637 358 685 357" },
];

export type MerryVoyage = {
  sail: (harbor: Harbor, onDock: () => void) => void;
  cancel: () => void;
};

export default function Merry({ ref }: { ref: Ref<MerryVoyage> }) {
  const route = useRef<SVGSVGElement>(null);
  const vessel = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  useImperativeHandle(ref, () => ({
    cancel() { cancelAnimationFrame(frame.current); },
    sail(harbor, onDock) {
      cancelAnimationFrame(frame.current);
      const ship = vessel.current;
      if (!route.current || !ship) return onDock();

      let total = 0;
      let destination = 0;
      const segments = Array.from(route.current.querySelectorAll("path"), (path, index) => {
        const start = total;
        if (legs[index].harbor === harbor) destination = start;
        total += path.getTotalLength();
        return { path, start, end: total };
      });
      const origin = position.current;
      let distance = destination - origin;
      if (Math.abs(distance) > total / 2) distance -= Math.sign(distance) * total;

      function place(at: number) {
        const wrapped = ((at % total) + total) % total;
        const segment = segments.find(({ end }) => wrapped < end) ?? segments[0];
        const local = wrapped - segment.start;
        const point = segment.path.getPointAtLength(local);
        const before = segment.path.getPointAtLength(Math.max(0, local - 2));
        const after = segment.path.getPointAtLength(local + 2);
        ship!.style.left = point.x / width * 100 + "%";
        ship!.style.top = point.y / height * 100 + "%";
        ship!.style.setProperty("--heading", (after.x - before.x) * distance < 0 ? "-1" : "1");
        position.current = wrapped;
      }

      if (matchMedia("(prefers-reduced-motion: reduce)").matches || Math.abs(distance) < 1) {
        place(destination);
        return onDock();
      }
      const duration = Math.min(3400, 750 + Math.abs(distance) * 1.6);
      const departure = performance.now();
      function advance(now: number) {
        const t = Math.min(1, Math.max(0, (now - departure) / duration));
        if (t < 1) {
          place(origin + distance * t * t * (3 - 2 * t));
        } else {
          place(destination);
          // Leave a beat at the dock before the map scrolls away.
          if (now >= departure + duration + 280) return onDock();
        }
        frame.current = requestAnimationFrame(advance);
      }
      frame.current = requestAnimationFrame(advance);
    },
  }), []);

  return <>
    <svg ref={route} className={atlas.route} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true">
      {legs.map(({ start, curve, coastal }) => <path key={start.join(",")}
        d={`M ${start.join(" ")} ${curve}`} stroke={coastal ? "#a5372c" : "none"} />)}
    </svg>
    <div ref={vessel} className={atlas.vessel} style={{ left: anchorage[0] / width * 100 + "%", top: anchorage[1] / height * 100 + "%" }}>
      <Image className={atlas.merry} src="/images/going-merry.webp" alt="The Going Merry" width={130} height={128} />
    </div>
  </>;
}
