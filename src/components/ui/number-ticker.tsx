// Basado en "Number Ticker" (21st.dev / Magic UI): cuenta con resorte al entrar en pantalla.
import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

type Props = { value: number; suffix?: string; className?: string };

export function NumberTicker({ value, suffix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 40, stiffness: 120 });
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  useEffect(
    () =>
      spring.on("change", (latest) => {
        if (ref.current) ref.current.textContent = `${Math.round(latest)}${suffix}`;
      }),
    [spring, suffix]
  );

  // Sin JS o con movimiento reducido se ve el valor final.
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {reduce || !inView ? `${value}${suffix}` : `0${suffix}`}
    </span>
  );
}
