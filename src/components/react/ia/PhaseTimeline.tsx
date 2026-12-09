// Línea de tiempo vertical que se llena con el scroll (21st.dev / Aceternity "Timeline").
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Check } from "lucide-react";
import type { Phase } from "@/data/ia-local";

export default function PhaseTimeline({ items }: { items: Phase[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative mt-10">
      <div aria-hidden className="absolute bottom-0 left-[19px] top-0 w-[2px] bg-[#dcdfe6] md:left-1/2 md:-translate-x-1/2">
        <motion.div
          style={{ scaleY: reduce ? 1 : scaleY }}
          className="h-full w-full origin-top bg-gradient-to-b from-[#00c0f0] via-brand to-[#0b1f4d]"
        />
      </div>
      <ol className="m-0 grid list-none gap-10 p-0">
        {items.map((p, i) => {
          const right = i % 2 === 1;
          return (
            <li key={p.title} className="relative grid grid-cols-[40px_1fr] gap-4 md:grid-cols-[1fr_40px_1fr] md:gap-8">
              <div className={right ? "hidden md:block" : "hidden"} />
              <span className="relative z-10 row-start-1 inline-flex size-10 items-center justify-center rounded-full border-4 border-[#ececec] bg-brand text-sm font-extrabold text-white md:col-start-2">
                {i + 1}
              </span>
              <motion.div
                initial={{ opacity: 0, x: right ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`row-start-1 rounded-[22px] border border-[#dcdfe6] bg-surface p-6 shadow-[0_10px_24px_rgba(17,21,28,0.07)] ${
                  right ? "md:col-start-3" : "md:col-start-1 md:text-right"
                }`}
              >
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">{p.tag}</span>
                <h3 className="!mt-1.5 !mb-2 text-xl font-bold text-ink">{p.title}</h3>
                <p className="m-0 text-muted">{p.text}</p>
                <ul className={`mt-4 mb-0 flex list-none flex-col gap-1.5 p-0 ${right ? "" : "md:items-end"}`}>
                  {p.bullets.map((b) => (
                    <li key={b} className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                      <Check className="size-4 shrink-0 text-brand" aria-hidden /> {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
