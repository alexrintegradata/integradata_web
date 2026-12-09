// Basado en "Animated Beam" (21st.dev / Magic UI): un haz de luz que recorre la curva entre dos nodos.
import { useEffect, useId, useState, type RefObject } from "react";
import { motion } from "motion/react";

type Props = {
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  curvature?: number;
  duration?: number;
  delay?: number;
  reverse?: boolean;
  pathColor?: string;
  gradientStart?: string;
  gradientStop?: string;
};

export function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  duration = 3.2,
  delay = 0,
  reverse = false,
  pathColor = "rgba(148, 170, 214, 0.35)",
  gradientStart = "#7aa7ff",
  gradientStop = "#2e63df"
}: Props) {
  const id = useId();
  const [d, setD] = useState("");
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const update = () => {
      const c = containerRef.current, a = fromRef.current, b = toRef.current;
      if (!c || !a || !b) return;
      const rc = c.getBoundingClientRect(), ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      setSize({ w: rc.width, h: rc.height });
      const sx = ra.left - rc.left + ra.width / 2, sy = ra.top - rc.top + ra.height / 2;
      const ex = rb.left - rc.left + rb.width / 2, ey = rb.top - rc.top + rb.height / 2;
      const cx = (sx + ex) / 2, cy = (sy + ey) / 2 - curvature;
      setD(`M ${sx},${sy} Q ${cx},${cy} ${ex},${ey}`);
    };
    update();
    const ro = new ResizeObserver(update);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [containerRef, fromRef, toRef, curvature]);

  const x = reverse ? ["90%", "-10%"] : ["10%", "110%"];
  const x2 = reverse ? ["100%", "0%"] : ["0%", "100%"];

  return (
    <svg
      aria-hidden
      width={size.w}
      height={size.h}
      viewBox={`0 0 ${size.w} ${size.h}`}
      className="pointer-events-none absolute left-0 top-0"
      fill="none"
    >
      <path d={d} stroke={pathColor} strokeWidth={2} strokeLinecap="round" />
      <path d={d} stroke={`url(#${id.replace(/:/g, "")})`} strokeWidth={2.5} strokeLinecap="round" />
      <defs>
        <motion.linearGradient
          id={id.replace(/:/g, "")}
          gradientUnits="userSpaceOnUse"
          initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
          animate={{ x1: x, x2: x2, y1: ["0%", "0%"], y2: ["0%", "0%"] }}
          transition={{ delay, duration, ease: [0.16, 1, 0.3, 1], repeat: Infinity, repeatDelay: 0.4 }}
        >
          <stop stopColor={gradientStart} stopOpacity="0" />
          <stop stopColor={gradientStart} />
          <stop offset="32.5%" stopColor={gradientStop} />
          <stop offset="100%" stopColor={gradientStop} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
}
