// Basado en "Container Scroll Animation" (21st.dev / Aceternity): la pantalla se endereza al hacer scroll.
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function ContainerScroll({ header, children }: { header: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 0.45], [18, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.45], [0.94, 1]);
  const y = useTransform(scrollYProgress, [0, 0.45], [0, -60]);

  return (
    <div ref={ref} className="relative">
      <motion.div style={reduce ? undefined : { y }}>{header}</motion.div>
      <div className="mt-10 [perspective:1200px]">
        <motion.div style={reduce ? undefined : { rotateX: rotate, scale }} className="origin-top">
          {children}
        </motion.div>
      </div>
    </div>
  );
}
